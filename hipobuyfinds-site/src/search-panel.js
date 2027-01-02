const panelWords={"en": ["Paste a product link or tracking number", "Popular", "Shortcuts", "Product Base", "Agent Comparison", "Link Converter", "Pants", "Shorts", "Bags", "Watches", "Navigate", "Open", "Close"], "zh": ["点击粘贴商品链接或运单号", "热门搜索", "快捷入口", "商品库", "代购平台对比", "链接转换", "长裤", "短裤", "箱包", "手表", "选择", "打开", "关闭"], "de": ["Produktlink oder Sendungsnummer einfügen", "Beliebt", "Schnellzugriff", "Produkte", "Agenten vergleichen", "Link umwandeln", "Hosen", "Shorts", "Taschen", "Uhren", "Auswählen", "Öffnen", "Schließen"], "fr": ["Coller le lien ou le numéro de suivi", "Populaire", "Raccourcis", "Catalogue", "Comparer les agents", "Convertir un lien", "Pantalons", "Shorts", "Sacs", "Montres", "Naviguer", "Ouvrir", "Fermer"], "es": ["Pega el enlace o número de seguimiento", "Populares", "Atajos", "Catálogo", "Comparar agentes", "Convertir enlace", "Pantalones", "Shorts", "Bolsos", "Relojes", "Navegar", "Abrir", "Cerrar"], "it": ["Incolla link o numero di spedizione", "Popolari", "Scorciatoie", "Catalogo", "Confronta agenti", "Converti link", "Pantaloni", "Shorts", "Borse", "Orologi", "Scegli", "Apri", "Chiudi"], "nl": ["Plak link of volgnummer", "Populair", "Sneltoetsen", "Catalogus", "Agenten vergelijken", "Link omzetten", "Broeken", "Shorts", "Tassen", "Horloges", "Kiezen", "Openen", "Sluiten"], "pt": ["Colar link ou código de rastreio", "Populares", "Atalhos", "Catálogo", "Comparar agentes", "Converter link", "Calças", "Calções", "Malas", "Relógios", "Navegar", "Abrir", "Fechar"], "pl": ["Wklej link lub numer przesyłki", "Popularne", "Skróty", "Katalog", "Porównaj agentów", "Konwertuj link", "Spodnie", "Szorty", "Torby", "Zegarki", "Wybierz", "Otwórz", "Zamknij"], "ro": ["Lipește linkul sau numărul de urmărire", "Populare", "Scurtături", "Catalog", "Compară agenți", "Conversie link", "Pantaloni", "Pantaloni scurți", "Genți", "Ceasuri", "Alege", "Deschide", "Închide"], "sv": ["Klistra in länk eller spårningsnummer", "Populärt", "Genvägar", "Katalog", "Jämför ombud", "Konvertera länk", "Byxor", "Shorts", "Väskor", "Klockor", "Välj", "Öppna", "Stäng"], "da": ["Indsæt link eller sporingsnummer", "Populære", "Genveje", "Katalog", "Sammenlign agenter", "Konvertér link", "Bukser", "Shorts", "Tasker", "Ure", "Vælg", "Åbn", "Luk"], "fi": ["Liitä linkki tai seurantatunnus", "Suositut", "Pikavalinnat", "Tuotteet", "Vertaa välittäjiä", "Muunna linkki", "Housut", "Shortsit", "Laukut", "Kellot", "Valitse", "Avaa", "Sulje"], "el": ["Επικόλληση συνδέσμου ή αριθμού αποστολής", "Δημοφιλή", "Συντομεύσεις", "Κατάλογος", "Σύγκριση πρακτόρων", "Μετατροπή συνδέσμου", "Παντελόνια", "Σορτς", "Τσάντες", "Ρολόγια", "Επιλογή", "Άνοιγμα", "Κλείσιμο"], "cs": ["Vložit odkaz nebo číslo zásilky", "Oblíbené", "Zkratky", "Katalog", "Porovnání agentů", "Převod odkazu", "Kalhoty", "Šortky", "Tašky", "Hodinky", "Vybrat", "Otevřít", "Zavřít"], "hu": ["Link vagy csomagszám beillesztése", "Népszerű", "Gyorsmenü", "Katalógus", "Ügynökök összehasonlítása", "Link átalakítása", "Nadrágok", "Rövidnadrágok", "Táskák", "Órák", "Választás", "Megnyitás", "Bezárás"], "bg": ["Поставете връзка или номер за проследяване", "Популярни", "Преки пътища", "Каталог", "Сравни агенти", "Преобразувай връзка", "Панталони", "Шорти", "Чанти", "Часовници", "Избор", "Отвори", "Затвори"], "sk": ["Vložiť odkaz alebo číslo zásielky", "Obľúbené", "Skratky", "Katalóg", "Porovnať agentov", "Previesť odkaz", "Nohavice", "Šortky", "Tašky", "Hodinky", "Výber", "Otvoriť", "Zavrieť"], "hr": ["Zalijepite poveznicu ili broj pošiljke", "Popularno", "Prečaci", "Katalog", "Usporedi agente", "Pretvori poveznicu", "Hlače", "Kratke hlače", "Torbe", "Satovi", "Odaberi", "Otvori", "Zatvori"], "ja": ["商品リンクまたは追跡番号を貼り付け", "人気の検索", "ショートカット", "商品一覧", "購入代行比較", "リンク変換", "パンツ", "ショートパンツ", "バッグ", "腕時計", "選択", "開く", "閉じる"], "ko": ["상품 링크 또는 운송장 번호 붙여넣기", "인기 검색어", "바로가기", "상품 목록", "구매대행 비교", "링크 변환", "바지", "반바지", "가방", "시계", "선택", "열기", "닫기"], "vi": ["Dán liên kết hoặc mã vận đơn", "Phổ biến", "Lối tắt", "Sản phẩm", "So sánh đại lý", "Đổi liên kết", "Quần dài", "Quần đùi", "Túi", "Đồng hồ", "Chọn", "Mở", "Đóng"], "th": ["วางลิงก์หรือเลขพัสดุ", "ยอดนิยม", "ทางลัด", "สินค้า", "เปรียบเทียบตัวแทน", "แปลงลิงก์", "กางเกง", "ขาสั้น", "กระเป๋า", "นาฬิกา", "เลือก", "เปิด", "ปิด"], "id": ["Tempel tautan atau nomor resi", "Populer", "Pintasan", "Katalog", "Bandingkan agen", "Ubah tautan", "Celana", "Celana pendek", "Tas", "Jam tangan", "Pilih", "Buka", "Tutup"]};
const icons44={
 search:'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 camera:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 paste:'M9 5H5v16h14V5h-4 M9 3h6v4H9z M9 12h6 M9 16h4',
 shoes:'M3 10l4 1 5-7 3 1 1 8 6 3v4H2v-4z M3 16h18 M10 9l4 2',
 shirt:'M8 3l-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4Q12 9 8 3z',
 hood:'M9 7Q6 1 12 2q6 0 3 5l5 2 2 11h-4l-1-5v6H7v-6l-1 5H2L4 9z M9 7l3 4 3-4M9 18l1-3h4l1 3',
 coat:'M9 3h6l5 4 2 13h-4l-1-8v9H7v-9l-1 8H2L4 7z M9 3l3 6 3-6M12 9v12',
 pants:'M6 3h12l2 18h-6l-2-12-2 12H4z M6 6h12',
 shorts:'M6 5h12l3 14h-7l-2-8-2 8H3z M6 8h12',
 bag:'M4 8h16l1 13H3z M8 10V6a4 4 0 1 1 8 0v4',
 watch:'M8 6l1-4h6l1 4M8 18l1 4h6l1-4 M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M12 8v4l3 1',
 box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M7 5l9 5',
 scale:'M12 2v19M4 6h16M7 21h10M5 6l-4 9h8z M19 6l-4 9h8z',
 link:'M9 15l6-6 M10 6l2-2a6 6 0 0 1 8 8l-3 3 M14 18l-2 2a6 6 0 0 1-8-8l3-3'
}
const ico44=k=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons44[k]+'"/></svg>'
function searchPanel(l,q){
 const w=panelWords[l],v=visualLabels[l],t=messages[l],labels=t[13].split('|'),sheet='/'+l+'/spreadsheet/',placeholder=l==='en'?'Search items, brands, categories...':t[8]
 const keys=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 const items=['shoes','shirt','hood','coat','pants','shorts','bag','watch']
 const names=l==='en'?['Shoes','T-shirts','Hoodies','Jackets']: [1,3,2,4].map(i=>labels[i])
 const query=i=>i<4?'?category='+cats[[1,3,2,4][i]]:'?q='+['pants','shorts','bag','watch'][i-4]
 return `<dialog id="finder" aria-label="${e(t[9])}"><div class=fpad>
 <form action="${sheet}" class=fline><button aria-label="${e(t[9])}">${ico44('search')}</button><input type=search enterkeyhint=search name=q value="${e(q)}" aria-label="${e(placeholder)}" placeholder="${e(placeholder)}" autocomplete=off maxlength=320 autofocus><button type=button data-pick aria-label="${e(v[0])}">${ico44('camera')}</button><button type=button data-close aria-label="${e(w[12])}">Esc</button></form>
 <button class=fdrop data-pick><i>${ico44('camera')}</i><span><b>${e(v[0])}</b><small>${e(l==='en'?'Paste an image (Ctrl+V) or drag it here':v[3])}</small></span><strong>${e(l==='en'?'Choose image':v[2])}</strong></button><input type=file accept="image/png,image/jpeg,image/gif,image/webp" hidden>
 <button class=fpaste><i>${ico44('paste')}</i>${l==='en'?'Got a link or tracking number? Click to paste it':e(w[0])}</button>
 <div class=foutput role=status></div><div class=fvisual></div>
 <div class=fmenu><b>${w[1]}</b><div class=ftags>${keys.map(k=>'<a href="'+sheet+'?q='+encodeURIComponent(k)+'">'+k+'</a>').join('')}</div>
 <b>${t[2]}</b><div class=fcats>${items.map((k,i)=>'<a href="'+sheet+query(i)+'">'+ico44(k)+e(names.concat(w.slice(6,10))[i])+'</a>').join('')}</div>
 <b>${w[2]}</b><div class=fshort><a href="${sheet}"><i>${ico44('box')}</i>${w[3]}</a><button data-tool=agents><i>${ico44('scale')}</i>${w[4]}</button><button data-tool=convert><i>${ico44('link')}</i>${w[5]}</button></div></div>
 </div><div class=fkeys><kbd>↑ ↓</kbd>${w[10]} <kbd>↵</kbd>${w[11]} <kbd>Esc</kbd>${w[12]}<span></span><kbd>Ctrl V</kbd>${v[0]}</div></dialog>
 <script>(${bindSearchPanel.toString()})(${JSON.stringify([w,v,t[8],t[9],t[27],t[35],productLabels[l].copied || '✓']).replace(/</g,'\\u003c')})</script>`
}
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
