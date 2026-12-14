(()=>{
const menu=document.querySelector('.language-menu'),fx=document.querySelector('#currency'),sort=document.querySelector('#sort'),lang=document.documentElement.lang,t=JSON.parse(document.getElementById('page-config').textContent).sourceLabels
document.addEventListener('click',e=>{for(let el of [menu,document.querySelector('.pd-agent')])if(el&&!el.contains(e.target))el.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false})
if(sort)sort.onchange=()=>{let u=new URL(location.href);u.searchParams.set('sort',sort.value);u.searchParams.delete('page');location.href=u}
for(let a of menu.querySelectorAll('a'))a.addEventListener('click',()=>{let link=new URL(a.href),current=new URL(location.href);link.search=current.search;a.href=link})
let rates,seq=0
const msg=document.createElement('output');msg.className='currency-info';fx.after(msg)
try{fx.value=localStorage.getItem('cnshopper-currency')||'USD'}catch{}
async function update(){
 const id=++seq,target=fx.value||'USD'
 msg.textContent=''
 try{
 if(target!=='USD'){msg.textContent='…';rates??=await fetch('/api/rates').then(r=>r.json())}
 if(seq!==id)return
 const factor=target==='USD'?1:rates.rates[target]
 if(!(factor>0))throw Error()
 msg.textContent=''
 const fmt=new Intl.NumberFormat(lang,{style:'currency',currency:target,currencyDisplay:'code'})
 fx.title=target==='USD'?'USD':rates.date+' · '+rates.source
 for(const el of document.querySelectorAll('[data-usd]')){el.textContent=fmt.format(Number(el.dataset.usd)*factor);el.title=fx.title}
 try{localStorage.setItem('cnshopper-currency',target)}catch{}
 }catch{if(seq!==id)return;fx.value='USD';await update();msg.textContent='⚠ USD';msg.title=t[34]}
}
fx.onchange=update;update()
})()
