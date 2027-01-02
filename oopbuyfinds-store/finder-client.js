function bindFinder(){
 const d=document.querySelector('#finder'), get=s=>d.querySelector(s)
 const input=get('.fd-input input'), home=get('.fd-home'), images=get('.fd-images'),live=get('.fd-live'),scroll=get('.fd-scroll')
 const file=document.querySelector('#finder-file'), cfg=d.dataset, placeholder=input.placeholder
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
  if(!images.hidden){const frame=images.querySelector('iframe');frame.onload=null;frame.removeAttribute('src')}
  images.hidden=true;home.hidden=false;scroll.scrollTop=0
  d.querySelectorAll('.fd-selected').forEach(x=>x.classList.remove('fd-selected'))
 }
 const clear=()=>{clean();input.value='';mode='';input.placeholder=hint()}
 const open=el=>{
  if(d.open)return
  last=el;clear();d.showModal();input.focus({preventScroll:true})
  if(el.matches('.camera'))file.click()
  if(el.value){input.value=el.value;input.select();update()}
 }
 for(const el of document.querySelectorAll('.find input[name=q],.find .camera,[data-finder]')){
  el.setAttribute('aria-haspopup','dialog')
  el.addEventListener('click',e=>{e.preventDefault();open(el)})

  el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();open(el)}})
 }
 document.querySelectorAll('.find input[name=q]').forEach(el=>el.form.addEventListener('submit',e=>{e.preventDefault();open(el)}))
 d.addEventListener('close',()=>{clean();last?.focus({preventScroll:true});last=null})
 d.addEventListener('click',e=>{
  if(e.target.closest('[data-exit]'))d.close()
  if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}
  if(e.target.closest('[data-pick]'))file.click()
  const tool=e.target.closest('[data-mode]')
  if(tool){mode=tool.dataset.mode;input.placeholder=cfg.wd;input.focus();update()}
 })
 const picture=f=>{
  if(!f||!f.type.startsWith('image/'))return
  clean();home.hidden=true;images.hidden=false
  const frame=images.querySelector('iframe')
  const deliver=()=>{
   const target=frame.contentDocument?.getElementById('visual-file')
   if(!target){images.hidden=true;home.hidden=false;action(frame.dataset.src.split('?')[0],cfg.search);return}
   const dt=new DataTransfer();dt.items.add(f);target.files=dt.files
   target.dispatchEvent(new Event('change',{bubbles:true}))
  }
  if(frame.contentDocument?.getElementById('visual-file'))deliver()
  else{frame.onload=deliver;frame.src=frame.dataset.src}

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
   if(host==='oopbuy.com'){const id=u.pathname.match(/^\/product\/weidian\/(\d+)\/?$/)?.[1]||(u.searchParams.get('channel')==='weidian'?u.searchParams.get('id'):null);if(/^\d{6,13}$/.test(id))return id}
   if(host==='superbuy.com'&&u.searchParams.has('url')){const nested=new URL(u.searchParams.get('url'));if(nested.hostname==='weidian.com'&&/^\d{6,13}$/.test(nested.searchParams.get('itemID')))return nested.searchParams.get('itemID')}
   const id=host==='weidian.com'?u.searchParams.get('itemID')||u.searchParams.get('itemId'):host==='lovegobuy.com'&&u.searchParams.get('shop_type')==='weidian'?u.searchParams.get('id'):null
   if(/^\d{6,13}$/.test(id))return id
  }catch{}
 }
 function update(){
  clean()
  const q=input.value.trim(),id=parseID(q)
  home.hidden=Boolean(q||mode);
  if(!q&&!mode){input.placeholder=hint();return}
  if(id){
   const w='https://weidian.com/item.html?itemID='+id
   action(cfg.base+'spreadsheet/?q='+id,cfg.search+' · '+id)
   action('https://oopbuy.com/goods/details?id='+id+'&channel=weidian&inviteCode=U68CWQBN5','Oopbuy · '+id)
   if(mode!=='convert'){
    action('https://www.lovegobuy.com/product?id='+id+'&shop_type=weidian','LoveGoBuy · '+id)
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
    const r=await fetch(url,{signal});if(!r.ok)return
    const page=new DOMParser().parseFromString(await r.text(),'text/html')
    if(signal.aborted)return
    for(const tile of [...page.querySelectorAll('a.tile')].slice(0,5)){
      const href=tile.getAttribute('href'), label=tile.querySelector('h3')?.textContent
      if(label&&href?.startsWith(cfg.base+'product/'))action(href,label,tile.querySelector('img')?.getAttribute('src'))
    }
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

bindFinder()
