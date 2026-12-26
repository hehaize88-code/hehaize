const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)), currency=$('header select'),byId=new Map(data.map(x=>[x.i,x]))
let saved=[]
function paint(){for(const a of all('[data-gbp]'))a.textContent=currency.value==='GBP'?'£'+a.dataset.gbp:money(a.dataset.gbp)}
function norm(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function match(a,v){return norm(v).trim().split(/\s+/).every(term=>norm([a.n,a.brand,a.col,a.fit,window.localText?.(a.n)].join(' ')).includes(term))}
const symbols={GBP:'£',USD:'$',EUR:'€',AED:'AED ',QAR:'QAR ',SAR:'SAR ',KWD:'KWD ',CAD:'CA$',AUD:'A$'}
let rates={GBP:1,USD:1.278887,EUR:1.194243,AED:4.696706,QAR:4.655143,SAR:4.79582,KWD:0.395859,CAD:1.835281,AUD:1.962104}
function money(gbp){
 const code=currency.value
 return symbols[code]+(Number(gbp)*rates[code]).toFixed(code==='KWD'?3:2)
}
function valid(r){return Object.keys(symbols).every(c=>Number.isFinite(r?.[c])&&r[c]>0)&&r.GBP===1}
let refreshed=0
function restore(){
 try{
  const code=localStorage.getItem('journal:currency')||'GBP'
  if(Object.hasOwn(symbols,code))currency.value=code
  const cache=JSON.parse(localStorage.getItem('journal:rates'))
  if(valid(cache?.rates)){rates=cache.rates;refreshed=cache.time}
  saved=JSON.parse(localStorage.getItem('journal:saved')||'[]')
 }catch{}
 paint();refresh()
}
async function refresh(){
 if(currency.value==='GBP'||Date.now()-refreshed<86400000)return
 try{
  const response=await fetch('https://open.er-api.com/v6/latest/GBP',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4500)})
  const payload=await response.json()
  if(payload.base_code!=='GBP'||!valid(payload.rates))return
  rates=payload.rates;refreshed=Date.now();paint()
  localStorage.setItem('journal:rates',JSON.stringify({rates,time:refreshed}))
 }catch{}
}
currency.onchange=()=>{
 try{localStorage.setItem('journal:currency',currency.value)}catch{}
 paint();refresh()
}
restore()
window.addEventListener('pageshow',e=>{if(e.persisted)restore()})
window.addEventListener('storage',e=>{if(e.key?.startsWith('journal:'))restore()})
const msgs=all('.christmas-announcement-messages a'),pause=$('.christmas-announcement-control')
let paused=false,index=0
setInterval(()=>{if(paused)return
 index=(index+1)%msgs.length
 msgs.forEach((a,i)=>{a.style.opacity=+(i===index);a.style.pointerEvents=i===index?'auto':'none';a.tabIndex=i===index?0:-1;a.setAttribute('aria-hidden',i!==index)})
},5000)
const pauseIcon=pause.innerHTML
pause.onclick=()=>{paused=!paused;pause.innerHTML=paused?'▶':pauseIcon;pause.setAttribute('aria-label',paused?'Play announcements':'Pause announcements')}
all('.home-product-row').forEach(row=>{
 const rail=row.lastElementChild
 row.querySelectorAll('button').forEach((b,i)=>{b.disabled=false;b.onclick=()=>{
 const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft
 rail.scrollTo({left:i&&rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-1?0:!i&&rail.scrollLeft<1?rail.scrollWidth:rail.scrollLeft+(i?step:-step),behavior:'smooth'})}})
})
const qs=all('main button[aria-expanded]')
qs.forEach(b=>b.onclick=()=>qs.forEach(a=>{
 const open=b===a&&a.getAttribute('aria-expanded')!=='true'
 a.setAttribute('aria-expanded',open);a.nextElementSibling.hidden=!open;a.querySelector('svg').classList.toggle('rotate-180',open)
}))
function model(x,v){return v==='Phantom'?x.n.startsWith(v):x.n.toLowerCase().includes(v.toLowerCase())}
function check(x,k,v){
 if(k==='Price')return ['Under £20','£20–£100','£100–£110','Over £110'][x.price<20?0:x.price<100?1:x.price<=110?2:3]===v
 if(k==='Model')return model(x,v)
 if(k==='Colour')return x.colours.includes(v)
 return x.ground===v
}
function button(t,cb,css='action'){const b=document.createElement('button');b.type='button';b.textContent=t;b.className=css;b.onclick=cb;return b}
const main=$('main[data-list]')
if(main){
 const grid=$('#products'),facets=$('#facets'),sort=$('#sort'),pages=$('#pages'),filters=all('#facets [data-kind]'),items=all('#products article').map(el=>({el,x:byId.get(+el.dataset.sku)}))
 const clear=button('Clear filters',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',false));render()})
 const close=button('View products',()=>facets.classList.remove('shown'),'action mobileClose')
 facets.prepend(close,clear)
 $('#filters').onclick=()=>{facets.classList.add('shown');close.focus()}
 document.addEventListener('keydown',e=>{if(e.key==='Escape')facets.classList.remove('shown')})
 function render(page=1){
  const active=filters.filter(b=>b.getAttribute('aria-pressed')==='true')
  clear.hidden=!active.length
  const selected=items.filter(({x})=>(!main.dataset.line||x.n.startsWith(main.dataset.line))&&active.every(b=>check(x,b.dataset.kind,b.dataset.value)))
  selected.sort(({x:a},{x:b})=>({'price-asc':a.price-b.price,'price-desc':b.price-a.price,new:a.rank-b.rank,az:a.n.localeCompare(b.n)})[sort.value]||0)
  items.forEach(({el})=>el.hidden=true)
  selected.slice((page-1)*24,page*24).forEach(({el})=>{grid.append(el);el.hidden=false})
  const count=selected.length
  $('#total').textContent=count+' product'+(count===1?'':'s')
  close.textContent='View '+count+' products'
  if(!count&&!grid.querySelector(":scope > button"))grid.append(clear.cloneNode(true))
  grid.querySelectorAll(':scope > button').forEach(b=>{if(count)b.remove();else b.onclick=clear.onclick})
  if(!pages)return
  const n=Math.ceil(count/24)
  pages.replaceChildren();pages.hidden=n<2
  function add(t,i){const b=button(t,()=>{render(i);window.scrollTo({top:sort.getBoundingClientRect().top+scrollY-96})},'')
   b.disabled=i<1||i>n;if(i===page)b.setAttribute('aria-current','page');pages.append(b)}
  add('Previous',page-1);for(let i=1;i<=n;i++)add(i,i);add('Next',page+1)
 }
 filters.forEach(b=>b.onclick=()=>{const selected=b.getAttribute('aria-pressed')!=='true';filters.filter(a=>a.dataset.kind===b.dataset.kind).forEach(a=>a.setAttribute('aria-pressed',a===b&&selected));render()})
 sort.onchange=()=>render();render()
}
const drawer=$('#drawer'),panel=$('#panel')
drawer.querySelector('button').onclick=()=>drawer.close()
drawer.onclick=e=>{if(e.target===drawer&&e.clientX<drawer.getBoundingClientRect().left)drawer.close()}
function link(u,t){const a=document.createElement('a');a.href=u;a.textContent=t;a.className='action';if(u.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}return a}
function result(x,redraw){
 const r=document.createElement('div'),a=link(x.u,''),img=new Image(),label=document.createElement('span'),p=document.createElement('b')
 r.className='result';a.className='';img.src=x.photo;img.loading='lazy';img.alt=''
 p.dataset.gbp=x.price;p.textContent=money(x.price)
 label.append(x.n,document.createElement('br'),p);a.append(img,label);r.append(a)
 if(redraw)r.append(button(saved.includes(x.i)?'Remove':'Save',()=>{
 saved=saved.includes(x.i)?saved.filter(i=>i!==x.i):[...saved,x.i]
 try{localStorage.setItem('journal:saved',JSON.stringify(saved))}catch{}redraw()
 },''))
 return r
}
function fill(root,search){
 const list=document.createElement('div'),input=document.createElement('input')
 input.type='search';input.placeholder='Search products';input.className='lookup';input.setAttribute('aria-label','Search products')
 function redraw(){
  list.replaceChildren()
  const rows=data.filter(x=>search?match(x,input.value):saved.includes(x.i))
  if(!rows.length)list.textContent=search?'No products found.':'No saved items yet.'
  rows.forEach(x=>list.append(result(x,redraw)))
 }
 if(search){root.append(input);input.oninput=redraw;input.focus()}
 root.append(list);redraw()
}
if($('#searchPage'))fill($('#searchPage'),true)
if($('#savedPage'))fill($('#savedPage'),false)
all('[data-open]').forEach(b=>b.onclick=()=>{
 const type=b.dataset.open
 drawer.querySelector('h2').textContent={menu:'Menu',search:'Search',bag:'Your bag',cookies:'Cookie settings'}[type]
 panel.replaceChildren();drawer.showModal()
 if(type==='menu')panel.append($('header nav').cloneNode(true))
 if(type==='search')fill(panel,true)
 if(type==='bag'){
  panel.innerHTML='<p>Your shopping bag and checkout are managed on BlackedOUT. Open the store and tap the bag to review your items.</p>'
  panel.append(link('https://blackedout.io/','Open BlackedOUT'))
  panel.insertAdjacentHTML('beforeend','<h3 class="mt-6">Saved products</h3>');fill(panel,false)
 }
 if(type==='cookies'){
  panel.innerHTML='<p>This preview remembers your preferred currency and saved items on this device. No advertising cookies are used by the journal.</p>'
  panel.append(button('Reset preferences',()=>{for(const k of ['saved','currency','rates','language'])localStorage.removeItem('journal:'+k);location.reload()}))
 }
})
$('#newsletter').onsubmit=e=>{e.preventDefault();panel.replaceChildren();drawer.querySelector('h2').textContent='Newsletter';panel.innerHTML='<p>Enter your email in the store footer to complete your subscription. No details have been sent.</p>';panel.append(link('https://blackedout.io/#footer-email','Continue to BlackedOUT'));drawer.showModal()}
if($('#support'))$('#support').onsubmit=e=>{
 e.preventDefault();const f=Object.fromEntries(new FormData(e.target))
 location.href='mailto:support@blackedout.io?subject='+encodeURIComponent('Order enquiry '+f.order)+'&body='+encodeURIComponent([f.name,f.email,f.message].join('\n'))
}
const sg=$('#studioGrid')
if(sg){
 const tpl=sg.firstElementChild,more=sg.nextElementSibling,steps=all('#studio ol button'),area=sg.parentElement,extra=document.createElement('div'),tabs=all('#studio button:not([data-sku])').slice(3,-1)
 area.after(extra)
 let family='All',ground='',stock=true,limit=12,boot,extras=new Set()
 tabs.forEach(b=>b.dataset.filter=b.textContent)
 const boots=data.filter(x=>!x.category).sort((a,b)=>a.best-b.best)
 function draw(){
  sg.replaceChildren()
  const rows=boots.filter(x=>(family==='All'||model(x,family))&&(!ground||x.ground===ground)&&(!stock||x.available!==false))
  more.hidden=limit>=rows.length
  tabs.forEach(b=>{const t=b.dataset.filter;const on=t===family||t===ground||t==='In stock'&&stock;b.setAttribute('aria-pressed',on);b.classList.toggle('pick',on&&t!=='In stock');b.classList.toggle('unpick',!on)})
  for(const x of rows.slice(0,limit)){
   const el=tpl.cloneNode(true);el.dataset.sku=x.i;el.querySelector('img').src=x.photo;el.querySelector('p').textContent=x.n
   el.querySelector('[data-gbp]').dataset.gbp=x.price;el.onclick=()=>{boot=x;stage(1)};sg.append(el)
  }
  if(!rows.length)sg.textContent='No matches. Try another filter.'
  paint()
 }
 tabs.forEach(b=>b.onclick=()=>{let t=b.dataset.filter;if(t==='In stock')stock=!stock;else if(['SG','FG'].includes(t))ground=ground===t?'':t;else family=t;limit=12;draw()})
 more.onclick=()=>{limit+=12;draw()}
 function stage(i){
  steps.forEach((b,j)=>{b.disabled=j>0&&!boot;b.classList.toggle('pick',j===i);b.classList.toggle('unpick',j!==i);if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
  area.hidden=i!==0;extra.replaceChildren()
  if(i){
   extra.append(result(boot))
   for(const x of data.filter(x=>x.category==='accessories')){
    if(i===2&&!extras.has(x))continue
    const row=result(x);extra.append(row)
    if(i===1)row.append(button(extras.has(x)?'Remove':'+ Add',()=>{if(extras.has(x))extras.delete(x);else extras.add(x);stage(1)},''))
   }
   const sum=document.createElement('strong')
   sum.dataset.gbp=([...extras].reduce((a,x)=>a+Number(x.price),Number(boot.price))).toFixed(2)
   extra.append('Total ',sum,document.createElement('br'))
   if(i===1)extra.append(button('Review',()=>stage(2)))
   else{extra.append('Select these items and sizes again in the store to complete your bundle.',document.createElement('br'),link('https://blackedout.io/bundles#studio','Build on BlackedOUT'))}
   paint()
  }
 }
 steps.forEach((b,i)=>b.onclick=()=>stage(i));draw()
}
