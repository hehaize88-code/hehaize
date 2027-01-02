const panelCopy = {
 en:'Browse brands|Paste a product link or tracking number|Track parcel|Shortcuts|Search the FansBuy spreadsheet by item, brand or seller ID. Compare styles, prices and QC photos.',
 zh:'按品牌找款|粘贴商品链接或物流单号|查询包裹|快捷入口|按商品名、品牌或卖家商品编号搜索 FansBuy 电子表格，比较款式、价格和 QC 图片。',
 de:'Marken entdecken|Produktlink oder Sendungsnummer einfügen|Sendung verfolgen|Schnellzugriff|FansBuy-Produkte nach Artikel, Marke oder Artikelnummer suchen und Varianten, Preise und QC-Fotos vergleichen.',
 fr:'Parcourir les marques|Coller un lien produit ou un numéro de suivi|Suivre le colis|Accès rapides|Recherchez un article par nom, marque ou identifiant et comparez les variantes, les prix et les photos de contrôle qualité.',
 es:'Explorar marcas|Pegar enlace o número de seguimiento|Seguir paquete|Accesos directos|Busca por producto, marca o identificador y compara estilos, precios y fotos de control de calidad.',
 it:'Esplora marchi|Incolla un link o un codice di tracciamento|Traccia il pacco|Scorciatoie|Cerca per articolo, marchio o codice prodotto e confronta varianti, prezzi e foto di controllo qualità.',
 nl:'Merken bekijken|Productlink of trackingnummer plakken|Pakket volgen|Snelkoppelingen|Zoek op product, merk of artikelnummer en vergelijk uitvoeringen, prijzen en kwaliteitsfoto’s.',
 pt:'Explorar marcas|Colar link ou código de rastreio|Rastrear encomenda|Atalhos|Pesquise por produto, marca ou código e compare estilos, preços e fotos de controlo de qualidade.',
 pl:'Przeglądaj marki|Wklej link lub numer przesyłki|Śledź przesyłkę|Skróty|Szukaj według produktu, marki lub numeru oferty i porównuj warianty, ceny i zdjęcia kontroli jakości.',
 ro:'Explorează mărcile|Lipește un link sau un număr de urmărire|Urmărește coletul|Scurtături|Caută după produs, marcă sau cod și compară variantele, prețurile și fotografiile de control al calității.',
 sv:'Bläddra bland märken|Klistra in produktlänk eller spårningsnummer|Spåra paket|Genvägar|Sök efter produkt, märke eller artikelnummer och jämför modeller, priser och kvalitetsbilder.',
 da:'Gennemse mærker|Indsæt produktlink eller pakkenummer|Spor pakke|Genveje|Søg efter produkt, mærke eller varenummer og sammenlign varianter, priser og kvalitetsbilleder.',
 fi:'Selaa merkkejä|Liitä tuotelinkki tai seurantatunnus|Seuraa pakettia|Pikalinkit|Hae tuotteella, merkillä tai tuotenumerolla ja vertaile malleja, hintoja ja laaduntarkastuskuvia.',
 el:'Αναζήτηση ανά μάρκα|Επικόλληση συνδέσμου ή αριθμού αποστολής|Εντοπισμός δέματος|Συντομεύσεις|Αναζητήστε προϊόν, μάρκα ή κωδικό και συγκρίνετε σχέδια, τιμές και φωτογραφίες ελέγχου ποιότητας.',
 cs:'Procházet značky|Vložit odkaz nebo číslo zásilky|Sledovat zásilku|Zkratky|Hledejte podle produktu, značky nebo čísla nabídky a porovnejte varianty, ceny a kontrolní fotografie.',
 hu:'Márkák böngészése|Terméklink vagy csomagszám beillesztése|Csomagkövetés|Gyorshivatkozások|Keressen termékre, márkára vagy cikkszámra, és hasonlítsa össze a változatokat, árakat és ellenőrző fotókat.',
 bg:'Разгледайте марки|Поставете връзка или номер за проследяване|Проследяване на пратка|Преки връзки|Търсете по продукт, марка или номер и сравнявайте варианти, цени и снимки от контрола на качеството.',
 sk:'Prehľadávať značky|Vložiť odkaz alebo číslo zásielky|Sledovať zásielku|Skratky|Hľadajte podľa produktu, značky alebo čísla ponuky a porovnajte varianty, ceny a kontrolné fotografie.',
 hr:'Pregled marki|Zalijepite poveznicu ili broj za praćenje|Pratite paket|Prečaci|Pretražite proizvode prema nazivu, marki ili šifri te usporedite varijante, cijene i fotografije provjere kvalitete.',
 ja:'ブランドから探す|商品リンクまたは追跡番号を貼り付け|配送を追跡|ショートカット|商品名・ブランド・商品IDで検索し、バリエーション、価格、検品写真を比較できます。',
 ko:'브랜드 둘러보기|상품 링크 또는 운송장 번호 붙여넣기|배송 조회|바로가기|상품명, 브랜드 또는 상품 번호로 검색하고 옵션, 가격 및 검수 사진을 비교하세요.',
 vi:'Duyệt thương hiệu|Dán liên kết sản phẩm hoặc mã vận đơn|Theo dõi bưu kiện|Lối tắt|Tìm theo sản phẩm, thương hiệu hoặc mã hàng để so sánh mẫu, giá và ảnh kiểm hàng.',
 th:'เลือกดูแบรนด์|วางลิงก์สินค้าหรือเลขพัสดุ|ติดตามพัสดุ|ทางลัด|ค้นหาด้วยชื่อสินค้า แบรนด์ หรือรหัสสินค้า แล้วเปรียบเทียบรุ่น ราคา และภาพตรวจสอบคุณภาพ',
 id:'Jelajahi merek|Tempel tautan produk atau nomor resi|Lacak paket|Pintasan|Cari menurut produk, merek, atau ID barang dan bandingkan model, harga, serta foto pemeriksaan kualitas.'
};
function panelText(l){return panelCopy[l].split('|')}
function panelProductQuery(raw) {
 try {
  const url=new URL(raw);
  const host=url.hostname.toLowerCase();
  const key=/(^|\.)weidian\.com$/.test(host)?url.searchParams.get('itemID'):
   /(^|\.)(taobao|tmall)\.com$/.test(host)?url.searchParams.get('id'):
   /(^|\.)1688\.com$/.test(host)?url.pathname.match(/\/offer\/(\d+)\.html/)?.[1]:
   /(^|\.)fansbuy\.com$/.test(host)?url.pathname.match(/item-\w+-(\d+)\.html/)?.[1]:null;
  return /^\d+$/.test(key||'')?key:raw;
 }catch{return raw}
}
function searchPanel(l) {
 const t=messages[l],v=visualLabels[l],c=panelText(l),base='/'+l+'/';
 const href=(path,txt)=>'<a href="'+base+path+'">'+e(txt)+'</a>';
 const brands=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'];
 const categories=t[13].split('|');
 const symbols=['M2 15l5 1 2-5 4 3 7 2 1 4H2z','M7 7l3-4h4l3 4 4 4-3 3-2-2v9H8v-9l-2 2-3-3z','M8 4l2 2h4l2-2 6 4-3 5-3-2v10H8V11l-3 2-3-5z','M8 5l3-2h2l3 2 4 3 2 12h-4l-2-7v8H8v-8l-2 7H2L4 8z M12 5v16','M6 3h12l2 18h-6l-2-12-2 12H4z','M3 16c0-7 4-11 10-11 5 0 8 4 8 10l-9 1-8 3-3-1z','M8 8V6a4 4 0 018 0v2 M4 8h16l1 13H3z','M5 4h14v15h-6l-1-6-1 6H5z','M3 4h18v13H3z M12 17v4 M7 21h10','M3 7l9-5 9 5v11l-9 4-9-4z M3 7l9 5 9-5 M12 12v10','M8 3l4 3 4-3 5 4-3 5-2-1v10H8V11l-2 1-3-5z'];
 const categoryLink=(k,i)=>'<a href="'+base+'spreadsheet/?category='+k+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="'+symbols[i]+'"/></svg>'+e(categories[i+1])+'</a>';
 const group=(name,links,cls='')=>'<section class="'+cls+'"><h2>'+e(name)+'</h2><div class="finder-links">'+links+'</div></section>';
 return '<dialog id="finder" aria-label="'+e(t[9])+'"><div class="finder-bar"><form action="'+base+'spreadsheet/"><input id="finder-query" name="q" type="search" autocomplete="off" aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><button aria-label="'+e(t[9])+'"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg></button></form><button type="button" data-camera aria-label="'+e(v[0])+'"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></button><button type="button" data-close>Esc</button></div>'+
 '<div class="finder-body"><div class="finder-upload"><div><strong>'+e(v[0])+'</strong><small>'+e(v[3])+'</small></div><button type="button" data-camera>'+e(v[2])+'</button></div><div class="finder-match" hidden>'+imageSearchPage(l).replace('<h1>','<h2>').replace('</h1>','</h2>')+'</div>'+
 '<button class="finder-paste" type="button">'+e(c[1])+' ↗</button><a class="finder-track" hidden target="_blank" rel="noopener noreferrer">'+e(c[2])+' · 17TRACK ↗</a>'+
 '<section class="finder-agents" hidden><h2>'+e(productLabels[l].agents)+'</h2><div class="finder-links"></div></section>'+
 group(c[0],brands.map(b=>href('spreadsheet/?q='+encodeURIComponent(b),b)).join(''))+
 group(t[2],cats.slice(1).map(categoryLink).join(''),'finder-departments')+
 group(c[3],[href('spreadsheet/',t[1]),href('guide/',editorialNav[l][1]),href('articles/',editorialNav[l][0])].join(''),'finder-shortcuts')+'</div></dialog><script src="/finder.js" defer></script>';
}
async function finderAgents(url) {
 const id=url.searchParams.get('id');
 if(!/^\d{6,16}$/.test(id||''))return Response.json([],{status:400});
 try{
  const list=cards(await read('/AllProducts/?q='+id));
  if(!list.length)return Response.json([]);
  const html=await read(list[0].path),item=detail(html);
  if(item.id!==id || !item.original || new URL(item.original).searchParams.get('itemID')!==id)return Response.json([]);
  return Response.json([{name:'FansBuy',url:'https://fansbuy.com/item-micro-'+id+'.html'},...pdAgents(html,id)],{headers:{'Cache-Control':'public,max-age=600'}});
 }catch{return Response.json([],{status:503})}
}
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
  if(!['ArrowDown','ArrowUp'].includes(ev.key))return;
  const links=[field,...dialog.querySelectorAll('.finder-links a')],pos=links.indexOf(document.activeElement);
  ev.preventDefault();links[(Math.max(pos,0)+(ev.key==='ArrowDown'?1:-1)+links.length)%links.length].focus();
 });
}
