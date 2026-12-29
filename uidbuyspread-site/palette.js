;(()=>{
const d=document.querySelector('#findbox')
if(!d)return
const find=s=>d.querySelector(s), input=find('input[type=search]'),form=find('form'),results=find('#fbresults'),photoEl=find('#photo'),dropEl=find('#drop'),statusEl=find('#status'),hits=find('#hits'),menu=find('#fbmenu')
let timer,request,current=-1,mode='',opener,gen=0
function reset(){
 find('.pick')?.classList.remove('pick');clearTimeout(timer);request?.abort();gen++;results.replaceChildren();current=-1
 window.stopPhoto?.();hits.replaceChildren();find('#preview').hidden=true;find('progress').hidden=true;statusEl.textContent=''
}
function open(f){
 if(d.open)return
 opener=f;mode='';reset();find('.pick')?.classList.remove('pick');menu.hidden=false;input.value=f.q.value;d.showModal();d.scrollTop=0;input.focus();input.select()
 if(input.value)update()
}
for(const f of document.querySelectorAll('form.search')){
 f.addEventListener('click',e=>{if(!e.target.closest('.camera')){e.preventDefault();open(f)}})
 f.q.oninput=()=>{open(f);input.setSelectionRange(input.value.length,input.value.length)};f.q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();open(f)}};f.onsubmit=e=>{e.preventDefault();open(f)}
 f.querySelector('.camera').onclick=e=>{e.preventDefault();open(f);photoEl.click()}
}
d.onclose=()=>{reset();opener?.q.blur()}
d.onclick=e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}
find('#fbclose').onclick=()=>d.close()
find('#fbphoto').onclick=()=>photoEl.click()
function add(title,url,external=false){
 const a=document.createElement('a');a.textContent=title;a.href=url
 if(external){a.target='_blank';a.rel='noopener noreferrer'}
 results.append(a);return a
}
const local=params=>'/?'+new URLSearchParams({lang:document.documentElement.lang,...params})
function classify(s){
 let id=s.match(/^\d{9,11}$/)?.[0]
 if(/^https?:/i.test(s)){
 try{let url=new URL(s)
 if(/(^|\.)weidian\.com$/i.test(url.hostname))id=url.searchParams.get('itemID')||url.searchParams.get('itemId')
 if(/(^|\.)uidbuy\.com$/i.test(url.hostname))id=url.pathname.match(/^\/product\/3\/(\d+)/)?.[1]
 }catch{}
 }
 return /^\d{6,15}$/.test(id)?id:null
}
function update(){
 reset();const s=input.value.trim(),id=classify(s)
 menu.hidden=!!(s||mode)
 if(mode)statusEl.textContent=(mode==='compare'?d.dataset.compare+' · ':'')+'Weidian URL / '+d.dataset.id
 if(!s)return
 if(id){
 add(d.dataset.buy+' · '+id,'https://www.uidbuy.com/product/3/'+id,true)
 add('Weidian · '+id,'https://weidian.com/item.html?itemID='+id,true)
 if(mode==='compare'){
 add('Oopbuy · '+id,'https://oopbuy.com/goods/details?id='+id+'&channel=weidian',true)
 add('Superbuy · '+id,'https://www.superbuy.com/en/page/buy/?url='+encodeURIComponent('https://weidian.com/item.html?itemID='+id),true)
 add(d.dataset.price+' · UIDBuy','https://www.uidbuy.com/estimation',true)
 }
 }
 if(/^(?=.*\d)[a-z0-9-]{10,35}$/i.test(s)){add(d.dataset.track+' · 17TRACK ↗','https://www.17track.net/en/track#nums='+encodeURIComponent(s),true);return}
 if(id)return
 if(/^https?:/i.test(s)||mode){statusEl.textContent='Weidian URL / UIDBuy URL / '+d.dataset.id;return}
 add(d.dataset.search+' “'+s+'” ↵',local({q:s}))
 if(s.length<2)return
 const n=gen
 timer=setTimeout(async()=>{
 request=new AbortController()
 try{
 const res=await fetch('/suggest'+local({q:s}).slice(1),{signal:request.signal})
 const data=await res.json();if(n!==gen)return
 if(!res.ok)throw Error();if(!data.length){statusEl.textContent=d.dataset.empty;return}
 for(const x of data){
 const a=add(x.name,local({item:x.key})),im=new Image(),price=document.createElement('span')
 im.alt='';im.src=x.img;im.onerror=()=>im.remove();a.prepend(im);price.dataset.usd=x.price;price.textContent='$'+x.price;a.append(price)
 }
 if(currency.value!=='USD')window.updatePrices()
 }catch{}
 },210)
}
input.oninput=()=>{if(!input.value)mode='';update()}
form.onsubmit=e=>{e.preventDefault();(find('.pick')||results.querySelector('a'))?.click()}
input.onkeydown=e=>{
 if(e.isComposing||!['ArrowDown','ArrowUp'].includes(e.key))return
 find('.pick')?.classList.remove('pick');const links=[...d.querySelectorAll('#fbresults a,#fbmenu a,#fbmenu button,#hits a[href]')].filter(el=>el.offsetWidth)
 if(!links.length)return
 e.preventDefault();find('.pick')?.classList.remove('pick')
 current=current<0?(e.key==='ArrowDown'?0:links.length-1):(current+(e.key==='ArrowDown'?1:-1)+links.length)%links.length
 links[current].classList.add('pick');links[current].scrollIntoView({block:'nearest'})
}
find('.fbpaste').onclick=async()=>{
 input.focus()
 try{input.value=(await navigator.clipboard.readText()).trim().slice(0,400);update()}catch{statusEl.textContent='Ctrl + V / ⌘ + V'}
}
for(const b of d.querySelectorAll('[data-mode]'))b.onclick=()=>{mode=b.dataset.mode;input.value='';update();input.focus()}
async function image(file){
 if(!file)return
 reset();mode='';input.value='';menu.hidden=true;const n=gen
 statusEl.textContent=statusEl.dataset.find
 try{const lib=await import('/visual.js?v=29');if(n===gen)lib.run(file)}catch{statusEl.textContent=statusEl.dataset.fail}
}
photoEl.onchange=()=>{image(photoEl.files[0]);photoEl.value=''}
d.ondragover=e=>{e.preventDefault();dropEl.classList.add('over')}
d.ondragleave=()=>dropEl.classList.remove('over')
d.ondrop=e=>{e.preventDefault();dropEl.classList.remove('over');image(e.dataTransfer.files[0])}
d.onpaste=e=>{if(e.clipboardData.files.length){e.preventDefault();image(e.clipboardData.files[0])}}
})()
