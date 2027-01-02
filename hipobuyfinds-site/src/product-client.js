(()=>{
 const root=document.querySelector('[data-product-view]')
 if(!root)return
 const model=JSON.parse(root.querySelector('.pd-model').textContent)
 const main=root.querySelector('.pd-main img')
 const mainLink=root.querySelector('.pd-main')
 const copyButton=root.querySelector('[data-copy-item]')
 const status=root.querySelector('.pd-status')
 const cost=root.querySelector('.pd-price [data-usd]') || root.querySelector('.pd-price')
 const fields=[...root.querySelectorAll('[data-option-field]')]
 const selected=new Map()
 let target=copyButton?.dataset.copyItem
 const setImage=src=>{if(src&&main){main.src=src;mainLink.href=src}}
 const incoming=new Set((new URLSearchParams(location.search).get('options')||'').split(',').slice(0,12))
 for(const field of fields){
   const values=[...field.querySelectorAll('[data-option]')]
   if(values.length===1)selected.set(field,values[0].dataset.option)
   const matching=values.filter(v=>v.dataset.picture&&v.dataset.picture===model.photo)
   if(matching.length===1)selected.set(field,matching[0].dataset.option)
   const restored=values.find(v=>incoming.has(v.dataset.option))
   if(restored&&model.skus.some(s=>s.attrs.includes(restored.dataset.option)&&[...selected].every(([f,id])=>f===field||s.attrs.includes(id)))){
     selected.set(field,restored.dataset.option)
     if(restored.dataset.picture)setImage(restored.dataset.picture)
   }
 }
 root.querySelectorAll('[data-gallery]').forEach(b=>b.addEventListener('click',()=>setImage(b.dataset.gallery)));
 function update(){
   const chosen=[...selected.values()]
   for(const link of document.querySelectorAll('header .locale-menu a[lang]')){
     const next=new URL(link.href);
     if(chosen.length)next.searchParams.set('options',chosen.join(','));
     else next.searchParams.delete('options');
     link.href=next.href;
   }
   const matches=chosen.length===fields.length?model.skus.filter(s=>s.attrs.length===chosen.length&&chosen.every(k=>s.attrs.includes(k))):[]
   const exact=matches.length===1?matches[0]:null
   for(const [index,field] of fields.entries()){
     const previous=fields.slice(0,index).map(f=>selected.get(f)).filter(Boolean)
     for(const b of field.querySelectorAll('[data-option]')){
       b.setAttribute('aria-pressed',String(selected.get(field)===b.dataset.option))
       b.disabled=!model.skus.some(s=>s.attrs.includes(b.dataset.option)&&previous.every(v=>s.attrs.includes(v)))
     }
     const label=field.querySelector('.pd-selected')
     label.textContent=[...field.querySelectorAll('[data-option]')].find(b=>b.dataset.option===selected.get(field))?.title||''
   }
   if(copyButton){
     target=copyButton.dataset.copyItem
     if(exact){
       target=exact.url
     }
     copyButton.disabled=!!chosen.length&&!exact
     copyButton.textContent=chosen.length?copyButton.dataset.styleText:copyButton.dataset.itemText
   }
   if(cost){
     if(exact?.price!=null)cost.dataset.skuCny=String(exact.price)
     else delete cost.dataset.skuCny
     window.dispatchEvent(new CustomEvent('currency-refresh'))
   }
   status.textContent=chosen.length&&!exact?model.hint:''
   if(exact?.image)setImage(exact.image)
 }
 root.addEventListener('click',async ev=>{
   const b=ev.target.closest('button')
   if(!b)return
   if(b.dataset.photo){
     setImage(b.dataset.photo)
     for(const thumb of root.querySelectorAll('[data-photo]'))thumb.setAttribute('aria-pressed',String(thumb===b))
     if(copyButton){target=b.dataset.styleUrl||'';copyButton.disabled=!target;copyButton.textContent=copyButton.dataset.styleText;status.textContent=target?'':model.hint}
     return
   }
   if(b.dataset.option){
     const field=b.closest('[data-option-field]')
     selected.set(field,b.dataset.option)
     for(const later of fields.slice(fields.indexOf(field)+1)){
       const pos=fields.indexOf(later)
       const needed=fields.slice(0,pos+1).map(f=>selected.get(f)).filter(Boolean)
       if(!model.skus.some(s=>needed.every(v=>s.attrs.includes(v))))selected.delete(later)
     }
     if(b.dataset.picture)setImage(b.dataset.picture)
     update()
   }
   if(b===copyButton&&target){
     try{await navigator.clipboard.writeText(target);status.textContent=copyButton.dataset.success}
     catch{const input=document.createElement('input');input.readOnly=true;input.value=target;input.setAttribute('aria-label',copyButton.dataset.manual);status.replaceChildren(document.createTextNode(copyButton.dataset.manual+' '),input);input.focus();input.select()}
   }
 })
 for(const panel of root.querySelectorAll('.pd-choices')){
   let drag;
   panel.addEventListener('pointerdown', ev=>{if(ev.pointerType==='mouse'&&ev.button===0&&panel.scrollHeight>panel.clientHeight)drag={id:ev.pointerId,y:ev.clientY,top:panel.scrollTop}});
   panel.addEventListener('pointermove',ev=>{
     if(!drag||drag.id!==ev.pointerId||!(ev.buttons&1)){drag=null;return}
     const dy=ev.clientY-drag.y;
     if(Math.abs(dy)>5){panel.setPointerCapture(ev.pointerId);panel.scrollTop=drag.top-dy;drag.moved=true;ev.preventDefault()}
   });
   panel.addEventListener('pointerup',()=>{if(drag?.moved)panel.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()},{capture:true,once:true});drag=null});
   panel.addEventListener('pointercancel',()=>{drag=null});
 }
 if(fields.length)update()
})();
