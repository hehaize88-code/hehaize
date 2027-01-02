function mountSearch(){
  const config=JSON.parse(document.querySelector('#page-config')?.textContent||'{}');
  const lang=config.lang||'en', t=config.sourceLabels||[], l=config.labels||{};
  const extra={
    en:'Paste a product link or tracking number|Shortcuts|Drop or paste an image|Track parcel',
    zh:'粘贴商品链接或物流单号|快捷入口|拖入或粘贴图片|查询物流',de:'Produktlink oder Sendungsnummer einfügen|Schnellzugriff|Bild ablegen oder einfügen|Sendung verfolgen',
    fr:'Coller un lien produit ou un numéro de suivi|Raccourcis|Déposer ou coller une image|Suivre le colis',es:'Pega un enlace o número de seguimiento|Atajos|Arrastra o pega una imagen|Rastrear envío',
    it:'Incolla un link o un numero di spedizione|Scorciatoie|Trascina o incolla un’immagine|Traccia il pacco',nl:'Plak een productlink of trackingnummer|Snelkoppelingen|Sleep of plak een afbeelding|Volg pakket',
    pt:'Cole um link ou código de rastreio|Atalhos|Arraste ou cole uma imagem|Rastrear encomenda',pl:'Wklej link lub numer przesyłki|Skróty|Przeciągnij lub wklej obraz|Śledź przesyłkę',
    ro:'Lipește un link sau un număr de urmărire|Scurtături|Trage sau lipește o imagine|Urmărește coletul',sv:'Klistra in en länk eller ett spårningsnummer|Genvägar|Dra eller klistra in en bild|Spåra paket',
    da:'Indsæt produktlink eller sporingsnummer|Genveje|Træk eller indsæt et billede|Spor pakke',fi:'Liitä tuotelinkki tai seurantatunnus|Pikavalinnat|Vedä tai liitä kuva|Seuraa pakettia',
    el:'Επικόλληση συνδέσμου ή αριθμού αποστολής|Συντομεύσεις|Σύρετε ή επικολλήστε εικόνα|Παρακολούθηση',cs:'Vložte odkaz nebo číslo zásilky|Zkratky|Přetáhněte nebo vložte obrázek|Sledovat zásilku',
    hu:'Illesszen be terméklinket vagy csomagszámot|Parancsikonok|Húzzon ide vagy illesszen be képet|Csomagkövetés',bg:'Поставете линк или номер за проследяване|Преки пътища|Пуснете или поставете снимка|Проследяване',
    sk:'Vložte odkaz alebo číslo zásielky|Skratky|Presuňte alebo vložte obrázok|Sledovať zásielku',hr:'Zalijepite poveznicu ili broj pošiljke|Prečaci|Povucite ili zalijepite sliku|Pratite pošiljku',
    ja:'商品リンクまたは追跡番号を貼り付け|ショートカット|画像をドロップまたは貼り付け|荷物を追跡',ko:'상품 링크 또는 운송장 번호 붙여넣기|바로가기|이미지 끌어놓기 또는 붙여넣기|배송 조회',
    vi:'Dán liên kết hoặc mã vận đơn|Lối tắt|Kéo hoặc dán ảnh|Theo dõi đơn',th:'วางลิงก์สินค้าหรือเลขพัสดุ|ทางลัด|ลากหรือวางรูปภาพ|ติดตามพัสดุ',
    id:'Tempel tautan atau nomor resi|Pintasan|Seret atau tempel gambar|Lacak paket',ru:'Вставьте ссылку или трек-номер|Ярлыки|Перетащите или вставьте изображение|Отследить'
  };
  const [paste,shortcuts,drop,tracking]=(extra[lang]||extra.en).split('|');
  if(!config.lang||document.querySelector('#kako-search'))return;
  const d=document.createElement('dialog');d.id='kako-search';d.setAttribute('aria-label',t[9]);
  d.innerHTML='<form><span aria-hidden="true">⌕</span><input type="search" autocomplete="off" required><button type="button" data-photo>▧</button><button type="button" data-close>Esc</button></form><div class="ks-body"><button type="button" class="ks-upload"><b>▧</b><span><strong></strong><small></small></span><i></i></button><input type="file" accept="image/*" hidden><button type="button" class="ks-paste"></button><div class="ks-message" role="status"></div></div>';
  document.body.append(d);
  const $=s=>d.querySelector(s), form=$('form'), input=$('input'),file=$('[type=file]'),body=$('.ks-body'),status=$('.ks-message');
  const base='/'+lang+'/',sheet=base+'spreadsheet/';
  input.placeholder=t[8];input.setAttribute('aria-label',t[8]);$('[data-photo]').ariaLabel=l.imageSearch;$('[data-close]').ariaLabel=l.close;
  $('.ks-upload strong').textContent=l.imageSearch;$('.ks-upload small').textContent=drop;$('.ks-upload i').textContent=l.upload;$('.ks-paste').textContent='↗  '+paste;
  function section(label,pairs,kind){
    const title=document.createElement('h3');title.textContent=label;body.append(title);
    const grid=document.createElement('div');grid.className='ks-'+kind;body.append(grid);
    for(const [name,href] of pairs){const a=document.createElement('a');a.textContent=name;a.href=href;grid.append(a)}
  }
  const query=q=>sheet+'?'+new URLSearchParams({q});
  const cats=['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','electronics'];
  const names=(t[13]||'').split('|');
  section(t[15],['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'].map(x=>[x,query(x)]),'tags');
  section(t[2],cats.map((c,i)=>[names[i===7?9:i+1],sheet+'?category='+c]),'grid');
  section(shortcuts,[[t[1],sheet],[t[3],base+'guide/'],[l.imageSearch,base+'image-search/']],'links');
  let previous,mode='search',frame;
  function open(trigger){if(d.open)return;previous=trigger;mode='search';input.placeholder=t[8];input.value=trigger?.value||'';status.textContent='';d.showModal();input.focus();input.select()}
  d.addEventListener('close',()=>{frame?.remove();frame=null;previous?.focus?.()});
  $('[data-close]').onclick=()=>d.close();
  d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
  for(const f of document.querySelectorAll('form.search')){
    f.addEventListener('click',e=>{e.preventDefault();open(f.querySelector('input'));if(e.target.closest('.camera'))file.click()});
    f.addEventListener('submit',e=>{e.preventDefault();open(f.querySelector('input'))});
  }
  const tools=document.querySelector('header .tools');if(tools){const b=document.createElement('button');b.className='ks-trigger';b.textContent='⌕';b.ariaLabel=t[9];b.onclick=()=>open(b);tools.prepend(b)}
  $('.ks-paste').onclick=()=>{mode='link';input.value='';input.placeholder=paste;input.focus()};
  form.onsubmit=e=>{
    e.preventDefault();const value=input.value.trim();if(!value)return;
    let url;try{url=new URL(value)}catch{}
    if(url?.protocol==='https:'&&/^(?:[\w-]+\.)*(?:weidian\.com|taobao\.com|tmall\.com|1688\.com)$/i.test(url.hostname)){
      location.assign('https://kakobuy.com/item/details?'+new URLSearchParams({url:url.href,affcode:'rf8x8'}));return;
    }
    if(mode==='link'&&/^(?:[A-Z]{2}\d{9}[A-Z]{2}|[A-Z0-9-]{8,35})$/i.test(value)&&/\d/.test(value)){
      const a=document.createElement('a');a.textContent=tracking+' ↗';a.href='https://t.17track.net/en#nums='+encodeURIComponent(value);status.replaceChildren(a);return;
    }
    location.assign(query(value));
  };
  function visual(photo){
    if(!photo)return;if(!photo.type.startsWith('image/')||photo.size>15*1024*1024){status.textContent=l.failed;return}
    frame?.remove();status.textContent=l.searching;frame=document.createElement('iframe');frame.title=l.imageSearch;
    frame.onload=()=>{try{const doc=frame.contentDocument,zone=doc.querySelector('#visual-drop');if(!zone)throw Error();
      const view=doc.querySelector('.visual-search');doc.body.replaceChildren(view);doc.body.style.cssText='padding:12px;margin:0';const dt=new DataTransfer();dt.items.add(photo);zone.dispatchEvent(new DragEvent('drop',{dataTransfer:dt,bubbles:true,cancelable:true}));doc.addEventListener('click',e=>{const a=e.target.closest('a');if(a)a.target='_top'});status.textContent='';frame.scrollIntoView({block:'nearest'})}catch{status.textContent=l.failed}};
    frame.src=base+'image-search/';body.append(frame);
  }
  $('.ks-upload').onclick=$('[data-photo]').onclick=()=>file.click();file.onchange=()=>{visual(file.files[0]);file.value=''};
  d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();visual(e.dataTransfer.files[0])};
  d.onpaste=e=>{const item=Array.from(e.clipboardData.items).find(i=>i.type.startsWith('image/'));if(item){e.preventDefault();visual(item.getAsFile())}};
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(d.open)d.close();else open(document.activeElement)}
    if(d.open&&['ArrowDown','ArrowUp'].includes(e.key)){const nodes=[input,...d.querySelectorAll('.ks-body button,.ks-body a')];const i=nodes.indexOf(document.activeElement);e.preventDefault();nodes[(i+(e.key==='ArrowDown'?1:-1)+nodes.length)%nodes.length].focus()}
  });
}
const panelStyle=`
#kako-search{box-sizing:border-box;padding:0;border:1px solid #43413b;border-radius:18px;width:min(650px,calc(100vw - 20px));max-height:86dvh;overflow:auto;color:#faf9f5;background:#181918;box-shadow:0 26px 90px #0007;font:500 15px/1.4 system-ui,sans-serif}
#kako-search::backdrop{background:#101715a8}#kako-search form{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:8px;margin:0;padding:12px;background:#fff;color:#1c201d;border-bottom:3px solid #86a890}#kako-search form span{font-size:28px;color:#38654e}#kako-search input[type=search]{flex:1;min-width:0;border:0;background:white;color:#151815;font:inherit;padding:8px;outline-offset:-2px}
#kako-search button,.ks-trigger{cursor:pointer;font:inherit}#kako-search form button,.ks-trigger{border:0;border-radius:8px;background:#ecf0ed;color:#1a271e;padding:8px}.ks-trigger{font-size:22px;line-height:1}
.ks-body{padding:16px}#kako-search h3{color:#d7dfd7;font-size:13px;margin:19px 0 8px}
#kako-search .ks-upload,#kako-search .ks-paste,.ks-body a{border:1px solid #383d38;border-radius:9px;background:#252825;color:white;text-decoration:none;text-align:start;padding:11px 13px}
#kako-search .ks-upload{display:flex;width:100%;align-items:center;gap:12px}#kako-search .ks-upload b{color:#acd9b8;font-size:24px}#kako-search .ks-upload small{display:block;color:#c4cec5}#kako-search .ks-upload i{margin-inline-start:auto;font:inherit;font-size:13px}
#kako-search .ks-paste{width:100%;margin-top:8px}.ks-tags,.ks-links,.ks-grid{display:flex;flex-wrap:wrap;gap:7px}.ks-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}.ks-body a{font-size:14px}.ks-tags a{padding:6px 11px}.ks-links a{flex:1}.ks-body a:focus-visible,.ks-body button:focus-visible{outline:2px solid #b3dab7}.ks-message:not(:empty){padding:12px 0}.ks-message a{display:inline-block}#kako-search iframe{display:block;width:100%;height:47dvh;background:white;border:0;border-radius:9px;margin-top:12px}
@media(max-width:520px){#kako-search{margin:8px auto;max-height:calc(100dvh - 16px)}.ks-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ks-body{padding:12px}.ks-links a{flex:auto}}
`;
export function withSearch(site){
  return {...site,async fetch(request,env,ctx){
    const url=new URL(request.url);
    if(url.hostname!=='kakobuysheethub.site'||request.method!=='GET')return site.fetch(request,env,ctx);
    if(url.pathname==='/assets/sheet-search-v1.js')return new Response('('+mountSearch.toString()+')()', {headers:{'content-type':'application/javascript; charset=utf-8','cache-control':'public, max-age=3600'}});
    const response=await site.fetch(request,env,ctx);
    if(response.status!==200||!response.headers.get('content-type')?.includes('text/html'))return response;
    const writer=new HTMLRewriter().on('head',{element(e){e.append('<style>'+panelStyle+'</style><script defer src="/assets/sheet-search-v1.js"></script>',{html:true})}});
    if(['/','/en/'].includes(url.pathname)){
      const description='Browse KakoBuy finds by category, compare listed prices and search by photo. Open a product for seller images, available QC photos and the original listing.';
      writer.on('title',{element(e){e.setInnerContent('KakoBuy Spreadsheet | Product Links, QC Photos & Image Search')}})
      .on('meta[name=description]',{element(e){e.setAttribute('content',description)}})
      .on('.discover-intro .lead',{element(e){e.setInnerContent(description)}});
    }
    return writer.transform(response);
  }};
}
