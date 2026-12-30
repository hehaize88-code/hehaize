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
 if not allowed(u):raise ValueError('Disallowed source')
 variants=[u]
 if urlparse(u).hostname.endswith('.geilicdn.com') and not urlparse(u).query:
  variants.extend([u+'.webp?w=750&h=750&cp=1',u+'?w=750&h=750&cp=1',u+'.webp?w=110&h=110&cp=1'])
 for variant in variants:
  try:
   r=requests.get(variant,timeout=18)
   r.raise_for_status()
   assert r.headers.get('Content-Type','').startswith('image/')
   result=encode(r.content)
   if variant!=u:f.with_suffix('.url').write_text(variant)
   f.write_text(json.dumps(result))
   return
  except Exception as ex:reason=str(ex)
 print('Image unavailable',u[:90],reason[:100],flush=True)
def process(urls):
 with cf.ThreadPoolExecutor(int(os.getenv('THREADS','8'))) as pool:list(pool.map(image,dict.fromkeys(urls)))
