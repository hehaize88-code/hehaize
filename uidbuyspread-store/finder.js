function setupFinder(){
 const f=finderCopy[code].map(esc),dlg=document.createElement('dialog')
 Object.assign(paths,{shorts:'M5 4h14l2 15h-7l-2-6-2 6H3zM5 7h14',watch:'M9 6V2h6v4M9 18v4h6v-4M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 9v3l2 1',link:'M9 15l6-6M6 12l-2 2a4 4 0 0 0 6 6l3-3M18 12l2-2a4 4 0 0 0-6-6l-3 3',scale:'M12 2v19M6 21h12M3 6l9-2 9 2M5 6l-4 9q4 4 8 0zm14 0-4 9q4 4 8 0z',box:'M2 7l10-5 10 5v11l-10 4-10-4zM2 7l10 5 10-5M12 12v10M7 5l10 5'})
 dlg.id='finder';dlg.setAttribute('aria-label',t.search)
 const sheetURL=v=>'/spreadsheet?q='+encodeURIComponent(v)
 const ii=n=>'<i>'+icon(n)+'</i>'
 const tags=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 const cells=[['shoe',1],['tee',3],['hood',2],['jacket',4],['pants','Pants'],['shorts','Shorts'],['bag','Bag'],['watch','Watch']]
 dlg.innerHTML='<div class="fbar"><div><button id="fgo" aria-label="'+esc(t.search)+'">'+icon('search')+'</button><input type="search" id="fquery" autocomplete="off" maxlength="1024" aria-label="'+esc(t.search)+'" placeholder="'+f[0]+'"><button id="fcam" aria-label="'+esc(t.imgSearch)+'">'+icon('cam')+'</button><button id="fexit">Esc</button></div></div>'+
 '<div class="fin"><div class="fresults" id="fresults" aria-live="polite"></div><div id="fstart"><button class="wide" id="fdrop">'+ii('cam')+'<span><strong>'+(code==='en'?'Search by image':esc(t.imgSearch))+'</strong><small>'+f[1]+'</small></span><em>'+f[2]+'</em></button>'+
 '<button class="wide" id="fpaste">'+ii('link')+'<span><b>'+f[3]+'</b> '+f[4]+'</span></button>'+
 '<h3>'+esc(z[3])+'</h3><div class="fchips">'+tags.map(x=>'<a href="'+sheetURL(x)+'">'+x+'</a>').join('')+'</div>'+
 '<h3>'+esc(t.categories)+'</h3><div class="fgrid">'+cells.map(([n,c],i)=>'<a href="'+(i<4?'/spreadsheet?c='+c:sheetURL(c))+'">'+icon(n)+(i<4?esc(category(c)):f[i+1])+'</a>').join('')+'</div>'+
 '<h3>'+f[9]+'</h3><div class="fgrid fshort"><a href="/spreadsheet">'+ii('box')+f[10]+'</a><button id="fcompare">'+ii('scale')+f[11]+'</button><button id="fconvert">'+ii('link')+f[12]+'</button></div></div></div>'+
 '<div class="fhelp"><span><kbd>↑</kbd> <kbd>↓</kbd> '+f[13]+'</span><span><kbd>↵</kbd> '+f[14]+'</span><span><kbd>Esc</kbd> '+esc(z[15])+'</span><span><kbd>Ctrl</kbd> <kbd>V</kbd> '+f[1].split("(")[0]+'</span></div>'
 document.body.append(dlg)
 const input=$('fquery'),out=$('fresults'),drop=$('fdrop')
 let mode='',pos=-1,version=0,delay,opener
 function open(el){
  if(dlg.open)return
  opener=el;mode='';input.value='';dlg.showModal();dlg.scrollTop=0;refresh();input.focus();input.select()
 }
 function image(file){
  if(file?.type.startsWith('image/')){dlg.close();runFile(file)}
 }
 $('fcam').onclick=drop.onclick=()=>$('upload').click()
 dlg.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
 dlg.ondragleave=e=>{if(!dlg.contains(e.relatedTarget))drop.classList.remove('over')}
 dlg.ondrop=e=>{e.preventDefault();drop.classList.remove('over');image(e.dataTransfer.files[0])}
 dlg.addEventListener('paste',e=>{const file=e.clipboardData.files[0];if(file?.type.startsWith('image/')){e.preventDefault();e.stopPropagation();image(file)}})
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
 dlg.onclose=()=>{version++;clearTimeout(delay);if(opener?.isConnected)opener.blur()}
 $('fexit').onclick=()=>dlg.close()
 function tool(which){
  input.value='';mode=which;refresh();input.focus()
 }
 $('fcompare').onclick=()=>tool('compare');$('fconvert').onclick=()=>tool('convert')
 $('fpaste').onclick=async()=>{
  tool('paste')
  try{const s=(await navigator.clipboard.readText()).trim();if(s&&dlg.open&&!input.value){input.value=s.slice(0,1024);refresh()}}catch{input.focus()}
 }
 function itemID(v){
  if(/^\d{8,14}$/.test(v))return v
  try{
   let u=new URL(v)
   if(!/^https?:$/.test(u.protocol))return
   if(/^(www\.)?weidian\.com$/i.test(u.hostname))return u.searchParams.get('itemID')?.match(/^\d{8,14}$/)?.[0]
   if(/^(www\.)?uidbuy\.com$/i.test(u.hostname))return u.pathname.match(/^\/product\/3\/(\d{8,14})\/?$/)?.[1]
  }catch{}
 }
 function target(href,label){return '<a target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">'+icon('link')+label+'</a>'}
 function agentLinks(id){
  const wd='https://weidian.com/item.html?itemID='+id
  return '<h3>'+f[11]+' · '+id+'</h3><p>'+f[17]+'</p>'+[['UIDBuy',uid(id)],['HipoBuy','https://hipobuy.com/product/weidian/'+id],['Oopbuy','https://oopbuy.com/product/weidian/'+id],['Kakobuy','https://kakobuy.com/item/details?url='+encodeURIComponent(wd)],['Weidian',wd]].map(([label,url])=>target(url,label+' ↗')).join('')
 }
 function refresh(){
  let v=input.value.trim(),id=itemID(v),seq=++version
  clearTimeout(delay);pos=-1;out.innerHTML=''
  $('fstart').hidden=!!(v||mode)
  input.placeholder=mode==='paste'?finderCopy[code][18]:mode?finderCopy[code][16]:matchMedia('(max-width:460px)').matches?t.placeholder:finderCopy[code][0]
  const back='<button data-home>← '+esc(t.search)+'</button>'
  if(!v){if(mode)out.innerHTML=back+'<h3>'+f[mode==='compare'?11:mode==='convert'?12:3]+'</h3><p>'+(mode==='compare'?f[17]:mode==='paste'?f[18]:f[16])+'</p>';return}
  let track=/^(?=.{8,35}$)(?=.*\d{5})[A-Za-z0-9-]+$/.test(v)
  if(id||track||mode||/^https?:\/\//i.test(v)){
   out.innerHTML=(id?(mode==='compare'?agentLinks(id):target(uid(id),f[19]+' · '+id)+'<button data-compare>'+ii('scale')+f[11]+'</button>'):'')+
    (track&&(!id||!mode||mode==='paste')?target('https://www.17track.net/en#nums='+encodeURIComponent(v),f[15]+' · 17TRACK ↗'):'')+
    (!id&&!track?'<p>'+f[20]+'</p>':'')+back
   return
  }
  const allLink='<a class="fprimary" href="'+sheetURL(v.slice(0,100))+'">'+icon('search')+f[23]+' · '+esc(v.slice(0,100))+'</a>'
  out.innerHTML=allLink+'<p>'+esc(t.search)+'…'+'</p>'
  delay=setTimeout(async()=>{
   try{
    let {items}=await api({q:L.sourceQuery(v.slice(0,100),code)})
    if(seq!==version)return
    out.innerHTML=allLink+(items.length?items.slice(0,6).map(x=>'<a href="'+esc(x.path)+'">'+img(x.photo,name(x.title))+'<span>'+esc(name(x.title))+'</span>'+amount(x.price)+'</a>').join(''):'<p>'+esc(t.empty)+'</p>')
    pos=-1
   }catch{if(seq===version)out.innerHTML=allLink+'<p>'+esc(t.error)+'</p>'}
  },230)
 }
 out.onclick=e=>{if(e.target.closest('[data-home]'))tool('');if(e.target.closest('[data-compare]')){mode='compare';refresh()}}
 input.oninput=()=>{if(!input.value)mode='';refresh()}
 const options=()=>[...dlg.querySelectorAll('.fin a,.fin button')].filter(el=>el.getClientRects().length)
 function go(){let els=options();if(pos>=0)els[pos]?.click();else if(input.value.trim())out.querySelector('a')?.click();else input.focus()}
 $('fgo').onclick=go
 dlg.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();dlg.close();return}
  if(e.key==='Enter'&&e.target===input){e.preventDefault();go()}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();let els=options();if(!els.length)return
   pos=pos<0?(e.key==='ArrowDown'?0:els.length-1):(pos+(e.key==='ArrowDown'?1:-1)+els.length)%els.length
   els.forEach((el,i)=>el.classList.toggle('hi',i===pos));els[pos].scrollIntoView({block:'nearest'});input.focus({preventScroll:true})
  }
 }
 const sel='form[action="/spreadsheet"] input[name="q"],.ftrigger'
 document.addEventListener('click',e=>{let el=e.target.closest(sel);if(el)open(el)})
 document.addEventListener('submit',e=>{if(e.target.matches('form[action="/spreadsheet"]')&&!e.target.elements.q.value.trim()){e.preventDefault();open(e.target.elements.q)}})
 document.addEventListener('keydown',e=>{if(!dlg.open&&!modal.open&&((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))){e.preventDefault();open()}})
}
