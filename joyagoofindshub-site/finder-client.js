function initFinder({v,w,search,manual,buy,open}){
 const d=document.querySelector('#finder'),$=s=>d.querySelector(s),q=$('input[type=search]'),file=$('#finder-file'),tools=$('.finder-tools'),actions=$('.finder-actions'),info=tools.firstElementChild,pics=$('#finder-pics'),drop=$('.finder-drop'),sheet=d.dataset.sheet
 let prev,active,task,force=false
 if(document.documentElement.lang==='en'&&window.matchMedia?.('(max-width: 600px)').matches)q.placeholder='Search items or brands'
 const resize=()=>{if(d.open&&window.visualViewport)d.style.setProperty('--find-height',Math.floor(visualViewport.height-16)+'px')}
 window.visualViewport?.addEventListener('resize',resize)
 function clear(){active?.classList.remove('keyboard');active=null}
 function show(el){
  if(d.open)return
  prev=el;clear();force=false
  q.value=el.closest('form')?.querySelector('input[type=search]')?.value||''
  pics.hidden=true;tools.hidden=true
  d.showModal();resize();$('.finder-body').scrollTop=0;q.focus();q.select()
  if(q.value)update()
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest('.find-launch,.search')
  if(!el)return
  e.preventDefault()
  show(el.matches('form')?el.querySelector('input[type=search]'):el)
  if(e.target.closest('.camera'))file.click()
 })
 document.addEventListener('submit',e=>{if(e.target.matches('.search')){e.preventDefault();show(e.target.querySelector('input[type=search]'))}})
 document.addEventListener('focusin',e=>{if(e.target.matches('.search input[type=search]')&&e.target!==prev&&!d.open)show(e.target)})
 d.onclose=()=>{const last=prev; if(last?.isConnected)last.focus({preventScroll:true});prev=null;clear()}
 $('[data-close]').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
 function button(label,url,external=false){
  const a=document.createElement('a');a.href=url;a.textContent=label
  if(external){a.target='_blank';a.rel='noopener noreferrer nofollow'}
  actions.append(a)
 }
 function reset(label){clear();tools.hidden=false;info.textContent=label;actions.replaceChildren();$('.finder-body').scrollTop=0}
 function update(){
  clear();const s=q.value.trim();tools.hidden=true;actions.replaceChildren();pics.hidden=true
  if(!s&&!force)return
  const match=s.match(/^(?:https?:\/\/)?(?:[\w-]+\.)*(weidian\.com|joyagoo\.com)\//i)
  const raw=match?s.match(/(?:[?&]itemID=|[?&]keyword=|[?&]id=)(\d{5,18})(?!\d)/i)?.[1]:/^\d{7,15}$/.test(s)?s:null
  const track=/^(?:\d{10,30}|[a-z]{1,5}\d{7,26}[a-z]{0,3}|1Z[a-z0-9]{16})$/i.test(s)
  if(raw && (!match||match[1].toLowerCase()==='weidian.com'||/[?&]platform=weidian(?:&|$)/i.test(s))){
    reset(w[5]+' · '+raw)
    button(buy,'https://joyagoo.com/product?platform=WEIDIAN&id='+raw,true)
    button('Weidian','https://weidian.com/item.html?itemID='+raw,true)
    button(search,sheet+'&q='+raw)
  }else if(track){reset('17TRACK')}
  else if(force||/^https?:\/\//i.test(s)){reset('Weidian ↔ JoyaGoo · '+manual);return}
  else return
  if(track)button('17TRACK ↗','https://t.17track.net/en#nums='+encodeURIComponent(s),true)
 }
 q.oninput=()=>{force=false;update()}
 $('.finder-top').onsubmit=e=>{
  e.preventDefault()
  if(active){active.click();return}
  const s=q.value.trim()
  if(!s){location.href=sheet;return}
  if(!tools.hidden&&actions.children.length){if(/^\d{7,15}$/.test(s))location.href=sheet+'&q='+s;else actions.firstElementChild.focus();return}
  if(/^https?:\/\//i.test(s))return
  const cat=[...d.querySelectorAll('.finder-cats a')].find(a=>a.textContent.trim().toLowerCase()===s.toLowerCase())
  location.href=cat?.href||sheet+'&q='+encodeURIComponent(s)
 }
 $('[data-compare]').onclick=()=>{
  pics.hidden=true;reset(w[14]);button('JoyaGoo ↗','https://www.joyagoo.com/estimation',true);button('Superbuy ↗','https://www.superbuy.com/en/page/query/freight/',true);button('JoyaGoo · '+w[11],sheet.replace('&p=1','&article=shipping-estimates'))
  actions.firstElementChild.focus()
 }
 $('[data-convert]').onclick=()=>{force=true;q.focus();q.select();update()}
 $('.finder-paste').onclick=async()=>{
  q.focus();q.select()
  try{const s=(await navigator.clipboard.readText()).trim();if(!s)throw Error();q.value=s.slice(0,2048);update()}
  catch{reset(manual+' · Ctrl / ⌘ + V')}
 }
 function picture(f){
  if(!f?.type.startsWith('image/'))return
  d.close()
  window.dispatchEvent(new CustomEvent('joy-photo',{detail:f}))
 }
 file.onchange=()=>{const f=file.files[0];file.value='';picture(f)}
 $('[data-camera]').onclick=drop.onclick=()=>file.click()
 d.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
 d.ondragleave=()=>drop.classList.remove('over')
 d.ondrop=e=>{e.preventDefault();drop.classList.remove('over');picture(e.dataTransfer.files[0])}
 d.onpaste=e=>{const f=[...e.clipboardData.files].find(x=>x.type.startsWith('image/'));if(f){e.preventDefault();e.stopPropagation();picture(f)}}
 document.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(!d.open){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();show(document.activeElement)}
    return
  }
  if(e.key==='Escape'){e.preventDefault();d.close();return}
  if(e.key==='Tab'){clear();return}
  if(e.key==='Enter'&&active){e.preventDefault();active.click();clear();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  const rows=[...d.querySelectorAll('.finder-body a,.finder-body button')].filter(a=>a.getClientRects().length)
  e.preventDefault();let i=rows.indexOf(active)
  if(i<0&&e.key==='ArrowUp')i=0
  clear();active=rows[(i+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length]
  active.classList.add('keyboard');active.scrollIntoView({block:'nearest'})
 })
}
