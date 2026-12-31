"""Produce an atomic manifest from live listing paths and verified image signatures."""
from photos import *
import gzip,datetime,collections
base=Path('published')
out=Path('published')
detailsdir=Path('details');detailsdir.mkdir(exist_ok=True)
def dump(x):
 return json.dumps(x,separators=(',',':'),ensure_ascii=False).encode()
def digest(b):return hashlib.sha256(b).hexdigest()
def filedata(info):
 rel=info['url'].lstrip('/')
 p=out/rel
 if not p.is_file():p=base/rel
 data=p.read_bytes()
 assert digest(data)==info['sha256'],p
 return json.loads(gzip.decompress(data) if data[:2]==b'\x1f\x8b' else data)
def asset(name,raw,plain=None):
 sha=digest(raw)
 url='/assets/visual-index/'+sha[:16]+'/'+name
 p=out/url[1:];p.parent.mkdir(exist_ok=True,parents=True)
 if not p.exists():p.write_bytes(raw)
 meta={'url':url,'sha256':sha}
 if plain:meta['jsonSha256']=digest(plain)
 return meta
def main():
 manifest=out/'catalog-image-index.json'
 prev=json.loads((manifest if manifest.exists() else base/'catalog-image-index.json').read_bytes())
 assert prev['source']==root and prev['version']==3
 titles=filedata(prev['titles'])
 old={};chunks=[]
 for info in prev['shards']:
  rows=filedata(info)
  chunks.append((info,rows))
  old.update(rows)
 assert len(old)==len(titles)==prev['indexedProductCount']
 live=catalog() if not os.getenv('LOCAL_BUILD') else json.loads((cache/'catalog.json').read_bytes())
 assert len(live)>=len(old)*.90 and len(set(old)-set(live))<=100,'Abnormal deletions, previous version retained'
 retry=set(prev.get('retryPaths',[]))
 def changed(p):
  if p not in old or p in retry:return True
  cover=urljoin(root,live[p][1])
  return not any(row[0]==cover for row in old[p])
 targets={p:v for p,v in live.items() if changed(p)}
 # Revisit unchanged covers too, to pick up styles and gallery additions.
 if not os.getenv('LOCAL_BUILD'):
  order=sorted(set(live)&set(old))
  if order:
   cursor=int(prev.get('refreshOffset',0))%len(order)
   for p in (order+order)[cursor:cursor+72]:targets[p]=live[p]
 print('Changes or retries:',len(targets),flush=True)
 if not targets and set(old)==set(live) and all(titles[p]==v[0] for p,v in live.items()):return
 if not os.getenv('LOCAL_BUILD'):details(targets.items())
 known={row[0]:row[1:3] for rows in old.values() for row in rows }
 plans={};pending=set()
 for p,(name,cover) in targets.items():
  f=detailsdir/(p.split('/')[-1]+'.json')
  doc=json.loads(f.read_bytes()) if f.exists() else {}
  if not doc.get('ok') or doc.get('path')!=p:pending.add(p)
  photos={urljoin(root,cover):'source'}
  if doc.get('path')==p:photos.update(doc['photos'])
  for u in prev.get('missingByPath',{}).get(p,[]):photos.setdefault(u,'style' if allowed(u,True) else 'source')
  for url,_,_,kind in old.get(p,[]):
   if kind in ('gallery','style','source'):photos.setdefault(url,kind)
  if not doc.get('ok'):
   for u,h,col,kind in old.get(p,[]):
    if kind in ('source','style'):photos.setdefault(u,kind)
  plans[p]=photos
 wanted={u for photos in plans.values() for u in photos if u not in known}
 if not os.getenv('LOCAL_BUILD'):
  process(sorted(wanted))
  # Retry fresh failures with a new HTTP session after the parallel requests
  # have drained. Previously confirmed unavailable URLs wait for the next run.
  previous_missing={u for urls in prev.get('missingByPath',{}).values() for u in urls}
  for u in sorted(wanted-previous_missing):
   if not key(u).exists():
    print('Retrying new image after batch',u[:68],flush=True)
    image(u)
 missing=set()
 for u in wanted:
  if key(u).exists():known[u]=json.loads(key(u).read_bytes())
  else:missing.add(u)
 updates={}
 for p,photos in plans.items():
  if missing.intersection(photos):pending.add(p)
  rows=[[u,*known[u],k] for u,k in photos.items() if u in known]
  if not rows or rows[0][0]!=next(iter(photos)):
   if p in old:continue
   raise RuntimeError('Missing cover '+p+'; preserving previous release')
  # Avoid rewriting immutable shards when the same photos change order.
  if p in old and {(u,k) for u,_,_,k in old[p] }==set(photos.items()):continue
  updates[p]=rows
 current={p:updates.get(p,old.get(p)) for p in live}
 assert all(current.values())
 counts=collections.Counter(r[3] for rows in current.values() for r in rows)
 ss=[]
 def emit(rows):
  if not rows:return
  plain=dump(rows)
  info=asset('0.bin',gzip.compress(plain,compresslevel=6,mtime=0),plain)
  info['count']=sum(len(images) for p,images in rows);ss.append(info)
 for info,rows in chunks:
  new=[[p,current[p]] for p,_ in rows if p in current]
  if new==rows:ss.append(info)
  else:emit(new)
 added=sorted(set(live)-set(old))
 for start in range(0,len(added),125):emit([[p,current[p]] for p in added[start:start+125]])
 total=sum(counts.values());n=len(live)
 assert total==sum(s['count'] for s in ss)
 idx=asset('titles.json',dump({p:v[0] for p,v in live.items()}))
 data=dict(prev,titles=idx,shards=ss,catalogCount=n,indexedCount=n,indexedProductCount=n,indexedImageCount=total,
  discoveredImageCount=total+len(missing),galleryImageCount=counts['source'],styleImageCount=counts['style'],sellerImageCount=counts['gallery'],
  pendingImageCount=len(missing),failedImageCount=len(missing),failedDetailCount=sum(not (detailsdir/(p.split('/')[-1]+'.json')).exists() for p in pending),
  failedStylePageCount=sum(not json.loads(f.read_bytes())['ok'] for p in pending if (f:=detailsdir/(p.split('/')[-1]+'.json')).exists()),retryPaths=sorted(pending),missingByPath={p:sorted(missing.intersection(plans[p])) for p in sorted(pending) if missing.intersection(plans[p])})
 check={}
 for s in ss:
  rows=filedata(s)
  assert sum(len(images) for p,images in rows)==s['count']
  for p,images in rows:
   assert p not in check and images
   check[p]=images
 assert check==current and set(filedata(idx))==set(live)
 print('Verified:',n,counts,'pending:',len(pending),'missing:',len(missing),flush=True)
 if not os.getenv('LOCAL_BUILD'):data['refreshOffset']=(cursor+72)%len(order) if order else 0
 if data==prev:return
 data['updatedAt']=datetime.datetime.now(datetime.timezone.utc).isoformat()
 manifest.write_bytes(dump(data))
if __name__=='__main__':main()
