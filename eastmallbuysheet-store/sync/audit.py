import gzip,hashlib,json,collections
from pathlib import Path
from urllib.parse import urljoin
def read(f):return json.loads(Path(f).read_bytes())
root=Path('dist/public/_visual')
manifest=read(root/'catalog-image-index.json')
source=read('work/catalog.json')
state=read('sync-data/index.json')
def verify(asset):
    b=(root/asset['url'][1:]).read_bytes()
    assert hashlib.sha256(b).hexdigest()==asset['sha256']
    if 'jsonSha256' in asset:
        b=gzip.decompress(b)
        assert hashlib.sha256(b).hexdigest()==asset['jsonSha256']
    return json.loads(b)
titles=verify(manifest['titles'])
assert set(read('dist/paths.json'))==set(source)
assert len(source)==manifest['catalogCount']
seen=set();images=collections.Counter()
for part in manifest['shards']:
    n=0
    for path,photos in verify(part):
        assert path in source and path not in seen and titles[path]==source[path][0]
        seen.add(path)
        cover=urljoin('https://cnbuycha.com',source[path][1])
        assert any(row[0]==cover and row[3]=='source' for row in photos) or cover in state['missing'].get(path,{})
        images.update(r[3] for r in photos)
        n+=len(photos)
    assert n==part['count']
assert seen==set(titles) and len(seen)==manifest['indexedProductCount']
assert (set(source)-seen)<=set(state['retry'])
assert sum(images.values())==manifest['indexedImageCount']
assert images['style']==manifest['styleImageCount'] and images['source']==manifest['galleryImageCount']
assert sum(map(len,state['missing'].values()))==manifest['pendingImageCount']
print('Verified',len(seen),'of',len(source),dict(images),'pending',manifest['pendingImageCount'])
