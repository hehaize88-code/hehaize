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
   if response is not None and response.status_code in (404,410):raise
   if response is not None and response.status_code==429:
    wait=response.headers.get('Retry-After','')
    if wait.isdigit() and int(wait)>90:raise
    time.sleep(max(10*(i+1),int(wait) if wait.isdigit() else 0))
   else:time.sleep(i+1)
def page(i):
 f=cache/f'page{i}'
 if not f.exists():f.write_bytes(get(root+'/AllProducts/'+('' if i==1 else '?page='+str(i))))
 s=f.read_text()
 rows={p:[html.unescape(t),html.unescape(img)] for p,img,t in re.findall(r'<a href="(/[a-z0-9-]+/\d+\.html)" class="product-image"><img src="([^"]+)" alt="([^"]*)"',s)}
 return int(re.search('results-summary">([0-9,]+)',s)[1].replace(',','')),rows
def reconcile(rows):
 # A changing newest-first feed can move products between pages. Freeze
 # membership at one source XML response, then resolve skipped cards by URL.
 import xml.etree.ElementTree as ET
 doc=ET.fromstring(get(root+'/sitemap.xml'))
 paths=[i.text[len(root):] for i in doc.findall('{*}url/{*}loc') if i.text and i.text.startswith(root+'/') and re.fullmatch(r'/[a-z0-9-]+/\d+\.html',i.text[len(root):])]
 assert len(set(paths))==len(paths) and len(paths)>=6000,'Invalid product sitemap'
 missing=set(paths)-set(rows)
 assert len(missing)<=500 and len(set(rows)-set(paths))<=100,'Unexpected catalogue drift'
 def recover(path):
  section=BeautifulSoup(get(root+path),'html.parser').select_one('.product-detail')
  title=section.select_one('h1').get_text(strip=True)
  img=section.select_one('img[itemprop="image"][src]')['src']
  assert title and allowed(urljoin(root,img)),path
  return path,[title,img]
 with cf.ThreadPoolExecutor(5) as pool:rows.update(pool.map(recover,sorted(missing)))
 print('Reconciled from XML:',len(paths),'skipped cards:',len(missing),flush=True)
 return {p:rows[p] for p in reversed(paths)}
def catalog():
 n,a=page(1);moved=False
 with cf.ThreadPoolExecutor(6) as pool:
  for count,rows in pool.map(page,range(2,(n+len(a)-1)//len(a)+1)):
   moved |= count!=n
   a.update(rows)
 if moved or len(a)!=n:
  a=reconcile(a);n=len(a)
 print('catalog',len(a),n,flush=True);assert n==len(a)
 (cache/'catalog.json').write_text(json.dumps(a,ensure_ascii=False))
 return a
from urllib.parse import urljoin,urlparse,parse_qs
from bs4 import BeautifulSoup
def allowed(url,style=False):
 u=urlparse(url);h=u.hostname or ''
 return u.scheme=='https' and not u.username and not u.password and not u.port and (h.endswith('.geilicdn.com') or (not style and h in ('cnbuycha.com','www.cnbuycha.com','qcfinder.eu','r2.qcitems.com','qc-checker.com')))
def seller(link):
 id=parse_qs(urlparse(link).query)['itemID'][0]
 assert id.isdigit()
 for addr in [link,'https://thor.weidian.com/detail/getItemInfo/1.0?param='+requests.utils.quote(json.dumps(dict(vitemId=id,lang='en',**{'from':'h5'}),separators=(',',':')))]:
  try:
   raw=requests.get(addr,timeout=14,headers={'User-Agent':'HipoBuySheetHub-Catalog/1.0 (+https://hipobuysheethub.site/)'}).content.decode()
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
   return sorted(images)
  except Exception:pass
 return None
def detail(row):
 path,(name,cover)=row;f=Path('details')/(path.split('/')[-1]+'.json')
 if f.exists() and json.loads(f.read_text()).get('ok'):return
 try:
  raw=get(root+path).decode().split('<section class="product-list"')[0]
  section=BeautifulSoup(raw,'html.parser').select_one('.product-detail')
  assert section
  photos={urljoin(root,cover):'source'}
  for img in section.select('img[src]'):
   url=urljoin(root,img['src'])
   if '/template/' not in url and 'placeholder' not in url:
    assert allowed(url), 'Unrecognized image host: '+str(urlparse(url).hostname)
    photos[url]='source'
  link=section.select_one('a[href^="https://weidian.com/item.html?"]')
  styles=seller(link['href']) if link else []
  for url in styles or []:photos.setdefault(url,'style')
  assert all(allowed(url) for url in photos)
  f.write_text(json.dumps(dict(path=path,ok=styles is not None,photos=photos)))
 except Exception as e:print('detail failure',path,str(e)[:100],flush=True)
def details(rows):
 with cf.ThreadPoolExecutor(9) as pool:list(pool.map(detail,rows))

if __name__=='__main__':catalog()
