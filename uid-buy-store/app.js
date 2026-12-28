const $=s=>document.querySelector(s),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const main=$('main'),path=location.pathname,params=new URLSearchParams(location.search),product=path.startsWith('/product/'),cat=Number(params.get('c'))||0,page=Math.max(1,parseInt(params.get('page'))||1),term=params.get('q')||''
const cats=['','Shoes','Hoodies & Sweaters','T-shirts','Jackets','Pants / Shorts','Headwear','Accessories','Short Sets','Electronics','Other Stuff','Jersey']
let lang=localStorage.getItem('uid51')||'en'
if(!Object.hasOwn(copy,lang))lang='en'
const t=copy[lang],lc=lang==='zh-CN'?'zh':lang
const get=async url=>{const r=await fetch(url);if(!r.ok)throw Error(r.status);return r.json()}
const api=(a,route='/api')=>get(route+'?'+new URLSearchParams({...a,lang,v:51228}))
const allCurrencies='USD CNY EUR GBP AUD BRL CAD CHF CZK DKK HKD HUF IDR ILS INR ISK JPY KRW MXN MYR NOK NZD PHP PLN RON SEK SGD THB TRY ZAR'.split(' ')
let fx={rates:{USD:1}},currency=localStorage.getItem('u51fx')||'USD'
function applyMoney(){
 const rate=fx.rates[currency],fmt=new Intl.NumberFormat(lang,{style:'currency',currency:rate?currency:'USD'})
 for(const n of document.querySelectorAll('[data-usd]')){
 n.textContent=fmt.format(+n.dataset.usd*(rate||1))
 n.title=fx.date||'USD'}
 if($('#fxdate'))$('#fxdate').textContent=fx.date?new Date(fx.date).toLocaleDateString(lang):'USD'
}
const money=x=>'<b data-usd="'+Number(x)+'">$'+Number(x).toFixed(2)+'</b>'
const fmt=n=>Number(n).toLocaleString(lang),ln=x=>localName(x,lang),ct=i=>i?ln(cats[i]):t.all
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const cam=icon('M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1 M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0')
const img=(p,n='',lazy=true)=>'<img referrerpolicy="no-referrer" '+(lazy?'loading=lazy ':'')+'src="'+esc(p)+'" alt="'+esc(n)+'">'
// Try another photo from this listing only. Never substitute a different product.
document.addEventListener('error',async e=>{
 const x=e.target
 if(x.tagName!=='IMG')return
 const failed=x.src, u=new URL(failed)
 if(!x.dataset.retry&&u.origin===location.origin&&/^\/(uploads|media)\//.test(u.pathname)){
  x.dataset.retry=1;x.src='https://cnbuycha.com'+u.pathname+u.search;return
 }
 const card=x.closest('a.card[href^="/product/"]')
 if(!card&&x.id!=='big')return
 if(!x.altSources){
  x.altSources=[]
  try{
   const item=(card?new URL(card.href).pathname:path).slice(8)
   const data=await api({item})
   x.altSources=[...new Set(data.photos||[])].filter(src=>new URL(src,location.href).pathname!==u.pathname)
  }catch{return}
 }
 if(x.src===failed&&x.altSources.length)x.src=x.altSources.shift()
},true)
let ui,topics,faq
const err=()=>'<div class=status><p>'+t.error+'</p><button class="btn retry">'+t.retry+'</button></div>'
const loading='<div class=load></div>'
function header(){
 document.documentElement.lang=lang
 $('nav').innerHTML=[['/',t.home],['/spreadsheet',t.sheet],['/categories',t.categories],['/image-search',t.imgSearch],['/guides',ui[0]],['/faq',t.faq]].map(([p,n])=>'<a href="'+p+'" class="'+(path===p||p!=='/'&&path.startsWith(p+'/')?'on':'')+'">'+esc(n)+'</a>').join('')
 $('.tools').innerHTML=icon('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20M12 2Q3 12 12 22Q21 12 12 2')+'<select id=lang aria-label="'+esc(t.language)+'">'+Object.entries(languages).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select><select id=curr aria-label="'+esc(t.currency)+'">'+allCurrencies.map(k=>'<option>'+k+'</option>').join('')+'</select><a class="btn primary" target=_blank rel=noopener href="https://www.uidbuy.com/register">'+esc(t.register)+' ↗</a>'
 $('#lang').value=lang;$('#lang').onchange=e=>{localStorage.setItem('uid51',e.target.value);location.reload()}
 $('#curr').value=currency;$('#curr').onchange=e=>{currency=e.target.value;localStorage.setItem('u51fx',currency);applyMoney();if(!fx.rates[currency])$('#fxdate').textContent=t.fxError}
 $('footer').innerHTML='<div class="wrap row"><span>UIDBuy Spreadsheet · '+esc(ui[4])+'</span><span><a href="/faq">'+esc(t.faq)+'</a>　<a href="/guides">'+esc(ui[0])+'</a>　<a href="https://www.exchangerate-api.com/" target=_blank rel=noopener>ExchangeRate-API</a> · <span id=fxdate></span></span></div>'
 get('/fx').then(d=>{fx=d;applyMoney()}).catch(()=>$('#fxdate').textContent=t.fxError)
 $('dialog button').ariaLabel=ui[19];$('dialog').onclick=()=> $('dialog').close()
}
function searchBar(){return '<form class=search action="/spreadsheet"><input type=search name=q aria-label="'+esc(t.search)+'" value="'+esc(term)+'" placeholder="'+esc(ui[3])+'"><a class=cam aria-label="'+esc(t.imgSearch)+'" title="'+esc(t.imgSearch)+'" href="/image-search">'+cam+'</a><button class="btn primary">'+esc(t.search)+'</button></form>'}
function tabs(){return '<div class=tabs>'+cats.map((x,i)=>'<a class="'+(i===cat?'on':'')+'" href="/spreadsheet?c='+i+'">'+esc(ct(i))+'</a>').join('')+'</div>'}
function cards(d,limit=60){return d.items.slice(0,limit).map((x,i)=>'<a href="/product'+esc(x.path)+'" class=card title="'+esc(x.title)+'">'+img(x.photo,x.local||ln(x.title),i>=6)+'<strong>'+esc(x.local||ln(x.title))+'</strong>'+money(x.price)+'</a>').join('')}
const more=(url,n=ui[2])=>'<a class=inline href="'+url+'">'+esc(n)+' →</a>'
function guides(all=false){return '<section class=section><div class=row><h2>'+esc(all?ui[0]:ui[1])+'</h2>'+(all?'':more('/guides'))+'</div><div class=articles>'+topics.slice(0,all?10:3).map(([slug,n,d],i)=>'<a class=read href="/guides/'+slug+'"><small>UIDBuy　/　'+String(i+1).padStart(2,'0')+'　↗</small><h3>'+esc(n)+'</h3><p>'+esc(d)+'</p></a>').join('')+'</div></section>'}
function faqHtml(all=false,rows=faq){return '<section class="section faq"><div class=row><h2>'+esc(t.faq)+'</h2>'+(all?'':more('/faq',ui[10]))+'</div>'+rows.slice(0,all?24:5).map(([q,a])=>'<details class=faqrow><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</section>'}
async function fill(sel,c,n){
 try{const d=await api({c});$(sel).innerHTML=cards(d,n);if(c===0&&$('#total'))$('#total').textContent=fmt(d.total);applyMoney()}catch{$(sel).innerHTML=err()}
}
async function home(){
 const H=landingText[lang]||landingText.en
 const external='target="_blank" rel="noopener noreferrer"'
 const official='https://www.uidbuy.com/'
 const seasonal=Date.now()<Date.UTC(2026,11,26)
 const showEvent=seasonal&&!sessionStorage.getItem('u51hideEvent')
 const shelves=[1,2,6]
 const head=$('header')
 document.body.classList.add('landing')
 main.className='landingBody'
 const topAd=document.createElement('aside')
 topAd.className='campaign51'
 if(showEvent){
 topAd.innerHTML='<a href="'+official+'" '+external+'><img alt="UIDBuy · '+esc(H[23])+'" src="/home/1.webp"></a><button aria-label="'+esc(ui[19])+'">×</button>'
 head.before(topAd)
 topAd.querySelector('button').onclick=()=>{topAd.remove();sessionStorage.setItem('u51hideEvent','1')}
 }
 const loupe=icon('M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6')
 const magnify=icon('M3 4h18v16H3zM4 17l5-6 4 4 3-3 5 5M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0')
 const title=t.hero
 const search='<form class="search officialSearch" action="/spreadsheet"><input type="search" name="q" aria-label="'+esc(t.search)+'" placeholder="'+esc(H[1])+'"><a class=cam href="/image-search" title="'+esc(t.imgSearch)+'" aria-label="'+esc(t.imgSearch)+'">'+magnify+'</a><button class="btn primary">'+loupe+esc(t.search)+'</button></form>'
 const quick=[4,2,6,1].map((c,i)=>'<a href="/spreadsheet?c='+c+'">'+esc(H[i+2])+'</a>').join('')
 const steps=[4,5,7].map((k,i)=>'<a href="/guides/'+topics[k][0]+'"><em>'+(i+1)+'</em><b>'+esc(i===2&&lang==='en'?'INTL ship':H[i*2+6])+'</b><span>• '+esc(H[i*2+7])+'</span></a>').join('')
 const service=[4,8,5,7].map((n,i)=>'<a href="/guides/'+topics[n][0]+'"><img loading=lazy alt="" src="/home/'+(i+4)+'.webp"><h3>'+esc(H[i+14])+'</h3><p>'+esc(H[18+i])+'</p></a>').join('')
 const cards51=[[8,'/guides/buying-guide',ui[12]],[10,official+'help',t.faq],[11,official,H[23]]].map(([i,href,name])=>'<a '+(href.startsWith('https:')?external:'')+' href="'+href+'"><img loading=lazy src="/home/'+i+'.webp" alt="'+esc(name)+'">'+(lang==='en'?'':'<b>'+esc(name)+' ↗</b>')+'</a>').join('')
 const sound=icon('M3 9h5l11-5v16L8 15H3zM8 9v6l2 6H6l-2-6M22 9v6')
 main.innerHTML='<section class=sky51><div class="wrap skyInner"><div class=main51><h1>'+esc(title)+'</h1><div class=searchBorder>'+search+'</div><div class=quick51>'+(seasonal?'<a class=miniEvent href="'+official+'" '+external+'><img src="/home/2.webp" alt="UIDBuy · '+esc(H[23])+'"></a>':'')+quick+'</div></div><div class=steps51>'+steps+'</div></div></section><div class=notice51><div class=wrap>'+sound+'<b>'+esc(H[12])+'</b><a href="/guides/shipping-estimator">'+esc(topics[7][1])+' →</a></div></div><section class=support51><div class=wrap><div class=promos51>'+cards51+'</div><h2>'+esc(H[13])+'</h2><div class=services51>'+service+'</div></div></section><div class="wrap landingShelf"><div class=row><h2>'+esc(t.hero)+' <small id=total></small></h2>'+more('/spreadsheet',t.browse)+'</div>'+tabs()+'<section class=section><div class=row><h2>'+esc(t.latest)+'</h2>'+more('/spreadsheet')+'</div><div class=grid id=recent>'+loading+'</div></section>'+shelves.map(i=>'<section class=shelf><div><h2>'+esc(ct(i))+'</h2>'+more('/spreadsheet?c='+i)+'</div><div id=s'+i+' class=grid>'+loading+'</div></section>').join('')+guides()+faqHtml()+'</div>'
 const shelf=$('.landingShelf')
 $('.sky51').after(shelf)
 const notes=document.querySelector('[data-field-notes=home]')
 if(notes)shelf.querySelector('#recent').closest('section').after(notes)
 shelf.querySelector('.row h2').firstChild.textContent=t.all+' · '
 const tool=document.createElement('aside')
 tool.className='dock51'
 tool.innerHTML=[['/guides/buying-guide',ui[12],icon('M5 4l14 8-14 8z')],['/spreadsheet',t.sheet,icon('M2 3h3l3 13h11l3-10H6M9 20h1M17 20h1')],['/image-search',t.imgSearch,cam],['/faq',t.faq,icon('M3 15v-3a9 9 0 1 1 18 0v5a4 4 0 0 1-4 4h-4M3 12h4v6H3zM17 12h4v6h-4z')],['/guides/shipping-estimator',H[24],icon('M2 10L22 2l-7 20-4-8zM11 14L22 2')]].map(([p,n,svg])=>'<a href="'+p+'" title="'+esc(n)+'" aria-label="'+esc(n)+'">'+svg+'</a>').join('')+'<button title="'+esc(H[22])+'" aria-label="'+esc(H[22])+'">'+icon('M4 4h16M5 14l7-7 7 7M12 7v14')+'</button>'
 document.body.append(tool);tool.querySelector('button').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
 head.querySelector('nav').insertAdjacentHTML('afterend','<div class=scrollSearch>'+search+'</div>')
 const sync=()=>head.classList.toggle('solid51',window.scrollY>topAd.offsetHeight+20)
 sync();window.addEventListener('scroll',sync,{passive:true})
 fill('#recent',0,6)
 shelves.forEach(i=>fill('#s'+i,i,6))
}
async function sheet(){
 const id=term.match(/^(?:https?:\/\/(?:www\.)?weidian\.com\/item\.html\?itemID=)?(\d{8,12})(?:&.*)?$/i)?.[1]
 main.innerHTML='<div class="row pagehead"><h1>'+esc(t.sheet)+'<span id=total class=pill>…</span></h1>'+searchBar()+'</div>'+tabs()+'<div class=row><strong>'+esc(term||ct(cat))+'</strong><div class=flex><button class=on aria-label="'+esc(ui[17])+'">'+icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')+'</button><button aria-label="'+esc(ui[18])+'">'+icon('M3 5h18M3 12h18M3 19h18')+'</button></div></div><div class=grid>'+loading+'</div><div class=pages></div>'
 const grid=$('.grid')
 document.querySelectorAll('.flex button').forEach((el,i)=>el.onclick=()=>{grid.classList.toggle('list',!!i);$('.flex .on').classList.remove('on');el.classList.add('on')})
 const d=await api({c:cat,page,q:id||sourceQuery(term,lang)})
 $('#total').textContent=fmt(d.total)
 grid.innerHTML=cards(d)||'<div class=status><p>'+esc(t.empty)+'</p>'+(id?'<a class="btn primary" href="https://www.uidbuy.com/product/3/'+id+'" target=_blank rel=noopener>'+esc(t.buy)+' · '+id+' ↗</a>':more('/spreadsheet',t.all))+'</div>'
 const max=Math.ceil(d.total/60),href=n=>'/spreadsheet?'+new URLSearchParams({c:cat,q:term,page:n})
 if(max>1){
 $('.pages').innerHTML='<a class="btn '+(page<=1?'disabled':'')+'" href="'+href(Math.max(1,page-1))+'">‹ '+esc(t.prev)+'</a><form><input aria-label="'+esc(t.page)+'" class=box type=number required min=1 max='+max+' value='+page+'> / '+max+'</form><a class="btn '+(page>=max?'disabled':'')+'" href="'+href(Math.min(max,page+1))+'">'+esc(t.next)+' ›</a>'
 $('.pages form').onsubmit=e=>{e.preventDefault();location.assign(href(+$('.pages input').value))}
 }
 applyMoney();$('.tabs .on')?.scrollIntoView({block:'nearest',inline:'center'})
}
async function categoriesPage(){
 main.innerHTML='<section class=section><h1>'+esc(t.categories)+'</h1>'+searchBar()+'<div class=tiles>'+cats.slice(1).map((x,i)=>'<a id=c'+(i+1)+' href="/spreadsheet?c='+(i+1)+'"><b>'+esc(ct(i+1))+'</b></a>').join('')+'</div></section>'
 let i=0
 async function load(){while(i<11){const n=++i;try{const d=await api({c:n});if(d.items.length){$('#c'+n).insertAdjacentHTML('afterbegin',img(d.items[0].photo));$('#c'+n).insertAdjacentHTML('beforeend',' · '+fmt(d.total))}}catch{}}}
 await Promise.all([load(),load(),load()])
}
function preview(p){$('dialog img').src=p;$('dialog').showModal()}
function thumbs(a,cls){return '<div class="'+cls+'">'+a.map((v,i)=>'<button data-img="'+esc(v)+'">'+img(v,'',i>10)+'</button>').join('')+'</div>'}
document.addEventListener('click',e=>{
 if(e.target.closest('.retry'))location.reload()
 const b=e.target.closest('[data-img]');if(b){if(b.closest('.thumbs'))$('#big').src=b.dataset.img;else preview(b.dataset.img)}
})
async function showProduct(){
 const item=path.slice(8),d=await api({item}),n=d.local||ln(d.title)
 document.title=n+' | UIDBuy'
 const pics=d.photos||[],extra=d.details.filter(x=>!pics.includes(x)),match=params.get('match')
 main.innerHTML='<div class=narrow><div class=bread><a href="/spreadsheet">'+esc(t.sheet)+'</a>　/　'+esc(n)+'</div><section class=detail><div><div class="row muted">'+esc(t.gallery)+'<span>'+pics.length+'</span></div><button class=big><img id=big src="'+esc(pics[0]||extra[0]||'')+'" alt="'+esc(n)+'"></button>'+thumbs(pics,'thumbs')+'</div><div><h1 title="'+esc(d.title)+'">'+esc(n)+'</h1>'+(d.title!==n?'<details class=muted><summary>'+esc(ui[21])+'</summary>'+esc(d.title)+'</details>':'')+'<small>'+esc(t.productId)+'　'+esc(d.id||'—')+'</small><div class=money>'+money(d.price)+'</div>'+(d.id?'<a class="btn primary wide" target=_blank rel="nofollow noopener" href="https://www.uidbuy.com/product/3/'+d.id+'">'+esc(t.buy)+' ↗</a><div class=actions><details class=agents><summary class="btn wide">'+esc(t.agents)+' ⌄</summary><div>'+d.agents.map(x=>'<a href="'+esc(x.url)+'" rel="nofollow noopener noreferrer" target=_blank>'+esc(x.name)+' ↗</a>').join('')+'</div></details><button id=copy class=btn>'+esc(t.copyItem)+'</button></div><div id=styles>'+loading+'</div>':'')+'</div></section><section class=cut><div class=row><h2>'+esc(t.qc)+'</h2><span>'+d.qc.length+'</span></div>'+(d.qc.length?thumbs(d.qc,'photos'):'<p>'+esc(t.noQc)+'</p>')+'</section>'+(extra.length?'<section class=cut><h2>'+esc(t.detailPhotos)+'</h2>'+thumbs(extra,'photos')+'</section>':'')+'</div>'
 applyMoney();$('.big').onclick=()=>preview($('#big').src)
 if(!d.id)return
 let link=d.original
 $('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(link);b.textContent=t.copied;setTimeout(()=>b.textContent=link===d.original?t.copyItem:t.copyStyle,1600)}catch{prompt(t.copyManually,link)}}
 const matched=pics.find(x=>new URL(x,'https://cnbuycha.com').href===match);if(matched)$('#big').src=matched
 let o
 try{o=await api({item},'/options')}catch{o={groups:[],skus:[]}}
 const box=$('#styles')
 if(!o.groups.length&&d.styles.length)o.groups=[{name:t.styles,values:d.styles.map((v,i)=>({...v,id:String(i)}))}]
 if(!o.groups.length){box.innerHTML='<p>'+esc(t.noStyles)+'</p><button class=inline id=reload>'+esc(t.retry)+'</button>';$('#reload').onclick=()=>showProduct().catch(()=>main.innerHTML=err());return}
 const chosen={},storeKey='variant51:'+item
 try{Object.assign(chosen,JSON.parse(sessionStorage.getItem(storeKey)||'{}'))}catch{}
 for(const [i,g] of o.groups.entries()){
 if(!g.values.find(x=>x.id===chosen[i]))delete chosen[i]
 const preset=g.values.find(v=>v.image&&v.image===match)
 if(preset&&sessionStorage.getItem('matched51')!==match){chosen[i]=preset.id;sessionStorage.setItem('matched51',match)}
 if(g.values.length===1)chosen[i]=g.values[0].id
 }
 const opt=v=>v.local&&v.local!==v.name?v.local:localOption(v.name,lang)
 box.innerHTML=o.groups.map((g,i)=>'<div class=pick><span class=title>'+esc(g.values.some(v=>v.image)?t.styles:opt(g))+'</span>　<span class=muted id=choice'+i+'></span></div><div class="'+(g.values.some(x=>x.image)?'options':'buttons')+'">'+g.values.map((v,j)=>'<button data-g="'+i+'" data-v="'+j+'" aria-label="'+esc(opt(v))+'" title="'+esc(opt(v)+' · '+v.name)+'" class="'+(v.image?'':'option')+'">'+(v.image?img(v.image,opt(v),j>=24):esc(opt(v)))+'</button>').join('')+'</div>').join('')+'<p class=muted id=hint></p>'
 function selectStyle(){
 const selected=o.groups.map((g,i)=>g.values.find(x=>x.id===chosen[i]))
 selected.forEach((v,i)=>$('#choice'+i).textContent=v?opt(v):'')
 const image=selected.find(x=>x?.image)?.image
 if(image&&!matched)$('#big').src=image
 for(const b of box.querySelectorAll('button')){const {g,v}=b.dataset;const on=chosen[g]===o.groups[g].values[v].id;b.classList.toggle('selected',on);b.ariaPressed=String(on)}
 const complete=selected.every(Boolean),sku=complete?o.skus.filter(s=>s.attrs.length===selected.length&&selected.every(v=>s.attrs.includes(v.id))):[]
 link=sku.length===1?sku[0].url:selected.length===1&&selected[0]?.link||d.original
 $('#copy').textContent=link===d.original?t.copyItem:t.copyStyle
 $('#hint').textContent=link===d.original?(complete?ui[11]:t.skuChoice):'SKU · '+(sku[0]?.id||'')
 sessionStorage.setItem(storeKey,JSON.stringify(chosen))
 }
 box.onclick=e=>{let b=e.target.closest('button');if(!b)return;const {g,v}=b.dataset;chosen[g]=o.groups[g].values[v].id;selectStyle();const photo=o.groups[g].values[v].image;if(photo)$('#big').src=photo}
 for(const group of box.querySelectorAll('.options')){
 let drag=null,scrolled=false
 group.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.button!==0)return;scrolled=false;drag=[e.clientY,group.scrollTop]}
 group.ondragstart=e=>e.preventDefault()
 group.onpointermove=e=>{if(!drag||!(e.buttons&1))return;if(Math.abs(drag[0]-e.clientY)>5){group.setPointerCapture(e.pointerId);scrolled=true;group.scrollTop=drag[1]+drag[0]-e.clientY}}
 group.onpointerup=group.onpointercancel=()=>{drag=null}
 group.addEventListener('click',e=>{if(scrolled){e.stopPropagation();scrolled=false}},true)
 }
 selectStyle()
}
async function imagePage(){
 const w=visualLabels[lc]||visualLabels.en
 main.innerHTML='<section class=narrow><h1>'+esc(t.imgSearch)+'</h1><p id=coverage></p><div class=drop><img id=preview hidden alt=""><label class="btn primary" for=file>'+cam+esc(t.uploadImage)+'</label><input hidden id=file type=file accept="image/jpeg,image/webp,image/png,image/gif"><p>'+esc(w[3])+'</p><div id=status></div><progress hidden></progress></div><div class=grid></div></section>'
 const m=await get('/index.json?v=51228'),bar=$('progress'),status=$('#status'),p=$('#preview')
 $('#coverage').textContent=t.all+' · '+fmt(m.indexedProductCount)+'　'+t.gallery+' · '+fmt(m.galleryImageCount+m.styleImageCount)+'　'+ui[13]+' '+m.updatedAt
 let running=0
 async function compare(file){
 if(!file)return
 const id=++running;bar.hidden=true;$('.grid').innerHTML=''
 if(!acceptsImage(file)){status.textContent=w[7];return}
 const src=URL.createObjectURL(file)
 try{
 p.src=src;p.hidden=false;await p.decode()
 const q=fingerprint(p);q.resize=resizeFingerprint(p)
 bar.hidden=false;bar.max=m.indexedImageCount;bar.value=0;status.textContent=t.searching
 const fetchPart=async url=>{
 let r
 for(let i=0;i<3;i++){if(id!==running)throw Error();try{r=await fetch(url);if(r.ok)return r}catch{}await new Promise(done=>setTimeout(done,400*(i+1)))}
 throw Error()
 }
 const result=await compactSearch(m,q,fetchPart,(n,total)=>{if(id===running){bar.value=n;status.textContent=t.searching+' '+fmt(n)+' / '+fmt(total)}},24,true)
 if(id!==running)return
 status.textContent=(result.weak?w[9]+' ':'')+t.matches+' · '+fmt(result.imageCount)
 $('.grid').innerHTML=result.items.map(({p})=>'<a class=card href="/product'+esc(p.path)+'?match='+encodeURIComponent(p.image)+'">'+img(p.image.replace(/^https:\/\/cnbuycha\.com/,''),ln(p.title))+'<strong>'+esc(ln(p.title))+'</strong></a>').join('')
 }catch{if(id===running)status.textContent=bar.hidden?t.imageError:w[8]}
 finally{URL.revokeObjectURL(src);if(id===running)bar.hidden=true}
 }
 $('#file').onchange=e=>{compare(e.target.files[0]);e.target.value=''}
 $('.drop').ondragover=e=>e.preventDefault()
 $('.drop').ondrop=e=>{e.preventDefault();compare(e.dataTransfer.files[0])}
 document.onpaste=e=>compare(e.clipboardData.files[0])
}
async function article(){
 const slug=path.split('/').pop(),i=topics.findIndex(x=>x[0]===slug),g=topics[i]
 if(!g)throw Error()
 document.title=g[1]+' | UIDBuy'
 const headings=[...document.querySelectorAll('.story h2,.story p')].map(x=>x.tagName==='H2')
 const body=await api({slug},'/editorial')
 main.innerHTML='<article class=story><a class=inline href="/guides">← '+esc(ui[0])+'</a><h1>'+esc(g[1])+'</h1>'+body.map((x,k)=>headings[k]?'<h2>'+esc(x)+'</h2>':'<p>'+esc(x)+'</p>').join('')+'<h3>'+esc(ui[6])+'</h3><a href="https://uidbuy.com/page/beginnerGuide" target=_blank rel=noopener>UIDBuy · '+esc(ui[12])+' ↗</a>　<a href="https://www.uidbuy.com/help" target=_blank rel=noopener>UIDBuy · '+esc(t.faq)+' ↗</a><hr>'+more('/guides/'+topics[(i+1)%10][0],topics[(i+1)%10][1])+'</article>'
}
async function init(){
 ;({ui,topics,faq}=await api({},'/editorial'));header();installFinder()
 if(!path.startsWith('/guides/'))main.innerHTML=loading
 if(path==='/')return home()
 if(path==='/spreadsheet')return sheet()
 if(path==='/categories')return categoriesPage()
 if(path==='/image-search')return imagePage()
 if(path==='/guides'){main.innerHTML=guides(true);return}
 if(path==='/faq'){main.innerHTML=faqHtml(true);return}
 if(product)return showProduct()
 return article()
}
init().catch(e=>{main.innerHTML=err()})
