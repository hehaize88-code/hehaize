"""Append new product-cover descriptors from the public catalog. No images are retained."""
import concurrent.futures, io, json, pathlib, re, struct, time, urllib.request, urllib.parse
from xml.etree import ElementTree
from PIL import Image
BASE='https://cnbuycha.com'
CATS='AllProducts shoes hoodies-sweaters t-shirts jackets pants-shorts headwear accessories short-sets electronics other-stuff jersey'.split()
OUT=pathlib.Path('auto49.bin')
Image.MAX_IMAGE_PIXELS=25000000

def get(url):
    for retry in range(3):
        try:
            req=urllib.request.Request(url,headers={'User-Agent':'UIDBuySpread catalog sync/1.0'})
            with urllib.request.urlopen(req,timeout=16) as response:
                b=response.read(16000001)
                if not 0<len(b)<=16000000:raise ValueError('size')
                return b
        except Exception:
            if retry==2:raise
            time.sleep(1+retry)

def key(path):
    cat,num=path.strip('/').split('/')
    return int(num[:-5]),CATS.index(cat)

def allowed(url):
    u=urllib.parse.urlsplit(url)
    return u.scheme=='https' and (u.netloc in ('cnbuycha.com','qcfinder.eu','r2.qcitems.com') or u.netloc.endswith('.geilicdn.com')) and not u.username

def fingerprint(path):
    k,c=key(path)
    html=get(BASE+path).decode()
    images=re.findall(r'<img [^>]*?src="([^"]+)"',html.split('class="product-actions"')[0])
    for src in dict.fromkeys(images):
        u=urllib.parse.urljoin(BASE,src)
        if not allowed(u) or (u.startswith(BASE+'/') and not src.startswith(('/uploads/allimg/','/media/products/'))):continue
        try:
            im=Image.open(io.BytesIO(get(u))).convert('RGB')
            if min(im.size)<24:continue
            def grid(w,d):
                return [im.crop((x*im.width//w,y*im.height//d,(x+1)*im.width//w,(y+1)*im.height//d)).resize((1,1),Image.Resampling.BOX).getpixel((0,0)) for y in range(d) for x in range(w)]
            gray=[r*.299+g*.587+b*.114 for r,g,b in grid(9,8)]
            bits=''.join(str(int(gray[i]>gray[i+1])) for i in range(72) if i%9!=8)
            rgb=[[v>>3 for v in t] for t in grid(4,4)]
            h=2166136261
            for ch in urllib.parse.urlsplit(u).path.split('/')[-1]:h=((h^ord(ch))*16777619)&65535
            return struct.pack('<HB',k,c+128)+int(bits,2).to_bytes(8,'big')+bytes(sum(t)//3 for t in rgb)+bytes(sum(t)//16 for t in zip(*rgb))+struct.pack('<H',h)
        except Exception:continue
    raise ValueError('no usable product image')

def main():
    root=ElementTree.fromstring(get(BASE+'/sitemap.xml'))
    paths={x.text[len(BASE):] for x in root.findall('.//{*}loc') if x.text and x.text.startswith(BASE+'/') and re.fullmatch(r'/[\w-]+/\d+\.html',x.text[len(BASE):]) and x.text.split('/')[3] in CATS}
    if len(paths)<6000:raise ValueError('incomplete source sitemap')
    baseline=set(json.loads(pathlib.Path('paths.json').read_text()))
    data=OUT.read_bytes() if OUT.exists() else b''
    if len(data)%32:raise ValueError('invalid index')
    known={(n,c&127) for n,c in struct.iter_unpack('<HB29x',data)}
    todo=sorted([p for p in paths-baseline if key(p) not in known],key=key,reverse=True)
    print('Catalog',len(paths),'pending',len(todo))
    errors=[]
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        tasks={pool.submit(fingerprint,p):p for p in todo[:500]}
        with OUT.open('ab') as out:
            for task in concurrent.futures.as_completed(tasks):
                try:out.write(task.result())
                except Exception:errors.append(tasks[task])
    if errors:
        print('::warning::Retry next run:',errors[:20])
        pathlib.Path('sync-incomplete').touch()

if __name__=='__main__':main()
