const origin='https://cnbuycha.com',agent='https://www.uidbuy.com'
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const clean=v=>v.replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"').trim()
async function read(path){
 const res=await fetch(origin+path,{cf:{cacheEverything:true,cacheTtl:180},signal:AbortSignal.timeout(11000)})
 if(!res.ok)throw Error(res.status)
 return res.text()
}
function list(raw){
 const total=raw.match(/content="Browse (\d+) China/)?.[1]
 if(!total)throw Error('source')
 const cats=Array.from(raw.matchAll(/class="filter-btn[^"]*" href="\/([\w-]+)\/[^"]*"><span class="btn-text">([^<]+)/g),m=>[m[1],m[2]]).filter(([k])=>k!='AllProducts')
 const items=Array.from(raw.matchAll(/href="\/([\w-]+\/\d+).html" class="product-image"><img src="((?:\/media\/|\/uploads\/|https:\/\/[\w.-]+\/)[^"]+)" alt="([^"]*)"[\s\S]*?class="product-price"[^>]*>([\d.]+)/g),m=>({key:m[1],img:clean(m[2]),name:clean(m[3]),price:m[4]}))
 return {total:+total,cats,items}
}
const icon=d=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const arrow=icon('M5 12h14m-6-6 6 6-6 6')
const paths=['M3 10v8h18q0-5-5-5L9 7Q7 12 3 10ZM3 16h17M13 11l-2 2','M8 6l2-4h4l2 4 5 3v10h-4v3H7v-3H3V9zM8 6l4 4 4-4m-9 7v6m10-6v6','M8 3q4 6 8 0l6 4-3 5-2-1v10H7V11l-2 1-3-5z','M9 3h6l1 3 5 3v11h-4v1H7v-1H3V9l5-3zM12 7v14M8 6l4 2 4-2M7 12v8m10-8v8','M6 3h12l2 18h-6l-2-11-2 11H4zM6 6h12','M3 14a9 9 0 1 1 18 0v2H3zM3 16q8 7 18 0M12 5q4 3 4 9','M5 8h14l2 13H3zM8 10V7a4 4 0 0 1 8 0v3','M5 6h14l2 13h-7l-2-5-2 5H3zM5 9h14','M4 3h16v15H4zM9 21h6M8 6h8','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10','M6 3h3q3 6 6 0h3q-2 6 2 8v10H4V11q4-2 2-8z']

const camera=icon('M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0')
const cash='USD EUR GBP CNY PLN CAD AUD JPY KRW HKD SGD CHF DKK SEK NOK CZK HUF RON BRL MXN NZD THB IDR VND INR PHP AED SAR TRY ZAR'.split(' ')
const editorial='Guides|Ratgeber|Guías|Guides|Guide|Poradniki|Guias|购物指南|Gidsen|Ghiduri|Guider|Guider|Oppaat|Οδηγοί|Průvodci|Útmutatók|Ръководства|Sprievodcovia|Vodiči|ガイド|가이드|Hướng dẫn|คู่มือ|Panduan'.split('|')
const text=(v,type='text/plain',age=3600)=>new Response(v,{headers:{'content-type':type+'; charset=utf-8','cache-control':'public,max-age='+age}})
const binary=v=>Uint8Array.from(atob(v),x=>x.charCodeAt(0))
const books=new Map()
async function libraryFor(l){
 if(!books.has(l)){
 const data=await new Response(new Response(binary(library[l])).body.pipeThrough(new DecompressionStream('gzip'))).json()
 if(books.size>=3)books.clear()
 books.set(l,data)
 }
 return books.get(l)
}
function detail(raw){
 const wid=raw.match(/weidian\.com\/item\.html\?itemID=(\d+)/)?.[1],name=clean(raw.match(/<h1[^>]*>([^<]+)/)?.[1]||''),price=raw.match(/itemprop="price" content="([\d.]+)/)?.[1]
 const photos=s=>[...new Set(Array.from(s.matchAll(/(?:data-)?src="((?:\/media\/|\/uploads\/|https:\/\/(?:[\w.-]+\.geilicdn\.com|qcfinder\.eu|r2\.qcitems\.com)\/)[^"]+)"/g),m=>new URL(clean(m[1]),origin).href))]
 const imgs=photos(raw.split('class="product-gallery"').at(-1).split('class="product-info"')[0])
 const qc=photos((raw.match(/<(?:section|div)[^>]*class="[^"]*qc[-_ ](?:photos?|images?|gallery)[^"]*"[^>]*>[\s\S]*?<\/section>/ig)||[]).join(''))
 if(!wid||!price||!imgs.length)throw Error('missing')
 const links=[]
 const hosts={litbuy:'LitBuy',usfans:'USFans',hoobuy:'Hoobuy',kakobuy:'Kakobuy',ootdbuy:'OOTDBuy',superbuy:'Superbuy',lovegobuy:'LoveGoBuy',joyagoo:'JoyaGoo',hipobuy:'HipoBuy',fishgoo:'Fishgoo',rizzitgo:'RizzitGO',cssbuy:'CSSBuy',sugargoo:'Sugargoo',oopbuy:'Oopbuy',acbuy:'ACBuy',gtbuy:'GTBuy',sinabuy:'SinaBuy'}
 for(const m of raw.matchAll(/href="(https:\/\/(?:www\.)?([a-z0-9]+)\.com\/[^"]+)"/g)){
 if(Object.hasOwn(hosts,m[2])&&m[1].includes(wid)&&!links.some(x=>x[0]===hosts[m[2]]))links.push([hosts[m[2]],clean(m[1])])
 }
 return {wid,name,price,imgs,qc,links}
}
let fx,expires=0
async function rates(){
 if(expires>Date.now())return fx
 try{
 const r=await fetch('https://open.er-api.com/v6/latest/USD',{signal:AbortSignal.timeout(3500),cf:{cacheEverything:true,cacheTtl:21600}})
 const j=await r.json()
 if(j.rates?.USD===1&&j.rates?.EUR>0){fx=j.rates;expires=Date.now()+21600000}
 }catch{}
 return fx||seed
}

const site='https://uidbuyspread.site'
function canonical(lang,args){return site+'/'+(lang==='en'&&!Object.keys(args).length?'':'?'+new URLSearchParams({lang,...args}))}
export default {async fetch(request){
 const u=new URL(request.url),a=u.searchParams,l=Object.hasOwn(copy,a.get('lang'))?a.get('lang'):'en',t=copy[l]
 if(u.origin!==site)return Response.redirect(site+u.pathname+u.search,308)
 const cat=/^[a-z-]{2,32}$/.test(a.get('cat')||'')?a.get('cat'):'',q=(a.get('q')||'').trim().slice(0,90),p=Math.min(500,Math.max(1,parseInt(a.get('p'))||1)),id=/^[a-z-]+\/\d+$/.test(a.get('item'))?a.get('item'):''

 const route=u.pathname,lang=l==='zh-CN'?'zh':l,guide=editorial[Object.keys(languages).indexOf(l)],view=a.get('view'),slug=a.get('article')
 if(route==='/logo.webp'||route==='/favicon.ico'||route==='/favicon.png')return new Response(binary(route==='/logo.webp'?logo:fav),{headers:{'content-type':route==='/logo.webp'?'image/webp':'image/png','Cache-Control':'public,max-age=86400'}})
 if(route==='/ui.js')return text(script,'application/javascript',60)
 if(route==='/visual.js')return text(searchJS,'application/javascript',60)
 if(route==='/vectors'){
 const r=await fetch('https://raw.githubusercontent.com/hehaize88-code/hehaize/main/uidbuyspread-site/fingerprints.json',{cf:{cacheEverything:true,cacheTtl:86400}})
 return r.ok?new Response(r.body,{headers:{'content-type':'application/json','cache-control':'public,max-age=86400'}}):new Response('Unavailable',{status:503})
 }
 if(route==='/rates')return text(JSON.stringify(await rates()),'application/json',3600)
 if(route==='/robots.txt')return text('User-agent: *\nAllow: /\nSitemap: https://uidbuyspread.site/sitemap.xml\n')
 if(route==='/googledec2538cb510c9a8.html')return text('google-site-verification: googledec2538cb510c9a8.html')
 if(route==='/sitemap.xml'){
 let keys=itemKeys
 try{
 const raw=await read('/sitemap.xml')
 const fresh=[...new Set(Array.from(raw.matchAll(/<loc>https:\/\/cnbuycha\.com\/([a-z-]+\/\d+)\.html<\/loc>/g),m=>m[1]))]
 if(fresh.length>itemKeys.length*0.8&&raw.trim().endsWith('</urlset>'))keys=fresh
 }catch{}
 const urls=[...Object.keys(languages).map(k=>canonical(k,{})),...['image','guides','faq'].map(view=>canonical('en',{view})),...slugs.map(article=>canonical('en',{article})),...Array.from({length:Math.ceil(keys.length/60)},(_,i)=>canonical('en',{p:i+1})),...Array.from(new Set(keys.map(k=>k.split('/')[0])),cat=>canonical('en',{cat})),...keys.map(item=>canonical('en',{item}))]
 return text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(x=>'<url><loc>'+esc(x)+'</loc></url>').join('')+'</urlset>','application/xml',900)
 }
 if(route==='/suggest'){
 if(q.length<2)return Response.json([])
 try{
 const found=list(await read('/AllProducts/?'+new URLSearchParams({q:localSourceQuery(q,lang)}))).items.slice(0,6)
 return text(JSON.stringify(found.map(x=>({...x,img:new URL(x.img,origin).href,name:localProductName(x.name,lang,'/'+x.key+'.html')}))),'application/json',120)
 }catch{return Response.json([],{status:502})}
 }
 if(route!=='/'&&route!=='/hit'&&route!=='/sample')return new Response('404',{status:404})
 const link=(params={})=>'?'+esc(new URLSearchParams({lang:l,...params})),base={cat,q,p},home=!a.has('p')&&!cat&&!q&&!id&&!view&&!slug
 const titleOf=(name,path)=>{const match=name.match(/[（(]\s*(\d+)\s*STYLE TOP[)）]/i);if(!match)return localProductName(name,lang,path);return localProductName(name.replace(match[0],'').trim(),lang,path)+' · '+match[1]+' '+t.styles}
 const label=(x,path='')=>esc(titleOf(x,path)),money=x=>'<span data-usd="'+Number(x)+'">$'+Number(x).toFixed(2)+'</span>'
 const inputs=`<input type=hidden name=lang value="${l}">`
 const search=`<form class="search" novalidate>${icon('M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6')}${inputs}<input type=search name=q value="${esc(q)}" aria-label="${t.search}" placeholder="${esc(t.placeholder)}" required><a class="camera" href="${link({view:'image'})}" aria-label="${t.imgSearch}" title="${t.imgSearch}">${camera}</a><button class="btn">${t.search}</button></form>`
 const categories=link()+'#categories'
 const nav=[[link(),t.home,home],[link({p:1}),t.sheet,!!id||a.has('p')||!!cat||!!q],[categories,t.categories],[link({view:'image'}),t.imgSearch,view==='image'],[link({view:'guides'}),guide,!!slug||view==='guides'],[link({view:'faq'}),t.faq,view==='faq']]
 const args=home?{}:view?{view}:slug?{article:slug}:id?{item:id}:cat?p===1?{cat}:{cat,p}:{p}
 const seo='<link rel="canonical" href="'+esc(canonical(l,args))+'">'+[...Object.keys(languages),'x-default'].map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+esc(canonical(k==='x-default'?'en':k,args))+'">').join('')
 const shell=(body,title=t.hero,status=200,structured=null)=>text(`<!doctype html><html lang="${l}"><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD">${q&&!id?' <meta name="robots" content="noindex,follow">':seo}<script async src="https://www.googletagmanager.com/gtag/js?id=G-QENGJHF8GE"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-QENGJHF8GE')</script><title>${esc(title)}</title>${home?'<meta name="description" content="'+esc(l==='en'?'Search the UIDBuy spreadsheet by brand, category or photo. Compare item prices, check available QC photos and convert Weidian links to UIDBuy.':t.intro)+'"><script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'UIDBuy Spreadsheet',url:site+'/',potentialAction:{'@type':'SearchAction',target:site+'/?lang='+l+'&q={search_term_string}','query-input':'required name=search_term_string'}})+'</script>':''}<link rel="icon" href="/favicon.png"><style>${css}</style><script defer src="/ui.js?v=291"></script>${structured?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...structured}).replaceAll('<','\\u003c')+'</script>':''}</head><body class="${home?'official':''}">${home?`<div class="ribbon"><a href="${link({p:1})}"><span>✦</span> ${esc(t.hero)} <strong>${esc(homeText[l][11])} →</strong></a><button aria-label="×" onclick="this.parentElement.remove()">×</button></div>`:''}
 <header><div class="wrap top"><a class="logo" href="${link()}"><img src="/logo.webp" alt="UIDBuy"></a><nav>${nav.map(([href,n,on])=>'<a '+(on?'class="on"':'')+' href="'+href+'">'+esc(n)+'</a>').join('')}</nav>
 <div class="tools"><label>${icon('M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18')}<select id="lang" aria-label="${t.language}">${Object.entries(languages).map(([k,v])=>'<option value="'+k+'" '+(k===l?'selected':'')+'>'+v+'</option>').join('')}</select></label><select id="currency" aria-label="${t.currency}">${cash.map(c=>'<option>'+c+'</option>').join('')}</select><a class="btn" target="_blank" rel="noopener" href="${agent}/register">${t.register} ↗</a></div></div></header>
 <main class="wrap">${body}<footer><a href="${link()}"><img src="/logo.webp" alt="UIDBuy" width="104"></a><a href="${link({view:'guides'})}">${guide}</a><a href="${link({view:'faq'})}">${t.faq}</a><a href="https://www.exchangerate-api.com/" rel="noopener" target="_blank">${t.currency} · ExchangeRate-API</a><a href="#">↑</a></footer></main>${(home||(!id&&!view&&!slug))?palette({l,t,link,label}):''}</body></html>`,'text/html',60)
 try{
 if(route==='/sample'){
 if(!id)return new Response('404',{status:404})
 const {imgs}=detail(await read('/'+id+'.html'))
 const src=imgs.find(x=>String(imgCode(x))===a.get('pic'))||imgs[0]
 const r=await fetch(src,{cf:{cacheEverything:true,cacheTtl:86400}})
 if(!r.ok||!/^image\/(jpeg|png|gif|webp)/.test(r.headers.get('content-type')||''))return new Response('',{status:404})
 return new Response(r.body,{headers:{'content-type':r.headers.get('content-type'),'cache-control':'public,max-age=86400'}})
 }
 const [articles,faq]=route==='/hit'?[[],[]]:await libraryFor(l)
 const faqBlock=n=>Array.from({length:n},(_,i)=>'<details><summary>'+esc(faq[2*i])+'</summary><p>'+esc(faq[2*i+1])+'</p></details>').join('')
 const articleCards=(rows)=>'<section class="stories">'+rows.map(([key,title,ps])=>`<a href="${link({article:key})}"><small>UIDBuy · ${guide} ${arrow}</small><h3>${esc(title)}</h3><p>${esc(ps[0][1])}</p></a>`).join('')+'</section>'
 const heading=(title,href,cta)=>`<div class="bar"><h2>${esc(title)}</h2><a class="more" href="${href}">${esc(cta)} ${arrow}</a></div>`
 if(view==='image')return shell(`<section class="finder"><h1>${t.imgSearch}</h1><label id="drop">${camera}<strong>${t.uploadImage}</strong><span>JPG · PNG · WebP · GIF · 20 MB</span><input type=file id="photo" accept="image/jpeg,image/png,image/webp,image/gif"></label><img hidden id="preview" alt=""><p role=status id="status" data-find="${esc(t.searching)}" data-matches="${esc(t.matches)}" data-fail="${esc(t.error)}" data-invalid="${esc(t.imageError)}"></p><progress hidden></progress></section><div class="grid" id="hits"></div><script type="module" src="/visual.js?v=29"></script>`,t.imgSearch+' · UIDBuy')
 if(view==='faq')return shell(`<section class="read"><h1>UIDBuy ${t.faq}</h1>${faqBlock(24)}</section>`,'UIDBuy '+t.faq,200,{'@type':'FAQPage',mainEntity:faq.filter((_,i)=>i%2===0).map((name,i)=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text:faq[2*i+1]}}))})
 if(view==='guides')return shell(`<h1 class="sectionTitle">UIDBuy ${guide}</h1>${articleCards(articles)}`,'UIDBuy '+guide)
 if(slug){
 const article=articles.find(row=>row[0]===slug)
 if(!article)return new Response('404',{status:404})
 const [,title,ps]=article
 return shell(`<article class="read"><a class="back" href="${link({view:'guides'})}">← ${guide}</a><h1>${esc(title)}</h1>${ps.map(([h,v])=>h?'<h2>'+esc(v)+'</h2>':'<p>'+esc(v)+'</p>').join('')}<div class="refs"><a href="${agent}/beginner-guide">UIDBuy ↗</a><a href="${agent}/estimation">UIDBuy · ${t.price} ↗</a><a href="${agent}/help">UIDBuy · ${t.faq} ↗</a></div></article>${articleCards(articles.filter(x=>x!==article).slice(0,3))}`,title,200,{'@type':'Article',headline:title,inLanguage:l,articleBody:ps.map(x=>x[1]).join('\n')})
 }
 if(id){
 const {wid,name,price,imgs,qc,links}=detail(await read('/'+id+'.html'))
 const hit=a.get('match')
 if(route==='/hit'&&!a.has('style')){
 const pick=imgs.find(x=>String(imgCode(x))===hit)||imgs[0]
 return Response.json({name:titleOf(name,'/'+id+'.html'),img:pick,price})
 }
 const [seller]=await Promise.all([sellerData(wid),prepareProductNames([name],lang)])
 const {groups,skus}=seller
 const choices=groups.flatMap(g=>g.values)
 const allPhotos=[...imgs,...qc,...choices.map(v=>v.image).filter(Boolean)]
 const main=allPhotos.find(x=>String(imgCode(x))===hit)||imgs[0]
 const title=titleOf(name,'/'+id+'.html')
 if(route==='/hit')return Response.json({name:title,img:main,price})
 await prepareProductNames(groups.flatMap(g=>[g.name,...g.values.map(v=>v.name)]).slice(0,65),lang)
 const groupLabel=x=>esc(/^(model|style|type|款式|型号)[.。:： ]*$/i.test(x)?t.styles:/^(size|尺码|尺寸)[.。:： ]*$/i.test(x)?t.size:/^(colou?r|颜色|色号)[.。:： ]*$/i.test(x)?t.color:localProductOption(x,lang))
 const option=x=>esc(localProductOption(x.replace(/[(（](?:收藏优先发货|collection priority delivery)[）)]/gi,''),lang))
 const panel=groups.map((g,i)=>`<div class="group"><b>${groupLabel(g.name)||t.styles}</b> <output></output><div class="choices">${g.values.map(v=>`<button type="button" aria-pressed="false" data-opt="${esc(v.id)}" data-group="${i}" data-photo="${esc(v.image)}" title="${option(v.name)}" aria-label="${option(v.name)}">${v.image?'<img referrerpolicy="no-referrer" loading="lazy" src="'+esc(v.image)+'" alt="'+option(v.name)+'">':option(v.name)}</button>`).join('')}</div></div>`).join('')
 const thumbnails=rows=>rows.map((src,i)=>`<button data-code="${imgCode(src)}" data-pic="${esc(src)}" ><img loading=lazy src="${esc(src)}" alt="${i+1}"></button>`).join('')
 return shell(`<a class="back" href="${link(base)}">← ${t.sheet}</a><section class="detail"><div class="left"><div class="bar">${t.gallery} · ${imgs.length}<a class="more" id="similar" data-source="${esc(id)}" href="${link({view:'image',src:id,pic:imgCode(imgs[0])})}">${camera} ${t.imgSearch}</a></div><a href="${esc(main)}" id="zoom" target="_blank" rel="noopener"><img class="big" id="mainpic" src="${esc(main)}" alt="${esc(title)}" referrerpolicy="no-referrer"></a><div class="thumb">${thumbnails(imgs)}</div></div><div class="info"><h1>${esc(title)}</h1><small>${t.productId} · ${wid}</small><h2>${money(price)}</h2><a class="btn purchase" target="_blank" rel="noopener" href="${agent}/product/3/${wid}">${t.buy} ↗</a><div class="actions"><details><summary>${t.agents}</summary><div class="agents">${links.map(([n,url])=>'<a target="_blank" rel="noopener nofollow" href="'+esc(url)+'">'+n+' ↗</a>').join('')}</div></details><button id="copy" data-url="https://weidian.com/item.html?itemID=${wid}" data-base="${esc(t.copyItem)}" data-style="${esc(t.copyStyle)}" data-ok="${esc(t.copied)}">${t.copyItem}</button></div><span id="note" aria-live="polite"></span><h3>${t.styles}</h3>${panel||'<p>'+esc(t.noStyles)+'</p>'}<small id="hint">${groups.length?esc(t.skuChoice):''}</small><script type="application/json" id="skus">${JSON.stringify(skus.map(s=>[s.attrs,s.url,s.id])).replaceAll('<','\\u003c')}</script></div></section><section class="qc"><div class="bar"><h2>${t.qc}</h2>${qc.length}</div>${qc.length?'<div class="thumb">'+thumbnails(qc)+'</div>':'<p>'+esc(t.noQc)+'</p>'}</section>${articleCards(articles.slice(3,6))}`,title+' · UIDBuy')
 }

 const params=new URLSearchParams();if(q)params.set('q',localSourceQuery(q,lang));if(p>1)params.set('page',p)
 const data=list(await read('/'+(cat||'AllProducts')+'/'+(params.size?'?'+params:''))),{items,cats,total}=data,pages=Math.ceil(total/60)
 const pager=`<form class="pager"><a href="${link({...(cat?{cat}:{}),...(q?{q}:{}),p:Math.max(1,p-1)})}" ${p<=1?'hidden':''}>←</a><input type=hidden name=lang value="${l}"><input type=hidden name=cat value="${cat}"><input type=hidden name=q value="${esc(q)}">${t.page} <input type=number min=1 max="${pages}" name=p value="${p}" aria-label="${t.page}"> / ${pages}<button>↵</button><a href="${link({...(cat?{cat}:{}),...(q?{q}:{}),p:Math.min(pages,p+1)})}" ${p>=pages?'hidden':''}>→</a></form>`

 if(!q&&p>pages&&p>1)return new Response('404',{status:404})
 const shown=home?items.slice(0,12):items
 await prepareProductNames([...shown.map(x=>x.name),...cats.map(x=>x[1])],lang)
 const card=(x,i)=>`<a class="card" href="${link({item:x.key})}"><img src="${esc(new URL(x.img,origin).href)}" alt="${label(x.name,'/'+x.key+'.html')}" loading="${i<6?'eager':'lazy'}"><strong>${label(x.name,'/'+x.key+'.html')}</strong><span>${money(x.price)} ${arrow}</span></a>`
 const hero=home?landing({l,t,link,cats,label,search,total,guide}):'<div class="bar"><h1 style="font-size:23px;margin:0">'+(esc(q)||esc(cat?titleOf(cats.find(x=>x[0]===cat)?.[1]||cat,''):t.hero))+'</h1>'+search+'</div>'
 const filters=`<div id="categories" class="cats"><a class="${!cat?'active':''}" href="${link({p:1})}">${t.all}</a>${cats.map(([k,n],i)=>'<a class="'+(k===cat?'active':'')+'" href="'+link({cat:k})+'">'+icon(paths[i]||paths[9])+label(n)+'</a>').join('')}</div>`
 const bottom=home?`<center><a class="btn" href="${link({p:1})}">${t.browse} ${arrow}</a></center>${heading('UIDBuy '+guide,link({view:'guides'}),guide)}${articleCards(articles.slice().reverse().slice(0,3))}${heading(t.faq,link({view:'faq'}),t.faq+' (24)')}${faqBlock(4)}`:items.length?pager:'<p>'+t.empty+'</p><a class="btn" href="'+link({p:1})+'">'+t.all+'</a>'
 return shell(hero+filters+`<div class="bar"><h2>${home?t.latest:esc(q)||label(cats.find(x=>x[0]===cat)?.[1]||t.all)} <small>${total.toLocaleString(l)}</small></h2>${home?'<a class="more" href="'+link({p:1})+'">'+t.browse+arrow+'</a>':pages?pager:''}</div><div class="grid">${shown.map(card).join('')}</div>`+bottom,home?t.hero+' | '+t.imgSearch+' · '+guide:'UIDBuy '+t.sheet+' · '+(cat?titleOf(cats.find(x=>x[0]===cat)?.[1]||cat,'')+' · ':'')+t.page+' '+p)
 }catch(e){if(e.message==='404')return new Response('404',{status:404});return new Response((await shell('<p>'+t.error+'</p><button class="btn" onclick="location.reload()">'+t.retry+'</button>')).body,{status:502,headers:{'content-type':'text/html;charset=UTF-8','Cache-Control':'no-store'}})}
}}
function imgCode(x){let n=0;for(let c of x.split('?')[0].split('/').pop())n=(31*n+c.charCodeAt(0))%65536;return n}

