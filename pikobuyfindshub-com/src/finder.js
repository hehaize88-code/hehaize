const finderLabels={
  "en": [
    "Paste a product link or item ID",
    "Shortcuts"
  ],
  "de": [
    "Produktlink oder Artikel-ID einfügen",
    "Schnellzugriff"
  ],
  "fr": [
    "Coller un lien produit ou un identifiant",
    "Raccourcis"
  ],
  "es": [
    "Pegar un enlace o ID de producto",
    "Accesos directos"
  ],
  "it": [
    "Incolla un link o un ID prodotto",
    "Scorciatoie"
  ],
  "nl": [
    "Plak een productlink of artikel-ID",
    "Snelkoppelingen"
  ],
  "pt": [
    "Colar um link ou ID do produto",
    "Atalhos"
  ],
  "pl": [
    "Wklej link lub identyfikator produktu",
    "Skróty"
  ],
  "ro": [
    "Lipește un link sau un ID de produs",
    "Scurtături"
  ],
  "sv": [
    "Klistra in en produktlänk eller ett artikel-ID",
    "Genvägar"
  ],
  "zh": [
    "粘贴商品链接或商品 ID",
    "快捷入口"
  ],
  "da": [
    "Indsæt et produktlink eller varenummer",
    "Genveje"
  ],
  "fi": [
    "Liitä tuotelinkki tai tuotetunnus",
    "Pikalinkit"
  ],
  "el": [
    "Επικόλληση συνδέσμου ή κωδικού προϊόντος",
    "Συντομεύσεις"
  ],
  "cs": [
    "Vložit odkaz nebo ID produktu",
    "Zkratky"
  ],
  "hu": [
    "Termékhivatkozás vagy azonosító beillesztése",
    "Gyorshivatkozások"
  ],
  "bg": [
    "Поставете връзка или код на продукт",
    "Преки пътища"
  ],
  "sk": [
    "Vložiť odkaz alebo ID produktu",
    "Skratky"
  ],
  "hr": [
    "Zalijepite poveznicu ili ID proizvoda",
    "Prečaci"
  ],
  "ja": [
    "商品リンクまたは商品IDを貼り付け",
    "ショートカット"
  ],
  "ko": [
    "상품 링크 또는 상품 ID 붙여넣기",
    "바로가기"
  ],
  "vi": [
    "Dán liên kết hoặc mã sản phẩm",
    "Lối tắt"
  ],
  "th": [
    "วางลิงก์หรือรหัสสินค้า",
    "ทางลัด"
  ],
  "id": [
    "Tempel tautan atau ID produk",
    "Pintasan"
  ]
};
const finderTools={
 en:['Link converter','Track a parcel'],zh:['链接转换','查询物流'],de:['Link-Konverter','Sendung verfolgen'],fr:['Convertir un lien','Suivre un colis'],es:['Convertir enlace','Rastrear envío'],it:['Converti link','Traccia il pacco'],nl:['Link omzetten','Pakket volgen'],pt:['Converter link','Rastrear encomenda'],pl:['Konwerter linków','Śledź przesyłkę'],ro:['Conversie link','Urmărește coletul'],sv:['Konvertera länk','Spåra paket'],da:['Konvertér link','Spor pakke'],fi:['Muunna linkki','Seuraa pakettia'],el:['Μετατροπή συνδέσμου','Παρακολούθηση δέματος'],cs:['Převést odkaz','Sledovat zásilku'],hu:['Hivatkozás átalakítása','Csomagkövetés'],bg:['Преобразуване на линк','Проследяване на пратка'],sk:['Previesť odkaz','Sledovať zásielku'],hr:['Pretvori poveznicu','Prati pošiljku'],ja:['リンク変換','荷物を追跡'],ko:['링크 변환','배송 조회'],vi:['Chuyển đổi liên kết','Theo dõi bưu kiện'],th:['แปลงลิงก์','ติดตามพัสดุ'],id:['Konversi tautan','Lacak paket']
};
const panelCSS = `
#finder{box-sizing:border-box;width:min(665px,calc(100vw - 24px));max-height:88dvh;margin:clamp(12px,8vh,80px) auto auto;padding:12px;border:1px solid #50434a;background:#181419;color:#fff;border-radius:18px;overflow:auto;box-shadow:0 30px 100px #0007}
#finder::backdrop{background:#160d15a8}body:has(#finder[open]){overflow:hidden}
#finder form,#finder .row,#finder .keys{display:flex;align-items:center;gap:8px}#finder form{position:sticky;top:0;z-index:1;background:white;color:#241923;padding:6px 8px;border-radius:12px;border:2px solid #b495be}#finder input[type=search]{flex:1;min-width:0;background:white;color:#231922;border:0;padding:9px;font:inherit}
#finder [hidden]{display:none!important}#finder .vis .grid{color:#111}#finder button,#finder a{cursor:pointer;font:inherit;color:inherit;border:0;border-radius:9px;text-decoration:none}
#finder form button{background:#f1edf0;color:#231922;padding:9px}#finder .row,#finder .links a,#finder .suggest a{background:#2b242c;padding:12px}#finder .row{margin-top:12px;width:100%;text-align:left;color:white;border-radius:10px}#finder .row small{display:block;color:#d1c2cb;margin-top:3px}#finder .row b{margin-left:auto;background:#443748;border-radius:8px;padding:8px;font-size:.82rem}#finder .row i{font-style:normal;color:#edb4fd}
#finder h2{font-size:.92rem;color:white;margin:16px 0 8px}#finder .links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}#finder .links a,#finder .suggest a{font-size:.85rem;font-weight:600}#finder .suggest{display:flex;flex-wrap:wrap;gap:6px}#finder .suggest a{padding:7px 10px}#finder a:hover,#finder button:hover{filter:brightness(1.17)}#finder :focus-visible{outline:2px solid #edb4fd;outline-offset:2px}#finder .keys{margin:14px 0 0;border-top:1px solid #483740;padding:8px 0 0;color:#dfccdf;font-size:.76rem}
#finder .vis{padding:12px;background:white;color:#20151d;margin-top:10px;border-radius:10px}#finder .vis h1,#finder .vis>p:first-of-type,#finder .vis .drop{display:none}
.find-trigger{font:inherit;border:0;background:transparent;cursor:pointer;color:inherit;padding:6px}.find-trigger svg{display:block}
@media(max-width:530px){#finder{margin:8px auto auto;max-height:92dvh}#finder .links{grid-template-columns:repeat(2,minmax(0,1fr))}#finder .keys{display:none}}
`;
const finderIcon='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>';
const searchToolsStyle=`
#finder .links button,#finder-tools button{background:#2b242c;color:#fff;text-align:left;padding:12px;font-size:.85rem;font-weight:600}
#finder .links i{color:#e0b6e5;font-style:normal;margin-right:8px}#finder .keys span{margin-left:auto}#finder #finder-tools{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px;font-size:.83rem}#finder #finder-tools[hidden]{display:none}
#finder .vis .tile{color:#222}#finder .keys kbd{border:1px solid #625665;border-radius:4px;padding:2px 6px}
`;
function searchPanel(l,alreadyVisual){
 const t=messages[l],words=visualLabels[l]||visualLabels.en,base='/'+l+'/',sheet=base+'spreadsheet/',labels=t[13].split('|');
 const suggestions=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'];
 const links=entries=>entries.map(([href,label])=>'<a href="'+e(href)+'">'+e(label)+'</a>').join('');
 const shortcuts='<a href="'+sheet+'">'+e(t[1])+'</a><button type="button" data-mode="agents">'+e(productLabels[l].agents)+'</button><button type="button" data-mode="convert">'+e(finderTools[l][0])+'</button>';
 const categoryIcons=['◈','▤','◇','▧','◧','◉','✧','▣'];
 const categories=[1,3,2,4,5,6,7,9].map((i,k)=>'<a href="'+sheet+'?category='+cats[i]+'"><i aria-hidden="true">'+categoryIcons[k]+'</i>'+e(labels[i])+'</a>').join('');
 const section=alreadyVisual?'':'<template id="finder-visual">'+imageSearchPage(l).replace(/<script type="module"[^>]*><\/script>/,'')+'</template>';
 return '<style>'+panelCSS+searchToolsStyle+'</style><dialog id="finder" aria-label="'+e(t[9])+'"><form action="'+sheet+'"><button aria-label="'+e(t[9])+'">'+finderIcon+'</button><input type="search" name="q" autofocus required aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><button type="button" data-photo aria-label="'+e(words[0])+'">📷</button><button type="button" data-dismiss>Esc</button></form><button class="row" data-photo><i aria-hidden="true">▧</i><span><strong>'+e(words[0])+'</strong><small>'+e(words[3])+'</small></span><b>'+e(words[2])+'</b></button><button type="button" class="row" data-link><i aria-hidden="true">↗</i>'+e(finderLabels[l][0])+' / '+e(finderTools[l][1])+'</button><div id="finder-tools" hidden><p></p><button type="button" data-track>'+e(finderTools[l][1])+' · 17TRACK ↗</button></div><input hidden type="file" id="finder-file" accept="image/jpeg,image/png,image/webp,image/gif"><div id="finder-results"></div>'+section+'<h2>'+e(t[15])+'</h2><div class="suggest">'+links(suggestions.map(s=>[sheet+'?q='+encodeURIComponent(s),s]))+'</div><h2>'+e(t[2])+'</h2><div class="links">'+categories+'</div><h2>'+e(finderLabels[l][1])+'</h2><div class="links">'+shortcuts+'</div><div class="keys"><kbd>↑ ↓</kbd><kbd>Enter</kbd><kbd>Esc</kbd><span>Ctrl / ⌘ + V</span></div></dialog><script>'+panelClient+'</script>';
}
const panelClient=String.raw`(()=>{
 const d=document.getElementById('finder'), q=d.querySelector('[name=q]'), file=d.querySelector('#finder-file');
 if(!d.showModal)return;
 if(location.hash==='#buying-agents'){
   const agents=document.querySelector('.pd-agent');
   if(agents){agents.open=true;agents.scrollIntoView({block:'center'})}
 }
 function open(trigger){
   if(d.open)return;
   const input=trigger.closest('.find')?.querySelector('[name=q]');
   q.value=input?.value||'';setMode('');d.showModal();q.focus();
 }
 document.addEventListener('click',ev=>{
   const trigger=ev.target.closest('.find,.find-trigger');
   if(trigger){ev.preventDefault();open(trigger);if(ev.target.closest('.camera'))file.click()}
 });
 document.addEventListener('keydown',ev=>{
   if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();open(document.body)}
   if(!d.open&&ev.key==='Enter'&&document.activeElement.closest('.find')){ev.preventDefault();open(document.activeElement);return}
   if(!d.open||!['ArrowUp','ArrowDown'].includes(ev.key))return;
   const links=[...d.querySelectorAll('.suggest a,.links a,.links button')],idx=links.indexOf(document.activeElement);
   ev.preventDefault();links[(idx<0?(ev.key==='ArrowDown'?0:links.length-1):(idx+(ev.key==='ArrowDown'?1:-1)+links.length)%links.length)].focus();
 });
 d.querySelector('[data-dismiss]').onclick=()=>d.close();
 d.addEventListener('click',ev=>{if(ev.target===d){const r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)d.close()}});
 d.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>file.click());
 const tools=d.querySelector('#finder-tools'),hint=tools.querySelector('p'),track=tools.querySelector('[data-track]'),form=d.querySelector('form');
 let mode='';
 function setMode(next){
   q.setCustomValidity('');mode=next;tools.hidden=!mode;track.hidden=mode!=='link';
   const button=mode==='link'?d.querySelector('[data-link]'):d.querySelector('[data-mode="'+mode+'"]');
   hint.textContent=button?button.textContent.trim():'';
   q.placeholder=mode?d.querySelector('[data-link]').textContent.replace('↗','').trim():q.getAttribute('aria-label');
   q.focus();
 }
 d.querySelector('[data-link]').onclick=async()=>{
   setMode('link');
   try{const value=await navigator.clipboard.readText();if(d.open&&mode==='link'&&value.trim())q.value=value.trim()}catch{}
 };
 d.querySelectorAll('[data-mode]').forEach(button=>button.onclick=()=>setMode(button.dataset.mode));
 q.addEventListener('input',()=>q.setCustomValidity(''));
 track.onclick=()=>{
   const value=q.value.trim();
   if(!value){q.focus();return}
   if(!/^[A-Za-z0-9-]{6,40}$/.test(value)){q.setCustomValidity(track.textContent+' · A–Z / 0–9 / - (6–40)');q.reportValidity();q.select();return}
   window.open('https://t.17track.net/en#nums='+encodeURIComponent(value),'_blank','noopener,noreferrer');
 };
 form.addEventListener('submit',ev=>{
   const value=q.value.trim();
   if(!value){ev.preventDefault();q.focus();return}
   if(mode==='agents'||mode==='convert'||/^https?:/i.test(value)||/^\d{6,}$/.test(value)){
     ev.preventDefault();
     const target=new URL('find-item/',location.origin+'/'+document.documentElement.lang+'/');
     target.searchParams.set('q',value);
     if(mode)target.searchParams.set('mode',mode);
     location.assign(target);
   }
 });
 function searchFile(photo){
   if(!photo)return;
   const template=d.querySelector('template'),results=d.querySelector('#finder-results');
   if(template&&!results.firstChild)results.append(template.content.cloneNode(true));
   const input=document.getElementById('visual-file');if(!input)return;
   const transfer=new DataTransfer();transfer.items.add(photo);input.files=transfer.files;
   if(!template)d.close();
   input.dispatchEvent(new Event('change',{bubbles:true}));
   if(template&&!results.dataset.started){results.dataset.started='1';const module=document.createElement('script');module.type='module';module.src='/_visual/search.mjs?v=2';results.append(module)}
   (template?results:input).scrollIntoView({block:'nearest'});
 }
 file.onchange=()=>{searchFile(file.files[0]);file.value=''};
 d.ondragover=ev=>ev.preventDefault();
 d.ondrop=ev=>{ev.preventDefault();searchFile(ev.dataTransfer.files[0])};
 document.addEventListener('paste',ev=>{if(!d.open)return;const item=[...ev.clipboardData.items].find(v=>v.type.startsWith('image/'));if(item){ev.preventDefault();ev.stopImmediatePropagation();searchFile(item.getAsFile())}},true);
})();`;

// Resolve item identifiers against the same catalogue used to generate product URLs.
async function resolveFind(u,l){
 const query=(u.searchParams.get('q')||'').trim().slice(0,1500);
 const mode=u.searchParams.get('mode');
 const base=publicOrigin+'/'+l+'/';
 let id=/^\d{1,18}$/.test(query)?query:'',seller='',localPath='';
 try{
  let url=new URL(query);
  if(url.hostname==='www.pikobuy.com'&&url.searchParams.has('productUrl'))url=new URL(url.searchParams.get('productUrl'));
  const host=url.hostname.toLowerCase();
  if(url.protocol==='https:'&&!url.username&&!url.password){
   if(host==='weidian.com'||host.endsWith('.weidian.com')){
    id=url.searchParams.get('itemID')||'';
    if(/^\d{6,18}$/.test(id))seller=url.href;
   }else if(host==='item.taobao.com'||host==='detail.tmall.com'||host==='detail.1688.com'){
    seller=url.href;
   }else if(host==='pikobuyfindshub.com'||host==='cnbuycha.com'){
    localPath=url.pathname.replace(/^\/[a-z]{2}\/product/,'');
    if(!productPaths.includes(localPath))localPath='';
   }
  }
 }catch{}
 let product=localPath;
 if(!seller&&!product&&/^\d{1,7}$/.test(id))product=productPaths.find(path=>path.endsWith('/'+id+'.html'));
 if(!seller&&!product&&/^\d{8,18}$/.test(id))seller='https://weidian.com/item.html?itemID='+id;
 if(mode!=='convert'&&!product&&/^\d{8,18}$/.test(id)){
  try{
   const matches=cards(await read('/AllProducts/?q='+id));
   for(const item of matches.slice(0,3)){
    const listing=detail(await read(item.path));
    if(listing.original&&new URL(listing.original).searchParams.get('itemID')===id){product=item.path;break}
   }
  }catch{}
 }
 if(product&&mode==='convert'&&!seller){
  try{seller=detail(await read(product)).original||''}catch{}
 }
 if(product&&mode!=='convert')return Response.redirect(base+'product'+product+(mode==='agents'?'#buying-agents':''),302);
 if(product&&!seller)return Response.redirect(base+'product'+product,302);
 if(seller&&mode!=='agents'){
  const destination=new URL('https://www.pikobuy.com/product/detail');
  destination.searchParams.set('productUrl',seller);
  return Response.redirect(destination.href,302);
 }
 return Response.redirect(base+'spreadsheet/?'+new URLSearchParams({q:id||query.slice(0,180)}),302);
}
