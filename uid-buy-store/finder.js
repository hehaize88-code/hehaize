// The catalogue and selected image stay in the browser. Only explicit link actions navigate.
function installFinder(){
 const v=visualLabels[lc]||visualLabels.en
 const copyF={
 en:'Popular|Shortcuts|Got a link or a tracking number? Click to paste it|Agent Comparison|Link Converter',
 zh:'热门搜索|快捷入口|点击粘贴商品链接或物流单号|代购平台对比|链接转换',
 de:'Beliebt|Schnellzugriff|Link oder Sendungsnummer einfügen|Agenten vergleichen|Link umwandeln',
 fr:'Populaire|Raccourcis|Coller un lien ou un numéro de suivi|Comparer les agents|Convertir un lien',
 es:'Popular|Atajos|Pegar enlace o número de seguimiento|Comparar agentes|Convertir enlace',
 it:'Popolari|Scorciatoie|Incolla link o codice di spedizione|Confronta agenti|Converti link',
 pl:'Popularne|Skróty|Wklej link lub numer przesyłki|Porównaj agentów|Konwertuj link',
 pt:'Populares|Atalhos|Colar link ou código de rastreio|Comparar agentes|Converter link',
 nl:'Populair|Snelkoppelingen|Link of trackingnummer plakken|Agenten vergelijken|Link omzetten',
 ro:'Populare|Scurtături|Lipește linkul sau numărul de urmărire|Compară agenții|Convertește linkul',
 sv:'Populärt|Genvägar|Klistra in länk eller spårningsnummer|Jämför ombud|Konvertera länk',
 da:'Populære|Genveje|Indsæt link eller sporingsnummer|Sammenlign agenter|Konvertér link',
 fi:'Suositut|Pikavalinnat|Liitä linkki tai seurantakoodi|Vertaa agentteja|Muunna linkki',
 el:'Δημοφιλή|Συντομεύσεις|Επικόλληση συνδέσμου ή αριθμού αποστολής|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου',
 cs:'Oblíbené|Zkratky|Vložit odkaz nebo číslo zásilky|Porovnat agenty|Převést odkaz',
 hu:'Népszerű|Parancsikonok|Link vagy csomagszám beillesztése|Ügynökök összevetése|Link átalakítása',
 bg:'Популярни|Преки пътища|Поставете връзка или номер на пратка|Сравни агенти|Преобразувай връзка',
 sk:'Obľúbené|Skratky|Vložiť odkaz alebo číslo zásielky|Porovnať agentov|Previesť odkaz',
 hr:'Popularno|Prečaci|Zalijepi poveznicu ili broj pošiljke|Usporedi agente|Pretvori poveznicu',
 ja:'人気の検索|ショートカット|リンクや追跡番号を貼り付ける|代行業者を比較|リンク変換',
 ko:'인기 검색어|바로가기|링크 또는 운송장 번호 붙여넣기|구매대행 비교|링크 변환',
 vi:'Phổ biến|Lối tắt|Dán liên kết hoặc mã vận đơn|So sánh đại lý|Đổi liên kết',
 th:'ยอดนิยม|ทางลัด|วางลิงก์หรือเลขพัสดุ|เปรียบเทียบตัวแทน|แปลงลิงก์',
 id:'Populer|Pintasan|Tempel tautan atau nomor pelacakan|Bandingkan agen|Konversi tautan'
 }[lc].split('|')
 const en=lang==='en',zh=lc==='zh'
 const lens=icon('M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0')
 const link=icon('M9 15l6-6M8 10l-3 3a5 5 0 0 0 7 7l3-3M16 14l3-3a5 5 0 0 0-7-7l-3 3')
 const catsF=['Shoes','T-shirts','Hoodies','Jackets','Pants','Shorts','Bags','Watches']
 const glyphs=['M2 16l9-5 4-6 4 5 3 1v7H2zM2 16h20M9 12l2 2','M3 5l6-3q3 5 6 0l6 3 2 6-5 1v10H6V12l-5-1z','M8 6q4-9 8 0l4 3 3 11h-4l-2-7v9H7v-9l-2 7H1L4 9zM9 7l3 3 3-3','M8 3h8l5 4 2 14h-4l-2-10v11H7V11L5 21H1L3 7zM12 3v19','M6 2h12l2 20h-5l-3-14-3 14H4z','M5 4h14l2 15h-7l-2-7-2 7H3z','M4 8h16l2 13H2zM8 8V6a4 4 0 0 1 8 0v2','M9 5V1h6v4M9 19v4h6v-4M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0']
 const search=q=>'/spreadsheet?q='+encodeURIComponent(q)
 const dialog=document.createElement('dialog')
 dialog.className='finder';dialog.ariaLabel=t.search
 dialog.innerHTML=`<form class=query>${lens}<input type=search autofocus autocomplete=off maxlength=180 aria-label="${esc(t.search)}" placeholder="${esc(en?'Search items, brands, categories…':ui[3])}"><button type=button class=choose aria-label="${esc(v[0])}">${cam}</button><button type=button class=exit aria-label="${esc(ui[19])}">Esc</button></form>
 <input type=file hidden accept="image/png,image/jpeg,image/webp,image/gif"><div class=hits aria-live=polite></div>
 <button class="rowF dropF"><i>${cam}</i><span>${esc(v[0])}<small>${esc(en?'Paste an image (Ctrl+V) or drag it here':v[3])}</small></span><b>${esc(en?'Choose image':v[2])}</b></button>
 <button class="rowF pasteF"><i>${icon('M7 4H3v4M17 4h4v4M3 16v4h4M21 16v4h-4M8 9v6M12 8v8M16 9v6')}</i>${copyF[2]}</button>
 <h3>${copyF[0]}</h3><div class=pills>${['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'].map(q=>'<a href="'+search(q)+'">'+q+'</a>').join('')}</div>
 <h3>${esc(t.categories)}</h3><div class=groups>${catsF.map((q,i)=>'<a href="'+(i<4?'/spreadsheet?c='+[1,3,2,4][i]:search(['Pants','Shorts','Bag','Watch'][i-4]))+'">'+icon(glyphs[i])+esc(ln(q))+'</a>').join('')}</div>
 <h3>${copyF[1]}</h3><div class=jumps><button><i>${icon('M3 7l9-4 9 4v12l-9 3-9-3zM3 7l9 4 9-4M12 11v11')}</i>${en?'Product Base':esc(ui[20])}</button><button><i>${icon('M12 3v18M6 21h12M3 6h18M6 6l-4 9h8zM18 6l-4 9h8z')}</i>${copyF[3]}</button><button><i>${link}</i>${copyF[4]}</button></div>
 <div class=keys><kbd>↑ ↓</kbd>${en?'Navigate':zh?'选择':''}<kbd>↵</kbd>${en?'Open':t.search}<kbd>Esc</kbd>${esc(ui[19])}<span><kbd>Ctrl</kbd> <kbd>V</kbd> ${esc(en?'paste an image to search':v[0])}</span></div>`
 document.body.append(dialog)
 const find=s=>dialog.querySelector(s),input=find('input'),out=find('.hits'),file=find('[type=file]'),drop=find('.dropF')
 let job=0,active=-1,mode=0,cache
 const titles=()=>cache??=get('/titles.json?v=51228').then(Object.entries).catch(()=>{cache=null;return []})
 const reset=()=>{job++;active=-1;out.innerHTML=''}
 const open=el=>{if(dialog.open)return;mode=0;reset();dialog.showModal();dialog.scrollTop=0;input.value=el?.value||'';input.focus();input.select();titles();if(input.value)update()}
 document.addEventListener('keydown',e=>{if(e.target.matches('form.search input')&&e.key!=='Tab'&&e.key!=='Escape'){open(e.target);if(e.key.length===1&&!e.ctrlKey&&!e.metaKey){e.preventDefault();input.value=e.key;update()}}})
 document.addEventListener('click',e=>{const el=e.target.closest('form.search');if(!el)return;e.preventDefault();open(el.querySelector('input'));if(e.target.closest('.cam'))file.click()})
 document.addEventListener('submit',e=>{if(e.target.matches('form.search')){e.preventDefault();open(e.target.querySelector('input'))}})
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}})
 find('.exit').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
 dialog.onclose=reset
 const action=(url,label)=>'<a href="'+esc(url)+'" target=_blank rel="noopener noreferrer">'+esc(label)+' ↗</a>'
 function itemId(s){
 if(/^\d{8,12}$/.test(s))return s
 try{const u=new URL(s);let id=/^(?:www\.)?weidian\.com$/.test(u.hostname)?u.searchParams.get('itemID'):/^(?:www\.)?uidbuy\.com$/.test(u.hostname)?u.pathname.match(/^\/product\/3\/(\d+)/)?.[1]:'';return /^\d{8,12}$/.test(id)?id:''}catch{return ''}
 }
 async function compareAgents(p){
 reset();const token=job;out.textContent=t.searching
 try{
 const d=await api({item:p})
 if(job!==token)return
 out.innerHTML='<a href="/product'+esc(p)+'">'+img(d.photos[0],d.title)+esc(d.local||ln(d.title))+money(d.price)+'</a><small>'+esc(topics[6][2])+'</small>'+action('https://www.uidbuy.com/product/3/'+d.id,'UIDBuy')+d.agents.map(a=>action(a.url,a.name)).join('')+'<a href="/guides/currency-and-cost">'+esc(topics[6][1])+' →</a>'
 applyMoney()
 }catch{if(job===token)out.textContent=t.error}
 }
 out.onclick=e=>{const a=e.target.closest('[data-compare]');if(a){e.preventDefault();compareAgents(a.dataset.compare)}}
 function update(){
 reset();const q=input.value.trim(),token=job,id=itemId(q)
 if(!q){if(mode)shortcut(mode);return}
 if(/^https?:/i.test(q)&&!id){out.textContent=ui[3];return}
 const track=/^(?=.*\d)[a-z0-9]{10,32}$/i.test(q)
 if(track&&!id){out.innerHTML=action('https://t.17track.net/en#nums='+q,'17TRACK · '+q);return}
 const dest=search(id||q)
 out.innerHTML=(id?action('https://www.uidbuy.com/product/3/'+id,'UIDBuy · '+id)+action('https://weidian.com/item.html?itemID='+id,'Weidian · '+id):'')+'<a href="'+dest+'">'+lens+esc(t.search)+' · '+esc(id||q)+'</a>'+(track&&id===q?action('https://t.17track.net/en#nums='+q,'17TRACK · '+q):'')
 if(id||q.length<2)return
 const words=sourceQuery(q,lang).toLowerCase().split(/\s+/)
 titles().then(rows=>{if(job!==token)return;const a=rows.filter(([p,n])=>words.every(x=>n.toLowerCase().includes(x))).slice(0,5);out.insertAdjacentHTML('beforeend',a.map(([p,n])=>'<a '+(mode===1?'data-compare="'+esc(p)+'" ':'')+'href="/product'+esc(p)+'">'+esc(ln(n))+'</a>').join(''))})
 }
 input.oninput=update
 const choices=()=>[...dialog.querySelectorAll('.hits a,.rowF,.pills a,.groups a,.jumps button')]
 input.onkeydown=e=>{
 if(e.isComposing)return
 if(e.key==='Enter'){e.preventDefault();(active>=0?choices()[active]:find('.hits a'))?.click();return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault();const a=choices();a[active]?.classList.remove('picked')
 active=active<0?(e.key==='ArrowDown'?0:a.length-1):(active+(e.key==='ArrowDown'?1:-1)+a.length)%a.length
 a[active].classList.add('picked');a[active].scrollIntoView({block:'nearest'})
 }
 find('form').onsubmit=e=>{e.preventDefault();find('.hits a')?.click()}
 find('.pasteF').onclick=async()=>{input.focus();try{input.value=await navigator.clipboard.readText();update()}catch{out.textContent='Ctrl / ⌘ + V · '+ui[3]}}
 const shortcut=n=>{
 if(!n){location.assign('/spreadsheet');return}
 reset();mode=n;input.value='';input.focus();dialog.scrollTop=0
 if(n===2){out.innerHTML='<strong>'+copyF[4]+'</strong><span>Weidian ⇄ UIDBuy · '+esc(t.productId)+'</span>';return}
 out.innerHTML='<strong>'+copyF[3]+'</strong><span>'+esc(en?'Select a product to compare buying links. Check final fees with each agent.':zh?'选择商品对比各平台的购买链接，最终费用请在各平台核对。':t.agents)+'</span><a href="/guides/currency-and-cost">'+esc(topics[6][1])+' →</a><a href="/guides/shipping-estimator">'+esc(topics[7][1])+' →</a><a href="/spreadsheet">'+esc(t.sheet)+' → '+esc(t.agents)+'</a>'
 const token=job
 titles().then(rows=>{if(token===job)out.insertAdjacentHTML('afterbegin',rows.slice(0,3).map(([p,n])=>'<a data-compare="'+esc(p)+'" href="/product'+esc(p)+'">'+esc(ln(n))+' →</a>').join(''))})
 }
 find('.jumps').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>shortcut(i))
 async function photo(f){
 if(!f)return
 reset();const token=job;input.value='';dialog.scrollTop=0
 if(!acceptsImage(f)){out.textContent=v[7];return}
 const src=URL.createObjectURL(f)
 out.innerHTML='<span>'+esc(t.searching)+'</span><progress></progress>'
 try{
 const im=new Image();im.src=src;await im.decode()
 const q=fingerprint(im);q.resize=resizeFingerprint(im)
 const m=await get('/index.json?v=51228')
 const r=await compactSearch(m,q,async url=>{if(token!==job)throw Error();return fetch(url)},(n,total)=>{if(job===token)find('progress').value=n/total},12,true)
 if(job!==token)return
 out.innerHTML='<span>'+esc(r.weak?v[9]:t.matches)+' · '+fmt(r.imageCount)+'</span>'+r.items.map(({p})=>'<a href="/product'+esc(p.path)+'?match='+encodeURIComponent(p.image)+'">'+img(p.image,ln(p.title))+esc(ln(p.title))+'</a>').join('')
 }catch{if(job===token)out.innerHTML=esc(v[8])+'<a href="/image-search">'+esc(v[4])+' →</a>'}finally{URL.revokeObjectURL(src)}
 }
 find('.choose').onclick=drop.onclick=()=>file.click()
 file.onchange=()=>{photo(file.files[0]);file.value=''}
 dialog.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
 dialog.ondragleave=()=>drop.classList.remove('over')
 dialog.ondrop=e=>{e.preventDefault();drop.classList.remove('over');photo(e.dataTransfer.files[0])}
 dialog.onpaste=e=>{if(e.clipboardData.files.length){e.preventDefault();e.stopPropagation();photo(e.clipboardData.files[0])}}
}
