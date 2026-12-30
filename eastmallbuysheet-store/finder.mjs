import {esc,catNames,catIds} from './base.js'
import {dict} from './locales.mjs'
import {visualLabels,imageSearchPage} from './visual.mjs'
import css from './finder.css'
import client from './finder.txt'
const labels={
en:'Got a link or a tracking number? Click to paste it|Shortcuts|Agent comparison|Link converter|Navigate|Open|Close|Pants|Shorts|Bags|Watches|Track parcel',
zh:'点击粘贴商品链接或物流单号|快捷入口|代购平台对比|链接转换|切换|打开|关闭|长裤|短裤|包袋|手表|查询物流',
de:'Produktlink oder Sendungsnummer einfügen|Schnellzugriff|Agentenvergleich|Link umwandeln|Navigieren|Öffnen|Schließen|Hosen|Shorts|Taschen|Uhren|Paket verfolgen',
fr:'Coller un lien produit ou un numéro de suivi|Raccourcis|Comparer les agents|Convertir un lien|Naviguer|Ouvrir|Fermer|Pantalons|Shorts|Sacs|Montres|Suivre le colis',
es:'Pegar enlace o número de seguimiento|Accesos directos|Comparar agentes|Convertir enlace|Navegar|Abrir|Cerrar|Pantalones|Pantalones cortos|Bolsos|Relojes|Rastrear envío',
it:'Incolla un link o un codice di tracciamento|Scorciatoie|Confronta agenti|Converti link|Naviga|Apri|Chiudi|Pantaloni|Pantaloncini|Borse|Orologi|Traccia pacco',
pt:'Colar link ou código de rastreio|Atalhos|Comparar agentes|Converter link|Navegar|Abrir|Fechar|Calças|Calções|Malas|Relógios|Rastrear envio',
pl:'Wklej link lub numer przesyłki|Skróty|Porównaj agentów|Konwerter linków|Nawigacja|Otwórz|Zamknij|Spodnie|Szorty|Torby|Zegarki|Śledź paczkę',
nl:'Plak een link of volgnummer|Snelkoppelingen|Agenten vergelijken|Link omzetten|Navigeren|Openen|Sluiten|Broeken|Shorts|Tassen|Horloges|Volg pakket',
ro:'Lipește un link sau un număr de urmărire|Scurtături|Compară agenții|Conversie link|Navigare|Deschide|Închide|Pantaloni|Pantaloni scurți|Genți|Ceasuri|Urmărește coletul',
sv:'Klistra in en länk eller ett spårningsnummer|Genvägar|Jämför agenter|Konvertera länk|Navigera|Öppna|Stäng|Byxor|Shorts|Väskor|Klockor|Spåra paket',
da:'Indsæt et link eller et sporingsnummer|Genveje|Sammenlign agenter|Konvertér link|Navigér|Åbn|Luk|Bukser|Shorts|Tasker|Ure|Spor pakke',
fi:'Liitä linkki tai seurantatunnus|Pikavalinnat|Vertaa välittäjiä|Muunna linkki|Selaa|Avaa|Sulje|Housut|Shortsit|Laukut|Kellot|Seuraa pakettia',
el:'Επικόλληση συνδέσμου ή αριθμού αποστολής|Συντομεύσεις|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου|Πλοήγηση|Άνοιγμα|Κλείσιμο|Παντελόνια|Σορτς|Τσάντες|Ρολόγια|Παρακολούθηση',
cs:'Vložit odkaz nebo číslo zásilky|Zkratky|Porovnat agenty|Převod odkazu|Procházet|Otevřít|Zavřít|Kalhoty|Kraťasy|Tašky|Hodinky|Sledovat zásilku',
hu:'Link vagy csomagszám beillesztése|Gyorsmenü|Ügynökök összevetése|Link átalakítása|Navigálás|Megnyitás|Bezárás|Nadrágok|Rövidnadrágok|Táskák|Órák|Csomagkövetés',
bg:'Поставете връзка или номер на пратка|Преки пътища|Сравни агенти|Преобразувай връзка|Навигация|Отвори|Затвори|Панталони|Къси панталони|Чанти|Часовници|Проследи',
sk:'Vložiť odkaz alebo číslo zásielky|Skratky|Porovnať agentov|Prevod odkazu|Prechádzať|Otvoriť|Zavrieť|Nohavice|Šortky|Tašky|Hodinky|Sledovať zásielku',
hr:'Zalijepite poveznicu ili broj pošiljke|Prečaci|Usporedi agente|Pretvori poveznicu|Navigacija|Otvori|Zatvori|Hlače|Kratke hlače|Torbe|Satovi|Prati paket',
ja:'商品リンクまたは追跡番号を貼り付ける|ショートカット|代行業者の比較|リンク変換|移動|開く|閉じる|パンツ|ショーツ|バッグ|腕時計|荷物を追跡',
ko:'상품 링크 또는 운송장 번호 붙여넣기|바로가기|구매대행 비교|링크 변환|이동|열기|닫기|바지|반바지|가방|시계|배송 조회',
vi:'Dán liên kết hoặc mã vận đơn|Phím tắt|So sánh đại lý|Đổi liên kết|Di chuyển|Mở|Đóng|Quần dài|Quần đùi|Túi|Đồng hồ|Theo dõi đơn',
th:'วางลิงก์หรือหมายเลขพัสดุ|ทางลัด|เปรียบเทียบตัวแทน|แปลงลิงก์|เลื่อน|เปิด|ปิด|กางเกงขายาว|กางเกงขาสั้น|กระเป๋า|นาฬิกา|ติดตามพัสดุ',
id:'Tempel tautan atau nomor resi|Pintasan|Bandingkan agen|Konversi tautan|Navigasi|Buka|Tutup|Celana panjang|Celana pendek|Tas|Jam tangan|Lacak paket'
}
const paths={
 search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0a7 7 0 0 1 14 0',
 camera:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
 scan:'M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4m4-8v8m3-8v8m4-8v8m3-8v8',
 shoe:'M2 17l3-2 5-3 4-6 3 3 4-1 1 11H2z M2 16h20M9 12l2 2m0-5 3 3',
 tee:'M8 3Q12 9 16 3l6 4-3 5-2-1v10H7V11l-2 1-3-5z',
 hood:'M8 7Q8 0 12 2Q16 0 16 7l4 3 2 10h-4l-2-7v9H8v-9l-2 7H2l2-10zM8 7l4 3 4-3m-5 3v4m2-4v4',
 coat:'M9 2h6l1 4 4 2 2 12h-4l-2-8v9H8v-9l-2 8H2L4 8l4-2z M12 7v14M8 6l4 2 4-2',
 pants:'M7 2h10l2 20h-5l-2-13-2 13H5z M7 5h10',
 shorts:'M5 4h14l2 15h-7l-2-6-2 6H3z M5 7h14',
 bag:'M5 8h14l2 13H3z M9 10V6a3 3 0 1 1 6 0v4',
 watch:'M8 6l1-5h6l1 5M8 18l1 5h6l1-5M19 12a7 7 0 1 1-14 0a7 7 0 1 1 14 0M12 8v4l3 1',
 box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10M7 5l9 5',
 scale:'M12 2v19M6 21h12M3 6h18M6 6l-4 9q4 4 8 0zm12 0-4 9q4 4 8 0z',
 link:'M9 15l6-6m-5 0 5-5a4 4 0 0 1 6 6l-5 5M14 15l-5 5a4 4 0 0 1-6-6l5-5'
}
const icon=k=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
export const searchToggle=t=>'<button type="button" class="em-toggle" aria-label="'+esc(t.search)+'" aria-haspopup="dialog">'+icon('search')+'</button>'
export function finder(lang,t,href,route){
 const a=labels[lang].split('|'),v=visualLabels[lang],d=dict[lang],en=lang==='en'
 const chip=(name,url,i)=>'<a href="'+esc(href(url))+'">'+(i?icon(i):'')+esc(name)+'</a>'
 const lookup=q=>'spreadsheet?q='+encodeURIComponent(q)
 const cats=['shoe','tee','hood','coat','pants','shorts','bag','watch'].map((ic,i)=>{
  const j=[0,2,1,3][i]
  return i<4?chip(en&&i===2?'Hoodies':catNames[lang][j],'categories/'+catIds[j],ic):chip(a[i+3],lookup(['pants','shorts','bag','watch'][i-4]),ic)
 }).join('')
 const terms=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 return `<style>${css}</style><dialog id="em" aria-label="${esc(t.search)}" data-track="${a[11]}" data-search="${esc(t.search)}" data-error="${esc(d.unavailable)}">
 <div class="em-inner"><form action="${href('spreadsheet')}" class="em-bar"><button aria-label="${esc(t.search)}">${icon('search')}</button><input type="search" name="q" maxlength="800" autocomplete="off" aria-label="${esc(t.search)}" placeholder="${en?'Search items, brands, categories...':esc(t.placeholder)}"><button type="button" data-photo aria-label="${v[0]}">${icon('camera')}</button><button type="button" data-exit aria-label="${a[6]}">Esc</button></form>
 <div class="em-scroll"><div class="em-zone"><button type="button" data-photo><i>${icon('camera')}</i><span>${v[0]}<small>${en?'Paste an image (Ctrl+V) or drag it here':v[3]}</small></span><b>${en?'Choose image':v[2]}</b></button><input type="file" hidden accept="image/jpeg,image/webp,image/png,image/gif"></div>
 <button type="button" class="em-paste"><i>${icon('scan')}</i>${a[0]}</button>
 <div class="em-result" role="status"></div><div class="em-images"></div>
 <section><h3>${d.popular}</h3><div class="em-tags">${terms.map(q=>chip(q,lookup(q))).join('')}</div></section>
 <section><h3>${t.categories}</h3><div class="em-cats">${cats}</div></section>
 <section><h3>${a[1]}</h3><div class="em-links">${chip(en?'Product Base':t.catalog,'spreadsheet','box')}<button type="button" data-mode="compare">${icon('scale')}${a[2]}</button><button type="button" data-mode="convert">${icon('link')}${a[3]}</button></div></section>
 </div><div class="em-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> ${a[4]}</span><span><kbd>↵</kbd> ${a[5]}</span><span><kbd>Esc</kbd> ${a[6]}</span><span><kbd>Ctrl</kbd> + <kbd>V</kbd> ${v[0]}</span></div></div>
 ${route==='image-search'?'':'<template>'+imageSearchPage(lang).replace(/<script type="module"[^>]*><\/script>/,'').replace(/<h1>.*?<\/h1>/,'')+'</template>'}
 </dialog><script>${client}</script>`
}
