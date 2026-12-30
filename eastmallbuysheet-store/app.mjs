import {production,base} from './production.mjs'
import {directoryFaq} from "./faq.js"
import {visualLabels} from "./visual.mjs"
import {catalogLabel,cleanTitle} from './terms.js'
import {locales,keys,words,catNames,catIds,info,esc,extraWords,cameraIcon,pagination,articleLabels,editorialView,structuredData} from './base.js'
import {shell} from './shell.js'
import {catalog,detail} from './catalog.mjs'
import {renderProductDetail} from './product.mjs'
import {translateNames,sourceCatalogQuery} from './translation.mjs'
import {fxRoute,fxPrice} from './brandfx.mjs'
import {imageSearchPage,visualResponse} from './visual.mjs'
import {dict} from './locales.mjs'
import {editorialContent} from './content.js'
const missing=()=>new Response('404',{status:404})
async function handle(request){
 const u=new URL(request.url),q=u.searchParams
 const special=await production(u);if(special)return special
 if(u.pathname.startsWith('/_visual/'))return visualResponse(request)
 const rate=await fxRoute(u.pathname);if(rate)return rate

 const [lang,route='',...rest]=u.pathname.split('/').filter(Boolean)
 if(!Object.hasOwn(locales,lang)||!['','categories','spreadsheet','faq','articles','product','guide','qc','shipping','image-search'].includes(route))return missing()
 if(rest.length&&!['articles','categories','product'].includes(route))return missing()
 const href=(tail='')=>'/'+lang+'/'+tail,path=esc([route,...rest].join('/'))
 const x=extraWords(lang),d=dict[lang],t={...Object.fromEntries(keys.map((k,i)=>[k,words[lang][i]])),catalog:catalogLabel(lang),articles:articleLabels[lang],imageSearch:d.imageSearch}
 const {articles}=editorialContent[lang],questions=editorialContent[lang].questions,all=[...directoryFaq(lang,d,t,x,visualLabels[lang]),...questions]
 const cat=id=>catNames[lang][catIds.indexOf(id)]||t.all
 const chipRow=active=>'<div class="chips">'+['',...catIds].map(id=>'<a class="chip '+(id===active?'active':'')+'" href="'+href(id?'categories/'+id:'spreadsheet')+'">'+esc(cat(id))+'</a>').join('')+'</div>'
 const search='<form class="search catalog-search" action="'+href('spreadsheet')+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" name="q" value="'+esc(q.get('q')||'')+'" aria-label="'+esc(t.search)+'" placeholder="'+esc(t.placeholder)+'"><a class="camera" href="'+href('image-search')+'" title="'+esc(d.imageSearch)+'" aria-label="'+esc(d.imageSearch)+'">'+cameraIcon+'</a><button class="btn">'+t.search+'</button></form>'
 const heading=(label,to,action)=>'<div class="section-head"><h2>'+esc(label)+'</h2>'+(to?'<a href="'+href(to)+'">'+esc(action)+' →</a>':'')+'</div>'
 const cards=items=>'<div class="grid">'+items.map(p=>'<article class="card"><a href="'+href('product'+p.path)+'"><span class="photo">'+(p.image?'<img referrerpolicy="no-referrer" src="'+esc(p.image)+'" alt="'+esc(p.name)+'" loading="lazy" width="400" height="400" onerror="this.remove()">':'')+'<span class="em-no-photo">'+esc(t.details)+' ↗</span></span><div class="cat">'+cat(p.path.split('/')[1])+'</div><h3>'+esc(p.name)+'</h3><div class="meta"><strong>'+fxPrice(p.price,lang)+'</strong><small>'+esc(t.details)+' ↗</small></div></a></article>').join('')+'</div>'
 const stories=list=>'<div class="stories">'+list.map((a,i)=>'<a href="'+href('articles/'+a.slug)+'"><small>'+t.articles+' / '+String(i+1).padStart(2,'0')+' ↗</small><h3>'+esc(a.title)+'</h3><p>'+esc(a.summary)+'</p></a>').join('')+'</div>'
 const faq=list=>'<div class="faq">'+list.map(([k,v])=>'<details><summary>'+esc(k)+'</summary><p>'+esc(v)+'</p></details>').join('')+'</div>'
 const steps='<div class="steps">'+[1,2,3].map(n=>'<div><b>0'+n+'</b><span><strong>'+t['step'+n]+'</strong><small>'+t['s'+n]+'</small></span></div>').join('')+'</div>'
 let title=d.headline,body='',description=''
 if(route==='articles'){
  if(rest.length>1||rest.length&&!articles.some(a=>a.slug===rest[0]))return missing()
  if(rest.length)({title,body,description}=editorialView(lang,rest[0],u.origin))
  else {title=t.articles;body='<section class="library"><h1>'+title+'</h1>'+stories(articles)+'</section>'}
 }else if(route==='faq'){
  title=t.faq

  body='<section class="info"><h1>'+title+'</h1>'+faq(all)+'</section>'+structuredData({'@context':'https://schema.org','@type':'FAQPage',mainEntity:all.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})
 }else if(['guide','shipping','qc'].includes(route)){
  title=t[route];const ids={guide:[2,5,7],shipping:[3,6,8],qc:[4,1,0]}[route]
  body='<section class="library"><h1>'+title+'</h1>'+(route==='guide'?steps:'')+stories(ids.map(i=>articles[i]))+faq(({guide:[10,0,1],shipping:[11,12,13],qc:[9,14,8]})[route].map(i=>questions[i]))+'</section>'
 }else if(route==='image-search'){title=d.imageSearch;body=imageSearchPage(lang)}
 else if(route==='product'){
  const key='/'+rest.join('/'),item=await detail(key)
  title=(await translateNames([cleanTitle(item.title,lang,d)],lang,{paths:[key],remote:true}))[0]
  description=title+' · '+t.note
  body=await renderProductDetail({detail:item,lang,title,backUrl:href('spreadsheet'),priceHtml:fxPrice(item.price,lang),allowSeller:true,translateTerms:n=>translateNames(n.map(a=>cleanTitle(a,lang,d)),lang,{remote:true}),match:q.get('match')||''})
  const productURL=base+href(path)
  const breadcrumb=[ [t.home,base+href()], [t.catalog,base+href('spreadsheet')], [cat(rest[0]),base+href('categories/'+rest[0])], [title,productURL] ]
  body+=structuredData({'@context':'https://schema.org','@graph':[
   {'@type':'Product',name:title,url:productURL,sku:String(item.id),image:item.images.filter(x=>!x.startsWith('https://qc-checker.com/')).slice(0,4)},
   {'@type':'BreadcrumbList',itemListElement:breadcrumb.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
  ]})
 }else{
  const category=route==='categories'?rest[0]||'':''
  if(category&&!catIds.includes(category)||rest.length>1)return missing()
  const page=route?Math.min(10000,Math.max(1,parseInt(q.get('page'))||1)):1
  const query=route?(q.get('q')||'').trim().slice(0,150):''
  const {items,total}=await catalog({category,page:Math.ceil(page/5),q:sourceCatalogQuery(query,lang)})
  const offset=((page-1)%5)*12,list=items.slice(offset,offset+12)
  if(page>1&&!list.length)return missing()
  const names=await translateNames(list.map(p=>cleanTitle(p.title,lang,d)),lang,{paths:list.map(p=>p.path),remote:true})
  list.forEach((p,i)=>p.name=names[i])
  const count=total.toLocaleString(lang)+' '+t.results
  if(route){
   title=category?cat(category):route==='categories'?t.categories:t.catalog
   description=[title,count,t.intro].join(' · ')
   if(page>1)title+=' · '+d.page+' '+page
   body='<div class="pagehead"><h1>'+esc(title)+'</h1><p>'+count+'</p></div><div class="catalog-layout"><details class="filters"><summary>'+t.categories+'</summary>'+chipRow(category)+'</details><section>'+search+(list.length?cards(list)+pagination(u,{total,page},x,t):'<p>'+t.empty+'</p>')+'</section></div><script>const mq=matchMedia("(min-width:760px)");const toggle=()=>document.querySelector(".filters").open=mq.matches;toggle();mq.addEventListener("change",toggle)</script>'
  }else{
   const english=lang==='en'
   title=english?'EastMallBuy Spreadsheet – Finds, QC Photos & Shipping':[t.catalog,t.qc,t.shipping].join(' · ')
   description=english?'Search '+count+' by brand, category or photo. Compare styles, check available QC photos and open the original Weidian listing or an EastMallBuy link.':count+' · '+t.intro+' '+t.qc+' · '+t.shipping
   const linked=list.slice(0,10)
   const schema=structuredData({'@context':'https://schema.org','@graph':[
    {'@type':'WebSite',name:'EastMallBuy Spreadsheet',url:base+href(),inLanguage:lang,potentialAction:{'@type':'SearchAction',target:base+href('spreadsheet?q={search_term_string}'),'query-input':'required name=search_term_string'}},
    {'@type':'ItemList',name:t.latest,itemListElement:linked.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,url:base+href('product'+item.path)}))}
   ]})
   body='<section class="portal"><a class="count" href="'+href('spreadsheet')+'"><i></i>'+count+' ↗</a><h1>EastMallBuy <em>'+t.catalog+'</em></h1><p>'+esc(english?'Find a style by name or photo. Compare prices, check available QC photos and open the listing on EastMallBuy.':t.intro)+'</p>'+search+'<div class="shortcuts">'+['guide','qc','shipping'].map(k=>'<a href="'+href(k)+'">'+t[k]+' ↗</a>').join('')+'</div></section><section class="latest">'+'<nav aria-label="'+esc(t.categories)+'">'+chipRow('')+'</nav>'+heading(t.latest,'spreadsheet',t.all)+cards(linked)+'<a class="btn more" href="'+href('spreadsheet')+'">'+t.browse+' →</a></section><section class="section">'+heading(t.guide,'guide',t.details)+steps+stories([2,4,3].map(i=>articles[i]))+'</section><section class="section" id="em-guides">'+heading(t.articles,'articles',t.details)+'<!--em-reading-->'+stories([0,1,5].map(i=>articles[i]))+'</section><section class="section">'+heading(t.faq,'faq',t.details)+faq(all.slice(0,5))+'</section>'+schema
  }
 }
 return new Response(shell({lang,t,u,body,title,description,href,path,route}),{headers:{'content-type':'text/html;charset=utf-8','cache-control':'public,max-age=60'}})
}
// Explicit www access for networks where TLS fails on the apex.
async function routeRequest(req){
 const u=new URL(req.url)
 if(u.origin!=='https://www.eastmallbuysheet.store'||!['GET','HEAD'].includes(req.method))return handle(req)
 const start=u.searchParams.get('direct')==='1'&&/^\/[a-z]{2}\/$/.test(u.pathname)
 const active=(req.headers.get('cookie')||'').split(';').some(v=>v.trim()==='__Host-embDirect=1')
 if(!start&&!active)return handle(req)
 u.searchParams.delete('direct')
 const target=new URL(base)
 target.pathname=u.pathname
 target.search=u.search
 const result=await handle(new Request(target.href,req))
 const headers=new Headers(result.headers)
 const location=headers.get('location')
 if(location?.startsWith(base+'/'))headers.set('location',u.origin+location.slice(base.length))
 headers.set('Cache-Control','private, no-store')
 headers.set('X-Robots-Tag','noindex, follow')
 if(start&&result.ok)headers.append('Set-Cookie','__Host-embDirect=1; Path=/; Secure; HttpOnly; SameSite=Lax')
 return new Response(result.body,{status:result.status,headers})
}
export default {async fetch(req){try{return await routeRequest(req)}catch(err){if(err.status===404)return missing();const d=dict[new URL(req.url).pathname.split('/')[1]]||dict.en;return new Response('<meta charset=utf-8><h2>EastMallBuy</h2><p>'+esc(d.unavailable)+'</p><a href="">'+esc(d.retry)+'</a>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8'}})}}}
