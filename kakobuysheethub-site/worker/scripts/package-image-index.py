"""Package verified cnbuycha image fingerprints without storing product images.

Input is a revision of the project's cnbuycha compact-rgb-dhash index. Place its
catalog-image-index.json, titles.json and numbered .bin shards in one directory.
The output separates search descriptors from the URLs of matching images so a
visitor downloads only descriptors during a search.
"""
import argparse
import base64
from collections import Counter
import gzip
import hashlib
import json
from pathlib import Path
import re
import struct


def encode(blob):
    return base64.b64encode(gzip.compress(blob, compresslevel=8, mtime=0)).decode()


def pack(directory, output):
    manifest = json.loads((directory/'catalog-image-index.json').read_bytes())
    if manifest['source'] != 'https://cnbuycha.com' or manifest['descriptorAlgorithm'] != 'compact-rgb-dhash':
        raise ValueError('Unexpected image source or fingerprint format')

    def read(entry):
        payload = (directory/Path(entry['url']).name).read_bytes()
        if hashlib.sha256(payload).hexdigest() != entry['sha256']:
            raise ValueError('Image index checksum mismatch: '+entry['url'])
        return payload

    titles = json.loads(read(manifest['titles']))
    names, counts, records = {}, Counter(), bytearray()
    urls, url_shards, image_shards = [], [], []
    for shard in manifest['shards']:
        batch = json.loads(gzip.decompress(read(shard)))
        if sum(len(entries) for _, entries in batch) != shard['count']:
            raise ValueError('Image count mismatch')
        for path, entries in batch:
            if path in names or not re.fullmatch(r'/[a-z0-9-]+/[0-9]+\.html', path):
                raise ValueError('Invalid product path: '+path)
            names[path] = titles[path]
            records.extend(struct.pack('>H', len(entries)))
            image_urls = []
            for url, signature, color, kind in entries:
                if not url.startswith(('https://cnbuycha.com/', 'https://si.geilicdn.com/')):
                    raise ValueError('Unexpected image host')
                raw_color = base64.b64decode(color, validate=True)
                if len(raw_color) != 48 or max(raw_color) > 31:
                    raise ValueError('Invalid color descriptor')
                # 48 five-bit channels are stored as raw bytes; gzip compresses these well.
                kind_code={'source':0,'gallery':1,'style':2,'qc':3}[kind]
                records.extend(bytes([(kind_code<<1) | (len(signature)==17)]))
                records.extend(bytes.fromhex(signature[-16:]))
                records.extend(raw_color)
                image_urls.append(url)
                counts[kind] += 1
            urls.append(image_urls)
            if len(urls) == 32:
                url_shards.append(encode(json.dumps(urls,separators=(',',':')).encode())); urls=[]
        image_shards.append(encode(records)); records.clear()
    if urls:
        url_shards.append(encode(json.dumps(urls,separators=(',',':')).encode()))
    if set(names) != set(titles) or sum(counts.values()) != manifest['indexedImageCount']:
        raise ValueError('Incomplete catalogue')
    meta = dict(source=manifest['source'], updated=manifest['updatedAt'], total=len(names), images=sum(counts.values()),
                kinds=counts, revision=manifest['titles']['url'].split('/')[-2]+'-rgb1',
                partial=bool(manifest.get('partial') or manifest.get('pendingImageCount')),
                unavailableImageURLs=manifest.get('unavailableImageURLs',0),
                perShard=[len(json.loads(gzip.decompress(read(e)))) for e in manifest['shards']], shards=len(image_shards))
    data={'imageMeta':meta,'imageNames':names,'imageShards':image_shards,'imageUrlShards':url_shards}
    target=output.with_suffix('.tmp')
    target.write_text(''.join('export const '+key+'='+json.dumps(value,ensure_ascii=False,separators=(',',':'))+';\n' for key,value in data.items()))
    target.replace(output)
    print(json.dumps(meta))


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('directory',type=Path)
    parser.add_argument('--output',type=Path,default=Path(__file__).resolve().parents[1]/'image-data.mjs')
    args=parser.parse_args()
    pack(args.directory,args.output)
