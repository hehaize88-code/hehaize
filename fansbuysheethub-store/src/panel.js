const panelWords={
en:'Paste a link or tracking number|Shortcuts|Agent Comparison|Link Converter|Pants|Shorts|Bags|Watches|Hoodies',
zh:'粘贴商品链接或物流单号|快捷入口|代购平台对比|链接转换|长裤|短裤|包袋|手表|连帽衫',
de:'Link oder Sendungsnummer einfügen|Schnellzugriff|Agentenvergleich|Link umwandeln|Hosen|Shorts|Taschen|Uhren|Hoodies',
fr:'Coller un lien ou un numéro de suivi|Raccourcis|Comparer les agents|Convertir un lien|Pantalons|Shorts|Sacs|Montres|Sweats à capuche',
es:'Pegar enlace o número de seguimiento|Atajos|Comparar agentes|Convertir enlace|Pantalones|Shorts|Bolsos|Relojes|Sudaderas',
it:'Incolla link o numero di spedizione|Scorciatoie|Confronta agenti|Converti link|Pantaloni|Shorts|Borse|Orologi|Felpe',
nl:'Plak link of trackingnummer|Snelkoppelingen|Agenten vergelijken|Link omzetten|Broeken|Shorts|Tassen|Horloges|Hoodies',
pt:'Colar link ou código de rastreio|Atalhos|Comparar agentes|Converter link|Calças|Calções|Malas|Relógios|Moletons',
pl:'Wklej link lub numer przesyłki|Skróty|Porównaj agentów|Konwerter linków|Spodnie|Szorty|Torby|Zegarki|Bluzy',
ro:'Lipește linkul sau numărul de urmărire|Scurtături|Compară agenți|Conversie link|Pantaloni|Șorturi|Genți|Ceasuri|Hanorace',
sv:'Klistra in länk eller spårningsnummer|Genvägar|Jämför agenter|Konvertera länk|Byxor|Shorts|Väskor|Klockor|Huvtröjor',
da:'Indsæt link eller sporingsnummer|Genveje|Sammenlign agenter|Konverter link|Bukser|Shorts|Tasker|Ure|Hættetrøjer',
fi:'Liitä linkki tai seurantatunnus|Pikavalinnat|Vertaa välittäjiä|Muunna linkki|Housut|Shortsit|Laukut|Kellot|Hupparit',
el:'Επικόλληση συνδέσμου ή αριθμού αποστολής|Συντομεύσεις|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου|Παντελόνια|Σορτς|Τσάντες|Ρολόγια|Φούτερ',
cs:'Vložit odkaz nebo číslo zásilky|Zkratky|Porovnání agentů|Převést odkaz|Kalhoty|Kraťasy|Tašky|Hodinky|Mikiny',
hu:'Link vagy csomagszám beillesztése|Gyorsgombok|Ügynökök összevetése|Link átalakítása|Nadrágok|Rövidnadrágok|Táskák|Órák|Kapucnis pulóverek',
bg:'Поставете връзка или номер на пратка|Преки пътища|Сравни агенти|Преобразувай линк|Панталони|Шорти|Чанти|Часовници|Суичъри',
sk:'Vložiť odkaz alebo číslo zásielky|Skratky|Porovnať agentov|Prevod odkazu|Nohavice|Šortky|Tašky|Hodinky|Mikiny',
hr:'Zalijepi poveznicu ili broj pošiljke|Prečaci|Usporedi agente|Pretvori poveznicu|Hlače|Kratke hlače|Torbe|Satovi|Dukserice',
ja:'リンクまたは追跡番号を貼り付け|ショートカット|代行業者を比較|リンク変換|パンツ|ショートパンツ|バッグ|腕時計|パーカー',
ko:'링크 또는 송장 번호 붙여넣기|바로가기|구매대행 비교|링크 변환|바지|반바지|가방|시계|후드티',
vi:'Dán liên kết hoặc mã vận đơn|Lối tắt|So sánh đại lý|Đổi liên kết|Quần dài|Quần đùi|Túi|Đồng hồ|Áo hoodie',
th:'วางลิงก์หรือเลขพัสดุ|ทางลัด|เปรียบเทียบตัวแทน|แปลงลิงก์|กางเกงขายาว|กางเกงขาสั้น|กระเป๋า|นาฬิกา|เสื้อฮู้ด',
id:'Tempel tautan atau nomor resi|Pintasan|Bandingkan agen|Konversi tautan|Celana|Celana pendek|Tas|Jam tangan|Hoodie'
}
function pic(n){
 const d=[
 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 'M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4M7 9v6m3-7v8m4-8v8m3-7v6',
 'M2 16l6-3 5-8 3 4 5 1v9H2zM3 16h18M10 10l3 2',
 'M9 3L2 7l3 6 3-2v10h9V11l3 2 2-6-7-4q-3 5-6 0Z',
 'M8 7q0-9 8 0l4 3 2 10h-4L16 13v8H8v-8l-2 7H2l2-10zM8 7l4 3 4-3m-6 3v4m4-4v4',
 'M9 3h6l5 4 2 13h-4l-2-9v10H8V11L6 20H2L4 7zM9 3l3 5 3-5M12 8v13',
 'M6 3h12l2 18h-6l-2-12-2 12H4zM6 6h12',
 'M6 4h12l3 15h-8l-1-8-1 8H3zM6 7h12',
 'M5 8h14l2 13H3zM8 10V6a4 4 0 0 1 8 0v4M4 14h16',
 'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 6l1-4h6l1 4m0 12-1 4H9l-1-4m4-9v3l3 1',
 'M3 7l9-4 9 4v11l-9 4-9-4zM3 7l9 4 9-4M12 11v11M8 5l9 4',
 'M12 3v17m-6 0h12M4 6h16M5 6l-4 9h8zM19 6l-4 9h8z',
 'M10 14l4-4m-7 1-3 3a5 5 0 0 0 7 7l3-3m3-5 3-3a5 5 0 0 0-7-7l-3 3'
 ][n]
 return '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>'
}
function finder(l){
 const w=panelWords[l].split('|'),t=messages[l],v=visualLabels[l],c=t[13].split('|'),b='/'+l+'/spreadsheet/',en=l==='en',p=productLabels[l]
 return `<dialog id="finder" aria-label="${e(t[9])}">
 <form action="${b}"><button aria-label="${e(t[9])}">${pic(0)}</button><input autocomplete="off" type="search" name="q" placeholder="${en?'Search items, brands, categories...':e(t[8])}" autofocus aria-label="${e(t[9])}"><button type="button" id="snap" aria-label="${v[0]}">${pic(1)}</button><button type="button" id="quit">Esc</button></form>
 <div class="fp">
 <button id="panel-drop"><i>${pic(1)}</i><span>${v[0]}<small>${en?'Paste an image (Ctrl+V) or drag it here':v[3]}</small></span><strong>${en?'Choose image':v[2]}</strong></button>
 <input hidden type="file" id="panel-file" accept="image/jpeg,image/png,image/webp,image/gif">
 <script type="application/json" id="panel-labels">${JSON.stringify(v)}</script>
 <section id="matches" hidden><img id="panel-preview" hidden alt=""><span role="status" id="panel-status"></span><progress hidden id="panel-progress"></progress><button hidden id="panel-retry">${v[4]}</button><div class="grid" id="panel-results"></div></section>
 <button id="pasteLink"><i>${pic(2)}</i>${en?'Got a link or a tracking number? Click to paste it':w[0]}</button>
 <div id="answer" aria-live="polite" data-wait="${e(t[33])}" data-error="${e(t[27])}" data-agents="${e(w[2])}" data-convert="${e(w[3])}" data-prompt="${e(p.productId)} / Weidian URL" data-track="${e(w[0])}"></div>
 <h4>${t[15]}</h4><div class="popular">${['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'].map(x=>'<a href="'+b+'?q='+encodeURIComponent(x)+'">'+x+'</a>').join('')}</div>
 <h4>${t[2]}</h4><div class="fCats">${[c[1],c[3],w[8],c[4],...w.slice(4,8)].map((x,i)=>'<a href="'+b+'?'+['category=shoes','category=t-shirts','category=hoodies-sweaters','category=jackets','q=pants','q=shorts','q=bag','q=watch'][i]+'">'+pic(i+3)+e(x)+'</a>').join('')}</div>
 <h4>${w[1]}</h4><div class="fShort"><a href="${b}"><i>${pic(11)}</i>${en?'Product Base':t[1]}</a><button id="compare"><i>${pic(12)}</i>${w[2]}</button><button id="convert"><i>${pic(13)}</i>${w[3]}</button></div>
 </div><div class="fKeys"><span>↑ ↓ ${en?'Navigate':t[37]}　 ↵ ${en?'Open':t[9]}　 Esc ${en?'Close':p.back}</span><span>Ctrl V　${en?'Paste an image to search':v[0]}</span></div>
 </dialog><script>(${openFinder.toString()})()</script>`
}
function openFinder(){
 const d=document.querySelector('#finder'),get=s=>d.querySelector(s),field=get('input'),out=get('#answer'),labels=out.dataset,fp=get('.fp'),form=get('form'),matches=get('#matches')
 let mode='',serial=0
 function reset(){serial++;mode='';field.value='';out.replaceChildren();matches.hidden=true;fp.scrollTop=0}
 function open(event){
  event.preventDefault();reset();d.showModal();field.value=event.target.closest('.find')?.querySelector('input').value||'';field.select();field.focus()
 }
 document.querySelectorAll('.find,.findIcon').forEach(el=>{
  el.onclick=open
  el.onkeydown=e=>{if(e.key==='Enter'&&!d.open)open(e)}
  if(el.querySelector('input'))el.querySelector('input').oninput=e=>open(e)
 })
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!d.open&&!e.ctrlKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]'))open(e)})
 get('#quit').onclick=()=>d.close()
 d.onclose=()=>{serial++};d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
 d.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();d.close();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  const items=[field,...fp.querySelectorAll('a,button')].filter(a=>a.offsetWidth)
  items[(items.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
 }
 const hint=()=>{out.textContent=mode?labels[mode]+' · '+(mode==='track'?'Ctrl + V':labels.prompt):'';fp.scrollTop=0}
 function start(key){mode=key;serial++;hint();field.focus();field.select()}
 get('#pasteLink').onclick=async()=>{start('track');try{const s=(await navigator.clipboard.readText()).trim();if(d.open&&mode==='track'&&/^(?:https?:\/\/\S+|[a-z0-9-]{8,40})$/i.test(s)){field.value=s;field.dispatchEvent(new Event('input'))}}catch{}}
 get('#compare').onclick=()=>start('agents')
 get('#convert').onclick=()=>start('convert')
 function link(name,url,external=false){
  const a=document.createElement('a');a.href=url;a.textContent=name+' ↗';if(external){a.rel='noopener noreferrer nofollow';a.target='_blank'}out.append(a)
 }
 function parse(){
  const s=field.value.trim()
  const id=s.match(/^\d{7,12}$/)?.[0]||s.match(/(?:[?&](?:itemID|id)=|item-micro-)(\d{7,12})(?!\d)/i)?.[1]
  return {s,id,tracking:/^[a-z0-9-]{8,40}$/i.test(s)&&/\d{5}/.test(s)&&(!id||mode==='track'&&!/\D/.test(s))}
 }
 field.oninput=()=>{
  serial++;matches.hidden=true;hint()
  const {s,id,tracking}=parse()
  if(!s){mode='';hint();return}
  if(tracking)link('17TRACK · '+s,'https://t.17track.net/en#nums='+encodeURIComponent(s),true)
  if(!mode&&!tracking&&!/^https?:/i.test(s))link('⌕ '+s,form.action+'?q='+encodeURIComponent(s))
  if(id&&(mode==='agents'||mode==='convert')){
   const btn=document.createElement('button');btn.textContent=labels[mode]+' ↵';btn.onclick=()=>form.requestSubmit();out.replaceChildren(btn)
  }else if(id)link('Weidian · '+id,form.action+'?q='+id)
 }
 form.onsubmit=async e=>{
  const {s,id,tracking}=parse()
  if(!s||tracking||mode==='agents'||mode==='convert'||/^https?:/i.test(s))e.preventDefault()
  if(!s||tracking)return
  if(id&&mode!=='agents'&&mode!=='convert'){e.preventDefault();location.assign(form.action+'?q='+id);return}
  if(!e.defaultPrevented)return
  if(!id){out.textContent=labels.prompt;return}
  const run=++serial
  out.textContent=labels.wait
  try{
   const r=await fetch(form.action+'?resolve='+id)
   if(!r.ok)throw Error()
   const item=await r.json()
   if(run!==serial)return
   out.replaceChildren();link(item.name,item.path);link('FansBuy',item.buy,true);link('Weidian',item.original,true)
   if(mode==='agents')for(const a of item.agents)link(a.name,a.url,true)
  }catch{if(run===serial)out.textContent=labels.error}
 }
 const file=get('#panel-file')
 get('#snap').onclick=get('#panel-drop').onclick=()=>file.click()
 const trigger=()=>{matches.hidden=false;fp.scrollTop=0;out.replaceChildren();serial++}
 file.onchange=trigger
 d.addEventListener('paste',e=>{if([...e.clipboardData.items].some(i=>i.type.startsWith('image/')))trigger()})
 d.ondragover=e=>e.preventDefault()
 d.ondrop=e=>{e.preventDefault();trigger();if(!get('#panel-drop').contains(e.target))get('#panel-drop').ondrop?.(e)}
}
