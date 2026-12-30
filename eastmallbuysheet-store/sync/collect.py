import requests,concurrent.futures as cf,re,html,json,os,time,sys,threading
from pathlib import Path
root='https://cnbuycha.com'
cache=Path('work');cache.mkdir(exist_ok=True)
th=threading.local()
def get(url):
 if not hasattr(th,'s'): th.s=requests.Session()
 for i in range(3):
  try:
   r=th.s.get(url,timeout=16);r.raise_for_status();return r.content
  except Exception as ex:
   if i==2:raise
   response=getattr(ex,'response',None)
   if response is not None and response.status_code==429:
    wait=response.headers.get('Retry-After','')
    if wait.isdigit() and int(wait)>90:raise
    time.sleep(max(10*(i+1),int(wait) if wait.isdigit() else 0))
   else:time.sleep(i+1)
def page(i):
 f=cache/f'page{i}'
 if not os.getenv('REUSE_SCAN') or not f.exists():f.write_bytes(get(root+'/AllProducts/'+('' if i==1 else '?page='+str(i))))
 s=f.read_text()
 rows={p:[html.unescape(t),html.unescape(img)] for p,img,t in re.findall(r'<a href="(/[a-z0-9-]+/\d+\.html)" class="product-image"><img src="([^"]+)" alt="([^"]*)"',s)}
 return int(re.search('results-summary">([0-9,]+)',s)[1].replace(',','')),rows
def catalog():
 n,a=page(1)
 with cf.ThreadPoolExecutor(6) as pool:
  for count,rows in pool.map(page,range(2,(n+len(a)-1)//len(a)+1)):
   assert count==n,(count,n)
   a.update(rows)
 print('catalog',len(a),n,flush=True);assert n==len(a)
 (cache/'catalog.json').write_text(json.dumps(a,ensure_ascii=False))
 return a
if __name__=='__main__':catalog()
from urllib.parse import urljoin,urlparse,parse_qs
from bs4 import BeautifulSoup
def allowed(url,style=False):
 u=urlparse(url);h=u.hostname or ''
 return u.scheme=='https' and not u.username and not u.password and not u.port and (h.endswith('.geilicdn.com') or (not style and h in ('cnbuycha.com','www.cnbuycha.com','qcfinder.eu','r2.qcitems.com','qc-checker.com')))
def seller(link):
 id=parse_qs(urlparse(link).query)['itemID'][0]
 assert id.isdigit() and urlparse(link).hostname=='weidian.com'
 for addr in [link,'https://thor.weidian.com/detail/getItemInfo/1.0?param='+requests.utils.quote(json.dumps(dict(vitemId=id,lang='en',**{'from':'h5'}),separators=(',',':')))]:
  try:
   raw=requests.get(addr,timeout=14,headers={'User-Agent':'EastMallBuySheet-Catalog/1.0 (+https://eastmallbuysheet.store/)'}).content.decode()
   data=json.loads(BeautifulSoup(raw,'html.parser').select_one('#__rocker-render-inject__')['data-obj']) if addr==link else json.loads(raw)
   model=data['result']['default_model']
   assert str(model['item_info']['item_id'])==id
   props=model['sku_properties'] or {}
   vals=[v for g in props.get('attr_list') or [] for v in g['attr_values']]+list((props.get('sku') or {}).values())
   images=set()
   for v in vals:
    img=v.get('img') or ''
    if isinstance(img,dict):img=img.get('url') or ''
    if img and allowed(urljoin(link,img),True):images.add(urljoin(link,img))
   if not vals and props.get('sku'):continue
   return sorted(images)
  except Exception:pass
 return None
def detail(row):
 path,(name,cover)=row;f=Path('details')/(path.split('/')[-1]+'.json')
 if f.exists():f.unlink()
 try:
  raw=get(root+path).decode().split('<section class="product-list"')[0]
  section=BeautifulSoup(raw,'html.parser').select_one('.product-detail')
  assert section
  photos={urljoin(root,cover):'source'}
  for img in section.select('img[src], img[data-src],img[data-original]'):
   url=urljoin(root,img.get('data-original') or img.get('data-src') or img['src'])
   if '/template/' not in url and 'placeholder' not in url and allowed(url):photos[url]='source'
  link=section.select_one('a[href^="https://weidian.com/item.html?"]')
  styles=seller(link['href']) if link else None
  for url in styles or []:photos.setdefault(url,'style')
  assert photos and all(allowed(url) for url in photos)
  f.write_text(json.dumps(dict(path=path,ok=styles is not None,photos=photos)))
 except Exception as e:print('detail failure',path,str(e)[:100],flush=True)
def details(rows):
 with cf.ThreadPoolExecutor(9) as pool:list(pool.map(detail,rows))

