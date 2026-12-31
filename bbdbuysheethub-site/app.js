const join='https://www.bbdbuy.com/register?inviteCode=yBwCsc'
const logo='https://www.bbdbuyeu.com/_next/static/media/bbdbuy-logo.3f380160.png'
const go=(url,txt)=>`<a class="action" rel="noopener nofollow sponsored" target="_blank" href="${esc(url)}">${esc(txt)} ↗</a>`
const price=x=>x?`<span class="cash" data-usd="${esc(x)}">$${esc(x)}</span>`:'' 
const lens='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>'
const globe='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>'
const homes='Home|Startseite|Accueil|Inicio|Home|Home|Início|Strona główna|Acasă|Hem|首页|Hjem|Etusivu|Αρχική|Domů|Kezdőlap|Начало|Domov|Početna|ホーム|홈|Trang chủ|หน้าแรก|Beranda'.split('|')
export default {async fetch(request){
const u=new URL(request.url),p=u.searchParams,[,l,view,...rest]=u.pathname.split('/')
const immediate=primary(u);if(immediate)return immediate
if(u.pathname==='/compare'){
 let target;try{target=new URL(p.get('src'))}catch{return new Response('',{status:400})}
 if(target.protocol!=='https:'||target.port||target.username||target.password||!(target.hostname==='cnbuycha.com'&&target.pathname.startsWith('/media/products/')||target.hostname==='si.geilicdn.com'&&/\.(jpg|jpeg|png|webp)$/i.test(target.pathname)))return new Response('',{status:400})
 const r=await fetch(target.href,{redirect:'manual',cf:{cacheEverything:true,cacheTtl:86400}})
 if(!r.ok||!/^image\/(jpeg|png|webp)/i.test(r.headers.get('content-type')||''))return new Response('',{status:404})
 return new Response(r.body,{headers:{'content-type':r.headers.get('content-type'),'cache-control':'public,max-age=86400'}})
}
if(u.pathname==='/rates')return rates()
if(u.pathname.startsWith('/_visual/'))return visualResponse(request)
if(u.pathname.startsWith('/cover/')){
 const {images}=await detail(u.pathname.slice(6));return images[0]?Response.redirect(images[0],302):new Response('',{status:404})
}
if(!Object.hasOwn(locales,l))return new Response('404',{status:404})
const t=messages[l].slice(),base='/'+l+'/',sheet=base+'spreadsheet/',cats=t[13].split('|')
if(!["en","zh","de","fr","es","it","pt"].includes(l)){t[8]=dict[l].search+" · ID";t[4]=dict[l].register;t[10]=dict[l].browse;t[14]=dict[l].latest;t[15]=dict[l].popular;t[16]=dict[l].low;t[25]=dict[l].prev;t[26]=dict[l].next;t[27]=dict[l].empty}
const q=(p.get('q')||'').trim().slice(0,150),cat=categories.includes(p.get('cat'))?p.get('cat'):categories[0],sort=['popular','price'].includes(p.get('sort'))?p.get('sort'):'latest'
const name=x=>esc(x.display||catalogNameTranslator.localProductName(x.title,l,x.path))
const photo=(x,i)=>`<img src="${esc(x.image)}" alt="${name(x)}" loading="${i<6?'eager':'lazy'}">`
const path=x=>base+'product'+x.path
const search=`<form action="${sheet}">${lens}<input name="q" value="${esc(q)}" placeholder="${esc(t[8])}" aria-label="${esc(t[8])}"><a class="cam" aria-label="${imageSearchLabel(l)}" title="${imageSearchLabel(l)}" href="${base}image-search/">${camera}</a><button>${t[9]}</button></form>`
const url=(opts)=>{let h=new URLSearchParams({cat,q,sort,...opts});for(let [k,v] of [...h])if(!v||v==='AllProducts'||v==='latest')h.delete(k);return sheet+(h.size?'?'+esc(h.toString()):'')}
const no=Object.keys(locales).indexOf(l),words=[homes[no],t[1],t[2],imageSearchLabel(l),faqLabel[no],articlesLabel[no]]
const nav=['','spreadsheet/','categories/','image-search/','faq/','articles/'].map(x=>base+x)
const reply=(html,title=dict[l].headline,status=200,data=null)=>new Response(`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${seoHead(u,l,title,status,data)}<title>${title}</title><link rel="icon" href="https://www.bbdbuyeu.com/favicon.ico"><style>/*CSS*/${paletteCSS}</style></head>
<body><header><div class="bar wrap"><a class="logo" href="${base}"><img src="${logo}" alt="BBDBuy" onerror="this.replaceWith('BBDBuy')"></a><nav><button class="find-btn" aria-label="${esc(t[9])}" aria-haspopup="dialog">${lens}</button>${nav.map((a,i)=>`<a class="${a===u.pathname?'on':''}" href="${a}">${words[i]}</a>`).join('')}</nav><label>${globe}${l.toUpperCase()} ⌄<select aria-label="${dict[l].language}" onchange="location.pathname='/'+this.value+location.pathname.slice(3)">${Object.entries(locales).map(([k,v])=>`<option value="${k}" ${l===k?'selected':''}>${v}</option>`).join('')}</select></label><select id="currency" aria-label="${dict[l].currency}">${moneyList.map(x=>'<option>'+x+'</option>').join('')}</select>${go(join,t[4])}</div></header>
<main class="wrap"><span id="fxerr" hidden>${t[34]} (USD)</span>${html}</main><footer class="wrap">${t[32]} <a href="${base}">BBDBuy Spreadsheet ↑</a><a href="https://www.exchangerate-api.com/" rel="noopener">ExchangeRate-API ↗</a></footer><script>${clientCode}</script>${searchPalette(l,t,cats,base,sheet,view)}</body></html>`,{status,headers:{'content-type':'text/html;charset=utf-8','Cache-Control':status===200?'public,max-age=60':'no-store'}})
try{
if(view==='image-search')return reply(imageSearchPage(l),imageSearchLabel(l))
if(['guide','faq','articles'].includes(view)){
 let post=await editorial(l,view,rest[0])
 return post?reply(post.html,post.title+' | BBDBuy'):reply('404','404',404)
}
if(view==='product'){
 const productPath='/'+rest.join('/'),x=await detail(productPath)
 const [assets,[title]]=await Promise.all([readProductAssets(x,true),translateNames([x.title],l,{remote:true,paths:[productPath]})])
 const html=await renderProductDetail({note:t[24],detail:x,assets,lang:l,title,backUrl:sheet,priceHtml:price(x.price),allowSeller:true,translateTerms:terms=>translateNames(terms,l,{remote:true}),match:p.get('match')})
 return reply(html,esc(title)+' | BBDBuy',200,x)
}
if(view==='categories')return reply(`<h1>${t[2]}</h1>${search}<section class="list">${categories.map((a,i)=>`<a href="${url({cat:a})}">${cats[i]} <span>↗</span></a>`).join('')}</section>`)
if(view&&view!=='spreadsheet')return reply('404','404',404)
const home=!view,page=home?1:Math.max(1,Math.min(9999,parseInt(p.get('page'))||1)),query=q.match(/itemID=(\d+)/i)?.[1]||catalogNameTranslator.localSourceQuery(q,l)
const data=await catalog({category:cat,page,q:query,sort})
if(page>data.pages)return reply(t[27],'404',404)
const active=data.items.slice(0,home?12:60)
const [localNames,extra]=await Promise.all([translateNames(active.map(x=>x.title),l,{remote:true,paths:active.map(x=>x.path)}),home?editorial(l,'home','',true):null])
active.forEach((x,i)=>x.display=localNames[i])
const count=data.total.toLocaleString(l),size=home?12:60
const tiles=[data.items[1],data.items[7],data.items[5]].filter(x=>x?.image)
const hero=`<section class="hero"><div class="intro"><small><i></i>${count} · ${cats[0]}</small><h1>${dict[l].headline.replace('BBDBuy','<em>BBDBuy</em>')}</h1><p>${l==='en'?'Search Weidian finds by brand, photo or item ID. Compare prices and check available QC photos before you buy.':l==='zh'?'按品牌、图片或商品 ID 搜索微店商品，比较价格并查看已有质检图。':dict[l].intro}</p>${search}<div class="shortcuts"><a href="${sheet}">${t[10]} →</a><a href="${base}image-search/">${camera} ${imageSearchLabel(l)}</a><a href="${base}articles/qc-photos/">QC ↗</a><a href="${base}articles/tracking/">${paletteLabels[l].split('|')[5]} ↗</a></div></div></section>`
const chips=`<div class="chips">${categories.map((a,i)=>`<a class="${a===cat?'active':''}" href="${url({cat:a})}">${cats[i]}</a>`).join('')}</div>`
const itemsLd=home?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'ItemList',name:t[11],itemListElement:active.map((x,i)=>({'@type':'ListItem',position:i+1,url:site+path(x),name:plain(name(x))}))}).replace(/</g,'\\u003c')+'</script>':'' 
const pager=`<div class="pager" data-total="${data.total}" data-prev="${esc(t[25])}" data-next="${esc(t[26])}">${page>1?`<a href="${url({page:page-1})}">← ${t[25]}</a>`:''}<input type="number" aria-label="${dict[l].page}" min="1" max="${data.pages}" value="${page}" onchange="if(this.checkValidity()&&this.value)location.href=this.dataset.path+this.value" data-path="${url({page:'X'}).slice(0,-1)}"> / ${data.pages} ${page<data.pages?`<a href="${url({page:page+1})}">${t[26]} →</a>`:''}</div>`
return reply(`${home?hero:search}<div class="heading"><h2>${home?t[11]:cats[categories.indexOf(cat)]+' · '+count}</h2>${home?`<a href="${sheet}">${t[12]} →</a>`:`<select aria-label="${dict[l].sort}" onchange="location.href=this.value">${['latest','popular','price'].map((v,i)=>`<option value="${url({sort:v})}" ${sort===v?'selected':''}>${t[14+i]}</option>`).join('')}</select>`}</div>${chips}
<section class="grid">${data.items.slice(0,size).map((x,i)=>`<a href="${path(x)}">${photo(x,i)}<strong>${name(x)}</strong><div>${price(x.price)} <span>↗</span></div></a>`).join('')||t[27]}</section>${home?`<center><a class="action" href="${sheet}">${t[10]} →</a></center>`:pager}${extra?.html||""}${itemsLd}`,home?(l==='en'?'BBDBuy Spreadsheet | Weidian Finds, QC Photos & Image Search':dict[l].headline):esc(cats[categories.indexOf(cat)]+' · '+dict[l].headline+' · '+page))
}catch(e){return reply(`<p>${e.status===404?t[27]:t[34]}</p><a href="${base}">← ${t[0]}</a> <button onclick="location.reload()">${t[35]}</button>`,'BBDBuy',e.status||503)}
}}

// Search palette. The text form remains usable without JavaScript.
const paletteLabels={
en:'Got a link or a tracking number?|Click to paste it|Shortcuts|Agent comparison|Link converter|Track parcel|Navigate|Open|Close|Product base',
zh:'有商品链接或物流单号？|点击粘贴|快捷入口|代购平台对比|链接转换|查询物流|切换|打开|关闭|商品库',
de:'Link oder Sendungsnummer?|Einfügen|Schnellzugriff|Agentenvergleich|Link umwandeln|Paket verfolgen|Navigieren|Öffnen|Schließen|Produktkatalog',
fr:'Lien ou numéro de suivi ?|Coller|Raccourcis|Comparer les agents|Convertir un lien|Suivre un colis|Parcourir|Ouvrir|Fermer|Catalogue',
es:'¿Enlace o número de seguimiento?|Pegar|Atajos|Comparar agentes|Convertir enlace|Rastrear paquete|Navegar|Abrir|Cerrar|Catálogo',
it:'Link o codice di spedizione?|Incolla|Scorciatoie|Confronta agenti|Converti link|Traccia pacco|Naviga|Apri|Chiudi|Catalogo',
nl:'Link of trackingnummer?|Plakken|Snelkoppelingen|Agenten vergelijken|Link omzetten|Pakket volgen|Navigeren|Openen|Sluiten|Catalogus',
pt:'Link ou código de rastreio?|Colar|Atalhos|Comparar agentes|Converter link|Rastrear pacote|Navegar|Abrir|Fechar|Catálogo',
pl:'Link lub numer przesyłki?|Wklej|Skróty|Porównaj agentów|Konwertuj link|Śledź paczkę|Nawiguj|Otwórz|Zamknij|Katalog',
ro:'Link sau număr de urmărire?|Lipește|Scurtături|Compară agenții|Convertește linkul|Urmărește coletul|Navigare|Deschide|Închide|Catalog',
sv:'Länk eller spårningsnummer?|Klistra in|Genvägar|Jämför ombud|Konvertera länk|Spåra paket|Navigera|Öppna|Stäng|Produktkatalog',
da:'Link eller sporingsnummer?|Indsæt|Genveje|Sammenlign agenter|Konvertér link|Spor pakke|Navigér|Åbn|Luk|Produktkatalog',
fi:'Linkki tai seurantakoodi?|Liitä|Pikavalinnat|Vertaa välittäjiä|Muunna linkki|Seuraa pakettia|Siirry|Avaa|Sulje|Tuoteluettelo',
el:'Σύνδεσμος ή αριθμός αποστολής;|Επικόλληση|Συντομεύσεις|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου|Παρακολούθηση|Πλοήγηση|Άνοιγμα|Κλείσιμο|Κατάλογος',
cs:'Odkaz nebo číslo zásilky?|Vložit|Zkratky|Porovnat agenty|Převést odkaz|Sledovat zásilku|Navigace|Otevřít|Zavřít|Katalog',
hu:'Link vagy csomagszám?|Beillesztés|Gyorslinkek|Ügynökök összevetése|Link átalakítása|Csomagkövetés|Navigáció|Megnyitás|Bezárás|Katalógus',
bg:'Линк или номер на пратка?|Поставяне|Преки пътища|Сравни агенти|Преобразувай линк|Проследяване|Навигация|Отвори|Затвори|Каталог',
sk:'Odkaz alebo číslo zásielky?|Prilepiť|Skratky|Porovnať agentov|Previesť odkaz|Sledovať zásielku|Navigácia|Otvoriť|Zavrieť|Katalóg',
hr:'Poveznica ili broj pošiljke?|Zalijepi|Prečaci|Usporedi agente|Pretvori poveznicu|Prati paket|Navigacija|Otvori|Zatvori|Katalog',
ja:'商品リンクまたは追跡番号|貼り付け|ショートカット|代行業者を比較|リンク変換|荷物を追跡|移動|開く|閉じる|商品一覧',
ko:'링크 또는 운송장 번호가 있나요?|붙여넣기|바로가기|구매대행 비교|링크 변환|배송 조회|이동|열기|닫기|상품 목록',
vi:'Liên kết hoặc mã vận đơn?|Dán|Lối tắt|So sánh đại lý|Chuyển đổi liên kết|Theo dõi đơn|Di chuyển|Mở|Đóng|Kho sản phẩm',
th:'ลิงก์หรือหมายเลขพัสดุ|วาง|ทางลัด|เปรียบเทียบตัวแทน|แปลงลิงก์|ติดตามพัสดุ|เลื่อน|เปิด|ปิด|รายการสินค้า',
id:'Tautan atau nomor resi?|Tempel|Pintasan|Bandingkan agen|Konversi tautan|Lacak paket|Navigasi|Buka|Tutup|Katalog'
}
const paletteCSS=`
html:has(#finder[open]){overflow:hidden}
.bar nav .find-btn{display:flex;align-items:center;padding:8px;background:#fff3e3;border-radius:50%;color:#8c4200}
.hero .shortcuts{flex-wrap:wrap;row-gap:8px}
#finder{background:#150f10;color:#fff;position:fixed;inset:0;margin:min(8vh,75px) auto auto;border:1px solid #3b3334;width:min(680px,96vw);max-width:none;max-height:86dvh;padding:10px 13px 0;border-radius:21px;font:14px/1.4 Arial,sans-serif;box-shadow:0 18px 90px #0007;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#54494a #150f10}
#finder::backdrop{background:#100b0caa;backdrop-filter:blur(5px)}
#finder [hidden]{display:none!important}
#finder :is(button,a){font-weight:600;cursor:pointer;overflow-wrap:anywhere}
#finder :is(a,button):is(:hover,:focus-visible),#finder .hover{outline:2px solid #fe695e;outline-offset:-2px}
#finder svg{flex:none;width:19px;height:19px}
#finder .finder-row{display:flex;gap:8px;align-items:center;position:sticky;top:0;background:white;color:#211d1d;padding:6px 8px;margin:0 0 21px;box-shadow:0 0 0 3px #160e10,0 0 0 6px white,0 0 0 11px #150f10;border-radius:12px;z-index:2}
#finder input{min-width:0;flex:1;font:16px Arial;padding:6px 0;outline:none}
#finder .finder-row button{display:grid;place-items:center;border-radius:9px;background:#f2f0ef;min-width:40px;height:40px;font-size:12px}
#finder .finder-row .run{background:white;color:#c42221;min-width:25px}
#finder .block,#finder .items>*{background:#241d1e;border-radius:11px;display:flex;gap:10px;align-items:center;padding:10px;text-align:left}
#finder .block{width:100%;margin:10px 0;min-height:53px}
#finder .upload{min-height:66px;padding:12px}
#finder .upload span{flex:1}
#finder .upload em{display:block;font-size:12px;color:#cabfc1;font-style:normal;font-weight:400;margin-top:3px}
#finder .upload b{background:#403839;padding:9px 12px;border-radius:10px;font-size:12px;max-width:38%}
#finder i{box-shadow:none;background:#371d20;color:#ff6961;display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:9px}
#finder .upload i{border:1px dashed #eb524b;width:42px;height:42px}
#finder .paste i{background:#0b0708}
#finder .paste span{font-weight:400}
#finder h4{margin:15px 0 8px;font-size:13px}
#finder .items{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;font-size:13px}
#finder .items>*{min-width:0;min-height:50px}
#finder .tags{display:flex;flex-wrap:wrap;gap:7px}
#finder .tags a{padding:8px 12px;min-height:34px}
#finder .tools{grid-template-columns:repeat(3,minmax(0,1fr))}
#finder .tools>*{font-size:13px;gap:7px}
#finder .keys{margin:15px -13px 0;padding:12px;background:#0e0b0b;color:#c7bfc0;display:flex;gap:8px;font-size:12px;align-items:center}
#finder kbd{font:600 12px monospace;background:#221e1e;padding:3px 6px;border-radius:4px}
#finder .keys kbd:last-child{margin-left:auto}
#finder .vis{padding:8px 0;color:white}
#finder .vis .drop,#finder .vis>h1,#finder .vis>p:not([role]){display:none}
#finder .vis .grid{grid-template-columns:repeat(3,minmax(0,1fr));max-height:42dvh;overflow:auto}
#finder .vis button{color:black;padding:6px;border-radius:5px}
#finder .vis .grid .name{color:white}
#finder .respond{max-height:36dvh;overflow:auto}
#finder .block span{min-width:0}
#finder .hint{color:#ffc5bb;padding:4px;overflow-wrap:anywhere}
@media(max-width:600px){
#finder{margin:7px auto auto;max-height:calc(100dvh - 14px);font-size:13px;padding:9px 10px 12px}
#finder .finder-row{gap:4px;margin-bottom:16px}
#finder .items{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
#finder .items>*{padding:8px;min-height:40px}
#finder .tags a{padding:6px 9px;font-size:12px;min-height:32px}
#finder .tools>*:last-child{grid-column:span 2}
#finder .keys{display:none}
#finder .upload{padding:8px}
#finder .upload i{width:30px;height:34px}
#finder .upload b{padding:8px;max-width:32%}
#finder .vis .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
#finder h4{margin-top:10px}
.hero .shortcuts{font-size:12px}
}
`
function searchPalette(l,t,cats,base,sheet,view){
 const w=paletteLabels[l].split('|'),v=visualLabels[l],d=dict[l]
 const icon=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+path+'"/></svg>'
 const shirt='M8 3 2 6l2 5 3-1v11h10V10l3 1 2-5-6-3q-4 5-8 0Z'
 const icons=['M3 14q4-1 6-10l4 2 1 5 7 4v4H3zM3 16h18M10 10l2 1',shirt,'M6 6q6-10 12 0l3 14h-4l-1-9v10H8V11L7 20H3zM7 6l5 4 5-4M11 10v4m2-4v4',shirt+'M12 6v15M8 14l2 2m6-2-2 2','M6 3h12l2 18h-6l-2-12-2 12H4zM6 6h12','M5 3h14l2 15h-7l-2-7-2 7H3zM6 6h12','M5 8h14l2 13H3zM9 10V6a3 3 0 0 1 6 0v4','M8 7l1-5h6l1 5m0 10-1 5H9l-1-5M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 9v3l2 1']
 const names=l==='en'?['Shoes','T-shirts','Hoodies','Jackets','Pants','Shorts','Bags','Watches']:l==='zh'?['鞋子','T 恤','连帽衫','夹克','长裤','短裤','包袋','手表']:[1,3,2,4,5,8,6,7].map(i=>cats[i])
 const chips=names.map((n,i)=>{const k=[1,3,2,4,5,8,6,7][i],term=['','','','','Pants','Shorts','Bag','Watch'][i];return '<a href="'+sheet+((l==='en'||l==='zh')&&term?'?q='+term:'?cat='+categories[k])+'">'+icon(icons[i])+esc(n)+'</a>'}).join('')
 const popular=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 const ph=l==='en'?'Search items, brands, categories…':l==='zh'?'搜索商品、品牌、分类…':t[8]
 return `<dialog id="finder" aria-label="${esc(t[9])}" data-sheet="${sheet}" data-empty="${esc(d.empty)}" data-fail="${esc(d.unavailable)}">
 <div class="finder-row"><button class="run" aria-label="${esc(t[9])}">${lens}</button><input autofocus type="text" maxlength="500" enterkeyhint="search" autocomplete="off" placeholder="${esc(ph)}" aria-label="${esc(ph)}"><button class="photo" aria-label="${esc(v[0])}">${camera}</button><button class="exit" aria-label="${w[8]}">Esc</button></div>
 <div class="respond" aria-live="polite"></div>
 <button class="block upload"><i>${camera}</i><span>${v[0]}<em>${v[3]}</em></span><b>${v[2]}</b></button>
 <div class="matches" hidden></div>
 <button class="block paste"><i>${icon('M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4M7 8v8m3-8v8m4-8v8m3-8v8')}</i><span><strong>${w[0]}</strong> ${w[1]}</span></button>
 <h4>${d.popular}</h4><div class="items tags">${popular.map(n=>'<a href="'+sheet+'?q='+encodeURIComponent(n)+'">'+n+'</a>').join('')}</div>
 <h4>${t[2]}</h4><div class="items types">${chips}</div>
 <h4>${w[2]}</h4><div class="items tools"><a href="${sheet}"><i>${icon('M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4m-9 4v10')}</i>${w[9]}</a>
 <button class="agents"><i>${icon('M12 3v17M7 21h10M3 6h18M6 6l-4 9h8zm12 0-4 9h8z')}</i>${w[3]}</button>
 <button class="convert"><i>${icon('M9 15l6-6M8 10l-3 3a4 4 0 0 0 6 6l3-3m-4-8 3-3a4 4 0 0 1 6 6l-3 3')}</i>${w[4]}</button></div>
 <div class="keys"><kbd>↑ ↓</kbd>${w[6]}<kbd>↵</kbd>${w[7]}<kbd>Esc</kbd>${w[8]}<kbd>Ctrl V</kbd>${v[0]}</div></dialog>
 ${view==='image-search'?'':'<template id="finder-image">'+imageSearchPage(l)+'</template>'}
 <script>(${initFinder.toString()})(${JSON.stringify(w)})</script>`
}
function initFinder(w){
 const box=document.querySelector('#finder'),one=s=>box.querySelector(s),input=one('input'),resp=one('.respond'),sheet=box.dataset.sheet,results=one('.matches')
 const form=document.querySelector('main form'),src=form?.querySelector('[name=q]')
 let mode='',rev=0
 function show(){
  if(box.open)return
  box.showModal();box.scrollTop=0;input.focus();input.select()
 }
 document.querySelector('.find-btn').onclick=show
 if(src){
  input.value=src.value
  src.onclick=show
  src.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}}
  src.oninput=()=>{input.value=src.value;show();input.setSelectionRange(input.value.length,input.value.length);suggest()}
  form.onsubmit=e=>{e.preventDefault();show();if(input.value.trim())go()}
  form.querySelector('.cam').onclick=e=>{e.preventDefault();show();choose()}
 }
 one('.exit').onclick=()=>box.close()
 box.onclick=e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}}
 document.addEventListener('keydown',e=>{if(!box.open&&(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();show()}})
 box.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Enter'&&e.target===input){e.preventDefault();go();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  const all=[input,...box.querySelectorAll('.respond a,.upload,.paste,.items>*')].filter(a=>a.getClientRects().length)
  e.preventDefault();all[(all.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+all.length)%all.length].focus()
 }
 const pick=document.createElement('input');pick.type='file';pick.accept='image/jpeg,image/png,image/gif,image/webp'
 function choose(){pick.value='';pick.click()}
 one('.photo').onclick=one('.upload').onclick=choose
 pick.onchange=()=>photo(pick.files[0])
 function photo(file){
  if(!file)return
  rev++;resp.replaceChildren();results.hidden=false
  let section=document.querySelector('main .vis')
  if(section){box.close();section.scrollIntoView()}
  else if(!results.children.length){
   results.append(document.querySelector('#finder-image').content.cloneNode(true))
   import('/_visual/search.mjs?v=37').catch(()=>link(sheet.replace('spreadsheet','image-search'),box.dataset.fail))
  }
  const dt=new DataTransfer();dt.items.add(file)
  const target=document.getElementById('visual-file');target.files=dt.files;target.dispatchEvent(new Event('change'))
  box.scrollTop=0
 }
 box.ondragover=e=>{e.preventDefault();one('.upload').classList.add('hover')}
 box.ondragleave=()=>one('.upload').classList.remove('hover')
 box.ondrop=e=>{e.preventDefault();box.ondragleave();photo(e.dataTransfer.files[0])}
 document.addEventListener('paste',e=>{
  if(!box.open)return
  const f=[...e.clipboardData.files].find(x=>x.type.startsWith('image/'))
  if(f){e.preventDefault();e.stopImmediatePropagation();photo(f)}
 },true)
 function link(href,text,external=false){
  const a=document.createElement('a');a.className='block';a.href=href;a.textContent=text+' ↗'
  if(external){a.target='_blank';a.rel='noreferrer noopener'}
  resp.append(a)
 }
 function hint(s){const h=document.createElement('div');h.className='hint';h.textContent=s;resp.append(h)}
 function parse(){
  const raw=input.value.trim()
  if(/^https?:|^www\./i.test(raw)){
   try{
    const url=new URL(raw.replace(/^www\./,'https://www.'))
    if(url.origin===location.origin&&/^\/[a-z]{2}\/product\/[a-z0-9-]+\/\d+\.html$/.test(url.pathname))return {path:url.pathname}
    const id=url.searchParams.get('itemID')||url.searchParams.get('itemId')||url.searchParams.get('id')||url.pathname.match(/\/(?:weidian|item)\/(\d+)/i)?.[1]||decodeURIComponent(raw).match(/itemID=(\d+)/i)?.[1]
    if(/^\d{6,16}$/.test(id))return {id}
   }catch{}
   return {invalid:true}
  }
  if(/^\d{6,12}$/.test(raw))return {id:raw,track:raw}
  if(/^[a-z0-9-]{8,40}$/i.test(raw)&&/\d{5}/.test(raw))return {track:raw}
  return {text:raw}
 }
 function suggest(){
  rev++;resp.replaceChildren();results.hidden=true;box.scrollTop=0
  const {text,id,path,track,invalid}=parse()
  if(invalid){hint('Weidian · itemID / BBDBuy · ID');return}
  if(track)link('https://t.17track.net/en#nums='+encodeURIComponent(track),w[5]+' · 17TRACK',true)
  if(id||path)link(path||sheet+'?q='+id,w[9]+' · '+(id||'BBDBuy'))
  if(text){
   link(sheet+'?q='+encodeURIComponent(text),input.placeholder.split(',')[0]+' · '+text.slice(0,42))
   const matches=[...box.querySelectorAll('.types a,.tags a')].filter(a=>a.textContent.toLowerCase().includes(text.toLowerCase()))
   matches.slice(0,3).forEach(a=>link(a.href,a.textContent))
  }
 }
 input.oninput=suggest
 one('.paste').onclick=async()=>{
  input.focus();input.select()
  try{input.value=(await navigator.clipboard.readText()).trim().slice(0,500);suggest()}catch{hint(w[1]+' · Ctrl / ⌘ + V')}
 }
 async function go(){
  const {id,text,path,invalid,track}=parse()
  if(invalid||(!id&&track)){suggest();resp.querySelector('a')?.focus();return}
  if(!id&&!text&&!path){input.focus();return}
  const dest=path||sheet+'?q='+encodeURIComponent(id||text)
  if(!mode){location.assign(dest);return}
  if(text){location.assign(dest);return}
  const token=++rev
  resp.replaceChildren();hint('…')
  try{
   const read=async url=>{const r=await fetch(url);if(!r.ok)throw Error();return new DOMParser().parseFromString(await r.text(),'text/html')}
   const product=path||(await read(dest)).querySelector('main>.grid>a')?.getAttribute('href')
   if(!product||!/^\/[a-z]{2}\/product\/[a-z0-9-]+\/\d+\.html$/.test(product)){if(token===rev){resp.replaceChildren();hint(box.dataset.empty)}return}
   const doc=await read(product)
   if(token!==rev)return
   resp.replaceChildren()
   if(id&&doc.querySelector('.pd-id b')?.textContent!==id){hint(box.dataset.empty);return}
   link(product,doc.querySelector('h1')?.textContent||w[9])
   const links=[...doc.querySelectorAll(mode==='agents'?'.pd-buy,.pd-agent-list a':'.pd-buy')]
   links.filter(a=>a.protocol==='https:').forEach(a=>link(a.href,a.textContent,true))
   if(!links.length)hint(box.dataset.empty)
  }catch{if(token===rev){resp.replaceChildren();hint(box.dataset.fail)}}
 }
 one('.run').onclick=go
 const initial=input.placeholder
 for(const [name,i] of [['agents',3],['convert',4]])one('.'+name).onclick=()=>{
  mode=name;input.placeholder=w[i]+' · Weidian / ID';box.scrollTop=0;input.focus()
  if(!input.value)input.value=document.querySelector('.pd-id b')?.textContent||''
  if(input.value)go();else{resp.replaceChildren();hint(w[i]+' · Weidian / BBDBuy / ID ↵')}
 }
 box.onclose=()=>{if(box.open)return;mode='';input.placeholder=initial;rev++;resp.replaceChildren();results.hidden=true;input.value=src?.value||''}
}
