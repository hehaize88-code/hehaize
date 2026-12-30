const ship={en:'Shipping',zh:'运费估算',de:'Versand',fr:'Livraison',es:'Envíos',it:'Spedizione',nl:'Verzending',pt:'Envio',pl:'Dostawa',ro:'Livrare',sv:'Frakt',da:'Fragt',fi:'Toimitus',el:'Αποστολή',cs:'Doprava',hu:'Szállítás',bg:'Доставка',sk:'Doprava',hr:'Dostava',ja:'送料',ko:'배송비',vi:'Vận chuyển',th:'การจัดส่ง',id:'Pengiriman'};
const origin='https://cnbuycha.com';
const register='https://www.fansbuy.com/register';
const decode=s=>String(s??'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=s=>decode(String(s??'').replace(/<[^>]+>/g,'')).trim();
function media(s){
 try{
  if(!s)return ''
  const u=new URL(decode(s),origin)
  if(u.protocol!=='https:'||u.username||u.password||u.port)return ''
  if(u.origin===origin||u.hostname==='www.cnbuycha.com'||u.hostname.endsWith('.geilicdn.com'))return u.href
  if(['qcfinder.eu','r2.qcitems.com','qc-checker.com'].includes(u.hostname)&&/^\/[a-zA-Z0-9_./-]+\.(?:webp|png|jpe?g|avif)$/i.test(u.pathname))return u.href
 }catch{}
 return ''
}
const productPath=/^\/[a-z-]+\/\d+\.html$/;
async function read(path){const res=await fetch(origin+path,{cf:{cacheTtl:180,cacheEverything:true},signal:AbortSignal.timeout(18000)});if(!res.ok)throw new Error(String(res.status));return res.text()}
function cards(h){return [...h.matchAll(/<article\b[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(([,s])=>({path:s.match(/href="([^"]+)"/)?.[1],name:text(s.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]),img:media(s.match(/<img[^>]*src="([^"]+)"/)?.[1]),price:s.match(/class="product-price"[^>]*>([\d.]+)/)?.[1]})).filter(p=>productPath.test(p.path)&&p.name)}
function detail(h){const g=h.match(/data-gallery-track>([\s\S]*?)<button/)?.[1]||'';return {name:text(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]),id:h.match(/class="product-id">ID:\s*(\d+)/)?.[1],price:h.match(/itemprop="price" content="([^"]+)"/)?.[1],imgs:[...new Set([...g.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m=>media(m[1])).filter(Boolean))],buy:decode(h.match(/href="(https:\/\/www\.superbuy\.com\/en\/page\/buy\/[^"]+)"/)?.[1]),original:decode(h.match(/href="(https:\/\/weidian\.com\/item\.html\?[^"]+)"/)?.[1])}}
function title(n,l,path){const result=localProductName(n,l,path),idx=cats.indexOf(path?.split('/')[1]);if(l!=='en'&&idx>0&&result.toLowerCase()===n.trim().toLowerCase())return result+' · '+messages[l][13].split('|')[idx];return result}
function money(v,l){
 if(v==null || v==='' || !Number.isFinite(Number(v))) return '';
 return '<span data-usd="'+e(v)+'">'+new Intl.NumberFormat(l,{style:'currency',currency:'USD'}).format(Number(v))+'</span>';
}
function layout(u,l,heading,body,status=200,description=''){body=body.replaceAll('https://si.geilicdn.com/','/style-photo/');const t=messages[l],base='/'+l+'/';return new Response('<!doctype html><html lang="'+l+'"><head><meta charset=utf-8><meta name=referrer content=no-referrer>'+productionHead(u,l,status)+'<meta name=viewport content="width=device-width,initial-scale=1">'+''+(description?'<meta name=description content="'+e(description)+'">':'')+'<title>'+e(heading)+' · FansBuy Finds</title><link rel=icon href="/favicon.png"><link rel=stylesheet href="/style.css?v=3"></head><body><header><a href="'+homePath(l)+'"><img src="/logo.png" alt="FansBuy"></a><nav><a class="findIcon" href="'+base+'spreadsheet/" aria-label="'+e(t[9])+'">'+pic(0)+'</a>'+[[1,'spreadsheet/'],[2,'categories/'],[3,'guide/']].map(([i,p])=>'<a href="'+base+p+'">'+e(i===3?editorialNav[l][1]:t[i])+'</a>').join('')+'<a href="'+base+'articles/">'+e(editorialNav[l][0])+'</a>'+ '<a href="'+base+'image-search/">'+e(imageSearchLabel(l))+'</a></nav><div class=right><select aria-label="Language" onchange="location.href=this.value">'+Object.entries(locales).filter(([k])=>messages[k]).map(([k,v])=>'<option '+(k===l?'selected':'')+' value="'+e((u.pathname==='/'||u.pathname==='/'+l+'/'?homePath(k):u.pathname.replace(/^\/[^/]+/,'/'+k))+u.search)+'">'+e(v)+'</option>').join('')+'</select><select id="currency" aria-label="ISO 4217">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select><a class=btn href="'+register+'">'+e(t[4])+'</a></div></header><main>'+body+'</main>'+finder(l)+'<script type="module" src="/_visual/search.mjs?v=4"></script><footer>'+e(t[32])+' <a href="https://www.exchangerate-api.com/" target="_blank" rel="noopener">ExchangeRate-API · <span data-rate-date></span></a></footer><script type=application/json id=rate-seed>'+JSON.stringify(seed)+'</script><script src=/currency.js defer></script></html>',{status,headers:{'content-type':'text/html;charset=utf-8'}})}
function search(l,q=''){const t=messages[l];return '<form class=find action="/'+l+'/spreadsheet/"><input type=search name=q value="'+e(q)+'" aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><a class=camera href="/'+l+'/image-search/" aria-label="'+e(imageSearchLabel(l))+'"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a><button class=go>'+e(t[9])+'</button></form>'}
function chipList(l,cat){const labels=messages[l][13].split('|');return '<div class=chips>'+cats.map((c,i)=>'<a class="chip '+(cat===c?'active':'')+'" href="/'+l+'/spreadsheet/?category='+c+'">'+e(labels[i])+'</a>').join('')+'</div>'}
function tile(p,l){return '<a class=tile href="/'+l+'/product'+p.path+'"><img loading=lazy src="'+e(p.img)+'" alt="'+e(title(p.name,l,p.path))+'"><h3>'+e(title(p.name,l,p.path))+'</h3><span class=price>'+money(p.price,l)+'</span></a>'}
function pages(u,p,max,t){const link=n=>{let v=new URLSearchParams(u.search);v.set('page',n);return '?'+e(v)};return '<div class=pages>'+(p>1?'<a href="'+link(p-1)+'">'+e(t[25])+'</a>':'')+'<form>'+[...u.searchParams].filter(([k])=>['q','category'].includes(k)).map(([k,v])=>'<input type=hidden name="'+k+'" value="'+e(v)+'">').join('')+'<input aria-label="'+e(t[1])+'" type=number min=1 max="'+max+'" name=page value="'+p+'"> / '+max+' <button>'+e(t[37])+'</button></form>'+(p<max?'<a href="'+link(p+1)+'">'+e(t[26])+'</a>':'')+'</div>'}
export default {async fetch(request){const u=new URL(request.url),special=await siteFiles(u);if(special)return special;
const [l='en',route,...rest]=u.pathname.split('/').filter(Boolean);
if(Object.hasOwn(locales,l)){
 if(u.pathname!=='/'&&route!=='product'&&!u.pathname.endsWith('/'))return Response.redirect(publicOrigin+u.pathname+'/'+u.search,308)
 if((rest.length&&route!=='product'&&route!=='articles')||u.pathname.includes('//')||route==='product'&&u.pathname.endsWith('/'))return new Response('404',{status:404})
}
if(l==='_reading'&&Object.hasOwn(readingBundles,route))return Response.json(await readingData(route),{headers:{'Cache-Control':'public,max-age=3600','X-Robots-Tag':'noindex'}});
if(u.pathname.startsWith('/style-photo/')){
 const file=u.pathname.slice(13);
 if(!/^[a-zA-Z0-9_.~/-]{5,320}$/.test(file)||file.includes('..')||file.startsWith('/'))return new Response('',{status:404});
 const target='https://si.geilicdn.com/'+file;
 const w=u.searchParams.get('w');
 const thumb=['150','180','240','720'].includes(w);
 for(const addr of thumb?[target+'?w='+w+(w==='720'?'':'&h='+w+'&cp=1'),target]:[target]){
  try{
   const r=await fetch(addr,{redirect:'follow',signal:AbortSignal.timeout(14000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':86400,'400-599':0}}});
   const mime=r.headers.get('content-type')?.split(';')[0];
   if(r.ok&&/^image\/(jpeg|png|webp|gif|avif)$/.test(mime))return new Response(r.body,{headers:{'content-type':mime,'Cache-Control':'public,max-age=86400','X-Content-Type-Options':'nosniff'}});
  }catch{}
 }
 return new Response('',{status:502,headers:{'Cache-Control':'no-store'}});
}
if(u.pathname==='/exchange-rates.json')return ratesResponse();
if(u.pathname==='/currency.js')return new Response('('+moneyScript.toString()+')()',{headers:{'content-type':'application/javascript;charset=utf-8'}});
if(u.pathname==='/logo.png')return new Response(Uint8Array.from(atob(logoPNG),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png'}});
if(u.pathname==='/favicon.png')return new Response(Uint8Array.from(atob(favicon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png'}});
if(u.pathname.startsWith('/_visual/'))return visualResponse(request);

if(u.pathname==='/style.css')return new Response(css,{headers:{'Content-Type':'text/css'}})
if(!Object.hasOwn(locales,l)||!messages[l])return new Response('404',{status:404});const t=messages[l],base='/'+l+'/';try{
if(route==='image-search'){return layout(u,l,imageSearchLabel(l),imageSearchPage(l))}
if(!route){
 const listing=await read('/AllProducts/'), products=cards(listing).slice(0,12);
 if(!products.length)throw Error('source');
 await prepareProductNames(products.map(item=>item.name),l);
 const total=Number(listing.match(/class="results-summary">([\d,]+)/i)?.[1]?.replace(/,/g,''));
 const catalogTitle='FansBuy '+t[1]+(l==='en'?' – Product Links, QC Photos & Buying Guides':'');
 const hero='<section class="home-search"><div class="home-panel"><h1>FansBuy <span>'+e(t[1])+'</span></h1><p>'+e(t[7])+'</p>'+search(l)+'<div class="quick"><a href="'+base+'spreadsheet/">'+e(t[10])+(total?' · '+total.toLocaleString(l):'')+' ↗</a><a href="'+base+'articles/clothing-size-guide/">'+e(productLabels[l].size)+' ↗</a><a href="'+base+'articles/first-order/">'+e(t[3])+' ↗</a><a href="'+base+'articles/sneaker-qc-photos/">'+e(productLabels[l].qc)+' ↗</a><a href="'+base+'articles/shipping-calculator/">'+e(ship[l])+' ↗</a></div></div></section>'+chipList(l,'AllProducts');
 const count=total?' <small>'+total.toLocaleString(l)+'</small>':'';
 return layout(u,l,catalogTitle,hero+'<section class="home-products"><div class="sect"><h2>'+e(t[11])+'</h2><a href="'+base+'spreadsheet/">'+e(t[12])+count+'</a></div><div class="grid">'+products.map(p=>tile(p,l)).join('')+'</div></section>'+recentReading(await readingData(l),l),200,l==='en'?'Browse the FansBuy spreadsheet by brand, Weidian ID or image. Compare item prices, check available QC photos and use the sizing and shipping guides.':t[7]+' '+t[31]);
}
if(route==='categories'){return layout(u,l,t[2],'<section class="listing catlist"><h1>'+e(t[2])+'</h1>'+chipList(l,'')+'</section>')}
if(route==='spreadsheet'&&u.searchParams.has('resolve')){
 const id=u.searchParams.get('resolve'),headers={'X-Robots-Tag':'noindex'};
 if(!/^\d{7,12}$/.test(id))return new Response('',{status:400});
 const entry=cards(await read('/AllProducts/?q='+id))[0];
 if(entry){
  const html=await read(entry.path),item=detail(html);
  if(item.id===id&&pdOriginal(item.original,id))return Response.json({name:title(entry.name,l,entry.path),path:base+'product'+entry.path,buy:'https://fansbuy.com/item-micro-'+id+'.html',original:item.original,agents:pdAgents(html,id)},{headers});
 }
 return new Response('',{status:404,headers});
}
if(route==='spreadsheet'){const cat=cats.includes(u.searchParams.get('category'))?u.searchParams.get('category'):'AllProducts',p=Math.min(10000,Math.max(1,parseInt(u.searchParams.get('page'))||1)),query=(u.searchParams.get('q')||'').slice(0,300),q=query.match(/[?&]itemID=(\d+)/i)?.[1]||query.match(/item-micro-(\d+)/)?.[1]||query.slice(0,180);const h=await read('/'+cat+'/?'+new URLSearchParams({page:String(Math.ceil(p/3)),q:localSourceQuery(q,l)})),all=cards(h),offset=((p-1)%3)*20,ps=all.slice(offset,offset+20);await prepareProductNames(ps.map(x=>x.name),l);const total=Number(h.match(/class="results-summary">([\d,]+)/i)?.[1]?.replace(/,/g,'')||all.length),max=Math.max(1,Math.ceil(total/20));if(p>max){u.searchParams.set('page',max);return Response.redirect(u.href,302)}return layout(u,l,(cat==='AllProducts'?'':t[13].split('|')[cats.indexOf(cat)]+' · ')+'FansBuy '+t[1]+(p>1?' · '+p:''),'<section class=listing><h1>FansBuy '+e(t[1])+'</h1>'+search(l,q)+chipList(l,cat)+'<div class=sect><h2>'+e(t[13].split('|')[cats.indexOf(cat)])+'</h2><span class=meta>'+total.toLocaleString(l)+' '+e(t[13].split('|')[cats.indexOf(cat)])+' · '+p.toLocaleString(l)+' / '+max.toLocaleString(l)+'</span></div><div class=grid>'+ps.map(x=>tile(x,l)).join('')+'</div>'+(!ps.length?e(t[27]):'')+pages(u,p,max,t)+'</section>',200,t[13].split('|')[cats.indexOf(cat)]+' · '+total.toLocaleString(l)+' · '+t[7])}
if(route==='product'&&productPath.test('/'+rest.join('/'))){
 const path='/'+rest.join('/'), html=await read(path), p=detail(html);
 if(!p.id)return layout(u,l,'404','404',404);
 p.buy=p.original && new URL(p.original).searchParams.get('itemID')===p.id ? 'https://fansbuy.com/item-micro-'+p.id+'.html' : '';p.path=path;p.unavailable=await unavailablePhotos(path);
 p.imgs=p.imgs.filter(src=>!p.unavailable.has(src));p.match=u.searchParams.get('match');
 await prepareProductNames([p.name],l);
 const name=title(p.name,l,path),href=publicOrigin+u.pathname;
 const schema=readingSchema({'@type':'Product',name,image:p.imgs,sku:p.id,url:href,...(p.price&&p.buy?{offers:{'@type':'Offer',price:p.price,priceCurrency:'USD',url:p.buy}}:{})})+readingSchema({'@type':'BreadcrumbList',itemListElement:[['FansBuy',homePath(l)],[t[1],base+'spreadsheet/'],[name,u.pathname]].map(([n,v],i)=>({'@type':'ListItem',position:i+1,name:n,item:publicOrigin+v}))});
 return layout(u,l,name,(await upgradedProduct(html,p,l))+schema);
}
if(route==='guide'||route==='articles')return readingPage(u,l,route,rest,await readingData(l));
return layout(u,l,'404','404',404)
}catch(err){return layout(u,l,t[34],'<section class=listing><h2>'+e(t[34])+'</h2><a href="'+e(u.pathname+u.search)+'">'+e(t[35])+'</a></section>',err.message==='404'?404:503)}}}
