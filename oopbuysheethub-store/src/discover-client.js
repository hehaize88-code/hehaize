function wireDiscovery(){
 const dialog=document.getElementById('qs'),one=s=>dialog.querySelector(s),field=one('input[type=search]'),assist=one('.qassist'),form=one('form'),photo=one('.vis'),file=one('#visual-file'),main=document.querySelector('form.find input');
 const d=JSON.parse(one('.qwords').textContent),sheet=form.action;
 let index=-1,mode='',seq=0,timer;
 const reset=()=>{index=-1;one('.qon')?.classList.remove('qon')};
 const show=()=>{if(dialog.open)return;dialog.showModal();dialog.scrollTop=0;field.value=main.value;mode='';field.focus();field.select();refresh()};
 const link=(label,url,external=false)=>{
   const a=document.createElement('a');a.textContent=label;a.href=url;
   if(external){a.target='_blank';a.rel='noreferrer nofollow'}
   assist.append(a);return a
 };
 function parse(s){
  if(/^\d{7,11}$/.test(s))return s;
  try{
   const u=new URL(s),host=u.hostname.replace(/^www\./,'');
   const id=host==='weidian.com'?u.searchParams.get('itemID'):host==='oopbuy.com'?(u.pathname.match(/^\/product\/weidian\/(\d+)/)?.[1]||(!u.searchParams.get('channel')||u.searchParams.get('channel')==='weidian'?u.searchParams.get('id'):'') ):'';
   if(/^\d{6,13}$/.test(id))return id
  }catch{}
 }
 async function compare(id,token){
   const get=async url=>{const res=await fetch(url);if(!res.ok)throw Error();return new DOMParser().parseFromString(await res.text(),'text/html')};
   try{
    const page=await get(sheet+'?q='+id),items=[...page.querySelectorAll('a.tile')];
    if(seq!==token)return;
    const item=items.find(a=>a.pathname.includes('/product/'));
    if(!item||item.origin!==location.origin)throw Error();
    const detail=await get(item.href);
    if(seq!==token)return;
    const agents=[...detail.querySelectorAll('.pd-agent-list a')].filter(a=>a.protocol==='https:'&&decodeURIComponent(a.href).includes(id));
    if(!agents.length)throw Error();
    link(item.querySelector('h3')?.textContent||id,item.href);
    for(const a of agents)link(a.textContent.trim()+' ↗',a.href,true)
   }catch{if(seq===token)assist.append(d.none)}
 }
 function refresh(){
  reset();clearTimeout(timer);const token=++seq;photo.hidden=true;assist.replaceChildren();
  const v=field.value.trim(),id=parse(v),track=/^(?=.*\d)[A-Za-z0-9-]{10,36}$/.test(v);
  if(mode)assist.append(d[mode]+' · '+d.hint);
  if(!v)return;
  if(track&&!id){link('17TRACK ↗ · '+v,'https://t.17track.net/en#nums='+encodeURIComponent(v),true);return}
  if(!id&&(/^https?:\/\//i.test(v)||mode)){if(!mode)assist.append(d.hint);return}
  if(!mode)link(d.search+' · '+(id||v),sheet+'?q='+encodeURIComponent(id||v));
  if(track&&id)link('17TRACK ↗ · '+v,'https://t.17track.net/en#nums='+id,true);
  if(id){
   link('Oopbuy ↗ · '+id,'https://oopbuy.com/product/weidian/'+id+'?inviteCode=U68CWQBN5',true);
   link('Weidian ↗ · '+id,'https://weidian.com/item.html?itemID='+id,true);
   if(mode==='compare')timer=setTimeout(()=>compare(id,token),350);
  }
 }
 async function useImage(f){
  if(!f)return;
  reset();clearTimeout(timer);seq++;mode='';field.value='';assist.replaceChildren();photo.hidden=false;dialog.scrollTop=0;
  const data=new DataTransfer();data.items.add(f);
  try{await import('/_visual/search.mjs?v=47');file.files=data.files;file.dispatchEvent(new Event('change'))}
  catch{assist.textContent=d.failed}
 }
 const pick=one('.qfile');pick.onchange=()=>{useImage(pick.files[0]);pick.value=''};
 one('.qphoto').onclick=one('.qcam').onclick=()=>pick.click();
 one('.qpaste').onclick=async()=>{field.focus();try{const val=await navigator.clipboard.readText();if(dialog.open&&val){field.value=val.trim().slice(0,600);refresh()}}catch{assist.textContent='Ctrl / ⌘ + V · '+d.hint}};
 for(const b of dialog.querySelectorAll('[data-tool]'))b.onclick=()=>{mode=b.dataset.tool;refresh();field.focus();field.select();dialog.scrollTop=0};
 dialog.addEventListener('paste',ev=>{const f=Array.from(ev.clipboardData.files).find(f=>f.type.startsWith('image/'));if(f){ev.preventDefault();ev.stopPropagation();useImage(f)}});
 dialog.ondragover=ev=>{ev.preventDefault();dialog.classList.add('drag')};
 dialog.ondragleave=()=>dialog.classList.remove('drag');
 dialog.ondrop=ev=>{ev.preventDefault();ev.stopPropagation();dialog.classList.remove('drag');useImage(ev.dataTransfer.files[0])};
 field.oninput=refresh;
 form.onsubmit=ev=>{ev.preventDefault();const a=one('.qon')||assist.querySelector('a');if(a)a.click();else field.focus()};
 field.onkeydown=ev=>{
  if(ev.isComposing)return;
  if(ev.key==='Enter'){ev.preventDefault();form.requestSubmit();return}
  if(!['ArrowDown','ArrowUp'].includes(ev.key))return;
  ev.preventDefault();
  const choices=[...dialog.querySelectorAll('.qbody a,.qbody button')].filter(x=>x.getClientRects().length);
  if(!choices.length)return;one('.qon')?.classList.remove('qon');
  index=index<0?(ev.key==='ArrowDown'?0:choices.length-1):(index+(ev.key==='ArrowDown'?1:-1)+choices.length)%choices.length;
  const active=choices[index];active.classList.add('qon');active.scrollIntoView({block:'nearest'});if(active.getBoundingClientRect().top<one('.qtop').getBoundingClientRect().bottom)dialog.scrollTop-=85;
 };
 one('.qesc').onclick=()=>dialog.close();
 dialog.addEventListener('click',ev=>{if(ev.target===dialog){const b=dialog.getBoundingClientRect();if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)dialog.close()}});
 dialog.onclose=()=>{seq++;clearTimeout(timer);dialog.classList.remove('drag');reset()};
 main.onclick=show;main.onkeydown=ev=>{if(ev.key==='Enter'||ev.key==='ArrowDown'){ev.preventDefault();show()}};
 main.oninput=()=>{show();field.setSelectionRange(field.value.length,field.value.length)};
 main.form.onsubmit=ev=>{if(!main.value.trim()){ev.preventDefault();show()}};
 main.form.querySelector('.camera').onclick=ev=>{ev.preventDefault();show();pick.click()};
 document.addEventListener('keydown',ev=>{if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();show()}});
 window.addEventListener('pageshow',ev=>{if(ev.persisted&&dialog.open)dialog.close()});
}