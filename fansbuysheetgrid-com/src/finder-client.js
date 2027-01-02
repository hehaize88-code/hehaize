function mountFinder() {
 const dialog=document.querySelector('#finder'),field=dialog.querySelector('#finder-query');
 const match=dialog.querySelector('.finder-match'),file=dialog.querySelector('#visual-file');
 const track=dialog.querySelector('.finder-track');
 const agentArea=dialog.querySelector('.finder-agents');
 let opener,lookup,delay;
 function showAgents(){
  clearTimeout(delay);lookup?.abort();agentArea.hidden=true;
  let url;try{url=new URL(field.value.trim())}catch{return}
  if(!/(^|\.)weidian\.com$/i.test(url.hostname))return;
  const id=url.searchParams.get('itemID');
  if(!/^\d{6,16}$/.test(id||''))return;
  const controller=new AbortController();lookup=controller;
  delay=setTimeout(async()=>{
   try{
    const r=await fetch('/finder-agents.json?id='+id,{signal:controller.signal});
    if(!r.ok)return;
    const links=await r.json();if(controller.signal.aborted)return;
    const box=agentArea.querySelector('.finder-links');box.replaceChildren();
    for(const item of links){const a=document.createElement('a');a.href=item.url;a.textContent=item.name;a.target='_blank';a.rel='noopener noreferrer sponsored';box.append(a)}
    agentArea.hidden=!links.length;
   }catch{}
  },300);
 }
 function updateTrack(){
  showAgents();
  const number=field.value.trim();
  track.hidden=!/^[a-z0-9-]{8,35}$/i.test(number)||!/[0-9]/.test(number);
  if(!track.hidden)track.href='https://t.17track.net/en#nums='+encodeURIComponent(number);
 }
 function open(target){
  opener=target;
  if(!dialog.open){field.value=document.querySelector('.find input').value;dialog.showModal();document.documentElement.classList.add('finder-open')}
  updateTrack();field.focus();
 }
 document.querySelector('.find').addEventListener('click',event=>{
  event.preventDefault();open(event.target.closest('input,button,a')||event.currentTarget);
  if(event.target.closest('.camera'))file.click();
 });
 document.querySelector('.find').addEventListener('submit',event=>{event.preventDefault();open(event.submitter||event.currentTarget.querySelector('input'))});
 dialog.querySelector('[data-close]').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{document.documentElement.classList.remove('finder-open');opener?.focus()});
 dialog.addEventListener('click',ev=>{if(ev.target===dialog)dialog.close()});
 dialog.querySelectorAll('[data-camera]').forEach(b=>b.onclick=()=>file.click());
 function reveal(){match.hidden=false}
 file.addEventListener('change',()=>{if(file.files.length)reveal()},true);
 dialog.addEventListener('paste',ev=>{if([...ev.clipboardData.items].some(i=>i.type.startsWith('image/')))reveal()});
 dialog.addEventListener('dragover',ev=>ev.preventDefault());
 dialog.addEventListener('drop',ev=>{
  const pic=ev.dataTransfer.files[0];if(!pic)return;
  ev.preventDefault();ev.stopPropagation();reveal();
  const dt=new DataTransfer();dt.items.add(pic);file.files=dt.files;file.dispatchEvent(new Event('change',{bubbles:true}));
 },true);
 field.oninput=updateTrack;
 dialog.querySelector('.finder-paste').onclick=async()=>{
  field.focus();field.placeholder=dialog.querySelector('.finder-paste').textContent.replace(' ↗','');
  try{const s=await navigator.clipboard.readText();if(s){field.value=s.trim();updateTrack()}}catch{}
 };
 dialog.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'){ev.preventDefault();dialog.close();return}
  if(!['ArrowDown','ArrowUp'].includes(ev.key))return;
  const links=[field,...dialog.querySelectorAll('.finder-links a')],pos=links.indexOf(document.activeElement);
  ev.preventDefault();links[(Math.max(pos,0)+(ev.key==='ArrowDown'?1:-1)+links.length)%links.length].focus();
 });
}
mountFinder();
