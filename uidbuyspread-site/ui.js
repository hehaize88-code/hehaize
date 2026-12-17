
const one=s=>document.querySelector(s), many=s=>[...document.querySelectorAll(s)]
const lang=one('#lang'),currency=one('#currency')
lang.onchange=()=>{const u=new URL(location.href);u.searchParams.set('lang',lang.value);location.assign(u)}
let latest
async function convert(){
 if(!latest)latest=fetch('/rates').then(r=>r.json()).catch(()=>null)
 const table=await latest
 const c=currency.value
 if(!table?.[c]){currency.value='USD';latest=null}
 const fmt=new Intl.NumberFormat(lang.value,{style:'currency',currency:currency.value})
 for(let el of many('[data-usd]'))el.textContent=fmt.format(Number(el.dataset.usd)*(table?.[currency.value]||1))
}
window.updatePrices=convert
try{const saved=localStorage.getItem('uid50.currency');if([...currency.options].some(x=>x.value===saved))currency.value=saved}catch{}
currency.onchange=()=>{try{localStorage.setItem('uid50.currency',currency.value)}catch{}convert()}
if(currency.value!=='USD')convert()
for(const f of many('form.search'))f.onsubmit=()=>{const m=f.q.value.match(/(?:itemID=|\/product\/3\/)(\d{6,})/i);if(m)f.q.value=m[1]}
function showPic(url){if(url){one('#mainpic').src=url;one('#zoom').href=url}}
for(const b of many('[data-pic]'))b.onclick=()=>{showPic(b.dataset.pic);const sim=one('#similar');if(sim){const u=new URL(sim.href);u.searchParams.set('pic',b.dataset.code);sim.href=u}if(b.closest('.qc'))one('#zoom').scrollIntoView({block:'center'})}
const btn=one('#copy')
if(btn){
 const groups=many('.group'),skus=JSON.parse(one('#skus').textContent),selected=new Map()
 const matches=attrs=>[...selected.values()].every(id=>attrs.includes(id))
 let url=btn.dataset.url
 for(const b of many('[data-opt]')){
  b.onclick=()=>{
   const g=b.dataset.group,id=b.dataset.opt,group=groups[+g],reset=selected.get(g)===id
   if(reset)selected.delete(g);else selected.set(g,id)
   if(!reset&&skus.length&&!skus.some(x=>matches(x[0]))){selected.clear();selected.set(g,id)}
   for(const child of many('[data-opt]'))child.setAttribute('aria-pressed',selected.get(child.dataset.group)===child.dataset.opt)
   for(const group of groups)group.querySelector('output').textContent=group.querySelector('[aria-pressed=true]')?.title||''
   showPic(reset?one('[data-pic]').dataset.pic:b.dataset.photo)
   const options=skus.filter(x=>matches(x[0]))
   const sku=selected.size===groups.length&&options.length===1?options[0]:null
   url=sku?sku[1]:btn.dataset.url
   btn.textContent=sku?btn.dataset.style:btn.dataset.base
   one('#hint').hidden=!!sku
   btn.disabled=selected.size>0&&!sku&&skus.length>0
   one('#note').textContent=sku?'SKU '+sku[2]:''
  }
 }
 for(const box of many('.choices')){
  let drag,stop=false
  box.addEventListener('mousedown',e=>{if(e.button!==0)return;e.preventDefault();drag=[e.clientY,box.scrollTop];stop=false})
  window.addEventListener('mousemove',e=>{if(!drag)return;const dy=e.clientY-drag[0];if(Math.abs(dy)>5){stop=true;box.scrollTop=drag[1]-dy}})
  window.addEventListener('mouseup',()=>drag=null)
  box.addEventListener('click',e=>{if(stop){e.stopPropagation();stop=false}},true)
 }
 btn.onclick=async()=>{try{await navigator.clipboard.writeText(url);one('#note').textContent='✓ '+btn.dataset.ok}catch{prompt(btn.textContent,url)}}
}

if(document.body.classList.contains('official')){
 const head=document.querySelector('header')
 const sync=()=>head.classList.toggle('scrolled',scrollY>85)
 sync()
 window.addEventListener('scroll',sync,{passive:true})
}
