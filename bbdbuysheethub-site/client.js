(()=>{
const currency=document.getElementById('currency'),nodes=[...document.querySelectorAll('[data-usd]')]
let last='USD'
function display(code,rates,date){
 for(let el of nodes){el.textContent=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency:code,currencyDisplay:'code'}).format(+el.dataset.usd*rates[code]);el.title=date||''}
 currency.value=last=code
 try{localStorage.setItem('bbd.currency',code)}catch{}
}
let info
async function convert(code){
 currency.disabled=true
 try{info??=await fetch('/rates').then(r=>r.json());if(!info.rates[code])throw Error();display(code,info.rates,info.date)}
 catch{currency.value=last;document.getElementById('fxerr').hidden=false}
 finally{currency.disabled=false}
}
currency.onchange=()=>{document.getElementById('fxerr').hidden=true;convert(currency.value)}
try{let c=localStorage.getItem('bbd.currency');if(c&&c!=='USD')convert(c)}catch{}
})()
// Mobile
;(()=>{
 const mobile=matchMedia('(max-width:680px)')
 const pager=document.querySelector('main>.pager'),story=document.querySelector('.story')
 const grid=document.querySelector('main>.grid'),original=pager?.innerHTML
 const parts=story?[...story.children].slice(2):[]
 let controls,chunk=0
 function layout(){
  controls?.remove()
  parts.forEach(el=>el.hidden=false)
  if(pager?.dataset.total&&grid){
   pager.innerHTML=original
   const input=pager.querySelector('input'),cards=[...grid.children]
   cards.forEach(el=>el.hidden=false)
   if(!mobile.matches)return
   const start=(+input.defaultValue-1)*3,total=Math.ceil(+pager.dataset.total/20)
   const block=Math.min(Math.max(0,Math.ceil(cards.length/20)-1),Number(location.hash.match(/^#part-([12])$/)?.[1]||0))
   const page=start+block+1
   cards.forEach((el,i)=>el.hidden=Math.floor(i/20)!==block)
   const href=n=>input.dataset.path+Math.ceil(n/3)+'#part-'+((n-1)%3)
   input.max=total;input.value=page
   input.onchange=()=>{if(input.value&&input.checkValidity())location.href=href(+input.value)}
   function link(n,label){
    const a=document.createElement('a');a.href=href(n);a.textContent=label;return a
   }
   pager.replaceChildren(input,' / '+total)
   if(page>1)pager.prepend(link(page-1,'← '+pager.dataset.prev))
   if(page<total)pager.append(link(page+1,pager.dataset.next+' →'))
  }
  if(!mobile.matches||!story||story.offsetHeight<innerHeight*3.95)return
  const groups=[[]],limit=innerHeight*3.05
  let top=parts[0].offsetTop
  parts.forEach((el,i)=>{
   const end=el.matches('h2,hr')?parts[i+1]||el:el
   if(groups.at(-1).length&&end.offsetTop+end.offsetHeight-top>limit){groups.push([]);top=el.offsetTop}
   groups.at(-1).push(el)
  })
  controls=document.createElement('div');controls.className='pager reader';story.after(controls)
  const render=n=>{
   chunk=n
   groups.forEach((g,i)=>g.forEach(el=>el.hidden=i!==n))
   const btn=(step,symbol)=>{
    const b=document.createElement('button');b.type='button';b.textContent=symbol;b.disabled=!groups[n+step]
    b.setAttribute('aria-label',symbol+' '+(n+step+1))
    b.onclick=()=>{render(n+step);scrollTo(0,0)}
    return b
   }
   controls.replaceChildren(btn(-1,'←'),(n+1)+' / '+groups.length,btn(1,'→'))
  }
  render(Math.min(chunk,groups.length-1))
 }
 layout()
 window.addEventListener('hashchange',()=>{if(pager?.dataset.total){layout();scrollTo(0,0)}})
 let width=innerWidth
 window.addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;layout()}})
 window.addEventListener('pageshow',e=>{if(e.persisted)layout()})
})()
