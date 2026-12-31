import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
import {css} from './style.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const register='https://www.lovegobuy.com/login/signup'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'

async function render(request){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 const primary='https://lovegobuyfinds.site'
 if(url.origin!==primary)return Response.redirect(primary+(url.pathname==='/'?'/en/':url.pathname)+url.search,308)
 if(url.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html; charset=utf-8'}})
 if(url.pathname==='/brand/logo.png'||url.pathname==='/favicon.ico'){
  const logo=url.pathname==='/brand/logo.png', name=logo?'logo.png':'favicon.ico'
  const official='https://www.lovegobuy.com/'+(logo?'img/logo8.png':'favicon.ico')
  const headers={'cache-control':'public,max-age=86400','content-type':'image/png'}
  try{
    const r=await fetch(official,{signal:AbortSignal.timeout(2200),cf:{cacheEverything:true,cacheTtl:86400}})
    if(r.ok&&r.headers.get('content-type')?.startsWith('image/'))return new Response(r.body,{headers:{...headers,'content-type':r.headers.get('content-type')}})
  }catch{}
  return new Response(Uint8Array.from(atob(brandAssets[name]),c=>c.charCodeAt(0)),{headers})
 }
 if(url.pathname==='/exchange-rates.json')return ratesResponse()

 if(url.pathname==='/')return Response.redirect(primary+'/en/'+url.search,308)
 if(url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /visual-api/\nSitemap: '+primary+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})
 const xml=(tag,rows)=>new Response('<?xml version="1.0" encoding="UTF-8"?><'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+rows+'</'+tag+'>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=300'}})
 const shard=url.pathname.match(/^\/sitemap-products-([1-9]\d{0,4})\.xml$/)
 const langs=Object.keys(languages)
 if(url.pathname==='/sitemap.xml'||shard){
  try{
   const {titles}=await latestRelease()
   const ids=Object.keys(titles).map(idFor).sort((a,b)=>Number(a.split('~')[1])-Number(b.split('~')[1]))
   const limit=1800,count=Math.ceil(ids.length/limit)
   if(!shard)return xml('sitemapindex',['pages','field-notes',...Array.from({length:count},(_,i)=>'products-'+(i+1))].map(k=>'<sitemap><loc>'+primary+'/sitemap-'+k+'.xml</loc></sitemap>').join(''))
   const n=Number(shard[1])
   if(n>count)return new Response('Retired sitemap',{status:410})
   return xml('urlset',ids.slice((n-1)*limit,n*limit).map(id=>langs.map(k=>'<url><loc>'+primary+'/'+k+'/product/'+encodeURIComponent(id)+'/</loc></url>').join('')).join(''))
  }catch{return new Response('Catalog temporarily unavailable',{status:503,headers:{'Retry-After':'300'}})}
 }
 const map=url.pathname.match(/^\/sitemap-([a-zA-Z-]+)\.xml$/)
 if(map&&(map[1]==='pages'||Object.hasOwn(languages,map[1]))){
  const pages=['','spreadsheet/','categories/','image-search/','faq/','articles/',...families.map(c=>'spreadsheet/?cat='+c),...guides.map(g=>'articles/'+g.slug+'/')]
  return xml('urlset',(map[1]==='pages'?langs:[map[1]]).flatMap(k=>pages.map(path=>'<url><loc>'+primary+'/'+k+'/'+path+'</loc></url>')).join(''))
 }
 if(url.pathname.startsWith('/visual-api/'))return visualApi(request)
 if(!Object.hasOwn(languages,parts[0])||parts.length>3||parts.length>2&&!['articles','product'].includes(parts[1]))return new Response('404',{status:404})
 if(!url.pathname.endsWith('/'))return Response.redirect(primary+url.pathname+'/'+url.search,308)
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 const route=parts[1]||'home',base='/'+lang+'/', q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 if(cat&&!/^[a-z0-9-]{1,48}$/.test(cat))return new Response('404',{status:404})
 if(route==='suggest'&&parts.length===2){
  const opts={headers:{'X-Robots-Tag':'noindex','Cache-Control':'public, max-age=90'}}
  if(q.trim().length<2)return Response.json([],opts)
  try{
   const rows=(await catalog({q:sourceQuery(q,lang)})).items.slice(0,4)
   const labels=await pageNames(rows.map(r=>r.name),lang)
   return Response.json(rows.map(r=>({id:r.id,name:displayTitle(r,labels.get(r.name),lang),image:r.image})),opts)
  }catch{return Response.json([],{status:503})}
 }
 const path=(v={})=>{let p=new URLSearchParams();for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  const next=new URLSearchParams(url.search)
  if(q)next.set('q',localName(sourceQuery(q,lang),k))
  const suffix=next.toString()
  return '/'+k+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const currencySelect=id=>'<select class="language currency" data-currency id="'+id+'" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(finderText[lang].split('|')[0])+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 const label=guideLabels[menuLanguages.indexOf(lang)]
 const articles=()=>journal({lang,base,t,route,slug:parts[2],label})
 let title=t.hero,body,status=200,description=""
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(['product','articles'].includes(route)?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}
 else if(route==='articles'||route==='faq'){
 const result=await articles();title=result.title;body=result.body;status=result.status||200
 }
 else if(route==='product'&&/^[a-zA-Z0-9-]+~\d{1,9}$/.test(parts[2])){
 const d=await detail(parts[2]);if(!d)throw Error('missing')
 const {m:release}=await latestRelease()
 const failed=release.unavailable?.[pathFor(d.id)]||{}
 const resolvePic=pic=>release.alternatives?.[pic]||(Object.hasOwn(failed,pic)?'':pic)
 for(const g of d.seller.groups)for(const v of g.values)v.image=resolvePic(v.image)
 for(const sku of d.seller.skus)sku.image=resolvePic(sku.image)
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=displayTitle(d,labels.get(d.name)||localName(d.name,lang),lang)
 body=productView(d,{t,lang,currencySelect,image,escape,localName:()=>title,optionLabel:n=>optionLabels.get(n)||localOption(n,lang),link,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})+schema({'@type':'Product',name:title,image:d.media.gallery,sku:d.marketplaceId||d.id,url:primary+url.pathname})
 }else if(route==='image-search'){title=t.imgSearch;body=visualView({lang,t,escape,base})
 }else if(['home','spreadsheet','categories','faq'].includes(route)){
 {
 const [d,j]=await Promise.all([catalog({page,cat,q:sourceQuery(q,lang)}),route==='home'?articles():null]),items=d.items,labels=await pageNames(items.map(p=>p.name),lang),name=p=>displayTitle(p,labels.get(p.name),lang)
 const categoryLabels=await pageNames(d.categories.map(c=>c.name),lang)
 const visibleCats=d.categories.filter(c=>families.includes(c.id))
 if(cat&&!visibleCats.some(c=>c.id===cat)&&!d.categories.some(c=>c.id===cat))status=404
 const categoryName=c=>categoryLabels.get(c.name)||localName(c.name,lang)
 const categoryGrid='<div class="home-cats"><a href="'+link()+'">'+drawIcon(8)+escape(t.all)+'</a>'+visibleCats.map(c=>'<a href="'+link({cat:c.id})+'">'+drawIcon([0,2,1,3,4,6,6,5,7,8,1][families.indexOf(c.id)])+escape(categoryName(c))+'</a>').join('')+'</div>'
 const listData=schema({'@type':'ItemList',itemListElement:items.slice(0,route==='home'?10:20).map((p,i)=>({'@type':'ListItem',position:i+1,url:primary+idlink(p.id),name:name(p)}))})
 const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(categoryLabels.get(c.name)||localName(c.name,lang))+'</a>').join('')+'</div>'
 const cards=(list)=>'<div class="cards">'+list.map((p,i)=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+image(p.image,name(p),i>=4)+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 const count=new Intl.NumberFormat(lang).format(d.total)
 if(lang==='en'){
 title='LoveGoBuy Finds & Spreadsheet'
 description='Browse '+count+' LoveGoBuy finds by category, search with a photo, check QC pictures and compare buying links for the same Weidian item.'
 }
 body='<section class="hero"><div class="herotext"><h1>'+escape(lang==='en'?'LoveGoBuy Finds':t.hero).replace('LoveGoBuy','<b>LoveGoBuy</b>')+'</h1><p>'+escape(lang==='en'?'Search '+count+' products by name or photo, check QC shots and compare buying links.':t.intro)+'</p>'+search+'<a class="explore" href="'+link()+'">'+escape(t.browse)+' →</a></div></section>'+categoryGrid+'<section><div class="sectionhead"><h2>'+escape(t.latest)+' <small class="catalog-count">'+count+' · '+t.all+'</small></h2><a href="'+link()+'">'+escape(t.browse)+' →</a></div>'+cards(items.slice(0,10))+'</section>'+j.body+listData
 }else{
 const family=visibleCats.find(c=>c.id===cat)
 title=(q||family?(q||categoryName(family))+' · ':'')+(route==='categories'?t.categories:t.sheet)+(page>1?' · '+t.page+' '+page:'')
 description=title+' · '+new Intl.NumberFormat(lang).format(d.total)+' '+t.all+' · '+items.slice(0,3).map(name).join(', ')
 if(page>d.pages&&!q)status=404
 body='<section class="listing"><h1>'+escape(title)+'</h1><p>'+escape(t.all)+' · '+new Intl.NumberFormat(lang).format(d.total)+'</p>'+search+(route==='categories'?categoryGrid:'<details class="catmenu"><summary>'+t.categories+'</summary>'+chips+'</details>')+'<div class="catalog-jump"><b>'+t.page+' '+page+' / '+d.pages+'</b>'+[...new Set([1,page-1,page+1,Math.ceil(d.pages/2),d.pages])].filter(n=>n>0&&n!==page&&n<=d.pages).sort((a,b)=>a-b).map(n=>'<a href="'+link({page:n,q,cat})+'">'+n+'</a>').join('')+'</div>'+(items.length?cards(items):'<p class="notice">'+t.empty+'</p>')+'<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+'</div></section>'+listData
 }}
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 if(route==='home')body+=schema({'@type':'WebSite',name:t.hero,url:primary+base,potentialAction:{'@type':'SearchAction',target:primary+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}})
 else if(status===200)body+=schema({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.home,item:primary+base},{'@type':'ListItem',position:2,name:title,item:primary+url.pathname}]})
 const canonicalQuery=route==='spreadsheet'?path({cat,page:page>1?page:null}).slice((base+'spreadsheet/').length):''
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><script async src="https://www.googletagmanager.com/gtag/js?id=G-2S32WFHH0N"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-2S32WFHH0N");</script><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><link rel="icon" href="/favicon.ico"><meta name="viewport" content="width=device-width,initial-scale=1">'+(status===200?'<link rel="canonical" href="'+escape(primary+url.pathname+canonicalQuery)+'">':'<meta name="robots" content="noindex">')+Object.keys(languages).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(primary+localizedPath(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(primary+localizedPath('en'))+'"><meta name="description" content="'+escape(description||title+' · '+t.intro)+'"><title>'+escape(title.includes('LoveGoBuy')?title:title+' | LoveGoBuy')+'</title><style>'+css+'</style></head><body><header><div class="wrap"><a class="brand" href="'+base+'"><img src="/brand/logo.png" alt="LoveGoBuy" width="150" height="28"></a><nav><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'articles/">'+label+'</a><a href="'+base+'faq/">'+t.faq+'</a></nav><div class="actions"><button type="button" class="fd-trigger" data-finder aria-label="'+escape(t.search)+'">'+icon+'</button>'+langNav+''+currencySelect('currency')+'<a class="btn" href="'+register+'">'+t.register+'</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'articles/">'+label+'</a><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer>'+finderView(lang,t,base,link,escape,route)+'<script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePickerSource+')();('+moneyScriptSource+')();</script></html>'
 return new Response(html,{status,headers:{'x-robots-tag':status===200&&!q?'index, follow':'noindex, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}

