import {allowedPhoto as photo} from './src/catalog.js'
import {panel,quick,trends} from './src/finder.js'
import {landing} from './src/home.js'
import qcZh from './src/qc-zh.js'
import {report} from './src/audit.js'
import {parseCards,parseDetail,cats,locales,messages,source,esc,localizedTitle,ORIGIN} from './dictionary.js'
import {currencyControl,currencyScript,fxRoute} from './src/brandfx.mjs'
import {productBody} from './src/product.mjs'
import {labels} from './src/locale.mjs'
import {serveSearch,visual} from './src/search.mjs'
import {translate,nav} from './src/language.js'
import guides from './src/articles.js'
const freight={en:'Shipping',de:'Versand',es:'Envíos',fr:'Livraison',it:'Spedizione',zh:'运费测算',nl:'Verzending',pt:'Envio',pl:'Wysyłka',ro:'Livrare',sv:'Frakt',da:'Fragt',fi:'Toimitus',el:'Αποστολή',cs:'Doprava',hu:'Szállítás',bg:'Доставка',sk:'Doprava',hr:'Dostava',ja:'送料',ko:'배송',vi:'Vận chuyển',th:'การจัดส่ง',id:'Pengiriman'}
const logo='https://nstatic.kakobuy.com/banner/202602/22/1080564df2b8f006455d32460b53b7d9.png'
const icon='https://www.kakobuy.com/favicon.ico'
const faq=guides.flatMap(g=>g.faqs)
const camera='<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/></svg>'
const faqHtml=async(l,rows)=>{
 const texts=await translate(l,rows.flat())
 const q=rows.map((_,i)=>({ '@type':'Question',name:texts[2*i],acceptedAnswer:{'@type':'Answer',text:texts[2*i+1]}}))
 return q.map(x=>'<details><summary>'+esc(x.name)+'</summary><p>'+esc(x.acceptedAnswer.text)+'</p></details>').join('')+schema({'@type':'FAQPage',mainEntity:q})
}
function schema(x){return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...x}).replace(/</g,'\\u003c')+'</script>'}
async function articles(l,rows){const titles=await translate(l,rows.flatMap(g=>[g.title,g.body[0].split('. ')[0]+'.']))
return '<div class=reads>'+rows.map((g,i)=>`<a href="/${l}/articles/${g.slug}/"><span>${String(i+1).padStart(2,"0")} ↗</span><h3>${esc(titles[2*i])}</h3><p>${esc(titles[2*i+1])}</p></a>`).join('')+'</div>'}
async function readGuide(l,g,n,t){
 const originals=[g.title,...g.body.map(x=>x.replace(/^##/,''))]
 const local=l==='zh'&&g.slug==='qc'?[(await translate(l,[g.title]))[0],...qcZh]:await translate(l,originals)
 const [name,...lines]=local
 const gaps=local.flatMap((s,i)=>l!=='en'&&s===originals[i]&&/[a-zA-Z]{3,}/.test(s)?[i]:[])
 const retry=gaps.length?`<script>(${repair.toString()})(${JSON.stringify(gaps)},"/${l}/text/${g.slug}/")</script>`:''
 let text=lines.map((s,i)=>g.body[i].startsWith('##')?'<h2 data-line='+ (i+1)+'>'+esc(s)+'</h2>':'<p data-line='+(i+1)+'>'+esc(s)+'</p>').join('')
 return `<article class=story><a class=more href="/${l}/articles/">← ${n[0]}</a><h1 data-line=0>${esc(name)}</h1>${text}${retry}<p><a class=more target=_blank href="https://www.kakobuy.com/service/purchasing">Kakobuy ↗</a> · <a class=more href="https://www.kakobuy.com/service/help/question?cid=35&amp;id=74">Kakobuy · ${esc(t[18])} ↗</a></p><h2>${labels(l).faq}</h2>${await faqHtml(l,g.faqs)}<p><a class=btn href="/${l}/spreadsheet/">${t[10]} →</a></p></article>`+schema({'@type':'Article',headline:name,inLanguage:l,articleBody:lines.join(' ')})
}
const css=`
*{box-sizing:border-box}body{margin:0;color:#14231f;font:16px/1.45 Arial,sans-serif}a{color:inherit;text-decoration:none}button,select,input{font:inherit;color:inherit}button,select,summary{cursor:pointer}header,footer{border-block:1px solid #e6ebe9}main,.bar,footer p{width:min(92%,1320px);margin:auto}.bar,nav,.row,.chips,form,.pager{display:flex;align-items:center;gap:18px}.bar{height:80px;gap:32px}.logo{font-size:28px;letter-spacing:-1.4px;font-weight:900}.logo i{color:#009c69;font-style:normal}nav{gap:26px;font-weight:600;font-size:15px}.on,nav a:hover,.more{color:#c91636}.bar select{margin-left:auto;max-width:132px;border:0;background:white}.btn,button{display:inline-block;border:0;background:#d51536;color:white;font-weight:bold;padding:12px 21px;border-radius:50px;font-size:15px}.btn:hover,button:hover{background:#ad102e}main{padding:28px 0 50px}.hero{display:grid;grid-template-columns:55% 45%;background:linear-gradient(115deg,#e5f8ed,#c7f1da);border-radius:26px;overflow:hidden;align-items:center}.copy{padding:48px 0 50px 7%;z-index:1}.hero h1{font-size:clamp(46px,5vw,78px);letter-spacing:-.065em;line-height:1.01;margin:0 0 20px;overflow-wrap:anywhere}.hero h1 span{color:#00794e}.copy p{max-width:490px;margin:0 0 24px;font-size:17px;color:#385c50}form{border:1px solid #d6e5df;border-radius:50px;background:white;max-width:560px;padding:7px 7px 7px 20px;gap:9px}input{min-width:0;width:100%;background:none;border:none}svg{flex-shrink:0}.deck{height:100%;position:relative;background:repeating-radial-gradient(circle at 52% 48%,transparent 0 47px,#ffffff82 48px 49px)}.deck a{position:absolute;width:48%;top:17%;left:13%;background:white;padding:9px;border-radius:17px;box-shadow:0 15px 28px #00543526;transform:rotate(-11deg);transition:.22s}.deck a+a{left:46%;top:27%;transform:rotate(10deg)}.deck a:hover{z-index:3;translate:0 -8px}.deck b{position:absolute;bottom:18px;left:18px;background:white;padding:6px 12px;border-radius:25px}.deck i{position:absolute;font:normal 76px/1 Arial;top:5%;right:12%;color:#00794e}img{display:block;object-fit:cover;width:100%;aspect-ratio:1;border-radius:12px;background:#eef1ef}.row{justify-content:space-between;margin:32px 0 18px}h2,h1{letter-spacing:-.04em;margin:0;font-size:32px;line-height:1.16}h1{font-size:42px;margin:18px 0}h3{margin:11px 0 4px;font-size:16px;line-height:1.35;overflow-wrap:anywhere}.more{font-weight:bold}.chips{overflow:auto;gap:9px;padding:0 0 14px;margin:18px 0 6px;scrollbar-width:thin}.chips a,.pager a,select{white-space:nowrap;border:1px solid #dce3e0;border-radius:40px;padding:9px 16px;font-size:14px;background:white}.chips .active,.chips a:hover{color:white;background:#14231f;border-color:#14231f}.grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:28px 18px}.grid a:hover h3{color:#be123c}.grid b{color:#be123c;font-size:18px}.grid img{border-radius:16px}.pager{justify-content:center;margin-top:30px;flex-wrap:wrap}.pager input{width:68px}.pager form{padding:3px 3px 3px 12px}.detail{display:grid;grid-template-columns:1fr 1fr;gap:6%;margin:32px auto;max-width:1050px}.thumb{display:flex;gap:10px;overflow:auto;margin:14px 0}.thumb button{padding:0;width:22%;min-width:70px;background:none}.thumb button:hover{opacity:.7}footer p{font-size:14px;color:#53645f;padding:25px 0}details{padding:20px 0;border-bottom:1px solid #ddd;max-width:800px}summary{font-weight:bold}.detail p{color:#52665e}.detail .btn{margin:12px 0}.detail a:not(.btn){text-decoration:underline}.detail h2{color:#be123c}
@media(max-width:1050px){.grid{grid-template-columns:repeat(4,minmax(0,1fr))}.bar{gap:12px}nav{gap:13px}.deck a{top:24%}.bar select{width:90px}}
@media(max-width:850px){.bar{height:auto;flex-wrap:wrap;padding:13px 0 10px;gap:12px}nav{order:5;width:100%;overflow:auto;white-space:nowrap;gap:21px;font-size:14px}.logo{font-size:23px}.bar select{width:64px;padding:6px 0}.btn,button{font-size:14px;padding:10px 14px}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.hero{display:block}.deck{display:none}.copy{padding:28px 6%}.detail{display:block}h1{font-size:32px}}
@media(max-width:600px){main{padding-top:16px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 12px}.hero{border-radius:18px}.hero h1{font-size:42px}.copy p{font-size:15px}.row{margin:23px 0 12px}h2{font-size:24px}.more{font-size:14px}form{padding:5px 5px 5px 12px}.bar .btn{max-width:44%;text-align:center;font-size:13px}.grid h3{font-size:15px}.chips{margin:12px 0 3px}.row{flex-wrap:wrap}}body{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#171b24}main,.bar,footer p{width:min(94%,1390px)}.bar{gap:20px}.logo img{width:142px;aspect-ratio:auto;object-fit:contain;background:none;border-radius:0}.bar nav{flex:1;justify-content:center;gap:18px;overflow:auto}.bar nav a{flex-shrink:0}.bar select{margin:0;max-width:90px;padding:10px 4px}.bar .btn{white-space:nowrap}.langs{max-width:none;padding:0;border:0;position:relative}.langs summary{list-style:none;font-size:15px;white-space:nowrap}.langs div{position:absolute;right:0;top:35px;width:310px;padding:12px;z-index:20;background:white;box-shadow:0 8px 32px #16243124;display:grid;grid-template-columns:1fr 1fr;max-height:340px;overflow:auto;border-radius:12px}.langs a{padding:9px;font-size:14px}.langs a:hover{background:#fff5f6}header{position:sticky;top:0;z-index:30;background:#fff;isolation:isolate;box-shadow:0 2px 10px #1414140d}.hero{background:white;grid-template-columns:44% 56%;border-radius:0;margin:24px 0 38px}.hero .copy{padding:16px 9% 16px 0}.hero h1{font-size:clamp(42px,4.3vw,68px);letter-spacing:-.06em}.hero h1 span{color:inherit}.hero .grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.hero .row{margin:0 0 12px}.hero h2{font-size:20px}.hero .grid img{border-radius:10px}.hero .grid h3{min-height:2.7em;font-size:15px;font-weight:500;margin-bottom:8px}.hero .grid b{color:inherit}.bar .btn{border-radius:32px}body .pd-info h1{font-size:clamp(1.6rem,2.4vw,2rem);line-height:1.22}body .pd-group button[aria-pressed=true]{outline-color:#d51536}.pd-info .pd-actions summary{cursor:pointer}.pd-options{overscroll-behavior:contain}.hero .copy h1{overflow-wrap:anywhere}.copy form{padding:10px 10px 10px 17px;margin-bottom:16px}.cam{display:flex;padding:5px;align-items:center;color:#495862}.more{font-size:15px}.steps{display:grid;grid-template-columns:1fr repeat(3,1fr);gap:16px;background:#fff2f4;align-items:center;padding:22px 26px;border-radius:14px;margin:32px 0}.steps a{font-weight:600}.steps b{margin-right:10px;color:#be123c}.steps h2{font-size:20px}.reads{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.reads a{padding:23px;border-radius:14px;border:1px solid #dee4e2}.reads a:hover{background:#fff5f6}.reads span{color:#be123c;font-weight:bold}.reads h3{font-size:21px;letter-spacing:-.025em}.reads p,.story p,.vision p,details p{color:#44515b}.story{max-width:760px;margin:16px auto;font-size:18px;line-height:1.72}.story h2{margin:32px 0 14px;font-size:26px}.story h1{font-size:40px}.vision{max-width:760px;margin:auto;text-align:center;padding:15px}.vision label{cursor:pointer;position:relative;overflow:hidden}.vision input{position:absolute;inset:0;opacity:0;cursor:pointer}.samples button{padding:0;background:none}.samples img{width:62px}.samples{display:flex;justify-content:center;gap:10px}.vision #chosen{width:160px;margin:8px auto;object-fit:contain}[hidden]{display:none!important}.pd-info details{padding:6px 0;border:none}.pd-info .pd-actions details{padding:0}.pd-wrap button{border-radius:6px}.pd-buy{border-radius:7px;padding:16px}.pd-crumb,footer small{color:#55646a}footer{text-align:center;padding:10px}footer p{padding:8px}.pd-group [data-option] img{border-radius:5px}.pd-info .pd-original{font-size:14px}.pd-info .pd-original summary{font-weight:400}.pd-row p{color:#58666a}.faqset details{max-width:100%}.grid h3{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.bar nav{justify-content:safe center}.chips{scrollbar-width:none}
@media(max-width:1150px){.bar{gap:12px}.bar nav{order:9;flex-basis:100%;justify-content:start}.bar{flex-wrap:wrap;height:auto;padding:12px 0}.logo{margin-right:auto}.hero{margin:15px 0}.steps{grid-template-columns:repeat(2,1fr)}}
@media(max-width:850px){.hero{display:block}.hero .copy{padding:6px 0 24px}.hero .grid{gap:10px}.hero h1 br{display:none}.copy p{margin-bottom:13px}.hero .grid h3{font-size:14px}.hero h1{margin:0 0 12px}.reads{grid-template-columns:1fr;gap:10px}.reads a{padding:15px}.reads h3{font-size:18px}.reads p{margin:5px 0}.langs div{right:-96px;width:285px}.story h1{font-size:30px}.story{font-size:16px}.steps{margin:20px 0;padding:16px;gap:10px}.steps a{font-size:14px}.steps h2{font-size:17px}.pd-info .pd-actions>*{font-size:14px}.hero .grid b{font-size:16px}.bar .btn{max-width:34%;white-space:normal}.bar .logo img{width:100px}.langs summary{font-size:14px}.bar{gap:9px}.bar select{width:60px}.bar .btn{padding:9px 11px}.hero .copy form{padding:6px 6px 6px 13px}.hero h1{font-size:36px}.bar nav{gap:16px}.copy .more{font-size:14px}.hero .row{margin-top:5px}}
@media(max-width:850px){
 .bar{display:grid;grid-template-columns:minmax(74px,1fr) auto auto auto;column-gap:7px;row-gap:10px;padding:10px 0}
 .bar .logo{margin:0}.bar .logo img{width:min(106px,100%)}.bar nav{grid-column:1/-1;max-width:100%;scrollbar-width:none;padding:3px 0;gap:18px}.bar nav::-webkit-scrollbar{display:none}
 .bar .btn{display:flex;align-items:center;justify-content:center;max-width:110px;line-height:1.2;padding:9px 12px;font-size:13px;min-height:35px;text-align:center;overflow-wrap:anywhere}
 .bar .btn .ext{display:none}.bar select{font-size:13px;max-width:53px;padding:6px 0}.langs summary{font-size:13px}.langs div{right:auto;left:50%;transform:translateX(-50%);max-width:86vw}.bar .langs div{position:fixed;left:50%;top:55px}
 .pd-wrap .pd-info h1{font-size:24px}.pd-info>p{margin:6px 0}.pd-grid .pd-info .price{margin:8px 0 12px}.pd-grid .pd-primary img{max-height:34vh}.pd-wrap .pd-options{scrollbar-width:thin}.pd-links{grid-template-columns:1fr}
 .hero .copy h1{font-size:clamp(29px,8.8vw,44px)}.hero .copy p{font-size:15px}.hero .copy form svg:first-child{width:18px}.hero form .cam{padding:2px}form button,.hero form button{flex:none;max-width:40%;padding:11px 15px;white-space:nowrap;font-size:14px;overflow:hidden;text-overflow:ellipsis}form input{flex:1 1 0;width:0;min-width:0}.cam{flex:none}.hero .copy form .cam svg{width:22px}.grid{grid-auto-flow:row}.steps a{overflow-wrap:anywhere}
}
@media(max-width:360px){.bar .btn{max-width:89px;font-size:12px;padding:6px}.bar{gap:6px}.bar select{max-width:50px}.bar .langs summary{font-size:12px}}

`
const reg='https://www.kakobuy.com/register'

export default {async fetch(req){
 const u=new URL(req.url),[locale,section,...rest]=u.pathname.split('/').filter(Boolean),l=Object.hasOwn(locales,locale)?locale:'en',page=section||'home',t=messages[l],base='/'+l+'/',a=u.searchParams
 if(u.pathname==='/robots.txt')return new Response('User-agent: *\nDisallow: /')
 const n=nav[l].split('|'),z=labels(l)
 if(u.pathname.startsWith('/visual/'))return serveSearch(u,Object.hasOwn(locales,a.get('lang'))?a.get('lang'):'en').catch(()=>new Response('Unavailable',{status:502}))
 if(['/assets/kakobuy-currency.js','/api/rates'].includes(u.pathname))return fxRoute(req)
 let pageTitle='Kakobuy · '+t[1]
 const render=(body,status=200)=>new Response(`<!doctype html><html lang="${l}"><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=robots content="noindex,nofollow"><title>${esc(pageTitle)}</title>${page==='home'?'<meta name="description" content="'+esc(l==='en'?'Browse Kakobuy finds by brand, category or image. Compare product prices, inspect available QC photos and open the matching Kakobuy or Weidian link.':t[7])+'">'+schema({'@type':'WebSite',name:'Kakobuy Finds',url:u.origin+'/',potentialAction:{'@type':'SearchAction',target:u.origin+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}):''}<link rel="icon" href="${icon}"><style>${css}</style>${currencyScript(l)}</head><body><header><div class="bar"><a class="logo" href="${base}"><img src="${logo}" alt="Kakobuy" referrerpolicy="no-referrer"></a><nav>${['home','spreadsheet','categories','image-search','articles','faq'].map((k,i)=>`<a class="${page===k?'on':''}" href="${base}${i?k+'/':''}">${[t[0],t[1],t[2],z.imageSearch,n[0],z.faq][i]}</a>`).join('')}</nav>${quick(t)}<details class="langs"><summary aria-label="${z.language}">◎ ${l.toUpperCase()} ⌄</summary><div>${Object.entries(locales).map(([k,v])=>`<a class="${l===k?'on':''}" hreflang="${k}" href="/${k}/${esc(u.pathname.split('/').slice(2).join('/')+u.search)}">${v}</a>`).join('')}</div></details>${currencyControl(l)}<a class="btn" href="${reg}" target="_blank" rel="noopener">${t[4]}<span class=ext> ↗</span></a></div></header><main>${body}</main><script>(${remember.toString()})()</script><footer><p>${t[32]}</p></footer>${panel(l,t,z,base,camera)}</body></html>`,{status,headers:{'content-type':'text/html;charset=utf-8','x-robots-tag':'noindex'}})
 const miss=()=>render('404',404)
 if(locale&&!Object.hasOwn(locales,locale))return miss()
 const cat=cats.includes(a.get('category'))?a.get('category'):'AllProducts',q=(a.get('q')||'').slice(0,120),sort=['click','price'].includes(a.get('sort'))?a.get('sort'):'',p=Math.max(1,parseInt(a.get('page'))||1)
 const search=`<form action="${base}spreadsheet/"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg><input type=search aria-label="${esc(t[8])}" name=q value="${esc(q)}" placeholder="${l==="en"?"Search items, brands, categories...":esc(t[8])}"><a class=cam href="${base}image-search/" aria-label="${z.imageSearch}">${camera}</a><button>${t[9]}</button></form>`
 const title=x=>esc(x.translated||localizedTitle(x.name,l,x.path)),pic=x=>photo(x.image)?`<img onerror="this.onerror=null;this.src='/visual/photo?src='+encodeURIComponent(this.src)" src="${esc(x.image)}" alt="${title(x)}" referrerpolicy="no-referrer">`:'',link=x=>base+'product'+x.path
 const cards=list=>`<div class="grid">${list.map(x=>`<a href="${link(x)}">${pic(x)}<h3>${title(x)}</h3><b data-usd="${esc(x.price)}">${x.price?'$'+x.price:''}</b></a>`).join('')}</div>`
 const url=(c,n=1)=>base+'spreadsheet/?'+esc(new URLSearchParams({category:c,page:n,q,sort}))
 const chips=`<div class="chips">${cats.map((c,i)=>`<a class="${cat===c?'active':''}" href="${url(c)}">${t[13].split('|')[i]}</a>`).join('')}</div>`
 try{
 if(page==='text'){
  const g=guides.find(g=>g.slug===rest[0]),i=Number(rest[1])
  if(!g||!Number.isInteger(i)||i<0||i>g.body.length)return miss()
  const original=i===0?g.title:g.body[i-1].replace(/^##/,'')
  const translated=(await translate(l,[original]))[0]
  return Response.json({translated},{headers:{'Cache-Control':translated===original?'no-store':'public,max-age=3600'}})
 }
 if(page==='catalog-check')return render(report)
 if(page==='guide')return Response.redirect(u.origin+base+'articles/buying/',302)
 if(page==='faq'){pageTitle='Kakobuy · '+z.faq;return render('<section class=story><h1>Kakobuy · '+z.faq+'</h1>'+await faqHtml(l,faq)+'</section>')}
 if(page==='articles'){
  pageTitle=n[0]+' · Kakobuy'
  if(!rest.length)return render('<h1>'+n[0]+'</h1>'+await articles(l,guides))
  const guide=guides.find(g=>g.slug===rest[0]);if(!guide)return miss()
  pageTitle=guide.title
  const article=await readGuide(l,guide,n,t);pageTitle=(await translate(l,[guide.title]))[0];return render(article)
 }
 if(page==='image-search'){
 pageTitle=z.imageSearch+' · Kakobuy'
 const samples=parseCards(await source('/AllProducts/')).filter(x=>photo(x.image)).slice(0,8)
 return render(await visual(l,z,n,samples))
 }
 if(page==='product'){
 const path='/'+rest.join('/')
 if(!cats.includes(rest[0])||rest.length!==2||!/^\d+\.html$/.test(rest[1]))return miss()
 const html=await source(path),x={...parseDetail(html),path},images=x.images.filter(photo)
 if(!x.name)return miss()
 if(!images.length){
 const cover=html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i)?.[1]
 if(cover&&/^(?:https:\/\/cnbuycha\.com)?\/(?:uploads|images)\//i.test(cover))images.push(new URL(cover,ORIGIN).href)
 if(!images.length)try{
 const card=parseCards(await source('/AllProducts/?q='+encodeURIComponent(x.name))).find(row=>row.path===path&&photo(row.image))
 if(card)images.push(card.image)
 }catch{}
 }
 x.images=images
 x.id=x.original?.match(/itemID=(\d+)/i)?.[1]||x.id
 x.localizedName=(await translate(l,[x.name],'name'))[0]
 pageTitle=x.localizedName+' · Kakobuy'
 return render((await productBody(l,x,html,path))+schema({'@type':'Product',name:x.localizedName,image:images,sku:x.id}))
 }
 if(!['home','categories','spreadsheet'].includes(page))return miss()
 const sp=new URLSearchParams({page:Math.ceil(p/3),q,sort})
 const html=await source('/'+cat+'/?'+sp),list=parseCards(html),count=html.match(/class="results-summary"[^>]*>\s*([\d,]+)/i)?.[1]||html.match(/Browse ([\d,]+) China shopping/i)?.[1],total=Number(count?.replaceAll(',','')),pages=Math.ceil(total/20)
 if(!list.length&&!q)throw Error('catalog')
 const localize=async rows=>{const names=await translate(l,rows.map(x=>x.name),'name');rows.forEach((x,i)=>x.translated=names[i])}
 if(page==='home'){
 const size=total?total.toLocaleString(l):''
 pageTitle=l==='en'?'Kakobuy Finds & Spreadsheet | '+size+' Products, Prices & QC Photos':l==='zh'?'Kakobuy 商品目录 | '+size+' 件商品、价格与质检实拍':'Kakobuy · '+t[1]+' · '+size+' '+z.coverage
 const launch=`<div class=klaunch>${search}<div class=ktags>${trends(base)}</div><a class=more href="${base}spreadsheet/">${t[10]} · ${size} →</a></div>`
 const [top,reads,answer]=await Promise.all([landing(l,list,t,url,launch,base,n),articles(l,guides.slice(0,3)),faqHtml(l,[faq[0],faq[3],faq[6],faq[10],faq[13]])])
 return render(`${top}<div class=kend><div class=row><h2>${n[5]}</h2><a class=more href="${base}articles/">${t[12]} →</a></div>${reads}<section class=faqset><div class=row><h2>${labels(l).faq}</h2><a class=more href="${base}faq/">${t[12]} →</a></div>${answer}</section></div>`)
 }
 if(page==='categories')await localize(list);if(page==='categories')return render(`<h1>${t[2]}</h1>${chips}`+cardsByCat())
 function cardsByCat(){return '<div class=grid>'+cats.slice(1).map((c,i)=>{let x=list.find(x=>x.path.startsWith('/'+c+'/'));return `<a href="${url(c)}">${x?pic(x):''}<h3>${t[13].split('|')[i+1]} ↗</h3></a>`}).join('')+'</div>'}
 const start=((p-1)%3)*20,items=list.slice(start,start+20);await localize(items)
 return render(`<h1>${t[1]}</h1>${search}${chips}<div class=row><b>${count||''} · ${t[13].split('|')[cats.indexOf(cat)]}</b><select aria-label="${t[14]}" onchange="let u=new URL(location);u.searchParams.set('sort',this.value);u.searchParams.delete('page');location=u.href">${['','click','price'].map((s,i)=>`<option value="${s}" ${s===sort?'selected':''}>${t[14+i]}</option>`).join('')}</select></div>${items.length?cards(items):t[27]}<div class=pager>${p>1?`<a href="${url(cat,p-1)}">← ${t[25]}</a>`:''}<form onsubmit="event.preventDefault();let u=new URL(location);u.searchParams.set('page',this.elements.page.value);location=u.href"><input type=number min=1 name=page aria-label="Page" value="${p}" ${pages?'max='+pages:''}>${pages?'/ '+pages:''}<button>→</button></form>${(pages?p<pages:items.length===20)?`<a href="${url(cat,p+1)}">${t[26]} →</a>`:''}</div>`)
 }catch(e){console.error(e.message);return render(`<p>${t[34]}</p><button onclick="location.reload()">${t[35]}</button>`,503)}
}}

function remember(){
 try{
 const key='kako.seen.v2',seen=JSON.parse(sessionStorage.getItem(key)||'{}')
 const save=(src,path)=>{if(!src||!path)return;let file=new URL(src,location.href).pathname.split('/').pop();if(file.length<10)return;delete seen[file];seen[file]=[path,src]}
 const p=location.pathname.split('/product/')[1]
 if(p)document.querySelectorAll('.pd-wrap img').forEach(i=>save(i.src,'/'+p))
 document.querySelectorAll('a[href*="/product/"] img').forEach(i=>save(i.src,'/'+i.closest('a').pathname.split('/product/')[1]))
 sessionStorage.setItem(key,JSON.stringify(Object.fromEntries(Object.entries(seen).slice(-1400))))
 }catch{}
}

function repair(gaps,base){
 async function process(){
 while(gaps.length){
  const i=gaps.shift()
  try{
   const r=await fetch(base+i),d=await r.json()
   if(d.translated)document.querySelector('[data-line="'+i+'"]').textContent=d.translated
  }catch{}
 }
 }
 process();process()
}
