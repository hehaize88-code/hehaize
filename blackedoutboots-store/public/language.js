(()=>{
 const host=document.querySelector('#locale'),toggle=host.querySelector('#localeToggle'),list=host.querySelector('#localeList'),opts=[...list.querySelectorAll('[data-lang]')]
 const key='journal:language',cache=new Map([['en',{}]]),original=new WeakMap(),valid=code=>opts.some(b=>b.dataset.lang===code)
 let dict={},request=0
 const clean=s=>s.trim().replace(/\s+/g,' ')
 function translate(s){
  const k=clean(s)
  if(!k)return s
  let v=Object.hasOwn(dict,k)?dict[k]:null
  const count=k.match(/^(View )?(\d+) (products?)$/)
  if(!v&&count&&dict.products)v=(count[1]?dict.View+' ':'')+count[2]+' '+dict[count[3]]
  const label=k.match(/^(Choose size for |Add )(.+?)( to bag)?$/)
  if(!v&&label&&dict[label[2]])v=(label[1]==='Add '?dict.Add:dict['Choose size'])+' · '+dict[label[2]]
  return v?s.replace(s.trim(),()=>v):s
 }
 window.localText=translate
 const skip='script,style,svg,[translate=no],header select,header>div>a,[data-gbp],textarea'
 function apply(node){
  if(!node.isConnected)return
  if(node.nodeType===3){
   if(!node.parentElement||node.parentElement.closest(skip)||!node.data.trim())return
   const base=original.get(node)??node.data
   original.set(node,base)
   const next=translate(base)
   if(node.data!==next)node.data=next
   return
  }
  if(node.nodeType!==1||node.matches(skip))return
  if(node.matches('[aria-label],[placeholder],[alt],meta[name=description]')){
   const base=original.get(node)||{}
   for(const a of ['aria-label','placeholder','alt','content']){
    if(!node.hasAttribute(a))continue
    base[a]??=node.getAttribute(a)
    node.setAttribute(a,translate(base[a]))
   }
   original.set(node,base)
  }
  node.childNodes.forEach(apply)
 }
 const observer=new MutationObserver(changes=>{
  for(const change of changes)change.addedNodes.forEach(apply)
 })
 function fit(){
  const header=document.querySelector('header'),bar=header.firstElementChild,nav=bar.querySelector('nav')
  header.classList.remove('smallNav','compactNav')
  if(innerWidth<1024)return
  const tooWide=()=>bar.scrollWidth>bar.clientWidth||bar.lastElementChild.getBoundingClientRect().right>bar.getBoundingClientRect().right-12
  if(tooWide())header.classList.add('smallNav')
  if(tooWide())header.classList.add('compactNav')
 }
 function show(open){
  list.hidden=!open;toggle.setAttribute('aria-expanded',String(open))
  if(open)opts.find(b=>b.getAttribute('aria-pressed')==='true').focus()
 }
 async function select(code,remember){
  if(!valid(code))return
  const id=++request
  list.querySelector('p').textContent=''
  toggle.setAttribute('aria-busy','true')
  try{
   if(!cache.has(code)){
    const r=await fetch('/locales/'+code+'.json')
    if(!r.ok)throw Error()
    cache.set(code,await r.json())
   }
   if(id!==request)return
   dict=cache.get(code)
   observer.disconnect()
   document.documentElement.lang=code
   const option=opts.find(b=>b.dataset.lang===code)
   for(const b of opts)b.setAttribute('aria-pressed',String(b===option))
   const name=translate('Language')+' · '+option.firstElementChild.textContent
   toggle.title=name;toggle.setAttribute('aria-label',name)
   toggle.querySelector('span').textContent=code.toUpperCase()
   list.querySelector('strong').textContent=translate('Language')
   apply(document.head);apply(document.body)
   if(code!=='en')observer.observe(document.body,{childList:true,subtree:true})
   if(remember){
    try{localStorage.setItem(key,code)}catch{}
    show(false);toggle.focus({preventScroll:true})
   }
   fit();document.fonts.ready.then(fit)
  }catch{list.querySelector('p').textContent='Language unavailable. Please try again.'}
  finally{if(id===request)toggle.removeAttribute('aria-busy')}
 }
 toggle.onclick=()=>show(list.hidden)
 opts.forEach(b=>b.onclick=()=>select(b.dataset.lang,true))
 host.addEventListener('keydown',e=>{
  if(e.key==='Escape'){show(false);toggle.focus();return}
  const delta={ArrowDown:2,ArrowUp:-2,ArrowLeft:-1,ArrowRight:1}[e.key]
  if(delta){e.preventDefault();if(list.hidden)return show(true)
   opts[(opts.indexOf(document.activeElement)+delta+opts.length)%opts.length].focus()}
 })
 document.addEventListener('click',e=>{if(!host.contains(e.target))show(false)})
 host.addEventListener('focusout',e=>{if(e.relatedTarget&&!host.contains(e.relatedTarget))show(false)})
 window.addEventListener('resize',fit)
 function restoreLanguage(){
  let lang
  try{lang=localStorage.getItem(key)}catch{}
  select(valid(lang)?lang:'en',false)
 }
 window.addEventListener('storage',e=>{if(e.key===key)restoreLanguage()})
 window.addEventListener('pageshow',e=>{if(e.persisted)restoreLanguage()})
 restoreLanguage()
})()
