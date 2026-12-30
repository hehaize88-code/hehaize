import {esc} from '../dictionary.js'
const locales={
en:'Paste an image (Ctrl+V) or drag it here|Got a link or a tracking number? Click to paste it|Shortcuts|Agent Comparison|Link Converter|Navigate|Open|Close|Pants|Shorts|Bags|Watches',
zh:'粘贴图片 (Ctrl+V) 或拖到这里|有商品链接或物流单号？点击粘贴|快捷入口|代购平台对比|链接转换|选择|打开|关闭|长裤|短裤|包袋|手表',
de:'Bild einfügen oder hierher ziehen|Link oder Sendungsnummer einfügen|Schnellzugriff|Agenten vergleichen|Link umwandeln|Auswahl|Öffnen|Schließen|Hosen|Shorts|Taschen|Uhren',
fr:'Collez ou déposez une image ici|Coller un lien ou un numéro de suivi|Raccourcis|Comparer les agents|Convertir un lien|Naviguer|Ouvrir|Fermer|Pantalons|Shorts|Sacs|Montres',
es:'Pega o arrastra una imagen aquí|Pegar enlace o número de seguimiento|Atajos|Comparar agentes|Convertir enlace|Navegar|Abrir|Cerrar|Pantalones|Pantalones cortos|Bolsos|Relojes',
it:'Incolla o trascina qui la foto|Incolla link o codice di tracciamento|Scorciatoie|Confronta agenti|Converti link|Naviga|Apri|Chiudi|Pantaloni|Pantaloncini|Borse|Orologi',
nl:'Plak of sleep hier een foto|Link of volgnummer plakken|Snelkoppelingen|Vergelijk agenten|Link omzetten|Kiezen|Openen|Sluiten|Broeken|Shorts|Tassen|Horloges',
pt:'Cole ou arraste uma imagem aqui|Colar link ou código de rastreio|Atalhos|Comparar agentes|Converter link|Navegar|Abrir|Fechar|Calças|Calções|Bolsas|Relógios',
pl:'Wklej lub upuść obraz tutaj|Wklej link lub numer przesyłki|Skróty|Porównaj agentów|Konwertuj link|Wybierz|Otwórz|Zamknij|Spodnie|Szorty|Torby|Zegarki',
ro:'Lipește sau trage o imagine aici|Lipește linkul sau numărul de urmărire|Scurtături|Compară agenții|Convertește linkul|Navigare|Deschide|Închide|Pantaloni|Pantaloni scurți|Genți|Ceasuri',
sv:'Klistra in eller dra hit en bild|Klistra in länk eller spårningsnummer|Genvägar|Jämför ombud|Konvertera länk|Välj|Öppna|Stäng|Byxor|Shorts|Väskor|Klockor',
da:'Indsæt eller træk et billede hertil|Indsæt link eller sporingsnummer|Genveje|Sammenlign agenter|Konvertér link|Vælg|Åbn|Luk|Bukser|Shorts|Tasker|Ure',
fi:'Liitä tai vedä kuva tähän|Liitä linkki tai seurantanumero|Pikalinkit|Vertaile välittäjiä|Muunna linkki|Valitse|Avaa|Sulje|Housut|Shortsit|Laukut|Kellot',
el:'Επικολλήστε ή σύρετε μια εικόνα εδώ|Επικόλληση συνδέσμου ή αριθμού αποστολής|Συντομεύσεις|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου|Επιλογή|Άνοιγμα|Κλείσιμο|Παντελόνια|Σορτς|Τσάντες|Ρολόγια',
cs:'Vložte nebo přetáhněte obrázek|Vložit odkaz nebo číslo zásilky|Zkratky|Porovnat agenty|Převod odkazu|Výběr|Otevřít|Zavřít|Kalhoty|Šortky|Tašky|Hodinky',
hu:'Illeszd be vagy húzd ide a képet|Link vagy csomagszám beillesztése|Parancsikonok|Ügynökök összevetése|Link átalakítása|Kiválasztás|Megnyitás|Bezárás|Nadrágok|Rövidnadrágok|Táskák|Órák',
bg:'Поставете или плъзнете снимка тук|Поставете връзка или номер за проследяване|Преки пътища|Сравнете агенти|Конвертирайте връзка|Избор|Отвори|Затвори|Панталони|Шорти|Чанти|Часовници',
sk:'Vložte alebo presuňte obrázok sem|Vložiť odkaz alebo číslo zásielky|Skratky|Porovnať agentov|Prevod odkazu|Výber|Otvoriť|Zavrieť|Nohavice|Šortky|Tašky|Hodinky',
hr:'Zalijepite ili povucite sliku ovdje|Zalijepite vezu ili broj pošiljke|Prečaci|Usporedi agente|Pretvori vezu|Odaberi|Otvori|Zatvori|Hlače|Kratke hlače|Torbe|Satovi',
ja:'画像を貼り付けるかドロップ|リンクや追跡番号を貼り付ける|ショートカット|代行業者を比較|リンク変換|選択|開く|閉じる|パンツ|短パン|バッグ|腕時計',
ko:'이미지를 붙여넣거나 끌어 놓으세요|링크 또는 운송장 번호 붙여넣기|바로가기|구매대행 비교|링크 변환|이동|열기|닫기|바지|반바지|가방|시계',
vi:'Dán hoặc kéo ảnh vào đây|Dán liên kết hoặc mã vận đơn|Lối tắt|So sánh đại lý|Đổi liên kết|Chọn|Mở|Đóng|Quần dài|Quần ngắn|Túi|Đồng hồ',
th:'วางหรือลากรูปภาพมาที่นี่|วางลิงก์หรือเลขพัสดุ|ทางลัด|เปรียบเทียบตัวแทน|แปลงลิงก์|เลือก|เปิด|ปิด|กางเกงขายาว|กางเกงขาสั้น|กระเป๋า|นาฬิกา',
id:'Tempel atau seret gambar ke sini|Tempel tautan atau nomor pelacakan|Pintasan|Bandingkan agen|Konversi tautan|Pilih|Buka|Tutup|Celana|Celana pendek|Tas|Jam tangan'}
const popular=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
const shapes=['M2 15l5-2 4-9 3 1 1 6 7 5v4H2z M2 17h20 M10 9l4 2','M8 3a4 4 0 0 0 8 0l7 4-3 5-3-2v11H7V10l-3 2-3-5z','M8 6Q8 0 12 1Q16 1 16 6L20 8L22 20H18L17 12V22H7V12L6 20H2L4 8Z M8 6L12 10L16 6M12 10V22','M7 5L9 2H15L17 5L21 8L22 20H18L17 13V22H7V13L6 20H2L3 8Z M7 5L12 8L17 5M12 8V22','M6 2H18L20 22H14L12 9L10 22H4Z M6 5H18','M5 4H19L21 19H14L12 11L10 19H3Z M5 7H19','M4 8H20L22 21H2Z M8 9V6a4 4 0 0 1 8 0V9','M9 5V1H15V5M9 19V23H15V19 M5 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 8V12L15 13','M3 7L12 2L21 7V17L12 22L3 17Z M3 7L12 12L21 7M12 12V22','M12 2V21M6 21H18M3 6H21M5 6L1 15H9ZM19 6L15 15H23Z','M10 14L14 10M8 11L4 15a4 4 0 0 0 6 6l4-4M16 13L20 9a4 4 0 0 0-6-6l-4 4','M17 17L22 22M18 10a8 8 0 1 0-16 0a8 8 0 1 0 16 0','M4 8V4H8M16 4H20V8M4 16V20H8M20 16V20H16M8 8V16M12 8V16M16 8V16']
const icon=i=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+shapes[i]+'"/></svg>'
export const quick=(t)=>'<button class=kopen aria-haspopup="dialog" aria-label="'+esc(t[9])+'">'+icon(11)+'</button>'
export const trends=base=>popular.map(s=>'<a href="'+base+'spreadsheet/?q='+encodeURIComponent(s)+'">'+s+'</a>').join('')
export function panel(l,t,z,base,camera){
 const w=locales[l].split('|'),names=t[13].split('|'),en=l==='en'
 const labels=en?['Shoes','T-shirts','Hoodies','Jackets']:[names[1],names[3],names[2],names[4]]
 const links=['category=shoes','category=t-shirts','category=hoodies-sweaters','category=jackets','q=pants','q=shorts','q=bag','q=watch']
 const placeholder=en?'Search items, brands, categories...':t[8]
 return `<style>${css}</style><dialog id="kf" aria-label="${esc(t[9])}"><div class="kwrap">
 <div class=kbar><button id=kgo aria-label="${esc(t[9])}">${icon(11)}</button><input autofocus autocomplete=off id=kinput type=search placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}"><button id=kphoto aria-label="${esc(z.imageSearch)}">${camera}</button><button id=kclose aria-label="${esc(w[7])}">Esc</button></div>
 <div class=kscroll><input id=kfile hidden type=file accept="image/*"><button id=kdrop><i>${camera}</i><span>${en?'Search by image':z.imageSearch}<small>${w[0]}</small></span><b>${en?'Choose image':z.upload}</b></button>
 <button id=kpaste><i>${icon(12)}</i>${w[1]}</button>
 <div id=kresults aria-live=polite></div>
 <div id=kdefault><h4>${t[15]}</h4><div class=kpopular>${trends(base)}</div><h4>${t[2]}</h4><div class=kcats>${labels.concat(w.slice(8)).map((s,i)=>'<a href="'+base+'spreadsheet/?'+links[i]+'">'+icon(i)+esc(s)+'</a>').join('')}</div>
 <h4>${w[2]}</h4><div class=ktools><a href="${base}spreadsheet/"><i>${icon(8)}</i>${en?'Product Base':t[1]}</a><button id=kagents><i>${icon(9)}</i>${w[3]}</button><button id=kconvert><i>${icon(10)}</i>${w[4]}</button></div></div></div>
 <div class=kfoot><kbd>↑</kbd><kbd>↓</kbd>${w[5]} <kbd>↵</kbd>${w[6]} <kbd>Esc</kbd>${w[7]}<span></span><kbd>Ctrl</kbd><kbd>V</kbd>${z.imageSearch}</div></div></dialog><script>(${client.toString()})(${JSON.stringify({base,p:placeholder,err:z.failed,empty:t[27],search:t[9],paste:w[1],agent:w[3],convert:w[4],photo:z.imageSearch})})</script>`
}

function client(c){
 const el=id=>document.getElementById('k'+id),d=el('f'),q=el('input'),results=el('results'),file=el('file'),drop=el('drop')
 let timer,abort,selected=-1,mode=''
 const items=()=>{const hits=[...results.querySelectorAll('a')];return hits.length?hits.sort((a,b)=>Number(b.pathname.includes('/product/'))-Number(a.pathname.includes('/product/'))):[...d.querySelectorAll('#kdefault a,#kdefault button,#kdrop,#kpaste')].filter(e=>e.offsetWidth)}
 const mark=()=>{selected=-1;d.querySelectorAll('.picked').forEach(a=>a.classList.remove('picked'))}
 const button=(s,href,external=false)=>{
 const a=document.createElement('a');a.textContent=s;a.href=href
 if(external){a.target='_blank';a.rel='noopener noreferrer'}
 results.append(a);return a
 }
 function identify(v){
 try{let u=new URL(v)
 if(u.hostname==='www.kakobuy.com'||u.hostname==='kakobuy.com')u=new URL(u.searchParams.get('url'))
 if(!/(^|\.)weidian\.com$/i.test(u.hostname))return
 const id=u.searchParams.get('itemID')||u.searchParams.get('itemId')
 if(/^\d{6,16}$/.test(id))return [id,'https://weidian.com/item.html?itemID='+id+(/^\d+$/.test(u.searchParams.get('skuId'))?'&skuId='+u.searchParams.get('skuId'):'')]
 }catch{}
 }
 function refresh(){
 clearTimeout(timer);abort?.abort();mark();results.replaceChildren()
 const v=q.value.trim(),product=identify(v),action=mode||/^https?:/i.test(v)
 el('default').hidden=!!(v||mode)
 if(product||(mode&&/^\d{6,16}$/.test(v)&&mode!=='paste')){
 const [id,src]=product||[v,'https://weidian.com/item.html?itemID='+v]
 button('Kakobuy ↗','https://www.kakobuy.com/item/details?url='+encodeURIComponent(src),true)
 button('Weidian · '+id+' ↗',src,true)
 if(mode!=='convert'){
 button('Oopbuy ↗','https://oopbuy.com/goods/details?id='+id+'&channel=weidian',true)
 button('CNFans ↗','https://cnfans.com/product/?shop_type=weidian&id='+id,true)
 }
 return
 }
 if((mode==='paste'||/^(?=.*\d)[A-Za-z\d-]{10,40}$/.test(v))&&/^[A-Za-z0-9-]{7,50}$/.test(v)){
 button('17TRACK · '+v+' ↗','https://t.17track.net/en#nums='+encodeURIComponent(v),true)
 if(mode||/[a-z]/i.test(v))return
 }
 if(action){results.textContent=mode==='paste'?c.paste:'Weidian URL / itemID · Kakobuy URL';return}
 if(!v)return
 const url=c.base+'spreadsheet/?q='+encodeURIComponent(v)
 button(c.search+' “'+v+'” →',url)
 if(v.length<2||/^\d{10,}$/.test(v))return
 timer=setTimeout(async()=>{
 const ctl=abort=new AbortController()
 try{
 const r=await fetch(url,{signal:ctl.signal})
 if(!r.ok)return
 const html=await r.text();if(ctl.signal.aborted)return
 const doc=document.createElement('template');doc.innerHTML=html
 const rows=[...doc.content.querySelectorAll('main .grid a')].slice(0,5)
 if(selected>=0)mark();if(!rows.length)results.append(document.createTextNode(c.empty))
 for(const row of rows){
 const path=row.getAttribute('href')
 if(!path?.startsWith(c.base+'product/'))continue
 const a=button(row.querySelector('h3')?.textContent||path,path)
 const img=row.querySelector('img');if(img)a.prepend(img)
 }
 }catch{}
 },340)
 }
 function open(value=''){
 mode='';q.value=value;q.placeholder=c.p;refresh();d.showModal();q.focus();q.select();el('drop').parentNode.scrollTop=0
 }
 d.onclose=()=>{clearTimeout(timer);abort?.abort()}
 d.onclick=e=>{if(e.target===d)d.close()}
 el('close').onclick=()=>d.close()
 document.querySelectorAll('.kopen,form:has(input[name=q])').forEach(e=>{
 e.addEventListener('click',ev=>{ev.preventDefault();if(!d.open)open(e.querySelector('input')?.value||'');if(ev.target.closest('.cam'))file.click()})
 if(e.tagName==='FORM'){
 e.querySelector('input').onpointerdown=ev=>{if(ev.pointerType==='mouse'){ev.preventDefault();open(ev.target.value)}}
 e.onsubmit=ev=>{ev.preventDefault();open(e.querySelector('input').value)}
 e.querySelector('input').onfocus=()=>{if(!d.open&&document.activeElement.matches(':focus-visible')){e.querySelector('input').blur();open(e.querySelector('input').value)}}
 }
 })
 function go(){
 const a=selected>=0?d.querySelector('.picked'):results.querySelector('a')
 if(a)a.click();else q.focus()
 }
 el('go').onclick=go
 document.addEventListener('keydown',e=>{
 if(e.isComposing)return
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(d.open)d.close();else open();return}
 if(!d.open)return
 if(e.key==='Escape'){e.preventDefault();d.close()}
 if(e.key==='Enter'&&e.target===q){e.preventDefault();go()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
 e.preventDefault();const a=items(),i=selected;mark();selected=e.key==='ArrowDown'?(i+1)%a.length:(i<1?a.length-1:i-1)
 a[selected].classList.add('picked');a[selected].scrollIntoView({block:'nearest'});q.focus()
 }
 })
 q.oninput=()=>{if(!q.value){mode='';q.placeholder=c.p}refresh()}
 function tool(type,label){
 mode=type;q.placeholder=label
 if(!identify(q.value.trim())&&!/^\d+$/.test(q.value))q.value=''
 refresh();q.focus();q.select()
 }
 el('agents').onclick=()=>tool('agents',c.agent+' · Weidian URL / ID')
 el('convert').onclick=()=>tool('convert',c.convert+' · Weidian URL / ID')
 el('paste').onclick=async()=>{
 tool('paste',c.paste)
 try{const value=(await navigator.clipboard.readText()).trim()
 if(d.open&&mode==='paste'&&(identify(value)||/^[A-Za-z0-9-]{7,50}$/.test(value))){q.value=value;refresh()}
 }catch{q.placeholder='Ctrl+V · '+c.paste}
 }
 async function photo(f){
 if(!f||!f.type.startsWith('image/')){results.textContent=c.err;return}
 try{
 const existing=document.getElementById('inputPhoto')
 if(existing){const data=new DataTransfer();data.items.add(f);existing.files=data.files;d.close();existing.dispatchEvent(new Event('change'));return}
 const img=await createImageBitmap(f),canvas=document.createElement('canvas'),scale=Math.min(1,1024/Math.max(img.width,img.height))
 canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale))
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close()
 sessionStorage.setItem('kf.photo',JSON.stringify([canvas.toDataURL('image/jpeg',.93),f.name]))
 location.assign(c.base+'image-search/#photo')
 }catch{results.textContent=c.err;button(c.photo,c.base+'image-search/')}
 }
 drop.onclick=el('photo').onclick=()=>file.click()
 file.onchange=()=>{photo(file.files[0]);file.value=''}
 d.ondragover=e=>{e.preventDefault();drop.classList.add('picked')}
 d.ondragleave=()=>drop.classList.remove('picked')
 d.ondrop=e=>{e.stopPropagation();e.preventDefault();drop.classList.remove('picked');photo(e.dataTransfer.files[0])}
 d.onpaste=e=>{if(e.clipboardData.files.length){e.stopPropagation();e.preventDefault();photo(e.clipboardData.files[0])}}
}
const css=`
html:has(#kf[open]){overflow:hidden}
.bar .kopen{display:flex;align-items:center;justify-content:center;background:#f4eeee;color:#ac1730;padding:8px;flex-shrink:0}
.kintro .klaunch{max-width:670px;margin:18px auto 24px}
.klaunch form{max-width:100%;margin:0 auto;box-shadow:0 5px 22px #2b111117;cursor:text;min-height:54px}
.klaunch .ktags{display:flex;gap:6px;margin:12px auto;justify-content:center;flex-wrap:wrap}
.ktags a{font-size:13px;color:#3f2526;border-radius:18px;background:#ffffffb3;padding:5px 11px}
.kintro .ktags a:hover{background:white}
#kf{padding:0;border:1px solid #514344;color:#fff9f8;background:#130e0f;width:min(676px,96vw);border-radius:17px;box-shadow:0 22px 100px #0008;max-height:95dvh;font:600 14px/1.4 Arial,sans-serif;letter-spacing:-.015em;overflow:hidden;text-align:left}
#kf::backdrop{background:#10080aa8;backdrop-filter:blur(4px)}
#kf [hidden]{display:none!important}.kwrap{max-height:94dvh;display:flex;flex-direction:column}
#kf button,#kf a{color:inherit;font:inherit;text-align:left;background:#241d1e;border:0;border-radius:10px;display:flex;align-items:center;gap:10px;padding:10px 12px;overflow-wrap:anywhere;transition:background .12s}
#kf svg{flex:none}
#kf a:hover,#kf button:hover,#kf .picked,#kf :is(button,a):focus-visible{background:#3c292b;outline:1px solid #b94b4b;outline-offset:-1px}
#kf .kbar{display:flex;align-items:center;gap:7px;margin:10px 12px 14px;background:#fff;color:#181214;padding:5px 8px;border-radius:12px;outline:3px solid #fff;outline-offset:2px;flex:none}
#kf .kbar button{background:#f0eded;color:#160f10;padding:0;justify-content:center;min-width:40px;height:40px;font-size:12px}
#kf .kbar button:first-child{background:white;color:#c72520;min-width:24px}
#kf #kphoto svg,#kf i svg{width:17px;height:17px}
#kf #kinput{width:100%;flex:1;min-width:0;border:none;outline:none;padding:0;background:white;font-size:17px;font-weight:400;color:#191215;caret-color:#bc1818}
.kscroll{overflow:auto;overscroll-behavior:contain;padding:9px 14px 15px;scrollbar-color:#635457 transparent;scrollbar-width:thin}
#kf #kdrop,#kf #kpaste{width:100%;margin-bottom:10px}
#kf #kdrop{min-height:66px}
#kf i{width:34px;height:34px;display:grid;place-items:center;border-radius:8px;background:#391e20;color:#ff5757;flex:none}
#kf #kdrop i{width:42px;height:42px;border:1px dashed #d34b46}
#kf #kdrop b{margin-left:auto;border-radius:10px;padding:8px 12px;background:#41393a;font-size:13px;flex:none;max-width:39%}
#kf small{display:block;font-size:13px;font-weight:400;color:#c5babc;margin-top:3px}
#kf #kpaste i{background:#100b0c}
#kf h4{font-size:14px;margin:15px 0 8px}
.kpopular{display:flex;flex-wrap:wrap;gap:7px}
#kf .kpopular a{padding:7px 13px}
.kcats,.ktools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
#kf .kcats a{min-height:50px}
.ktools{grid-template-columns:repeat(3,minmax(0,1fr))}
#kf .ktools>*{padding:7px 9px;gap:8px}
.kfoot{display:flex;align-items:center;gap:6px;padding:11px 14px;background:#100d0d;color:#b9b1b1;font-weight:400;font-size:12px}
.kfoot span{flex:1}.kfoot kbd{background:#221d1e;border-radius:4px;padding:2px 6px;color:#eee}
#kresults{display:grid;gap:6px}#kresults img{width:52px;height:52px;border-radius:6px;object-fit:cover}
@media(max-width:850px){header .bar{grid-template-columns:minmax(58px,1fr) auto auto auto auto;gap:5px}.bar .kopen{padding:5px}.bar .kopen svg{width:17px}.bar .btn{max-width:94px}.bar .logo img{min-width:0}.kintro .ktags a:nth-child(n+5){display:none}}
@media(max-width:590px){#kf{font-size:13px;width:97vw;max-width:97vw}.kscroll{padding:6px 9px 12px}#kf #kinput{font-size:16px}#kf .kbar{margin:9px 9px 12px;gap:4px;padding:4px}#kf .kbar button{min-width:33px;height:35px}#kf #kdrop,#kf #kpaste{gap:7px;padding:8px}#kf #kdrop i{width:30px;height:34px}#kf #kdrop b{padding:7px;font-size:12px}#kf small{font-size:11px}.kcats{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}#kf .kcats a{min-height:39px;padding:7px 10px}.ktools{gap:5px}#kf .ktools>*{flex-direction:column;text-align:center;font-size:12px;gap:4px;padding:6px}#kf .kpopular a{padding:6px 9px;font-size:12px}.kfoot{display:none}.klaunch form button{padding:10px;max-width:31%}.klaunch form{gap:6px;padding:5px 5px 5px 11px}.ktags a{font-size:12px;padding:5px 7px}}
`
