"""Maintain a small delta over the immutable, audited CnBuyCha photo shards."""
from photos import *
import gzip,datetime
out=Path('sync-data')
out.mkdir(exist_ok=True)
def read(p):return json.loads(Path(p).read_bytes())
def store(p,data):
    tmp=p.with_suffix('.tmp')
    tmp.write_text(json.dumps(data,ensure_ascii=False,sort_keys=True,separators=(',',':'))+'\n')
    tmp.replace(p)
def baseline():
    d=Path('fingerprints')
    meta=read(d/'manifest.json')
    ext=read('extension.json')
    titles={**read(d/'titles.json'),**ext['titles']}
    rows={}
    for f in meta['shards']+ext['shards']:
        path=d/(f.get('file') or f['url'].split('/')[-1])
        raw=path.read_bytes()
        assert hashlib.sha256(raw).hexdigest()==f['sha256']
        for p,images in json.loads(gzip.decompress(raw)):
            assert p not in rows
            rows[p]=[x for x in images if x[3] in ('source','style')]
    assert set(rows)==set(titles)
    return titles,rows
def main():
    state=read(out/'index.json')
    base,rows=baseline()
    current={**rows,**state['updates']}
    live=read(cache/'catalog.json') if os.getenv('REUSE_SCAN') else catalog()
    assert len(live)>=.95*state['count'] and len(set(current)-set(live)-set(state['removed']))<=100
    assert all(re.fullmatch(r'/[a-z0-9-]+/\d+\.html',p) and title and allowed(urljoin(root,src)) for p,(title,src) in live.items())
    changed={p for p,(name,cover) in live.items() if not any(x[3]=='source' and x[0]==urljoin(root,cover) for x in current.get(p,[]))}
    retry=(set(state['missing'])|set(state['retry']))&set(live)
    # Sweep the old detail and SKU pages as well, even if the cover is unchanged.
    order=sorted(live)
    batch=int(os.getenv('BATCH_SIZE','160'))
    start=((int(os.getenv('GITHUB_RUN_NUMBER','1'))-1)*batch)%len(order)
    sweep=set((order+order)[start:start+batch])
    targets=sorted(changed|retry|sweep,key=lambda p:(p not in changed,p not in retry,p))
    print('Feed',len(live),'new/cover',len(changed),'retry',len(retry),'total to check',len(targets),flush=True)
    Path('details').mkdir(exist_ok=True)
    details([(p,live[p]) for p in targets])
    known={u:[h,c] for v in current.values() for u,h,c,k in v}
    retry=set();plans={}
    for p in targets:
        file=Path('details')/(p.split('/')[-1]+'.json')
        doc=read(file) if file.exists() else {}
        photos={urljoin(root,live[p][1]):'source'}
        if doc.get('path')==p:photos.update(doc['photos'])
        if not doc.get('ok'):
            retry.add(p)
            for u,h,c,k in current.get(p,[]):photos.setdefault(u,k)
            for u,k in state['missing'].get(p,{}).items():photos.setdefault(u,k)
        plans[p]=photos
    wanted=sorted({u for plan in plans.values() for u in plan if u not in known})
    process(wanted)
    for u in wanted:
        if key(u).exists():known[u]=read(key(u))
    missing={}
    for p,photos in plans.items():
        failed={u:k for u,k in photos.items() if u not in known}
        if failed:missing[p]=failed
        updated=[[u,*known[u],kind] for u,kind in photos.items() if u in known]
        if not updated:
            retry.add(p)
            continue
        if {tuple(x) for x in updated}!={tuple(x) for x in current.get(p,[])}:
            current[p]=updated
    delta={p:v for p,v in current.items() if p in live and v!=rows.get(p)}
    absent=set(live)-set(current)
    assert absent<=retry
    after=dict(count=len(live),updates=delta,names={p:t for p,(t,_) in live.items() if t!=base.get(p)},removed=sorted(set(base)-set(live)),missing=missing,retry=sorted(retry),updatedAt=state['updatedAt'])
    for p,(name,cover) in live.items():
        src=urljoin(root,cover)
        assert src in missing.get(p,{}) or any(x[0]==src for x in current.get(p,[])),p
    if after!=state:
        after['updatedAt']=datetime.datetime.now(datetime.timezone.utc).isoformat()
        store(out/'index.json',after)
    print('Indexed',len(live)-len(absent),'failed photos',sum(map(len,missing.values())),'detail retries',len(retry))
    if missing or retry:print('::warning::Unavailable photos and incomplete detail pages queued for retry')
if __name__=='__main__':main()
