const join='https://www.bbdbuy.com/register?inviteCode=yBwCsc'
const logo='https://www.bbdbuyeu.com/_next/static/media/bbdbuy-logo.3f380160.png'
const go=(url,txt)=>`<a class="action" rel="noopener nofollow sponsored" target="_blank" href="${esc(url)}">${esc(txt)} ↗</a>`
const price=x=>x?`<span class="cash" data-usd="${esc(x)}">$${esc(x)}</span>`:'' 
const lens='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>'
const globe='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>'
const homes='Home|Startseite|Accueil|Inicio|Home|Home|Início|Strona główna|Acasă|Hem|首页|Hjem|Etusivu|Αρχική|Domů|Kezdőlap|Начало|Domov|Početna|ホーム|홈|Trang chủ|หน้าแรก|Beranda'.split('|')
export default {async fetch(request){
const u=new URL(request.url),p=u.searchParams,[,l,view,...rest]=u.pathname.split('/')
const immediate=primary(u);if(immediate)return immediate
if(u.pathname==='/compare'){
 let target;try{target=new URL(p.get('src'))}catch{return new Response('',{status:400})}
 if(target.protocol!=='https:'||target.port||target.username||target.password||!(target.hostname==='cnbuycha.com'&&target.pathname.startsWith('/media/products/')||target.hostname==='si.geilicdn.com'&&/\.(jpg|jpeg|png|webp)$/i.test(target.pathname)))return new Response('',{status:400})
 const r=await fetch(target.href,{redirect:'manual',cf:{cacheEverything:true,cacheTtl:86400}})
 if(!r.ok||!/^image\/(jpeg|png|webp)/i.test(r.headers.get('content-type')||''))return new Response('',{status:404})
 return new Response(r.body,{headers:{'content-type':r.headers.get('content-type'),'cache-control':'public,max-age=86400'}})
}
if(u.pathname==='/rates')return rates()
if(u.pathname.startsWith('/_visual/'))return visualResponse(request)
if(u.pathname.startsWith('/cover/')){
 const {images}=await detail(u.pathname.slice(6));return images[0]?Response.redirect(images[0],302):new Response('',{status:404})
}
if(!Object.hasOwn(locales,l))return new Response('404',{status:404})
const t=messages[l].slice(),base='/'+l+'/',sheet=base+'spreadsheet/',cats=t[13].split('|')
if(!["en","zh","de","fr","es","it","pt"].includes(l)){t[8]=dict[l].search+" · ID";t[4]=dict[l].register;t[10]=dict[l].browse;t[14]=dict[l].latest;t[15]=dict[l].popular;t[16]=dict[l].low;t[25]=dict[l].prev;t[26]=dict[l].next;t[27]=dict[l].empty}
const q=(p.get('q')||'').trim().slice(0,150),cat=categories.includes(p.get('cat'))?p.get('cat'):categories[0],sort=['popular','price'].includes(p.get('sort'))?p.get('sort'):'latest'
const name=x=>esc(x.display||catalogNameTranslator.localProductName(x.title,l,x.path))
const photo=(x,i)=>`<img src="${esc(x.image)}" alt="${name(x)}" loading="${i<6?'eager':'lazy'}">`
const path=x=>base+'product'+x.path
const search=`<form action="${sheet}">${lens}<input name="q" value="${esc(q)}" placeholder="${esc(t[8])}" aria-label="${esc(t[8])}"><a class="cam" aria-label="${imageSearchLabel(l)}" title="${imageSearchLabel(l)}" href="${base}image-search/">${camera}</a><button>${t[9]}</button></form>`
const url=(opts)=>{let h=new URLSearchParams({cat,q,sort,...opts});for(let [k,v] of [...h])if(!v||v==='AllProducts'||v==='latest')h.delete(k);return sheet+(h.size?'?'+esc(h.toString()):'')}
const no=Object.keys(locales).indexOf(l),words=[homes[no],t[1],t[2],imageSearchLabel(l),faqLabel[no],articlesLabel[no]]
const nav=['','spreadsheet/','categories/','image-search/','faq/','articles/'].map(x=>base+x)
const reply=(html,title=dict[l].headline,status=200,data=null)=>new Response(`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${seoHead(u,l,title,status,data)}<title>${title}</title><link rel="icon" href="https://www.bbdbuyeu.com/favicon.ico"><style>/*CSS*/</style></head>
<body><header><div class="bar wrap"><a class="logo" href="${base}"><img src="${logo}" alt="BBDBuy" onerror="this.replaceWith('BBDBuy')"></a><nav>${nav.map((a,i)=>`<a class="${a===u.pathname?'on':''}" href="${a}">${words[i]}</a>`).join('')}</nav><label>${globe}${l.toUpperCase()} ⌄<select aria-label="${dict[l].language}" onchange="location.pathname='/'+this.value+location.pathname.slice(3)">${Object.entries(locales).map(([k,v])=>`<option value="${k}" ${l===k?'selected':''}>${v}</option>`).join('')}</select></label><select id="currency" aria-label="${dict[l].currency}">${moneyList.map(x=>'<option>'+x+'</option>').join('')}</select>${go(join,t[4])}</div></header>
<main class="wrap"><span id="fxerr" hidden>${t[34]} (USD)</span>${html}</main><footer class="wrap">${t[32]} <a href="${base}">BBDBuy Spreadsheet ↑</a><a href="https://www.exchangerate-api.com/" rel="noopener">ExchangeRate-API ↗</a></footer><script>${clientCode}</script></body></html>`,{status,headers:{'content-type':'text/html;charset=utf-8','Cache-Control':status===200?'public,max-age=60':'no-store'}})
try{
if(view==='image-search')return reply(imageSearchPage(l),imageSearchLabel(l))
if(['guide','faq','articles'].includes(view)){
 let post=await editorial(l,view,rest[0])
 return post?reply(post.html,post.title+' | BBDBuy'):reply('404','404',404)
}
if(view==='product'){
 const productPath='/'+rest.join('/'),x=await detail(productPath)
 const [assets,[title]]=await Promise.all([readProductAssets(x,true),translateNames([x.title],l,{remote:true,paths:[productPath]})])
 const html=await renderProductDetail({note:t[24],detail:x,assets,lang:l,title,backUrl:sheet,priceHtml:price(x.price),allowSeller:true,translateTerms:terms=>translateNames(terms,l,{remote:true}),match:p.get('match')})
 return reply(html,esc(title)+' | BBDBuy',200,x)
}
if(view==='categories')return reply(`<h1>${t[2]}</h1>${search}<section class="list">${categories.map((a,i)=>`<a href="${url({cat:a})}">${cats[i]} <span>↗</span></a>`).join('')}</section>`)
if(view&&view!=='spreadsheet')return reply('404','404',404)
const home=!view,page=home?1:Math.max(1,Math.min(9999,parseInt(p.get('page'))||1)),query=q.match(/itemID=(\d+)/i)?.[1]||catalogNameTranslator.localSourceQuery(q,l)
const data=await catalog({category:cat,page,q:query,sort})
if(page>data.pages)return reply(t[27],'404',404)
const active=data.items.slice(0,home?12:60)
const [localNames,extra]=await Promise.all([translateNames(active.map(x=>x.title),l,{remote:true,paths:active.map(x=>x.path)}),home?editorial(l,'home','',true):null])
active.forEach((x,i)=>x.display=localNames[i])
const count=data.total.toLocaleString(l),size=home?12:60
const tiles=[data.items[1],data.items[7],data.items[5]].filter(x=>x?.image)
const hero=`<section class="hero"><div class="intro"><small><i></i>${count} · ${cats[0]}</small><h1>${dict[l].headline.replace('BBDBuy','<em>BBDBuy</em>')}</h1><p>${dict[l].intro}</p>${search}<div class="shortcuts"><a href="${sheet}">${t[10]} →</a><a href="${base}image-search/">${camera} ${imageSearchLabel(l)}</a></div></div></section>`
const chips=`<div class="chips">${categories.map((a,i)=>`<a class="${a===cat?'active':''}" href="${url({cat:a})}">${cats[i]}</a>`).join('')}</div>`
const pager=`<div class="pager" data-total="${data.total}" data-prev="${esc(t[25])}" data-next="${esc(t[26])}">${page>1?`<a href="${url({page:page-1})}">← ${t[25]}</a>`:''}<input type="number" aria-label="${dict[l].page}" min="1" max="${data.pages}" value="${page}" onchange="if(this.checkValidity()&&this.value)location.href=this.dataset.path+this.value" data-path="${url({page:'X'}).slice(0,-1)}"> / ${data.pages} ${page<data.pages?`<a href="${url({page:page+1})}">${t[26]} →</a>`:''}</div>`
return reply(`${home?hero:search}<div class="heading"><h2>${home?t[11]:cats[categories.indexOf(cat)]+' · '+count}</h2>${home?`<a href="${sheet}">${t[12]} →</a>`:`<select aria-label="${dict[l].sort}" onchange="location.href=this.value">${['latest','popular','price'].map((v,i)=>`<option value="${url({sort:v})}" ${sort===v?'selected':''}>${t[14+i]}</option>`).join('')}</select>`}</div>${chips}
<section class="grid">${data.items.slice(0,size).map((x,i)=>`<a href="${path(x)}">${photo(x,i)}<strong>${name(x)}</strong><div>${price(x.price)} <span>↗</span></div></a>`).join('')||t[27]}</section>${home?`<center><a class="action" href="${sheet}">${t[10]} →</a></center>`:pager}${extra?.html||""}`,home?dict[l].headline:esc(cats[categories.indexOf(cat)]+' · '+dict[l].headline+' · '+page))
}catch(e){return reply(`<p>${e.status===404?t[27]:t[34]}</p><a href="${base}">← ${t[0]}</a> <button onclick="location.reload()">${t[35]}</button>`,'BBDBuy',e.status||503)}
}}
