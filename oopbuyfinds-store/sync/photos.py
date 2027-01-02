from collect import *
from PIL import Image,ImageOps
import hashlib,io,base64
sigs=Path('sigs');sigs.mkdir(exist_ok=True)
def key(u):return sigs/hashlib.sha256(u.encode()).hexdigest()
def encode(data):
 with Image.open(io.BytesIO(data)) as src:
  assert src.width*src.height<30000000
  im=ImageOps.exif_transpose(src)
  if 'A' in im.getbands() or 'transparency' in im.info:
   bg=Image.new('RGB',im.size,'white');bg.paste(im,mask=im.convert('RGBA').getchannel('A'));im=bg
  thumb=im.convert('RGB').resize((9,8),Image.Resampling.LANCZOS).convert('L')
  bits=''.join(str(int(thumb.getpixel((x+1,y))>thumb.getpixel((x,y)))) for y in range(8) for x in range(8))
  color=im.convert('RGB').resize((4,4),Image.Resampling.LANCZOS).tobytes()
  return [format(int(bits,2),'016x'),base64.b64encode(bytes(c>>3 for c in color)).decode()]
def image(u):
 f=key(u)
 if f.exists():return
 try:
  assert allowed(u)
  try:
   data=get(u)
   out=encode(data)
  except Exception:
   # A different CDN cache key can recover a truncated response for the same photo.
   if urlparse(u).hostname!='si.geilicdn.com':raise
   out=encode(get(u+('&' if '?' in u else '?')+'w=800'))
  f.write_text(json.dumps(out))
 except Exception as ex:print('failed',u[:72],str(ex)[:100],flush=True)
def process(urls):
 with cf.ThreadPoolExecutor(int(os.getenv('THREADS','16'))) as pool:list(pool.map(image,dict.fromkeys(urls)))
if __name__=='__main__':
 c=json.load(open('work/catalog.json'));old=set(json.load(open('src/sitemap-paths.json')))
 process([urljoin(root,v[1]) for p,v in c.items() if p not in old])
