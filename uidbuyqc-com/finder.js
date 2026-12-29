;(()=>{
const cn=lang==='zh',tr=(s,z)=>'<span data-tr>' +esc(cn?z:s)+'</span>'
const box=document.createElement('dialog')
box.id='finder'
box.setAttribute('aria-label',t[6])
document.body.append(box)
const category=[['Shoes','鞋子',1],['T-shirts','T 恤',3],['Hoodies','连帽衫',2],['Jackets','夹克',4],['Pants','长裤','Pants'],['Shorts','短裤','Shorts'],['Bags','包袋','Bag'],['Watches','手表','Watch']]
const paths=[icons[1],icons[3],icons[2],icons[4],icons[5],'M5 4h14l2 15h-7l-2-7-2 7H3zM5 7h14','M4 8h16l1 13H3zM8 10V6a4 4 0 0 1 8 0v4','M8 5l1-4h6l1 4m0 14-1 4H9l-1-4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 8v4l3 1']
const pack=draw('M3 7l9-5 9 5v11l-9 4-9-4zM3 7l9 5 9-5m-9 5v10M8 4l9 5')
const scale=draw('M12 3v17M4 6h16M5 6l-4 9q4 4 8 0zM19 6l-4 9q4 4 8 0zM6 21h12')
const chain=draw('M9 15l6-6M8 10l-3 3a4 4 0 0 0 6 6l3-3m2-2 3-3a4 4 0 0 0-6-6l-3 3')
const code=draw('M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M7 8v8m3-8v8m4-8v8m3-8v8')
const placeholder=cn?'搜索商品、品牌、分类…':lang==='en'?'Search items, brands, categories...':w[5]
box.innerHTML='<form class="query"><button aria-label="'+esc(t[6])+'">'+lens+'</button><input autofocus autocomplete="off" maxlength="500" aria-label="'+esc(t[6])+'" placeholder="'+esc(placeholder)+'"><button type="button" data-do="file" aria-label="'+esc(w[1])+'">'+camera+'</button><button type="button" data-do="close">Esc</button></form><input type="file" hidden accept="image/jpeg,image/webp,image/png,image/gif"><div id="hits" aria-live="polite"></div><div id="start"><button class="wide" data-do="file"><i>'+camera+'</i><span>'+tr('Search by image','以图搜图')+'<small>'+tr('Paste an image (Ctrl+V) or drag it here','粘贴图片（Ctrl+V）或拖放到这里')+'</small></span><em>'+tr('Choose image','选择图片')+'</em></button><button class="wide" data-do="paste"><i>'+code+'</i>'+tr('Got a link or a tracking number? Click to paste it','有商品链接或快递单号？点击粘贴')+'</button><h3>'+t[10]+'</h3><div class="chips">'+['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'].map(v=>'<button data-key="'+v+'">'+v+'</button>').join('')+'</div><h3>'+t[4]+'</h3><div class="tiles">'+category.map(([en,zh,c],i)=>link('/spreadsheet?'+(typeof c==='number'?'c=':'q=')+c,draw(paths[i])+tr(en,zh))).join('')+'</div><h3>'+tr('Shortcuts','快捷入口')+'</h3><div class="tiles quick">'+link('/spreadsheet','<i>'+pack+'</i>'+tr('Product Base','商品库'))+'<button data-do="compare"><i>'+scale+'</i>'+tr('Agent Comparison','代购平台对比')+'</button><button data-do="convert"><i>'+chain+'</i>'+tr('Link Converter','链接转换')+'</button></div></div><div class="keys"><kbd>↑ ↓</kbd>'+tr('Navigate','导航')+'<kbd>↵</kbd>'+tr('Open','打开')+'<kbd>Esc</kbd>'+tr('Close','关闭')+'<span><kbd>Ctrl</kbd> <kbd>V</kbd> '+tr('paste an image to search','粘贴图片搜图')+'</span></div>'
const input=box.querySelector('.query input'),file=box.querySelector('[type=file]'),hits=$('#hits'),start=$('#start')
let mode='',timer,controller,pos=-1,serial=0
const stop=()=>{clearTimeout(timer);controller?.abort();pos=-1;return ++serial}
function show(html,hide=true){hits.innerHTML=html;start.hidden=hide;pos=-1;localize(hits)}
const hint=html=>'<p>'+html+'</p>',action=(a,b)=>link(a,b,'wide')
function openFinder(q=''){
 if(box.open)return
 mode='';input.value=q;box.showModal();input.focus();input.select();box.scrollTop=0;localize(box);suggest()
}
function idFrom(q){
 let s=q
 try{s=decodeURIComponent(q)}catch{}
 return s.match(/(?:[?&]itemid=|\/product\/3\/|^)(\d{8,12})(?!\d)/i)?.[1]||''
}
function submit(q){
 if(mode==='compare'&&hits.querySelector('.match'))return hits.querySelector('.match').click()
 if(!q)return
 const id=idFrom(q)
 if(id&&mode==='convert')return suggest()
 if(!id&&(/https?:\/\//i.test(q)||isParcel(q)))return suggest()
 location.assign('/spreadsheet?q='+encodeURIComponent(id||q.slice(0,100)))
}
function isParcel(q){return /^(?=.{9,35}$)(?=.*\d{5})[a-z0-9-]+$/i.test(q)&&!idFrom(q)}
function suggest(){
 const token=stop(),q=input.value.trim(),id=idFrom(q);box.querySelectorAll('.sel').forEach(b=>b.classList.remove('sel'))
 box.scrollTop=0
 if(!q){
 if(mode==='compare')return show(hint(tr('Compare agents for the same item. Enter a Weidian link or ID, then choose a product to see its available agents.','输入微店链接或编号，选择商品即可对比同款代购入口。'))+action('/articles/shipping',tr('Compare shipping routes and costs','比较运费和路线'))+action('/articles/currency',tr('Compare prices and currency costs','比较价格与汇率'))+action('/spreadsheet',t[3]))
 if(mode==='convert')return show(hint(tr('Paste a Weidian link, a UIDBuy product URL or an item ID to convert it.','粘贴微店链接、UIDBuy 商品链接或商品编号即可转换。')))
 return show('',false)
 }
 const tracking=action('https://www.17track.net/en#nums='+encodeURIComponent(q),tr('Track this number on 17TRACK ↗','前往 17TRACK 查询该单号 ↗'))
 if(isParcel(q))return show(tracking+action('/articles/tracking',tr('Tracking help','物流帮助')))
 if(!id&&/https?:\/\//i.test(q))return show(hint(tr('Use a Weidian item link or a UIDBuy product link.','请使用微店商品链接或 UIDBuy 商品链接。')))
 const top=id?action(off+'/product/3/'+id,'UIDBuy · '+id+' ↗')+action('https://weidian.com/item.html?itemID='+id,'Weidian · '+id+' ↗')+(/^\d+$/.test(q)?tracking:''):''
 const allLink=action('/spreadsheet?q='+encodeURIComponent(id||q.slice(0,100)),lens+esc(t[6])+' · '+esc(id||q))
 show(top+allLink+spins)
 timer=setTimeout(async()=>{
 controller=new AbortController()
 try{
 let r=await fetch('/api?v=49&q='+encodeURIComponent(id||q.slice(0,100)),{signal:controller.signal})
 if(!r.ok)throw Error()
 const {items}=await r.json()
 if(token!==serial)return
 show(items.slice(0,6).map(o=>link('/product'+o.path+(mode==='compare'?'#agents':''),'<img src="'+pic(o.photo)+'" alt=""><span data-tr>'+esc(o.title)+'</span>'+money(o.price),'match')).join('')+top+allLink+(!items.length?hint(esc(w[39])):''))
 }catch{if(token===serial)show(top+allLink+hint(esc(w[28])))}
 },160)
}
function photo(f){
 if(!f)return
 if(!/^image\/(png|webp|jpeg|gif)$/i.test(f.type)){show(hint(w[62]),false);return}
 box.close();++runId
 history.pushState(null,'','/image-search')
 window.addEventListener('popstate',()=>location.reload(),{once:true})
 document.body.classList.remove('landing')
 document.querySelectorAll('.winter-strip,[data-field-notes]').forEach(e=>e.remove())
 document.title=w[1]+' | UIDBuy QC';scrollTo(0,0)
 visualSearch(f).catch(()=>main.innerHTML=retry)
}
file.onchange=()=>{photo(file.files[0]);file.value=''}
box.onpaste=e=>{if(e.clipboardData.files.length){e.preventDefault();photo(e.clipboardData.files[0])}}
box.ondragover=e=>{e.preventDefault();box.classList.add('drag')}
box.ondragleave=()=>box.classList.remove('drag')
box.ondrop=e=>{e.preventDefault();box.classList.remove('drag');photo(e.dataTransfer.files[0])}
box.onclose=()=>{stop();box.classList.remove('drag');box.querySelectorAll('.sel').forEach(b=>b.classList.remove('sel'))}
box.onclick=async e=>{
 const b=e.target.closest('button')
 if(!b){if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}return}
 const a=b.dataset.do
 if(a==='file')return file.click()
 if(a==='close')return box.close()
 if(b.dataset.key)return submit(b.dataset.key)
 if(a==='paste'){
 input.focus()
 try{const v=(await navigator.clipboard.readText()).trim();if(!/^(?:https?:\/\/\S+|[\da-z-]{7,40})$/i.test(v))throw Error();input.value=v.slice(0,500);suggest()}catch{show(hint(tr('Paste a product link or tracking number in the search box.','请在上方搜索框中粘贴链接或快递单号。')),false)}
 }
 if(a==='compare'||a==='convert'){input.value='';mode=a;input.focus();suggest()}
}
input.oninput=()=>{if(!input.value)mode='';suggest()}
const choices=()=>[...box.querySelectorAll('#hits a,#start button,#start a')].filter(e=>e.getClientRects().length)
box.querySelector('form').onsubmit=e=>{e.preventDefault();const el=choices()[pos];if(el)el.click();else submit(input.value.trim())}
box.onkeydown=e=>{
 if(!['ArrowDown','ArrowUp'].includes(e.key)||e.isComposing)return
 const buttons=choices();if(!buttons.length)return
 e.preventDefault();input.focus({preventScroll:true});buttons.forEach(b=>b.classList.remove('sel'))
 pos=(pos<0?(e.key==='ArrowUp'?buttons.length-1:0):(pos+(e.key==='ArrowUp'?1:-1)+buttons.length)%buttons.length)
 buttons[pos].classList.add('sel');buttons[pos].scrollIntoView({block:'nearest'})
}
document.addEventListener('click',e=>{
 const f=e.target.closest('form.search')
 if(f){e.preventDefault();openFinder(f.querySelector('input').value);if(e.target.closest('a'))file.click()}
})
document.addEventListener('keydown',e=>{
 if(box.open||e.isComposing)return
 if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!e.target.matches('input,textarea,select'))){e.preventDefault();openFinder()}
 else if(e.target.matches('.search input')&&e.key==='Enter'){e.preventDefault();openFinder(e.target.value)}
})
if(path!=='/'&&path!=='/spreadsheet'){
 $('.tool').insertAdjacentHTML('afterbegin','<button class="qopen" aria-label="'+esc(t[6])+'">'+lens+'</button>');$('.qopen').onclick=()=>openFinder()
}
})()
