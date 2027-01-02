function bindSearchPanel([w,v,hint,go,empty,retry,copied]){
 const d=document.querySelector('#finder'),get=s=>d.querySelector(s),form=get('form'),q=get('[name=q]'),pick=get('[type=file]'),out=get('.foutput'),vis=get('.fvisual'),menu=get('.fmenu')
 const lang=document.documentElement.lang,base='/'+lang+'/',sheet=base+'spreadsheet/'
 let mode='',gen=0
 function reset(){gen++;mode='';out.replaceChildren();vis.hidden=true;menu.hidden=false}
 function open(){if(!d.open){d.showModal();d.scrollTop=0}q.focus();q.select()}
 document.querySelectorAll('[data-find],form.find').forEach(el=>{
 el.addEventListener('click',ev=>{ev.preventDefault();open();if(ev.target.closest('a'))pick.click()})
 if(el.matches('form')){el.onsubmit=ev=>{ev.preventDefault();open()};el.querySelector('input').onkeydown=ev=>{if(ev.key==='Enter'||ev.key==='ArrowDown'){ev.preventDefault();open()}else if(ev.key.length===1&&!ev.ctrlKey&&!ev.metaKey){ev.preventDefault();open();q.value=ev.key;change()}}}
 })
 d.onclick=ev=>{if(ev.target===d||ev.target.closest('[data-close]'))d.close();else if(ev.target.closest('[data-pick]'))pick.click()}
 document.addEventListener('keydown',ev=>{
 if(!d.open){if((ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&!ev.target.closest('input,select,textarea,[contenteditable]'))||((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k')){ev.preventDefault();open()}return}
 if(ev.key==='Escape'&&!ev.isComposing){ev.preventDefault();d.close();return}
 if(ev.isComposing||!['ArrowDown','ArrowUp'].includes(ev.key))return
 const options=[q,...d.querySelectorAll('.foutput a,.foutput button,.fvisual a,.fmenu a,.fmenu button')].filter(x=>x.getClientRects().length)
 ev.preventDefault();options[(options.indexOf(document.activeElement)+(ev.key==='ArrowUp'?-1:1)+options.length)%options.length].focus()
 })
 async function photo(file){
 if(!file)return
 reset();menu.hidden=true
 if(!/^image\/(png|jpeg|gif|webp)$/.test(file.type)||file.size>20971520){out.textContent=v[7];return}
 const own=Boolean(document.querySelector('main #visual-file'))
 if(own)d.close()
 else{
 vis.hidden=false
 if(!vis.firstChild){
 const section=document.createElement('section')
 section.className='vis';section.dataset.styles='false';section.dataset.countLabel=w[3];section.dataset.photoLabel=v[0]
 section.innerHTML='<div id="visual-drop"><img id="visual-preview" hidden alt=""><input hidden type=file id="visual-file"></div><div id="visual-coverage"></div><p id="visual-status"></p><progress id="visual-progress" hidden></progress><button id="visual-retry" hidden></button><div class="grid" id="visual-results"></div><div hidden id="visual-labels"></div>'
 section.querySelector('#visual-labels').textContent=JSON.stringify(v);section.querySelector('button').textContent=v[4];vis.append(section)
 }
 }
 const target=document.getElementById('visual-file'),dt=new DataTransfer();dt.items.add(file);target.files=dt.files
 target.dispatchEvent(new Event('change'))
 if(!own){try{await import('/_visual/search.mjs?v=4')}catch{out.textContent=v[8];add(v[0],base+'image-search/')}}
 }
 pick.onchange=()=>{photo(pick.files[0]);pick.value=''}
 d.ondragover=ev=>{ev.preventDefault();d.classList.add('drag')}
 d.ondragleave=()=>d.classList.remove('drag')
 d.ondrop=ev=>{ev.preventDefault();d.classList.remove('drag');photo(ev.dataTransfer.files[0])}
 d.addEventListener('paste',ev=>{const file=ev.clipboardData.files[0];if(file){ev.stopPropagation();ev.preventDefault();photo(file)}})
 function add(label,url){const el=document.createElement(url?'a':'button');el.textContent=label;if(url){el.href=url;if(url.startsWith('https:')){el.rel='noopener noreferrer nofollow';el.target='_blank'}}out.append(el);return el}
 function item(s){try{s=decodeURIComponent(s)}catch{}return s.match(/(?:itemid=|\/weidian\/|^)(\d{6,11})(?:\D|$)/i)?.[1]||(/weidian/i.test(s)&&s.match(/[?&]id=(\d{6,11})/i)?.[1])||''}
 const track=s=>/^(?:\d{12,28}|(?=[A-Z\d]{9,35}$)(?=.*\d{5})(?=.*[A-Z])[A-Z\d]+)$/i.test(s)
 function change(){
 gen++;out.replaceChildren();menu.hidden=false;vis.hidden=true
 const s=q.value.trim(),id=item(s)
 if(track(s))add('17TRACK ↗','https://t.17track.net/en#nums='+encodeURIComponent(s))
 else if(id||mode){out.textContent=(mode==='agents'?w[4]:w[5])+' · Weidian ID / URL ';if(id)add(go+' →').onclick=()=>form.requestSubmit()}
 else if(s)add(go+' · '+s,sheet+'?q='+encodeURIComponent(s))
 }
 q.oninput=change
 get('.fpaste').onclick=async()=>{q.focus();q.select();try{const s=await navigator.clipboard.readText();if(!s)throw Error();q.value=s.trim().slice(0,320);change()}catch{out.textContent='Ctrl / ⌘ + V · '+w[0]}}
 d.querySelectorAll('[data-tool]').forEach(el=>el.onclick=()=>{mode=el.dataset.tool;menu.hidden=false;vis.hidden=true;q.focus();q.select();if(item(q.value.trim()))form.requestSubmit();else change()})
 form.onsubmit=async ev=>{
 ev.preventDefault()
 const s=q.value.trim(),id=item(s)
 if(track(s)){change();out.querySelector('a').focus();return}
 if(!mode){location.assign(sheet+(s?'?q='+encodeURIComponent(id||s):''));return}
 if(!id){change();q.focus();return}
 const job=++gen,url='https://hipobuy.com/product/weidian/'+id
 out.replaceChildren()
 add('HipoBuy ↗',url)
 if(mode==='convert'){add('Weidian ↗','https://weidian.com/item.html?itemID='+id);const copy=add('⧉ HipoBuy');copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);copy.textContent=copied}catch{out.textContent=url}};return}
 const status=document.createElement('span');status.textContent='…';out.append(status)
 try{const r=await fetch('/_agents/'+id);if(!r.ok)throw Error();const agents=await r.json();if(job!==gen)return;status.textContent=agents.length?'':empty;agents.forEach(a=>add(a.name+' ↗',a.url))}catch{status.textContent=retry;add(go,sheet+'?q='+id)}
 }
 d.onclose=()=>{reset();q.value=q.defaultValue}
}
