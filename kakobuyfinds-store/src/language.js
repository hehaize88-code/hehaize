import {title} from './locale.mjs'
const store=new Map()
const zh={
 'How to use the Kakobuy spreadsheet when two listings look identical':'Kakobuy 电子表格选购指南：如何区分图片相同的商品',
 'You have a picture of a navy jacket and two plausible matches.':'一张藏青色夹克的照片搜出了两件相似商品，怎样判断哪件更适合？',
 'How to buy through Kakobuy from a Weidian link':'如何用微店链接在 Kakobuy 下单',
 'A friend sends you a Weidian link for a canvas shoulder bag.':'朋友发来帆布单肩包的微店链接，接下来如何确认款式、下单和收货？',
 'Kakobuy QC photos: a practical inspection for a pair of shoes':'Kakobuy 质检图怎么看？以一双鞋为例',
 'The shoes in your warehouse pictures look slightly different from the pair you saved.':'仓库实拍和收藏的鞋款略有差别时，先核对尺码、鞋型和颜色。',
 'Kakobuy shipping calculator: compare routes with the same parcel':'Kakobuy 运费计算：同一包裹如何比较不同线路',
 'Kakobuy image search: find a product from a screenshot':'Kakobuy 以图搜商品：怎样用截图查找同款',
 'Kakobuy size guide: compare a hoodie with one you own':'卫衣尺码怎么选？用自己的衣服对照 Kakobuy 尺码表',
 'Weidian links and SKU numbers: how to save the exact style':'微店链接与 SKU：如何保存选中的款式与尺码',
 'What does a Kakobuy find actually cost? A two-payment budget':'Kakobuy 实际花费怎么算？分两次付款做预算',
 'Kakobuy returns and exchanges: document a problem before shipping':'Kakobuy 退换货：国际发货前怎样记录商品问题',
 'How to track a Kakobuy parcel from seller dispatch to delivery':'Kakobuy 包裹追踪：从卖家发货到签收',
 'Handle color questions carefully':'怎样判断色差',
 'Moncler rain jackets':'Moncler 防雨夹克',
 'LV Louis Vuitton T-shirt TEE':'LV Louis Vuitton T恤',
 'Balmain/Purple/Amiri jeans（40 STYLE TOP）':'Balmain / Purple / Amiri 牛仔裤（40 款）',
 'cellphone case':'手机壳'
}
function chinese(s){
 if(zh[s])return zh[s]
 if(s.startsWith('Move to the outer and inner sides.'))return '接着检查鞋子内外两侧。有些设计的内侧和外侧会采用不同的拼片。判断是否有差异时，要对比两只鞋的同一侧。如果原图接缝处有一条黑线，可能是缝隙、阴影或材质变化。这时最有用的是接缝特写。'
 if(s.startsWith('Look at objects around the shoes.'))return '观察鞋子周围的物品。如果白色标签、衬纸和地板都偏黄，可能是整张照片受到光线影响。尽量对照不同光源下的照片。手机屏幕设置也会影响浅色的显示，单凭屏幕取色很难确定厂商标注的具体色号。'
 if(s.startsWith('For the cream sole in this example,'))return '以这双鞋偏奶油色的鞋底为例，先查看选项说明。如果卖家同时提供象牙白和纯白款，款式标签或鞋盒编号往往比特写更能说明问题。若标签没有写清楚，可以请仓库将两只鞋和一件白色物品放在一起拍摄。'
}

export async function translate(l,arr,kind='text'){
 const list=arr.map(s=>String(s||'').trim())
 if(l==='en'&&list.every(s=>!/[一-龥]/.test(s)))return list
 const key=s=>l+'|'+kind+'|'+s
 const clean=s=>s.replace(/\b(\d+)\s*styles?(?:\s+top)?\b/gi,'$1 styles')
 const brand=/^(?:Balmain\/Purple\/Amiri|Louis Vuitton|The North Face|New Balance|Moncler|Balenciaga|Burberry|Prada|Gucci|Nike|Adidas|Carhartt|Amiri|Stone Island|Ralph Lauren|Supreme|Dior|Salomon|Patagonia|Converse|Stussy|Arc'teryx|Hoka|Oakley|Chanel|Herm[eè]s|Air Jordan|LV Louis Vuitton|LV)\b/i
 function prefix(s){return kind==='name'?s.match(brand)?.[0]||'':''}
 const input=s=>kind==='name'?clean(s.slice(prefix(s).length).trim())||s:s
 
 if(l==='zh')for(const s of list){let value=chinese(s);if(value)store.set(key(s),value)}
 const todo=[...new Set(list.filter(s=>!store.has(key(s))&&/[a-z一-龥]/i.test(s)&&(l!=='en'||/[一-龥]/.test(s))))]
 let chunks=[],size=0
 for(let s of todo){if(!chunks.length||size+s.length>1020){chunks.push([]);size=0}chunks.at(-1).push(s);size+=s.length+2}
 async function batch(items,retry=0){
  const text=items.map(input).join('\n872671\n')
  const url='https://translate.googleapis.com/translate_a/single?client=gtx&sl='+(kind==='name'||items.some(x=>/[一-龥]/.test(x))?'auto':'en')+'&tl='+(l==='zh'?'zh-CN':l)+'&dt=t&q='+encodeURIComponent(text)
  try{const r=await fetch(url,{cf:{cacheEverything:true,cacheTtl:86400},signal:AbortSignal.timeout(3500)})
  if(!r.ok)throw Error()
  const j=await r.json(),lines=j[0].map(x=>x[0]).join('').trim().split(/\s*872671\s*/)
  if(lines.length!==items.length)throw Error();{if(store.size>3500)store.clear();items.forEach((s,i)=>{if(lines[i].trim())store.set(key(s),(prefix(s)&&input(s)!==s?prefix(s)+' ':'')+lines[i].trim())})}
  }catch{
  if(retry<2&&items.length>1){
   const mid=Math.ceil(items.length/2)
   await Promise.all([batch(items.slice(0,mid),retry+1),batch(items.slice(mid),retry+1)])
  }
  }
 }
 let remaining=chunks.slice(0,13)
 async function drain(){while(remaining.length)await batch(remaining.shift())}
 await Promise.all(Array.from({length:5},drain))
 const gaps=todo.filter(x=>!store.has(key(x))||(kind==='text'&&store.get(key(x))===x&&x.length>28))
 await Promise.all(gaps.slice(0,8).map(s=>batch([s],2)))
 return list.map(s=>{
 if(kind==='name'&&prefix(s)===s)return s
 const value=(l==='zh'&&chinese(s))||store.get(key(s))||(kind==='name'?title(l,s):s)
 return l==='zh'?value.replace(/(\d+)\s*styles?(?: top)?/ig,'$1 款').replace(/一只脚趾/g,'一只鞋头').replace(/脚趾区域/g,'鞋头区域'):value
 })
}
export const nav={
en:'Articles|Quick guide|Scan all products|Pause|Resume|Latest guides|Unavailable',
zh:'精选文章|快速购买指南|扫描全部商品|暂停|继续|最新指南|加载失败',
de:'Artikel|Kurzanleitung|Alle Produkte durchsuchen|Pause|Weiter|Neue Ratgeber|Nicht verfügbar',
fr:'Articles|Guide rapide|Analyser tous les produits|Pause|Reprendre|Guides récents|Indisponible',
it:'Articoli|Guida rapida|Analizza tutti i prodotti|Pausa|Riprendi|Nuove guide|Non disponibile',
pt:'Artigos|Guia rápido|Verificar todos os produtos|Pausar|Continuar|Guias recentes|Indisponível',
es:'Artículos|Guía rápida|Analizar todos los productos|Pausa|Continuar|Guías recientes|No disponible',
ja:'記事|購入ガイド|全商品を検索|一時停止|再開|最新ガイド|取得失敗',
ko:'글|구매 가이드|전체 상품 검색|일시 정지|계속|최신 가이드|불러오기 실패',
nl:'Artikelen|Snelgids|Alle producten scannen|Pauze|Hervatten|Nieuwe gidsen|Niet beschikbaar',
pl:'Artykuły|Krótki poradnik|Skanuj wszystkie produkty|Pauza|Wznów|Nowe poradniki|Niedostępne',
sv:'Artiklar|Snabbguide|Sök igenom alla produkter|Paus|Fortsätt|Nya guider|Ej tillgänglig',
ro:'Articole|Ghid rapid|Scanează toate produsele|Pauză|Continuă|Ghiduri recente|Indisponibil',
da:'Artikler|Hurtig guide|Scan alle varer|Pause|Fortsæt|Nye guider|Ikke tilgængelig',
fi:'Artikkelit|Pikaopas|Skannaa kaikki tuotteet|Tauko|Jatka|Uudet oppaat|Ei saatavilla',
el:'Άρθρα|Σύντομος οδηγός|Σάρωση όλων των προϊόντων|Παύση|Συνέχεια|Νέοι οδηγοί|Μη διαθέσιμο',
cs:'Články|Rychlý návod|Prohledat všechny produkty|Pauza|Pokračovat|Nové návody|Nedostupné',
hu:'Cikkek|Gyors útmutató|Összes termék keresése|Szünet|Folytatás|Új útmutatók|Nem elérhető',
bg:'Статии|Кратко ръководство|Сканирай всички продукти|Пауза|Продължи|Нови ръководства|Недостъпно',
sk:'Články|Rýchly návod|Prehľadať všetky produkty|Pauza|Pokračovať|Nové návody|Nedostupné',
hr:'Članci|Kratki vodič|Pretraži sve proizvode|Pauza|Nastavi|Novi vodiči|Nedostupno',
vi:'Bài viết|Hướng dẫn nhanh|Quét toàn bộ sản phẩm|Tạm dừng|Tiếp tục|Hướng dẫn mới|Không có',
th:'บทความ|คู่มือฉบับย่อ|ค้นหาสินค้าทั้งหมด|หยุดชั่วคราว|ดำเนินการต่อ|คู่มือล่าสุด|ไม่พร้อมใช้งาน',
id:'Artikel|Panduan singkat|Pindai semua produk|Jeda|Lanjutkan|Panduan terbaru|Tidak tersedia'}
