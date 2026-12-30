const finderLabels={
en:'Paste a link or tracking number|Shortcuts|Agent comparison|Link converter|Pants|Shorts|Bags|Watches|Navigate|Open|Close',
zh:'粘贴商品链接或物流单号|快捷入口|代购平台比价|链接转换|长裤|短裤|包袋|手表|选择|打开|关闭',
de:'Link oder Sendungsnummer einfügen|Schnellzugriff|Agenten vergleichen|Link umwandeln|Hosen|Shorts|Taschen|Uhren|Navigieren|Öffnen|Schließen',
fr:'Coller un lien ou un numéro de suivi|Raccourcis|Comparer les agents|Convertir un lien|Pantalons|Shorts|Sacs|Montres|Naviguer|Ouvrir|Fermer',
es:'Pegar enlace o número de seguimiento|Atajos|Comparar agentes|Convertir enlace|Pantalones|Pantalones cortos|Bolsos|Relojes|Navegar|Abrir|Cerrar',
it:'Incolla link o codice di spedizione|Scorciatoie|Confronta agenti|Converti link|Pantaloni|Pantaloncini|Borse|Orologi|Naviga|Apri|Chiudi',
nl:'Plak link of trackingnummer|Snelkoppelingen|Agenten vergelijken|Link omzetten|Broeken|Shorts|Tassen|Horloges|Navigeren|Openen|Sluiten',
pt:'Colar link ou código de rastreio|Atalhos|Comparar agentes|Converter link|Calças|Calções|Malas|Relógios|Navegar|Abrir|Fechar',
pl:'Wklej link lub numer przesyłki|Skróty|Porównaj agentów|Konwertuj link|Spodnie|Szorty|Torby|Zegarki|Nawiguj|Otwórz|Zamknij',
ro:'Lipește linkul sau numărul de urmărire|Scurtături|Compară agenții|Conversie link|Pantaloni|Pantaloni scurți|Genți|Ceasuri|Navigare|Deschide|Închide',
sv:'Klistra in länk eller spårningsnummer|Genvägar|Jämför ombud|Konvertera länk|Byxor|Shorts|Väskor|Klockor|Navigera|Öppna|Stäng',
da:'Indsæt link eller sporingsnummer|Genveje|Sammenlign agenter|Konvertér link|Bukser|Shorts|Tasker|Ure|Navigér|Åbn|Luk',
fi:'Liitä linkki tai seurantakoodi|Pikavalinnat|Vertaa välittäjiä|Muunna linkki|Housut|Shortsit|Laukut|Kellot|Selaa|Avaa|Sulje',
el:'Επικόλληση συνδέσμου ή αριθμού αποστολής|Συντομεύσεις|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου|Παντελόνια|Σορτς|Τσάντες|Ρολόγια|Πλοήγηση|Άνοιγμα|Κλείσιμο',
cs:'Vložit odkaz nebo číslo zásilky|Zkratky|Porovnat agenty|Převod odkazu|Kalhoty|Šortky|Tašky|Hodinky|Navigace|Otevřít|Zavřít',
hu:'Hivatkozás vagy csomagszám beillesztése|Gyorslinkek|Közvetítők összehasonlítása|Link átalakítása|Nadrágok|Rövidnadrágok|Táskák|Órák|Léptetés|Megnyitás|Bezárás',
bg:'Поставете линк или номер на пратка|Преки пътища|Сравни агенти|Преобразуване на линк|Панталони|Шорти|Чанти|Часовници|Навигация|Отвори|Затвори',
sk:'Vložte odkaz alebo číslo zásielky|Skratky|Porovnať agentov|Prevod odkazu|Nohavice|Šortky|Tašky|Hodinky|Navigácia|Otvoriť|Zavrieť',
hr:'Zalijepi vezu ili broj pošiljke|Prečaci|Usporedi agente|Pretvori vezu|Hlače|Kratke hlače|Torbe|Satovi|Navigacija|Otvori|Zatvori',
ja:'リンクまたは追跡番号を貼り付け|ショートカット|代行業者を比較|リンク変換|パンツ|ショートパンツ|バッグ|腕時計|移動|開く|閉じる',
ko:'링크 또는 운송장 번호 붙여넣기|바로가기|구매대행 비교|링크 변환|바지|반바지|가방|시계|이동|열기|닫기',
vi:'Dán liên kết hoặc mã vận đơn|Lối tắt|So sánh đại lý|Đổi liên kết|Quần dài|Quần đùi|Túi|Đồng hồ|Điều hướng|Mở|Đóng',
th:'วางลิงก์หรือเลขพัสดุ|ทางลัด|เปรียบเทียบตัวแทน|แปลงลิงก์|กางเกงขายาว|กางเกงขาสั้น|กระเป๋า|นาฬิกา|เลื่อน|เปิด|ปิด',
id:'Tempel tautan atau nomor resi|Pintasan|Bandingkan agen|Konversi tautan|Celana panjang|Celana pendek|Tas|Jam tangan|Navigasi|Buka|Tutup'
};
const finderIcon=i=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+[
'M3 13l6-9 4 2 1 6 7 3v5H3z M3 17h18 M9 9l4 2',
'M8 3l-6 4 3 5 3-2v11h8V10l3 2 3-5-6-4Q12 9 8 3Z',
'M8 7Q12-4 16 7l4 3 2 10h-4l-2-6v7H8v-7l-2 6H2l2-10Z M8 7l4 4 4-4M10 16h4',
'M9 3h6l5 5 2 12h-4l-2-8v9H8v-9l-2 8H2L4 8Z M9 3l3 6 3-6M12 9v12',
'M6 3h12l2 18h-5L12 9 9 21H4Z M6 6h12',
'M5 4h14l2 14h-7l-2-7-2 7H3Z M5 7h14',
'M4 8h16l1 13H3z M8 10V7a4 4 0 0 1 8 0v3',
'M9 6V2h6v4M9 18v4h6v-4M12 5a7 7 0 1 0 .01 0M12 9v3l2 1',
'M10 3a7 7 0 1 0 .01 0M15 15l6 6',
'M2 7h5l2-3h6l2 3h5v13H2zM12 10a3 3 0 1 0 .01 0',
'M3 8V3h5M16 3h5v5M3 16v5h5M16 21h5v-5M7 9v6M11 9v6M16 9v6',
'M3 7l9-4 9 4v11l-9 4-9-4zM3 7l9 4 9-4M12 11v11',
'M12 3v17M5 6h14M5 6l-4 9h8zM19 6l-4 9h8zM7 21h10',
'M10 8l4-4a5 5 0 0 1 7 7l-4 4M14 16l-4 4a5 5 0 0 1-7-7l4-4M8 16l8-8'
][i]+'"/></svg>';
function finder(l,visual){
 const t=messages[l],w=finderLabels[l].split('|'),v=visualLabels[l],c=t[13].split('|'),base='/'+l+'/spreadsheet/',icon=finderIcon;
 const popular=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'];
 const actions=[c[1],c[3],l==='en'?'Hoodies':c[2],c[4],...w.slice(4,8)];
 const input=l==='en'?'Search items, brands, categories…':t[8];
 return `<dialog id="finder" aria-label="${e(t[9])}"><form action="${base}">
 <button title="${e(t[9])}">${icon(8)}</button><input autofocus type="search" autocomplete="off" name="q" maxlength="350" placeholder="${e(input)}" aria-label="${e(t[9])}">
 <button type="button" data-photo aria-label="${e(v[0])}">${icon(9)}</button><button type="button" data-dismiss aria-label="${e(w[10])}">Esc</button></form>
 <div class="fbody"><div class="fchoices" aria-live="polite"></div>
 <button class="fwide" data-photo><i>${icon(9)}</i><span>${e(v[0])}<small>${e(v[3])}</small></span><strong>${e(l==='en'?'Choose image':v[2])}</strong></button>
 ${visual?'':`<div class="fresults" hidden><input type=file id="visual-file" accept="image/jpeg,image/png,image/webp,image/gif" hidden><div id=visual-drop><img id=visual-preview hidden alt=""></div><p id=visual-status role=status></p><progress id=visual-progress hidden></progress><button id=visual-retry hidden>${e(v[4])}</button><div class=grid id=visual-results></div><script type=application/json id=visual-labels>${JSON.stringify(v).replace(/</g,'\\u003c')}</script></div>`}
 <button class="fwide" data-paste><i>${icon(10)}</i>${e(w[0])}</button>
 <b>${e(t[15])}</b><div class="ftags">${popular.map(p=>'<a href="'+base+'?q='+encodeURIComponent(p)+'">'+p+'</a>').join('')}</div>
 <b>${e(t[2])}</b><div class="fcats">${actions.map((a,i)=>'<a href="'+base+(i<4?'?category='+cats[[1,3,2,4][i]]:'?q='+['pants','shorts','bag','watch'][i-4])+'">'+icon(i)+e(a)+'</a>').join('')}</div>
 <b>${e(w[1])}</b><div class="fquick"><a href="${base}"><i>${icon(11)}</i>${e(l==='en'?'Product Base':t[1])}</a><button data-mode="agents"><i>${icon(12)}</i>${e(w[2])}</button><button data-mode="link"><i>${icon(13)}</i>${e(w[3])}</button></div></div>
 <div class="fkeys"><kbd>↑ ↓</kbd>${e(w[8])}<kbd>↵</kbd>${e(w[9])}<kbd>Esc</kbd>${e(w[10])}<kbd>Ctrl V</kbd>${e(v[0])}</div></dialog>
 <script>(${finderClient.toString()})(${JSON.stringify([t[9],w[0],w[2],w[3],productLabels[l].back])})</script>`;
}
function finderClient([search,paste,compare,convert,back]){
 const d=document.querySelector('#finder'),get=s=>d.querySelector(s),form=get('form'),q=form.elements.q,choices=get('.fchoices'),res=get('.fresults'),file=document.querySelector('#visual-file'),body=get('.fbody');
 let mode='';
 function show(trigger){
   if(d.open)return;
   mode='';q.value=trigger?.closest('.find')?.elements.q.value||'';
   if(res)res.hidden=true;
   update();d.showModal();body.scrollTop=0;q.focus();q.select();
 }
 document.querySelectorAll('[data-finder],.find').forEach(n=>{
   n.addEventListener('click',ev=>{ev.preventDefault();show(n);if(ev.target.closest('.camera'))file.click()});
   if(n.elements){
     n.onsubmit=ev=>{ev.preventDefault();show(n)};
     n.elements.q.onkeydown=ev=>{if(ev.key==='Enter'||(ev.key.length===1&&!ev.ctrlKey&&!ev.metaKey)){ev.preventDefault();show(n);if(ev.key!=='Enter'){q.value=ev.key;update()}}};
   }
 });
 get('[data-dismiss]').onclick=()=>d.close();
 d.onclick=ev=>{if(ev.target===d)d.close()};
 document.addEventListener('keydown',ev=>{
   if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();show()}
   if(!d.open||!['ArrowDown','ArrowUp'].includes(ev.key))return;
   ev.preventDefault();
   const options=[q,...body.querySelectorAll('a,button')].filter(n=>n.getClientRects().length);
   options[(options.indexOf(document.activeElement)+(ev.key==='ArrowDown'?1:-1)+options.length)%options.length].focus();
 });
 function link(label,url){
   const a=document.createElement('a');a.textContent=label;a.href=url;
   if(a.origin!==location.origin){a.rel='noopener noreferrer nofollow';a.target='_blank';a.textContent+=' ↗'}
   choices.append(a);
 }
 function update(){
   choices.replaceChildren();body.scrollTop=0;
   const raw=q.value.trim();
   if(mode){
     const btn=document.createElement('button');btn.textContent='← '+back;btn.onclick=()=>{mode='';update();q.focus()};choices.append(btn);
     choices.append(document.createTextNode((mode==='agents'?compare:convert)+' · Weidian URL / ID'));
   }
   if(!raw)return;
   if(res)res.hidden=true;
   const id=raw.match(/^\d{6,14}$/)?.[0]||raw.match(/(?:[?&]itemID=|productDetail\/)(\d{6,14})(?!\d)/i)?.[1];
   link(search+' · '+(id||raw.slice(0,48)),form.action+'?q='+encodeURIComponent(id||raw));
   if(id){
     const src='https://weidian.com/item.html?itemID='+id,enc=encodeURIComponent(src);
     link('LoloBuy','https://www.lolobuy.com/productDetail/'+id+'?url='+enc);
     link('Weidian',src);
     if(mode==='agents'){
       link('Oopbuy','https://oopbuy.com/goods/details?id='+id+'&channel=weidian');
       link('Superbuy','https://www.superbuy.com/en/page/buy/?url='+enc);
       link('Kakobuy','https://www.kakobuy.com/item/details?url='+enc);
     }
   }
   if(/^(?=.*\d)[a-z0-9]{8,32}$/i.test(raw))link('17TRACK · '+raw,'https://www.17track.net/en?nums='+raw);
 }
 q.oninput=update;
 form.onsubmit=ev=>{ev.preventDefault();if(!q.value.trim())return;get('.fchoices a')?.click()};
 d.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;update();q.focus()});
 get('[data-paste]').onclick=async()=>{
   q.focus();q.select();
   try{const value=(await navigator.clipboard.readText()).trim();if(value&&value.length<=350){q.value=value;update();return}}catch{}
   choices.textContent=paste+' · Ctrl / ⌘ + V';body.scrollTop=0;
 };
 d.querySelectorAll('[data-photo]').forEach(n=>n.onclick=()=>file.click());
 function reveal(){
   if(!res){d.close();file.closest('.vis')?.scrollIntoView();return}
   choices.replaceChildren();q.value='';res.hidden=false;body.scrollTop=0;
 }
 file.addEventListener('change',()=>{if(file.files.length&&d.open)reveal()});
 d.ondragover=ev=>{ev.preventDefault();d.classList.add('drag')};
 d.ondragleave=()=>d.classList.remove('drag');
 d.ondrop=ev=>{ev.preventDefault();d.classList.remove('drag');if(ev.dataTransfer.files.length){file.files=ev.dataTransfer.files;file.dispatchEvent(new Event('change'))}};
 document.addEventListener('paste',ev=>{
   if(!d.open||![...ev.clipboardData.items].some(i=>i.type.startsWith('image/')))return;
   ev.preventDefault();reveal()
 },true);
}
function buyHelp(l,ed){
 const topics=['first-order','size-guide','warehouse-qc','shipping-estimate'];
 const short={en:['First order','Size guide','QC checklist','Shipping costs'],zh:['新手下单','尺码指南','验货清单','预估运费']};
 return '<nav class="buyhelp" aria-label="'+e(messages[l][3])+'">'+topics.map((s,i)=>'<a href="/'+l+'/articles/'+s+'/">'+e(short[l]?.[i]||ed.posts[s][0])+'</a>').join('')+'</nav>';
}
