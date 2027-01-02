function moneyScript(){
 const picker=document.querySelector('#currency')
 const fallback=JSON.parse(document.getElementById('rate-seed').textContent)
 let data=fallback
 try{
  const saved=JSON.parse(sessionStorage.getItem('fansbuy-rates'))
  if(saved?.rates?.USD===1&&Number(saved.rates.CNY)>0&&Date.parse(saved.date)>=Date.parse(fallback.date))data=saved
 }catch{}
 function apply(){
  const currency=picker.value
  const factor=Number(data.rates[currency])
  if(!Number.isFinite(factor)||factor<=0){picker.value='USD';return apply()}
  const format=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency})
  const date=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'medium'}).format(new Date(data.date))
  for(const n of document.querySelectorAll('[data-usd],[data-sku-cny]')){
   n.textContent=format.format((n.hasAttribute('data-sku-cny') ? Number(n.dataset.skuCny)/data.rates.CNY : Number(n.dataset.usd))*factor)
   n.title=(n.hasAttribute('data-sku-cny')?'CNY':'USD')+' / '+currency+' · '+date
  }
  const credit=document.querySelector('[data-rate-date]')
  if(credit)credit.textContent=date
  try{localStorage.setItem('fansbuy-currency',currency)}catch{}
 }
 let initial='USD'
 try{initial=localStorage.getItem('fansbuy-currency')||'USD'}catch{}
 if([...picker.options].some(o=>o.value===initial))picker.value=initial
 window.addEventListener('currency-refresh',apply)
 picker.addEventListener('change',apply)
 apply()
 fetch('/exchange-rates.json').then(r=>r.ok?r.json():null).then(fresh=>{
  if(fresh?.rates?.USD!==1||!(fresh.rates.CNY>0)||!(fresh.rates[picker.value]>0)||Date.parse(fresh.date)<Date.parse(data.date))return
  data=fresh
  try{sessionStorage.setItem('fansbuy-rates',JSON.stringify(data))}catch{}
  apply()
 }).catch(()=>{})
}
moneyScript();
