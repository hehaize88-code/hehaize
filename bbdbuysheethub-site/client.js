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
