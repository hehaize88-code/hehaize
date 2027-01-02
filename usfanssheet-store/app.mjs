import {catalog,detail} from './source.mjs'
import {languages,copy,localName,sourceQuery} from './i18n.mjs'
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const menuLanguages='en de fr es it nl pt pl ro sv zh-CN da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const shippingLabel={en:'Shipping',de:'Versand',fr:'Livraison',es:'Envío',it:'Spedizioni',nl:'Verzending',pt:'Envio',pl:'Wysyłka',ro:'Livrare',sv:'Frakt','zh-CN':'国际运费',da:'Fragt',fi:'Toimitus',el:'Αποστολή',cs:'Doprava',hu:'Szállítás',bg:'Доставка',sk:'Doprava',hr:'Dostava',ja:'国際送料',ko:'배송',vi:'Vận chuyển',th:'การจัดส่ง',id:'Pengiriman'};
const register='https://www.usfans.com/register'
const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'
function bindLanguagePicker(){
 const targeted=document.getElementById(location.hash.slice(1));
 if(targeted?.tagName==='DETAILS')targeted.open=true;
 window.addEventListener('hashchange',()=>{const el=document.getElementById(location.hash.slice(1));if(el?.tagName==='DETAILS')el.open=true});
 const picker=document.querySelector('.locale-picker')
 const summary=picker.querySelector('summary')
 document.addEventListener('pointerdown',event=>{if(picker.open&&!picker.contains(event.target))picker.open=false})
 picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;summary.focus()}})
}
function brandResponse(data,type) {
 const bytes=Uint8Array.from(atob(data),v=>v.charCodeAt(0));
 return new Response(bytes,{headers:{'content-type':type,'cache-control':'public, max-age=86400'}});
}
function catalogQuery(query,lang) {
 try {
  const url=new URL(query);
  if(['weidian.com','www.weidian.com'].includes(url.hostname)&&/^\d+$/.test(url.searchParams.get('itemID')||''))return url.searchParams.get('itemID');
  if(['www.usfans.com','usfans.com'].includes(url.hostname))return url.pathname.match(/^\/product\/\d+\/(\d+)\/?$/)?.[1]||query;
 } catch {}
 return sourceQuery(query,lang);
}
async function render(request){
 const url=new URL(request.url), parts=url.pathname.split('/').filter(Boolean)
 const primary='https://usfanssheet.store'
 if(url.origin!==primary)return Response.redirect(primary+url.pathname+url.search,308)
 if(url.pathname==='/finder-client.js'||url.pathname==='/finder.css'){
  const js=url.pathname.endsWith('.js');return new Response(js?finderClient:finderCSS,{headers:{'content-type':js?'text/javascript; charset=utf-8':'text/css; charset=utf-8','cache-control':'public,max-age=120'}})
 }
 if(url.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html')
 if(url.pathname==='/BingSiteAuth.xml')return new Response('<users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>',{headers:{'content-type':'application/xml'}})
 if(url.pathname==='/sitemap.xml'||parts[0]==='sitemaps')return sitemapResponse(url,primary)
 if(url.pathname==='/favicon.ico'||url.pathname==='/favicon.png')return brandResponse(brandIcon,'image/png')
 if(url.pathname==='/brand/usfans.webp')return brandResponse(brandLogo,'image/webp')
 if(url.pathname==='/exchange-rates.json')return ratesResponse()
 if(url.pathname==='/')return Response.redirect(primary+'/en/'+url.search,308)
 if(url.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: https://usfanssheet.store/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}})
 const lang=Object.hasOwn(languages,parts[0])?parts[0]:'en', t=copy[lang]
 if(parts[1]==='image-search'&&parts[2]==='similar'&&parts.length===3)return similar(url,lang);
 const route=parts[1]||'home',base='/'+lang+'/', q=(url.searchParams.get('q')||'').slice(0,120),cat=url.searchParams.get('cat')||'',page=Math.max(1,Math.min(10000,parseInt(url.searchParams.get('page'))||1))
 const path=(v={})=>{let p=new URLSearchParams();for(const [k,a] of Object.entries(v))if(a)p.set(k,a);return base+'spreadsheet/'+(p.size?'?'+p:'')}
 const link=v=>escape(path(v)),idlink=id=>base+'product/'+encodeURIComponent(id)+'/'
 const localizedPath=k=>{
  const next=new URLSearchParams(url.search)
  if(q && !q.includes('://'))next.set('q',localName(sourceQuery(q,lang),k))
  const suffix=next.toString()
  return '/'+k+'/'+parts.slice(1).join('/')+(parts.length>1?'/':'')+(suffix?'?'+suffix:'')
 }
 const languageLinks=menuLanguages.map(code=>'<a lang="'+code+'" hreflang="'+code+'" href="'+escape(localizedPath(code))+'"'+(code===lang?' aria-current="true"':'')+'>'+escape(languages[code])+'</a>').join('')
 const langNav='<details class="locale-picker"><summary aria-label="'+escape(t.language+' · '+languages[lang])+'"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>'+escape(languages[lang])+'</span></summary><div class="locale-list">'+languageLinks+'</div></details>'
 const image=(src,name,lazy=true)=>src?'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' referrerpolicy="no-referrer" src="'+escape(src)+'" alt="'+escape(name)+'">':''
 const camera='<a class="camera" href="'+base+'image-search/" aria-label="'+escape(t.imgSearch)+'" title="'+escape(t.imgSearch)+'"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a>'
 const search='<form class="search" action="'+base+'spreadsheet/">'+icon+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(t.placeholder)+'" value="'+escape(q)+'">'+camera+'<button>'+escape(t.search)+'</button></form>'
 let title=t.hero,body,status=200,description=t.intro
 try{
 if(!Object.hasOwn(languages,parts[0])||parts.length>(['product','articles'].includes(route)?3:2)||parts[1]==='home'){status=404;body='<h1>404</h1>'}
 else if(route==='product'&&/^[a-z-]+~\d+$/.test(parts[2])){
 const d=await detail(parts[2]);if(!d)throw Error('missing')
 const optionNames=[...(d.media.styles||[]).map(v=>v.name),...(d.seller.groups||[]).flatMap(g=>[g.name,...g.values.map(v=>v.name)])].filter(Boolean)
 const [labels,optionLabels]=await Promise.all([pageNames([d.name],lang),pageNames(optionNames,lang,'option')])
 title=labels.get(d.name);description=title+' · '+t.productId+' '+d.marketplaceId
 body=productView(d,{t,lang,image,escape,localName:()=>title,optionLabel:n=>optionLabels.get(n)||localOption(n,lang),link,matched:url.searchParams.get('photo'),price:n=>priceTag(n,lang)})+structured({'@context':'https://schema.org','@type':'Product',name:title,sku:d.marketplaceId,image:d.images,url:primary+base+'product/'+parts[2]+'/',...(d.price&&d.buy?{offers:{'@type':'Offer',price:d.price,priceCurrency:'USD',url:d.buy}}:{})})
 }else if(route==='image-search'){title=t.imgSearch;body=await visualView({lang,t,escape,base})
 }else if(route==='faq'||route==='articles'){
 const result=await editorialPage({route,slug:parts[2],lang,t,base,escape,origin:primary});title=result.title;description=result.description||title;body=result.body
 }else if(['home','spreadsheet','categories'].includes(route)){
 const d=await catalog({page,cat,count:route!=='home',q:catalogQuery(q,lang)}),items=d.items,labels=await pageNames(items.map(p=>p.name),lang),name=p=>labels.get(p.name)
 const chips='<div class="chips"><a class="'+(!cat?'active':'')+'" href="'+link()+'">'+t.all+'</a>'+d.categories.filter(c=>!['all','allproducts'].includes(String(c.id).toLowerCase())).map(c=>'<a class="'+(cat===String(c.id)?'active':'')+'" href="'+link({cat:c.id})+'">'+escape(localName(c.name,lang))+'</a>').join('')+'</div>'
 const cards=(list)=>'<div class="cards">'+list.map(p=>'<a class="card" href="'+idlink(p.id)+'"><div class="photo">'+image(p.image,name(p))+'</div><h3>'+escape(name(p))+'</h3>'+(p.price?'<span class="cost">'+t.price+' · '+priceTag(p.price,lang)+'</span>':'')+'</a>').join('')+'</div>'
 if(route==='home'){
 if(lang==='en'){title='USFans Spreadsheet – Product Finds, Prices & QC Photos';description='Search USFans finds by brand, photo or Weidian link. Browse shoes and clothing, compare listed prices and check available QC photos before ordering.'}
 const first=items.filter(p=>p.image).slice(0,3)
 const reads=await editorialCards({t,lang,base,escape})
 const shortcuts='<div class="shortcuts"><a href="'+base+'articles/using-the-usfans-spreadsheet/">'+escape(t.guides)+'</a><a href="'+base+'articles/reading-usfans-qc-photos/">'+escape(t.qc)+'</a><a href="'+base+'articles/shipping-estimate/">'+escape(shippingLabel[lang])+'</a></div>'
 body='<section class="discovery"><div class="discovertext"><h1>'+escape(t.hero).replace(/^USFans\s+/, '<span class="hero-brand">USFans</span> ')+'</h1><p>'+escape(t.intro)+'</p>'+search+'<a class="underlink" href="'+link()+'">'+escape(t.browse)+'</a>'+shortcuts+'</div><div class="fresh"><div class="sectionhead"><h2>'+escape(t.latest)+'</h2></div>'+cards(first)+'</div></section><section class="shelves"><div class="sectionhead"><h2>'+escape(t.categories)+'</h2><a href="'+base+'categories/">'+escape(t.all)+'</a></div>'+chips+cards(items.filter(p=>!first.includes(p)).slice(0,4))+'</section>'+reads+structured({'@context':'https://schema.org','@type':'WebSite',name:'USFans Finds',url:primary+base,inLanguage:lang,potentialAction:{'@type':'SearchAction',target:primary+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}})
 }else{
 title=route==='categories'?t.categories:t.sheet
 body='<section class="listing"><h1>'+title+'</h1><p>'+escape(t.all)+' · '+new Intl.NumberFormat(lang).format(d.total)+'</p>'+search+(route==='categories'?chips:'<details class="catmenu"><summary>'+t.categories+'</summary>'+chips+'</details>')+(items.length?cards(items):'<p class="notice">'+t.empty+'</p>')+'<div class="pager">'+(page>1?'<a href="'+link({cat,q,page:page-1})+'">'+t.prev+'</a>':'')+'<span>'+t.page+' '+page+' / '+d.pages+'</span><form action="'+base+'spreadsheet/">'+(cat?'<input type="hidden" name="cat" value="'+escape(cat)+'">':'')+(q?'<input type="hidden" name="q" value="'+escape(q)+'">':'')+'<input aria-label="'+t.page+'" type="number" name="page" min="1" max="'+d.pages+'" value="'+page+'"><button aria-label="'+t.page+'">↵</button></form>'+(page<d.pages?'<a href="'+link({cat,q,page:page+1})+'">'+t.next+'</a>':'')+'</div></section>'
 }
 }else{status=404;body='<section class="notice"><h1>404</h1><a href="'+base+'">'+t.home+'</a></section>'}
 }catch(e){console.error('catalog response:',String(e).slice(0,150));status=e.message==='missing'?404:503;body='<section class="notice"><h1>'+t.error+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a></section>'}
 const canonical=new URL(url);canonical.searchParams.delete('options');canonical.searchParams.delete('photo');
 const embedded=route==='image-search'&&url.searchParams.get('panel')==='1'
 const panel=embedded?'':finderView(lang,escape(t.categories),base)
 const panelHead=embedded?'<base target="_top"><style>body>header,body>footer,#photo-search>h1,#photo-search>p:first-of-type,#photo-search>.upload{display:none}body main.wrap{margin:0;padding:8px;width:100%}</style>':'<link rel="stylesheet" href="/finder.css">'
 const html='<!doctype html><html lang="'+lang+'"><head><script async src="https://www.googletagmanager.com/gtag/js?id=G-B2N1VRYXT8"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-B2N1VRYXT8");</script><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta charset="utf-8"><meta name="description" content="'+escape(description)+'"><link rel="icon" href="/favicon.png"><meta name="viewport" content="width=device-width,initial-scale=1">'+(status===200?'<link rel="canonical" href="'+escape(canonical.href)+'">':'<meta name="robots" content="noindex">')+Object.keys(languages).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+escape(primary+localizedPath(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+escape(primary+localizedPath('en'))+'"><title>'+escape(title)+' | USFans</title><style>'+css+'</style>'+panelHead+'</head><body><header><div class="wrap"><a class="brand" href="'+base+'">'+'<img class="brand-icon" src="/brand/usfans.webp" alt="USFans">'+'</a><nav><a href="'+base+'">'+t.home+'</a><a href="'+link()+'">'+t.sheet+'</a><a href="'+base+'categories/">'+t.categories+'</a><a href="'+base+'image-search/">'+t.imgSearch+'</a><a href="'+base+'articles/">'+t.articles+'</a><a href="'+base+'faq/">'+t.faq+'</a></nav><div class="actions"><button type="button" class="finder-launch" data-finder aria-label="'+escape(t.search)+'">'+drawIcon(12)+'</button>'+langNav+'<select class="language currency" id="currency" aria-label="'+escape(t.currency)+'">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select><a class="btn" href="'+register+'">'+t.register+'</a></div></div></header><main class="wrap">'+body+'</main><footer class="wrap foot"><strong>'+escape(t.hero)+'</strong><a href="'+base+'faq/">'+t.faq+'</a><a href="https://www.exchangerate-api.com/" rel="external">ExchangeRate-API · <span data-rate-date></span></a></footer><script type="application/json" id="rate-seed">'+JSON.stringify(seed)+'</script><script>('+bindLanguagePicker.toString()+')();('+moneyScript.toString()+')()</script>'+panel+'</body></html>'
 return new Response(html,{status,headers:{'x-robots-tag':status===200&&!url.search?'index, follow':'noindex, follow','content-type':'text/html; charset=utf-8','cache-control':status===200?'public, max-age=60, s-maxage=300':'no-store'}})
}
export default {fetch:render}
