import css from './panel.css'
import js from './panel.txt'
import {imageSearchPage} from './visual.mjs'
const labels={
en:'Got a link or tracking number? Click to paste it|Categories|Shortcuts|Product Base|Agent Comparison|Link Converter|Pants|Shorts|Bags|Watches|Navigate|Open|Close|Track parcel|Paste a Weidian link or item ID|Search items, brands, categories…',
zh:'有商品链接或运单号？点击粘贴|分类|快捷入口|商品库|代购平台对比|链接转换|长裤|短裤|包袋|手表|移动|打开|关闭|查询物流|粘贴微店链接或商品 ID|搜索商品、品牌、分类…',
de:'Link oder Sendungsnummer einfügen|Kategorien|Kurzbefehle|Produktkatalog|Agentenvergleich|Link umwandeln|Hosen|Shorts|Taschen|Uhren|Navigieren|Öffnen|Schließen|Paket verfolgen|Weidian-Link oder Artikel-ID einfügen',
es:'Pega un enlace o número de seguimiento|Categorías|Accesos directos|Catálogo|Comparar agentes|Convertir enlace|Pantalones|Pantalones cortos|Bolsos|Relojes|Navegar|Abrir|Cerrar|Rastrear paquete|Pega un enlace de Weidian o ID',
fr:'Coller un lien ou un numéro de suivi|Catégories|Raccourcis|Catalogue|Comparer les agents|Convertir un lien|Pantalons|Shorts|Sacs|Montres|Naviguer|Ouvrir|Fermer|Suivre le colis|Coller un lien Weidian ou un ID',
it:'Incolla un link o codice di tracciamento|Categorie|Scorciatoie|Catalogo|Confronta agenti|Converti link|Pantaloni|Pantaloncini|Borse|Orologi|Naviga|Apri|Chiudi|Traccia pacco|Incolla link Weidian o ID',
pl:'Wklej link lub numer przesyłki|Kategorie|Skróty|Katalog|Porównaj agentów|Konwertuj link|Spodnie|Szorty|Torby|Zegarki|Nawiguj|Otwórz|Zamknij|Śledź przesyłkę|Wklej link Weidian lub ID',
pt:'Cole um link ou código de rastreio|Categorias|Atalhos|Catálogo|Comparar agentes|Converter link|Calças|Calções|Malas|Relógios|Navegar|Abrir|Fechar|Rastrear encomenda|Cole o link Weidian ou ID',
ro:'Lipește linkul sau numărul de urmărire|Categorii|Scurtături|Catalog|Compară agenții|Conversie link|Pantaloni|Pantaloni scurți|Genți|Ceasuri|Navigare|Deschide|Închide|Urmărește coletul|Lipește linkul Weidian sau ID-ul',
sv:'Klistra in länk eller spårningsnummer|Kategorier|Genvägar|Katalog|Jämför agenter|Omvandla länk|Byxor|Shorts|Väskor|Klockor|Navigera|Öppna|Stäng|Spåra paket|Klistra in Weidian-länk eller ID',
nl:'Plak een link of trackingnummer|Categorieën|Snelkoppelingen|Catalogus|Agenten vergelijken|Link omzetten|Broeken|Shorts|Tassen|Horloges|Navigeren|Openen|Sluiten|Pakket volgen|Plak Weidian-link of ID',
da:'Indsæt link eller sporingsnummer|Kategorier|Genveje|Katalog|Sammenlign agenter|Konvertér link|Bukser|Shorts|Tasker|Ure|Naviger|Åbn|Luk|Spor pakke|Indsæt Weidian-link eller ID',
fi:'Liitä linkki tai seurantatunnus|Luokat|Pikavalinnat|Tuotteet|Vertaa agentteja|Muunna linkki|Housut|Shortsit|Laukut|Kellot|Siirry|Avaa|Sulje|Seuraa pakettia|Liitä Weidian-linkki tai tunnus',
el:'Επικόλληση συνδέσμου ή αριθμού αποστολής|Κατηγορίες|Συντομεύσεις|Κατάλογος|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου|Παντελόνια|Σορτς|Τσάντες|Ρολόγια|Πλοήγηση|Άνοιγμα|Κλείσιμο|Παρακολούθηση|Σύνδεσμος Weidian ή ID',
cs:'Vložit odkaz nebo číslo zásilky|Kategorie|Zkratky|Katalog|Porovnat agenty|Převod odkazu|Kalhoty|Šortky|Tašky|Hodinky|Navigace|Otevřít|Zavřít|Sledovat zásilku|Vložte odkaz Weidian nebo ID',
hu:'Link vagy csomagszám beillesztése|Kategóriák|Gyorslinkek|Katalógus|Ügynökök összehasonlítása|Link átalakítása|Nadrágok|Rövidnadrágok|Táskák|Órák|Navigálás|Megnyitás|Bezárás|Csomagkövetés|Weidian-link vagy azonosító',
bg:'Поставете връзка или номер за проследяване|Категории|Преки пътища|Каталог|Сравни агенти|Преобразувай връзка|Панталони|Шорти|Чанти|Часовници|Навигация|Отвори|Затвори|Проследи пратка|Връзка към Weidian или ID',
sk:'Vložte odkaz alebo číslo zásielky|Kategórie|Skratky|Katalóg|Porovnať agentov|Prevod odkazu|Nohavice|Šortky|Tašky|Hodinky|Navigácia|Otvoriť|Zavrieť|Sledovať zásielku|Odkaz Weidian alebo ID',
hr:'Zalijepi vezu ili broj pošiljke|Kategorije|Prečaci|Katalog|Usporedi agente|Pretvori vezu|Hlače|Kratke hlače|Torbe|Satovi|Kretanje|Otvori|Zatvori|Prati pošiljku|Veza Weidian ili ID',
ja:'商品リンク・追跡番号を貼り付け|カテゴリー|ショートカット|商品一覧|代行業者を比較|リンク変換|パンツ|ショートパンツ|バッグ|腕時計|移動|開く|閉じる|荷物追跡|微店のリンクまたは商品ID',
ko:'링크 또는 운송장 번호 붙여넣기|카테고리|바로가기|상품 목록|구매대행 비교|링크 변환|바지|반바지|가방|시계|이동|열기|닫기|배송 조회|웨이디안 링크 또는 상품 ID',
vi:'Dán liên kết hoặc mã vận đơn|Danh mục|Lối tắt|Sản phẩm|So sánh đại lý|Đổi liên kết|Quần dài|Quần đùi|Túi|Đồng hồ|Di chuyển|Mở|Đóng|Theo dõi đơn|Liên kết Weidian hoặc ID',
th:'วางลิงก์หรือหมายเลขติดตาม|หมวดหมู่|ทางลัด|สินค้า|เปรียบเทียบตัวแทน|แปลงลิงก์|กางเกงขายาว|กางเกงขาสั้น|กระเป๋า|นาฬิกา|เลื่อน|เปิด|ปิด|ติดตามพัสดุ|ลิงก์ Weidian หรือรหัสสินค้า',
id:'Tempel tautan atau nomor resi|Kategori|Pintasan|Katalog|Bandingkan agen|Konversi tautan|Celana|Celana pendek|Tas|Jam tangan|Navigasi|Buka|Tutup|Lacak paket|Tautan Weidian atau ID'
}
export const terms=l=>labels[l].split('|')
import {visualLabels} from './visual.mjs'
const paths=[
'M3 12l5-8 5 7 8 4v4H2v-5z M2 16h19 M11 10l-3 2m6 0-3 2',
'M8 3L2 6l2 6 3-1v10h10V11l3 1 2-6-6-3q-4 6-8 0Z',
'M7 8q0-7 5-7t5 7l4 3v9h-4v-8 9H7v-9 8H3v-9Z M7 7l5 4 5-4M10 18h4',
'M9 2L4 6 2 19l4 1 2-10v11h8V10l2 10 4-1-2-13-5-4-3 4Z M12 6v15',
'M6 2h12l2 19h-6L12 9l-2 12H4z M6 5h12',
'M5 4h14l2 15h-7l-2-6-2 6H3Z M5 7h14',
'M4 8h16l1 13H3Z M8 11V6a4 4 0 0 1 8 0v5',
'M8 6l1-5h6l1 5m0 12-1 5H9l-1-5 M12 9v3l2 1 M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
'M3 7l9-5 9 5v11l-9 4-9-4Z M3 7l9 5 9-5M12 12v10M7 5l9 5',
'M12 2v18m-6 1h12M4 6h16M5 6l-4 9h8zm14 0-4 9h8Z',
'M10 13a5 5 0 0 1 0-7l3-3a5 5 0 0 1 7 7l-2 2M14 11a5 5 0 0 1 0 7l-3 3a5 5 0 0 1-7-7l2-2',
'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0',
'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M7 8v8m3-8v8m4-8v8m3-8v8',
'M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0M15 15l6 6']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
export function panel(lang,t,w,isVisual){
 const a=terms(lang),v=visualLabels[lang],base='/'+lang+'/spreadsheet/',ph=a[15]||w[12]
 const link=(qs,title,i)=>'<a href="'+base+qs+'">'+(i==null?'':icon(i))+title+'</a>'
 const chips=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 const cats=['shoes','t-shirts','sweatshirts','jackets','pants','shorts','bag','watch']
 const tiles=cats.map((x,i)=>link((i<4?'?cat=':'?q=')+x,i<4?(i===2&&lang==='en'?'Hoodies':t[x]):a[i+2],i))
 const config=[base,a[13],a[14],t.search,t.copied,t.manual,t.retry,t.agents,t.copy,t.id]
 return `<dialog id="finder" aria-label="${t.search}">
 <form class="finder-bar" action="${base}"><button aria-label="${t.search}">${icon(13)}</button><input name="q" inputmode="search" autocomplete="off" maxlength="1024" placeholder="${ph}" aria-label="${t.search}"><button type="button" data-photo aria-label="${v[0]}">${icon(11)}</button><button type="button" data-exit>Esc</button></form>
 <div class="finder-scroll"><div class="finder-drop"><span>${icon(11)}</span><div><strong>${v[0]}</strong><small>${lang==='en'?'Paste an image (Ctrl+V) or drag it here':v[3]}</small></div><button data-photo>${lang==='en'?'Choose image':v[2]}</button></div>
 <input type="file" hidden accept="image/jpeg,image/png,image/webp,image/gif">
 <button class="finder-paste">${icon(12)}${a[0]}</button>
 <div class="finder-output" aria-live="polite"></div><div class="finder-images"></div>
 <h2>${t.popular}</h2><div class="finder-chips">${chips.map(x=>link('?q='+encodeURIComponent(x),x)).join('')}</div>
 <h2>${a[1]}</h2><div class="finder-cats">${tiles.join('')}</div>
 <h2>${a[2]}</h2><div class="finder-tools">${link('',a[3],8)}<button data-compare>${icon(9)}${a[4]}</button><button data-convert>${icon(10)}${a[5]}</button></div></div>
 <div class="finder-foot"><kbd>↑</kbd><kbd>↓</kbd> ${a[10]} <kbd>↵</kbd> ${a[11]} <kbd>Esc</kbd> ${a[12]} <span><kbd>Ctrl</kbd> + <kbd>V</kbd> ${v[0]}</span></div></dialog>
 ${isVisual?'':'<template id="finder-template">'+imageSearchPage(lang).replace(/<script type="module".*?<\/script>/,'')+'</template>'}
 <style>${css}</style><script>(${js})(${JSON.stringify(config).replaceAll('<','\\u003c')})</script>`
}
