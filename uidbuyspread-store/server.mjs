const origin='https://cnbuycha.com'
const cats='AllProducts shoes hoodies-sweaters t-shirts jackets pants-shorts headwear accessories short-sets electronics other-stuff jersey'.split(' ')
const clean=s=>String(s??'').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replaceAll('&quot;','"').replaceAll('&apos;',"'").replaceAll('&nbsp;',' ').replaceAll('&amp;','&')
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const valid=p=>/^\/[\w-]+\/\d+\.html$/.test(p)&&cats.includes(p.split('/')[1])
function pic(s){
 const p=clean(s)
 if(/^https:\/\/(?:qcfinder\.eu\/p\/|r2\.qcitems\.com\/finds\/\d+\/)[\w-]+\.(?:webp|jpg|png|jpeg)$/i.test(p))return '/cdn?src='+encodeURIComponent(p)
 if(/^\/(media\/products|uploads\/allimg)\/[\w./-]+(\?v=\d+)?$/.test(p))return p
 if(/^https:\/\/[\w.-]+\.geilicdn\.com\/[\w./?&=%+-]+$/.test(p))return '/cdn?src='+encodeURIComponent(p)
 return ''
}
function parse(h,detail){
 if(detail){
 const part=h.split('class="product-actions"')[0]
 const photos=[...new Set([...part.matchAll(/<img [^>]*?src="([^"]+)"/g)].map(m=>pic(m[1])).filter(Boolean))]
 const id=h.match(/weidian\.com\/item\.html\?itemID=(\d+)/i)?.[1]
 const agents=[]
 for(const m of h.matchAll(/<a href="(https:[^"]+)"[^>]+class="platform-option">.*?<span>([^<]+)<\/span>/g)){
 const url=clean(m[1]);if(id&&url.includes(id)&&!url.includes('pandabuy.com'))agents.push([m[2],url])
 }
 const qc=[...new Set([...h.matchAll(/<img [^>]*(?:class="qc-photo"|alt="QC photo[^"]*")[^>]*>/gi)].map(m=>pic(m[0].match(/src="([^"]+)"/)?.[1])).filter(Boolean))]
 const availability=part.match(/itemprop="availability"\s+href="https:\/\/schema\.org\/(InStock|OutOfStock)"/)?.[1]
 return {photos,id,agents,qc,availability,title:clean(part.match(/<h1[^>]*>([^<]+)/)?.[1]),price:part.match(/itemprop="price" content="([\d.]+)"/)?.[1]}
 }
 const items=[]
 for(const m of h.matchAll(/href="(\/[\w-]+\/\d+\.html)" class="product-image"><img src="([^"]+)" alt="([^"]*)"[\s\S]*?class="product-price"[^>]*>([.\d]+)/g))items.push({path:m[1],photo:pic(m[2]),title:clean(m[3]),price:m[4]})
 return {items,total:Number(h.match(/results-summary">([\d,]+)/)?.[1].replaceAll(',','')??items.length)}
}
const cached=(url,ttl=300,timeout=10000)=>fetch(url,{signal:AbortSignal.timeout(timeout),cf:{cacheEverything:true,cacheTtl:ttl}})
async function item(p){
 if(!valid(p))throw Error()
 let r=await cached(origin+p),h=await r.text()
 if(r.status===404||r.status===410)throw new Error('gone')
 if(!r.ok||!h.includes('gallery-track'))throw Error()
 return parse(h,true)
}
function variants(model,id){
 if(String(model?.item_info?.item_id)!==id)throw Error()
 let a=model.sku_properties||{}
 let groups=(a.attr_list||[]).map(g=>({name:g.attr_title,values:g.attr_values.map(v=>({id:String(v.attr_id),name:String(v.attr_value),img:pic(v.img)}))}))
 const skus=Object.values(a.sku||{}).filter(s=>/^\d+$/.test(s.id)).map(s=>[String(s.id),String(s.attr_ids).split('-')])
 return {groups,skus}
}
async function seller(id){
 if(!/^\d{6,15}$/.test(id))return {}
 try{
 const r=await cached('https://thor.weidian.com/detail/getItemInfo/1.0?param='+encodeURIComponent(JSON.stringify({vitemId:id,from:'h5'})),1800,5500)
 if(r.ok)return variants((await r.json()).result.default_model,id)
 if(r.status===429)return {}
 }catch{}
 try{
 let h=await (await cached('https://weidian.com/item.html?itemID='+id,1800,7500)).text()
 return variants(JSON.parse(clean(h.match(/<script\b[^>]*id="__rocker-render-inject__"[^>]*data-obj="([^"]+)"/)?.[1])).result.default_model,id)
 }catch{return {}}
}
const json=(v,age=120)=>Response.json(v,{headers:{'Cache-Control':'public,max-age='+age}})
const reply=(body,type='text/html; charset=utf-8',age=30)=>new Response(body,{headers:{'Content-Type':type,'Cache-Control':'public,max-age='+age}})
function article(g){
 return '<article><h1>'+safe(g.title)+'</h1>'+g.body.map(s=>s.startsWith('## ')?'<h2>'+safe(s.slice(3))+'</h2>':'<p>'+safe(s)+'</p>').join('')+'</article>'
}
async function serveIndex(parts){
 let state='unavailable'
 try{
  const delta=await cached('https://raw.githubusercontent.com/hehaize88-code/hehaize/main/uidbuyspread-store/auto49.bin',300,6500)
  if(delta.ok){
   const bytes=new Uint8Array(await delta.arrayBuffer())
   if(bytes.length%32===0&&bytes.length<=32*65535){
    for(let i=2;i<bytes.length;i+=32)if(bytes[i]<129||bytes[i]>=128+cats.length)throw Error('invalid category')
    parts.push(bytes)
    state=String(bytes.length/32)
   }
  }
 }catch{}
 const body=new Blob(parts)
 return new Response(body,{headers:{'Content-Type':'application/octet-stream','Cache-Control':state==='unavailable'?'no-store':'public,max-age=300','X-Image-Features':String(body.size/32),'X-Synced-Covers':state}})
}
export default {async fetch(req,env){
const u=new URL(req.url),q=u.searchParams,path=u.pathname
const base='https://uidbuyspread.store'
if(u.hostname==='www.uidbuyspread.store'||u.protocol==='http:')return Response.redirect(base+path+u.search,308)
if(path==='/visual'&&env?.ASSETS){
 const core=await env.ASSETS.fetch(req)
 if(!core.ok)return core
 return serveIndex([await core.arrayBuffer()])
}
if(path==='/robots.txt')return reply('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n','text/plain; charset=utf-8',600)
if(path==='/sitemap.xml'){
 let catalog=paths
 try{
 const response=await cached(origin+'/sitemap.xml',1800,3500)
 if(response.ok){
 const xml=await response.text()
 const fresh=[...new Set([...xml.matchAll(/<loc>https:\/\/cnbuycha\.com(\/[\w-]+\/\d+\.html)<\/loc>/g)].map(m=>m[1]).filter(valid))]
 if(xml.includes('</urlset>')&&fresh.length>=paths.length*.95&&fresh.length<49000)catalog=fresh
 }
 }catch{}
 const urls=['/','/spreadsheet','/categories','/image-search','/guides','/faq',...guides.map(g=>'/guides/'+g.slug),...catalog]
 return reply('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(p=>'<url><loc>'+base+p+'</loc></url>').join('\n')+'</urlset>','application/xml; charset=utf-8',1800)
}
try{
 if(path==='/api'){
 const p=q.get('item'),cat=cats[+q.get('c')]||cats[0]
 if(p)return json(await item(p))
 let url=new URL('/'+cat+'/',origin)
 if(+q.get('page')>1)url.searchParams.set('page',String(Math.min(500,Math.floor(+q.get('page')))))
 if(q.get('q'))url.searchParams.set('q',q.get('q').trim().slice(0,100))
 if(['click','price'].includes(q.get('sort')))url.searchParams.set('sort',q.get('sort'))
 for(let attempt=0;attempt<2;attempt++){
 try{
 const r=await cached(url,300,7500),h=await r.text()
 if(r.ok&&h.includes('results-summary'))return json(parse(h))
 if(r.status>=400&&r.status<500)break
 }catch{}
 if(!attempt)await new Promise(resolve=>setTimeout(resolve,350))
 }
 throw Error()
 }
 if(path==='/options'){let p=q.get('item'),d=await item(p);return json(await seller(d.id),600)}
 if(path==='/rates'){
 try{let r=await (await cached('https://open.er-api.com/v6/latest/USD',14400,4500)).json();if(r.rates?.CNY)return json(r,3600)}catch{}
 return json(rates)
 }
 if(path==='/cdn'||pic(path)){
 let url=path==='/cdn'?q.get('src'):origin+path+(u.search==='?v=2'?'?v=2':'')
 if(path==='/cdn'&&!pic(url).startsWith('/cdn?'))throw Error()
 let r=await cached(url,86400,15000)
 if(!r.ok&&path==='/cdn'&&url.includes('?'))r=await cached(url.split('?')[0],86400)
 if(!r.ok||!/^image\/(?:png|jpe?g|webp|gif|avif|bmp)/i.test(r.headers.get('content-type')))throw Error()
 return reply(r.body,r.headers.get('content-type'),86400)
 }
 
 if(path==='/app.js'||path==='/uid49-search.js')return reply(client,'text/javascript; charset=utf-8',60)
 if(path==='/texts'||path==='/labels49')return json(trans[q.get('lang')]||trans.en,300)
 if(path==='/article'){
 let g=guides.find(v=>v.slug===q.get('slug')),lang=q.get('lang')
 if(!g||!Object.hasOwn(trans,lang))throw Error()
 const i=guides.indexOf(g)
 return json({title:trans[lang][105+i],body:translated[lang]?.[i]||g.body},86400)
 }
 const artId=path.match(/^\/art\/(10|[0-9])\.webp$/)
 if(artId)return reply(decodeIndex(art[+artId[1]]),'image/webp',86400)
 if(path==='/favicon.png'||path==='/logo.webp')return reply(Uint8Array.from(atob(path==='/logo.webp'?logo:favicon),x=>x.charCodeAt(0)),path==='/logo.webp'?'image/webp':'image/png',86400)
 let g=guides.find(v=>path==='/guides/'+v.slug)
 if(!g&&!['/','/spreadsheet','/faq','/guides','/image-search','/saved','/categories'].includes(path)&&!valid(path))return new Response('404',{status:404})
 let text=g?article(g):path==='/faq'?trans.en.slice(55,105).map((x,i)=>i%2?'<p>'+safe(x)+'</p>':'<h2>'+safe(x)+'</h2>').join(''):''
 const guideList='<div class="wrap block">'+guides.map(v=>'<p><a href="/guides/'+v.slug+'">'+safe(v.title)+'</a></p>').join('')+'</div>'
 const faq=Array.from({length:25},(_,i)=>({'@type':'Question',name:trans.en[55+i*2],acceptedAnswer:{'@type':'Answer',text:trans.en[56+i*2]}}))
 let meta=/** @type {Record<string, any> | null} */ (g?{'@type':'Article',headline:g.title,description:g.body[0],inLanguage:'en',author:{'@type':'Organization',name:'UIDBuy Spreadsheet'}}:path==='/faq'?{'@type':'FAQPage',mainEntity:faq}:path==='/'?{'@type':'WebSite',name:'UIDBuy Spreadsheet',url:u.origin}:null)
 let description=g?g.body[0].split('. ').slice(0,2).join('. '):path==='/guides'?'Read independent guides to UIDBuy image search, Weidian styles, size charts, warehouse checks and shipping.':path==='/faq'?'Answers to 25 questions about UIDBuy links, spreadsheet prices, product options and shipping.':'Browse UIDBuy product links, compare Weidian options and explore independent guides to warehouse checks and shipping.'
 let headline=g?g.title+' | ':({'/guides':'Shopping guides | ','/faq':'FAQ | ','/categories':'Categories | ','/image-search':'Image search | ','/saved':'Saved | '})[path]||''
 if(path==='/guides')text=guideList
 if(path==='/'){
 description='Search the UIDBuy spreadsheet by item, brand or photo. Browse new finds, compare prices, check QC photos and convert Weidian links.'
 text='<div class="wrap block"><h1>UIDBuy Spreadsheet</h1><a href="/spreadsheet">Browse the spreadsheet</a> · <a href="/image-search">Image search</a><p>'+description+'</p><nav>'+['Shoes','Hoodies','T-shirts','Jackets','Pants & shorts','Headwear','Accessories'].map((label,i)=>'<a href="/spreadsheet?c='+(i+1)+'">'+label+'</a>').join(' · ')+'</nav></div>'+guideList
 }
 const section=Number(q.get('c')),isCat=path==='/spreadsheet'&&cats[section]&&section>0&&!q.get('q')
 const canonical=base+path+(isCat?'?c='+section:'')
 if(isCat){
 const label=cats[section].replaceAll('-',' ').replace(/\b\w/g,c=>c.toUpperCase())
 headline=label+' | ';description='Browse '+label+' on the UIDBuy spreadsheet. View listing photos, compare prices and check available options.'
 text='<h1>UIDBuy '+label+'</h1><p>'+description+'</p><a href="/spreadsheet">All products</a>'
 }
 if((path==='/'||path==='/spreadsheet')&&!q.get('q')&&!q.get('page')&&!q.get('sort')){
  try{
   const listings=await cached(origin+'/'+(isCat?cats[section]:cats[0])+'/',300,1800)
   if(listings.ok){
    const entries=parse(await listings.text()).items.filter(x=>valid(x.path)).slice(0,path==='/'?10:60)
    if(entries.length)text+='<section class="wrap block"><h2>Latest finds</h2><ul>'+entries.map(x=>'<li><a href="'+x.path+'">'+safe(x.title)+'</a> · USD '+safe(x.price)+'</li>').join('')+'</ul></section>'
   }
  }catch{}
 }
 if(valid(path)){
 
 const d=await item(path)
 if(!d.title)throw Error()
 headline=d.title+' | '
 description='Compare '+d.title+' photos and Weidian options, then open the listing on UIDBuy.'
 text='<h1>'+safe(d.title)+'</h1>'+(d.price?'<p>USD '+safe(d.price)+(d.availability==='InStock'?' · In stock':d.availability==='OutOfStock'?' · Out of stock':'')+'</p>':'')+'<p>'+safe(description)+'</p><a href="/spreadsheet">Spreadsheet</a>'
 meta={'@type':'Product',name:d.title,description,url:base+path,image:d.photos.map(x=>base+x),...(d.id?{sku:d.id}:{}),...(d.price?{offers:{'@type':'Offer',price:d.price,priceCurrency:'USD',url:base+path,...(d.availability?{availability:'https://schema.org/'+d.availability}:{})}}:{})}
 }
 return reply((path==='/'?PAGE.replace('<title>UIDBuy Spreadsheet</title>','<title>UIDBuy Spreadsheet | Search Finds, Prices &amp; QC Photos</title>'):PAGE).replace('</head>','<link rel="canonical" href="'+canonical+'">'+(path==='/saved'?'<meta name="robots" content="noindex">':'')+'</head>').replace('</head>',path==='/'?'<link rel="preload" as="image" href="/art/6.webp"></head>':'</head>').replace('<!--BODY-->',()=>text).replace('<title>UIDBuy Spreadsheet','<title>'+safe(headline)+'UIDBuy Spreadsheet').replace(/<meta name="description"[^>]+>/,()=>'<meta name="description" content="'+safe(description)+'">'+(meta?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...meta}).replaceAll('<','\\u003c')+'</script>':'')))
}catch(e){return Response.json({error:true},{status:e.message==='gone'?404:503})}
}}

function decodeIndex(binaryData){
 const b=atob(binaryData),out=new Uint8Array(b.length)
 for(let i=0;i<b.length;i++)out[i]=b.charCodeAt(i)
 return out
}
