"""Gate publication on a consistent catalogue, metadata and all compressed shards."""
from sync import *
m=json.loads((out/'catalog-image-index.json').read_bytes())
titles=filedata(m['titles'])
paths=set()
count=collections.Counter()
pending=set(m.get('retryPaths',[]))
catalogue=json.load(open('work/catalog.json'))
for info in m['shards']:
 rows=filedata(info)
 assert sum(len(images) for path,images in rows)==info['count']
 for path,images in rows:
  assert path not in paths and images and titles[path]
  paths.add(path)
  assert path in pending or urljoin(root,catalogue[path][1]) in {r[0] for r in images}
  for u,h,c,k in images:
   assert allowed(u) and re.fullmatch('[a-f0-9]{16,17}',h) and len(base64.b64decode(c,validate=True))==48
   assert k in ('source','gallery','style')
   count[k]+=1
assert paths==set(titles)==set(catalogue)
assert len(paths)==m['indexedProductCount'] and sum(count.values())==m['indexedImageCount']
print('Verified',len(paths),count)
if pending:print('::warning::Retry queued for',len(pending),'items. Missing images:',m['pendingImageCount'])

Path('paths.json').write_text(json.dumps(sorted(paths),separators=(',',':'))+'\n')
