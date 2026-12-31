export function visualClient(){
  const words=JSON.parse(document.getElementById('visual-words').textContent)
  const file=document.getElementById('visual-file'),input=document.getElementById('visual-url')
  const preview=document.getElementById('visual-preview'),state=document.getElementById('visual-status'),results=document.getElementById('visual-results')
  let sequence=0,objectURL,ranked=[],controller
  const hex=v=>(v&255).toString(16).padStart(2,'0')
  const bits=values=>{
    let s=''
    for(let i=0;i<values.length;i+=8){let byte=0;for(let j=0;j<8;j++)byte=byte*2+Number(values[i+j]);s+=hex(byte)}
    return s
  }
  async function signature(src){
    const image=new Image();image.src=src;await image.decode()
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
    function pixels(w,h) {
      canvas.width=w;canvas.height=h;ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)
      ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,w,h)
      return ctx.getImageData(0,0,w,h).data
    }
    const gray=data=>Array.from({length:data.length/4},(_,i)=>Math.round(.299*data[4*i]+.587*data[4*i+1]+.114*data[4*i+2]))
    const lum=gray(pixels(32,32)),dct=[],cos=Array.from({length:8},(_,k)=>Array.from({length:32},(_,n)=>Math.cos(Math.PI*(2*n+1)*k/64)))
    for(let y=0;y<8;y++)for(let x=0;x<8;x++){
      let sum=0
      for(let i=0;i<32;i++)for(let j=0;j<32;j++)sum+=lum[i*32+j]*cos[y][i]*cos[x][j]
      dct.push(sum)
    }
    const median=dct.slice(1).sort((a,b)=>a-b)[31],gradient=gray(pixels(9,8)),diff=[]
    for(let y=0;y<8;y++)for(let x=0;x<8;x++)diff.push(gradient[y*9+x+1]>gradient[y*9+x])
    const color=pixels(4,4),channels=[]
    for(let y=0;y<4;y+=2)for(let x=0;x<4;x+=2)for(let k=0;k<3;k++){
      let sum=0
      for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++)sum+=color[((y+dy)*4+x+dx)*4+k]
      channels.push(hex(Math.round(sum/4)))
    }
    return bits(dct.map(v=>v>median))+bits(diff)+channels.join('')+hex(Math.max(-127,Math.min(127,Math.round(Math.log(image.naturalWidth/image.naturalHeight)*32))))
  }
  async function scan(params,serial){
    const button=document.getElementById('scan-toggle'), progress=document.getElementById('scan-progress')
    const signal=controller.signal
    let paused=false,done=0,missing=0,pages=1,total=0
    button.hidden=false;button.textContent='Ⅱ';button.onclick=()=>{paused=!paused;button.textContent=paused?'▶':'Ⅱ'}
    const check=async()=>{while(paused&&serial===sequence)await new Promise(r=>setTimeout(r,250));if(serial!==sequence)throw Error()}
    const json=async path=>{const r=await fetch('/visual-api/'+path,{signal});if(!r.ok)throw Error();return r.json()}
    const query=params.get('sig'), target=params.get('url')
    const key=v=>{const u=new URL(v);return u.hostname.replace(/^www\./,'')+u.pathname}
    const score=(a,b)=>{
      const bytes=s=>s.match(/../g).map(x=>parseInt(x,16))
      const x=bytes(a),y=bytes(b);let sum=0
      for(let i=0;i<16;i++)sum+=(x[i]^y[i]).toString(2).replace(/0/g,'').length*(i<8?.65:.35)
      for(let i=16;i<28;i++)sum+=Math.abs(x[i]-y[i])*20/3060
      return sum+Math.min(5,3*Math.abs(((x[28]+128)%256)-((y[28]+128)%256))/32)
    }
    async function inspect(item,image){
      await check()
      if(!image)return
      const distance=target?(key(image)===key(target)?0:Infinity):score(query,await signature('/visual-api/thumb?url='+encodeURIComponent(image)))
      if(serial!==sequence||distance>28)return
      const prior=ranked.find(m=>String(m.id)===String(item.id))
      if(prior&&prior.distance<=distance)return
      ranked=ranked.filter(m=>m!==prior).concat({id:item.id,name:item.label||item.name,image,distance}).sort((a,b)=>a.distance-b.distance).slice(0,20)
      draw()
    }
    try{
      let recent
      try{recent=sessionStorage.getItem('last-catalog-product')}catch{}
      if(recent&&/^[a-zA-Z0-9-]+~\d+$/.test(recent)){
        try{
         const extra=await json('photos?id='+recent+'&lang='+params.get('lang'))
         const item={id:recent,name:extra.name}
         let pointer=0
         const testRecent=async()=>{while(pointer<extra.photos.length){await check();try{await inspect(item,extra.photos[pointer++])}catch{missing++}}}
         await Promise.all([testRecent(),testRecent(),testRecent()])
        }catch{}
      }
      for(let n=1;n<=pages;n++){
        await check()
        let data
        try{data=await json('list?p='+n+'&lang='+params.get('lang'))}
        catch{try{data=await json('list?p='+n+'&lang='+params.get('lang'))}catch{if(n===1)throw Error();missing+=20;continue}}
        if(n===1){pages=data.pages;total=data.total}
        let next=0
        async function lane(){
          while(next<data.items.length){
            const item=data.items[next++]
            await check()
            try{
              if(item.id===recent&&ranked.some(r=>r.id===recent&&r.distance===0)){done++;continue}
              if(item.coverPending){try{await inspect(item,item.image)}catch{missing++}}
              if(ranked.some(r=>r.id===item.id&&r.distance===0)){done++;continue}
              const extra=await json('photos?id='+item.id)
              if(extra.sellerMissing)missing++
              for(const url of extra.photos){if(url===item.image)continue;try{await inspect(item,url)}catch{missing++}}
            }catch{missing++}
            if(serial!==sequence)return
            done++
            progress.textContent=words.all+' · '+done+' / '+total+(missing?' · '+words.failed+' '+missing:'')
          }
        }
        await Promise.all([lane(),lane(),lane(),lane()])
      }
    }catch{if(serial===sequence)progress.textContent=words.imageError}
    finally{if(serial===sequence){button.hidden=true;draw()}}
  }
  async function search(upload,url){
    const serial=++sequence
    controller?.abort();controller=new AbortController();ranked=[]
    document.getElementById("scan-progress").textContent="";document.getElementById("scan-toggle").hidden=true;
    results.replaceChildren();state.textContent=words.searching;preview.hidden=true;preview.removeAttribute('src')
    if(objectURL)URL.revokeObjectURL(objectURL)
    try{
      const params=new URLSearchParams({lang:document.documentElement.lang})
      if(upload){
        if(upload.size>20*1024*1024||(upload.type&&!upload.type.startsWith('image/')))throw Error()
        objectURL=URL.createObjectURL(upload)
        params.set('sig',await signature(objectURL))
        if(serial!==sequence)return
        preview.src=objectURL;preview.hidden=false
      }else params.set('url',url)
      const response=await fetch('/visual-api/search?'+params,{signal:controller.signal}).catch(()=>({ok:false}))
      const matches=response.ok?await response.json():[]
      if(serial!==sequence)return
      ranked=matches
      draw()
      if(!matches.length||matches[0].distance>0){if(!matches.length)state.textContent=words.searching;void scan(params,serial)}
      else{
        const button=document.getElementById('scan-toggle')
        button.hidden=false;button.textContent=words.all
        button.onclick=()=>scan(params,serial)
      }
    }catch{
      if(serial!==sequence)return
      state.textContent=words.imageError
      const button=document.getElementById('scan-toggle')
      button.textContent=words.retry;button.hidden=false
      button.onclick=()=>search(upload,url)
    }
  }
  function draw(){
    state.textContent=ranked.length?words.matches+' · '+ranked.length:words.empty
    const links=ranked.map(m=>{
      const a=document.createElement('a');a.className='card';a.href=words.base+'product/'+m.id+'/?photo='+encodeURIComponent(m.image)
      const div=document.createElement('div');div.className='photo';const im=document.createElement('img');im.src=m.image;im.loading='lazy';im.alt=m.name;im.referrerPolicy='no-referrer';div.append(im)
      const name=document.createElement('h3');name.textContent=String(m.name||"").replace(/&#0*39;/g,"'").replace(/&amp;/g,'&');a.append(div,name);return a
    })
    results.replaceChildren(...links)
  }
  file.addEventListener('finder-image',e=>search(e.detail))
  file.closest('dialog')?.addEventListener('stop-visual',()=>{sequence++;controller?.abort()})
  file.addEventListener('change',()=>{if(file.files[0])search(file.files[0]);file.value=''})
  document.getElementById('visual-form').addEventListener('submit',e=>{e.preventDefault();if(input.value.trim())search(null,input.value.trim())})
  document.addEventListener('paste',e=>{
    if(file.closest('dialog:not([open])'))return
    const pasted=[...(e.clipboardData?.items||[])].find(item=>item.kind==='file'&&item.type.startsWith('image/'))?.getAsFile()
    if(pasted){e.preventDefault();search(pasted)}
  })
  const zone=document.getElementById('visual-drop')
  zone.addEventListener('dragover',event=>{event.preventDefault();zone.classList.add('over')})
  zone.addEventListener('dragleave',()=>zone.classList.remove('over'))
  zone.addEventListener('drop',event=>{event.preventDefault();zone.classList.remove('over');if(event.dataTransfer.files[0])search(event.dataTransfer.files[0])})
}

export function bindProduct(){
 const root=document.querySelector('[data-product-view]')
 if(!root)return
 const model=JSON.parse(root.querySelector('.pd-model').textContent)
 try{sessionStorage.setItem('last-catalog-product',location.pathname.split('/')[3])}catch{}
 const main=root.querySelector('.pd-main img')
 const mainLink=root.querySelector('.pd-main')
 const copyButton=root.querySelector('[data-copy-item]')
 const status=root.querySelector('.pd-status')
 const fields=[...root.querySelectorAll('[data-option-field]')]
 const selected=new Map()
 let target=copyButton?.dataset.copyItem
 const setImage=src=>{
   if(!src||!main)return
   main.src=src
   mainLink.href=src
   const counter=mainLink.querySelector('output')
   if(counter){
     const index=model.gallery.indexOf(src)
     counter.hidden=index<0
     if(index>=0)counter.textContent=(index+1)+' / '+model.gallery.length
   }
 }
 const tiles=root.querySelector('.pd-tiles')
 if(tiles){
   let drag=null,skipClick=false
   tiles.addEventListener('pointerdown',event=>{
     if(event.pointerType!=='mouse'||event.button!==0)return
     drag={id:event.pointerId,y:event.clientY,top:tiles.scrollTop,active:false}
     skipClick=false
   })
   tiles.addEventListener('pointermove',event=>{
     if(!drag||event.pointerId!==drag.id||event.buttons!==1)return
     const delta=drag.y-event.clientY
     if(!drag.active&&Math.abs(delta)<6)return
     if(tiles.scrollHeight<=tiles.clientHeight)return
     if(!drag.active)tiles.setPointerCapture(drag.id)
     drag.active=true;tiles.scrollTop=drag.top+delta
   })
   const end=()=>{skipClick=!!drag?.active;drag=null}
   tiles.addEventListener('pointerup',end)
   tiles.addEventListener('pointercancel',end)
   tiles.addEventListener('dragstart',e=>e.preventDefault())
   tiles.addEventListener('click',event=>{if(skipClick){event.stopPropagation();skipClick=false}},true)
 }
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
 function update(){
   const chosen=[...selected.values()]
   for(const anchor of document.querySelectorAll('.locale-list a')){
     const targetUrl=new URL(anchor.href)
     if(chosen.length)targetUrl.searchParams.set('options',chosen.join(','))
     else targetUrl.searchParams.delete('options')
     anchor.href=targetUrl.href
   }
   const exact=chosen.length===fields.length&&model.skus.find(s=>s.attrs.length===chosen.length&&chosen.every(k=>s.attrs.includes(k)))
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
     if(exact?.url)target=exact.url
     copyButton.disabled=!!chosen.length&&!exact?.url
     copyButton.textContent=chosen.length?copyButton.dataset.styleText:copyButton.dataset.itemText
   }
   status.textContent=chosen.length&&!exact?model.hint:''
   if(exact?.image)setImage(exact.image)
 }
 root.addEventListener('click',async ev=>{
   const b=ev.target.closest('button')
   if(!b)return
   if(b.dataset.photo){
     status.textContent=''
     setImage(b.dataset.photo)
     for(const anchor of document.querySelectorAll('.locale-list a')){
       const url=new URL(anchor.href)
       url.searchParams.set('photo',b.dataset.photo)
       anchor.href=url.href
     }
     for(const thumb of root.querySelectorAll('[data-photo]'))thumb.setAttribute('aria-pressed',String(thumb===b))
     if(b.dataset.style==='true'){
       selected.clear()
       if(fields.length)update()
       if(copyButton){
         target=b.dataset.styleUrl
         copyButton.disabled=!target
         copyButton.textContent=copyButton.dataset.styleText
       }
       if(!target)status.textContent=model.hint
     }
     return
   }
   if(b.dataset.option){
     for(const thumb of root.querySelectorAll('[data-style=true]'))thumb.setAttribute('aria-pressed','false')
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
     try{await navigator.clipboard.writeText(target);status.textContent=copyButton.dataset.success
       const output=document.createElement('input');output.className='pd-copy-url';output.readOnly=true;output.value=target;output.setAttribute('aria-label',copyButton.textContent);output.onclick=()=>output.select();status.append(output)}
     catch{const input=document.createElement('input');input.readOnly=true;input.value=target;input.setAttribute('aria-label',copyButton.dataset.manual);status.replaceChildren(document.createTextNode(copyButton.dataset.manual+' '),input);input.focus();input.select()}
   }
 })
 if(fields.length)update()
 else if(model.photo){
   const restored=[...root.querySelectorAll('[data-photo]')].find(b=>b.dataset.photo===model.photo)
   if(restored)restored.click()
 }
}

export function bindLanguagePicker(){
 const picker=document.querySelector('.locale-picker')
 const summary=picker.querySelector('summary')
 document.addEventListener('pointerdown',event=>{if(picker.open&&!picker.contains(event.target))picker.open=false})
 picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;summary.focus()}})
}

export function moneyScript(){
 const picker=document.querySelector('#currency')
 const fallback=JSON.parse(document.getElementById('rate-seed').textContent)
 let data=fallback
 try{
  const saved=JSON.parse(sessionStorage.getItem('lovegobuy-rates'))
  if(saved?.rates?.USD===1&&[...picker.options].every(o=>Number(saved.rates[o.value])>0)&&Date.parse(saved.date)>=Date.parse(fallback.date))data=saved
 }catch{}
 function apply(){
  const currency=picker.value
  const factor=Number(data.rates[currency])
  if(!Number.isFinite(factor)||factor<=0)return
  const format=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency})
  const date=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'medium'}).format(new Date(data.date))
  for(const n of document.querySelectorAll('[data-usd]')){
   n.textContent=format.format(Number(n.dataset.usd)*factor)
   n.title='USD / '+currency+' · '+date
  }
  const credit=document.querySelector('[data-rate-date]')
  if(credit)credit.textContent=date
  try{localStorage.setItem('lovegobuy-currency',currency)}catch{}
 }
 let initial='USD'
 try{initial=localStorage.getItem('lovegobuy-currency')||'USD'}catch{}
 if([...picker.options].some(o=>o.value===initial))picker.value=initial
 window.addEventListener('currency-refresh',apply)
 const selectors=[...document.querySelectorAll('[data-currency]')]
 for(const select of selectors){
  select.value=picker.value
  select.addEventListener('change',()=>{
   for(const other of selectors)other.value=select.value
   apply()
  })
 }
 apply()
 fetch('/exchange-rates.json').then(r=>r.ok?r.json():null).then(fresh=>{
  if(fresh?.rates?.USD!==1||!(fresh.rates.CNY>0)||!(fresh.rates[picker.value]>0)||Date.parse(fresh.date)<Date.parse(data.date))return
  data=fresh
  try{sessionStorage.setItem('lovegobuy-rates',JSON.stringify(data))}catch{}
  apply()
 }).catch(()=>{})
}



export function bindFinder(){
 const d=document.querySelector('#finder'), get=s=>d.querySelector(s)
 const input=get('.fd-input input'), home=get('.fd-home'), images=get('.fd-images'),live=get('.fd-live'),scroll=get('.fd-scroll')
 const file=document.querySelector('#visual-file'), cfg=d.dataset, placeholder=input.placeholder
 let index=-1,mode='',timer,controller,last
 const narrow=matchMedia('(max-width: 560px)')
 const hint=()=>narrow.matches?(document.documentElement.lang==='en'?'Search items, brands…':cfg.search+'…'):placeholder
 input.placeholder=hint()
 narrow.addEventListener('change',()=>{if(!mode)input.placeholder=hint()})
 d.addEventListener('keydown',e=>{
  if(!e.isComposing&&e.key==='Escape'){e.preventDefault();d.close()}
 },true)
 const clean=()=>{
  clearTimeout(timer);controller?.abort();index=-1;live.replaceChildren()
  if(!images.hidden)d.dispatchEvent(new Event('stop-visual'))
  images.hidden=true;home.hidden=false;scroll.scrollTop=0
  d.querySelectorAll('.fd-selected').forEach(x=>x.classList.remove('fd-selected'))
 }
 const clear=()=>{clean();input.value='';mode='';input.placeholder=hint()}
 const open=el=>{
  if(d.open)return
  last=el;clear();d.showModal();input.focus({preventScroll:true})
  if(el.value){input.value=el.value;input.select();update()}
 }
 for(const el of document.querySelectorAll('.search input[name=q],[data-finder]')){
  el.setAttribute('aria-haspopup','dialog')
  el.addEventListener('click',()=>open(el))
  el.addEventListener('focus',()=>{if(el!==last&&el.matches('input')&&el.matches(':focus-visible'))open(el)})
  el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();open(el)}})
 }
 document.querySelectorAll('.search input[name=q]').forEach(el=>el.form.addEventListener('submit',e=>{e.preventDefault();open(el)}))
 d.addEventListener('close',()=>{clean();last=null;d.dispatchEvent(new Event('stop-visual'))})
 d.addEventListener('click',e=>{
  if(e.target.closest('[data-exit]'))d.close()
  if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}
  if(e.target.closest('[data-pick]'))file.click()
  const tool=e.target.closest('[data-mode]')
  if(tool){mode=tool.dataset.mode;input.placeholder=cfg.wd;input.focus();update()}
 })
 const picture=f=>{
  if(!f||!f.type.startsWith('image/'))return
  if(images.querySelector('.visual')){
   clean();home.hidden=true;images.hidden=false;input.value='';input.blur()
  }else {d.close();document.querySelector('#visual-drop').scrollIntoView({block:'center'})}
  file.dispatchEvent(new CustomEvent('finder-image',{detail:f}))
 }
 file.addEventListener('change',e=>{if(d.open&&file.files.length){e.stopImmediatePropagation();picture(file.files[0]);file.value=''}},true)
 d.addEventListener('paste',e=>{const f=e.clipboardData.files[0];if(f){e.preventDefault();e.stopPropagation();picture(f)}})
 d.addEventListener('dragover',e=>{e.preventDefault();d.classList.add('dragging')})
 d.addEventListener('dragleave',()=>d.classList.remove('dragging'))
 d.addEventListener('drop',e=>{e.preventDefault();d.classList.remove('dragging');picture(e.dataTransfer.files[0])})
 get('.fd-paste').onclick=async()=>{
  input.focus();input.placeholder=cfg.paste
  try{const v=await navigator.clipboard.readText();if(v&&d.open){input.value=v.trim();update()}}catch{}
 }
 function action(url,label,src){
  const a=document.createElement('a');a.href=url;a.textContent=label
  if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
  if(src){const img=new Image();img.referrerPolicy='no-referrer';img.src=src;img.alt='';a.prepend(img)}
  live.append(a)
 }
 function parseID(q){
  if(/^\d{8,12}$/.test(q))return q
  try{
   const u=new URL(q)
   if(!/^https?:$/.test(u.protocol))return
   const host=u.hostname.replace(/^www\./,'')
   const id=host==='weidian.com'?u.searchParams.get('itemID')||u.searchParams.get('itemId'):host==='lovegobuy.com'&&u.searchParams.get('shop_type')==='weidian'?u.searchParams.get('id'):null
   if(/^\d{6,13}$/.test(id))return id
  }catch{}
 }
 function update(){
  clean()
  const q=input.value.trim(),id=parseID(q)
  if(!q&&!mode){input.placeholder=hint();return}
  if(id){
   const w='https://weidian.com/item.html?itemID='+id
   action('https://www.lovegobuy.com/product?id='+id+'&shop_type=weidian','LoveGoBuy · '+id)
   if(mode!=='convert'){
    action('https://www.superbuy.com/en/page/buy/?url='+encodeURIComponent(w),'Superbuy · '+id)
    action('https://kakobuy.com/item/details?url='+encodeURIComponent(w),'KakoBuy · '+id)
    action('https://orientdig.com/product/?shop_type=weidian&id='+id,'Orientdig · '+id)
   }
   action(w,'Weidian · '+id)
  }
  if(/^(?=.*\d{5})[a-z\d-]{8,36}$/i.test(q))action('https://www.17track.net/en#nums='+encodeURIComponent(q),cfg.track+' · 17TRACK ↗')
  if(live.children.length)return
  if(mode||/^https?:\/\//i.test(q)){
   live.textContent=(mode?get('[data-mode="'+mode+'"]').innerText+' · ':'')+cfg.wd
   const back=document.createElement('button');back.type='button';back.textContent='← '+cfg.search;back.onclick=()=>{clear();input.focus()};live.append(back);return
  }
  const url=cfg.base+'spreadsheet/?q='+encodeURIComponent(q.slice(0,120))
  action(url,cfg.search+' · '+q.slice(0,80)+' →')
  if(q.length<2||q.length>120)return
  controller=new AbortController()
  const signal=controller.signal
  timer=setTimeout(async()=>{
   try{
    const r=await fetch(cfg.base+'suggest/?q='+encodeURIComponent(q),{signal})
    if(!r.ok)return
    const rows=await r.json()
    if(signal.aborted)return
    for(const item of rows)action(cfg.base+'product/'+item.id+'/',item.name,item.image)
   }catch{}
  },350)
 }
 input.addEventListener('input',()=>{if(!input.value)mode='';update()})
 const options=()=>[...scroll.querySelectorAll('a,button')].filter(el=>el.getClientRects().length)
 input.addEventListener('keydown',e=>{
  if(e.isComposing||!['ArrowUp','ArrowDown','Enter'].includes(e.key))return
  e.preventDefault()
  const list=options()
  if(e.key==='Enter'){(index>=0?list[index]:live.querySelector('a'))?.click();return}
  if(!list.length)return
  list[index]?.classList.remove('fd-selected')
  index=index<0?(e.key==='ArrowDown'?0:list.length-1):(index+(e.key==='ArrowDown'?1:-1)+list.length)%list.length
  list[index].classList.add('fd-selected');list[index].scrollIntoView({block:'nearest'})
 })
 get('.fd-input').onsubmit=e=>{e.preventDefault();live.querySelector('a')?.click()}
}
