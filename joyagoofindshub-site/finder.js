const finderWords={
en:'Search items, brands, categories…|Got a link or a tracking number? Click to paste it|Shortcuts|Product Base|Agent Comparison|Link Converter|Pants|Shorts|Bags|Watches|Navigate|Open|Close|Paste an image to search|Use the same destination, weight and dimensions to compare shipping estimates.',
zh:'搜索商品、品牌、分类…|有商品链接或快递单号？点击粘贴|快捷入口|商品库|代购平台对比|链接转换|长裤|短裤|箱包|手表|选择|打开|关闭|粘贴图片搜索|请使用相同的目的地、重量和尺寸比较预估运费。',
de:'Artikel, Marken, Kategorien…|Link oder Sendungsnummer einfügen|Schnellzugriff|Produkte|Agentenvergleich|Link umwandeln|Hosen|Shorts|Taschen|Uhren|Auswahl|Öffnen|Schließen|Bild einfügen|Versand mit gleichem Ziel, Gewicht und Maßen vergleichen.',
fr:'Articles, marques, catégories…|Coller un lien ou numéro de suivi|Raccourcis|Catalogue|Comparer les agents|Convertir un lien|Pantalons|Shorts|Sacs|Montres|Naviguer|Ouvrir|Fermer|Coller une image|Comparez les tarifs à destination, poids et dimensions identiques.',
es:'Productos, marcas, categorías…|Pegar enlace o número de seguimiento|Atajos|Catálogo|Comparar agentes|Convertir enlace|Pantalones|Pantalones cortos|Bolsos|Relojes|Navegar|Abrir|Cerrar|Pegar imagen|Compara el envío con el mismo destino, peso y medidas.',
it:'Articoli, marchi, categorie…|Incolla link o codice di spedizione|Scorciatoie|Catalogo|Confronta agenti|Converti link|Pantaloni|Pantaloncini|Borse|Orologi|Naviga|Apri|Chiudi|Incolla foto|Confronta la spedizione con destinazione, peso e dimensioni uguali.',
pl:'Produkty, marki, kategorie…|Wklej link lub numer przesyłki|Skróty|Katalog|Porównaj agentów|Konwerter linków|Spodnie|Szorty|Torby|Zegarki|Wybierz|Otwórz|Zamknij|Wklej zdjęcie|Porównaj koszt wysyłki dla tego samego celu, wagi i wymiarów.',
pt:'Produtos, marcas, categorias…|Colar link ou código de rastreio|Atalhos|Catálogo|Comparar agentes|Converter link|Calças|Calções|Malas|Relógios|Navegar|Abrir|Fechar|Colar imagem|Compare o envio com o mesmo destino, peso e dimensões.',
ro:'Produse, mărci, categorii…|Lipește un link sau număr de urmărire|Scurtături|Catalog|Compară agenți|Conversie link|Pantaloni|Pantaloni scurți|Genți|Ceasuri|Navigare|Deschide|Închide|Lipește imaginea|Compară livrarea la aceeași destinație, greutate și dimensiuni.',
sv:'Produkter, märken, kategorier…|Klistra in länk eller spårningsnummer|Genvägar|Katalog|Jämför ombud|Konvertera länk|Byxor|Shorts|Väskor|Klockor|Navigera|Öppna|Stäng|Klistra in bild|Jämför frakt med samma destination, vikt och mått.',
nl:'Producten, merken, categorieën…|Plak link of volgnummer|Snelkoppelingen|Catalogus|Vergelijk agenten|Link omzetten|Broeken|Shorts|Tassen|Horloges|Navigeren|Openen|Sluiten|Afbeelding plakken|Vergelijk verzendkosten met dezelfde bestemming, gewicht en maten.',
da:'Varer, mærker, kategorier…|Indsæt link eller pakkenummer|Genveje|Katalog|Sammenlign agenter|Konvertér link|Bukser|Shorts|Tasker|Ure|Naviger|Åbn|Luk|Indsæt billede|Sammenlign fragt med samme destination, vægt og mål.',
fi:'Tuotteet, merkit, kategoriat…|Liitä linkki tai seurantakoodi|Pikavalinnat|Tuotteet|Vertaa välittäjiä|Muunna linkki|Housut|Shortsit|Laukut|Kellot|Siirry|Avaa|Sulje|Liitä kuva|Vertaa toimitusta samalla kohteella, painolla ja mitoilla.',
el:'Προϊόντα, μάρκες, κατηγορίες…|Επικόλληση συνδέσμου ή αριθμού αποστολής|Συντομεύσεις|Κατάλογος|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου|Παντελόνια|Σορτς|Τσάντες|Ρολόγια|Πλοήγηση|Άνοιγμα|Κλείσιμο|Επικόλληση εικόνας|Συγκρίνετε μεταφορικά με ίδιο προορισμό, βάρος και διαστάσεις.',
cs:'Produkty, značky, kategorie…|Vložit odkaz nebo číslo zásilky|Zkratky|Katalog|Porovnat agenty|Převod odkazu|Kalhoty|Šortky|Tašky|Hodinky|Výběr|Otevřít|Zavřít|Vložit obrázek|Porovnejte dopravu se stejným cílem, hmotností a rozměry.',
hu:'Termékek, márkák, kategóriák…|Link vagy csomagszám beillesztése|Gyorsmenü|Katalógus|Ügynökök összehasonlítása|Link átalakítása|Nadrágok|Rövidnadrágok|Táskák|Órák|Léptetés|Megnyitás|Bezárás|Kép beillesztése|Azonos cél, súly és méret mellett hasonlítsa össze a szállítási díjakat.',
bg:'Продукти, марки, категории…|Постави връзка или номер за проследяване|Преки пътища|Каталог|Сравни агенти|Преобразувай връзка|Панталони|Къси панталони|Чанти|Часовници|Избор|Отвори|Затвори|Постави снимка|Сравнете доставката при еднакви дестинация, тегло и размери.',
sk:'Produkty, značky, kategórie…|Vložiť odkaz alebo číslo zásielky|Skratky|Katalóg|Porovnať agentov|Prevod odkazu|Nohavice|Šortky|Tašky|Hodinky|Výber|Otvoriť|Zavrieť|Vložiť obrázok|Porovnajte dopravu pri rovnakom cieli, hmotnosti a rozmeroch.',
hr:'Proizvodi, marke, kategorije…|Zalijepi poveznicu ili broj pošiljke|Prečaci|Katalog|Usporedba agenata|Pretvorba poveznice|Hlače|Kratke hlače|Torbe|Satovi|Odabir|Otvori|Zatvori|Zalijepi sliku|Usporedite dostavu za isto odredište, težinu i dimenzije.',
ja:'商品・ブランド・カテゴリーを検索…|リンクまたは追跡番号を貼り付ける|ショートカット|商品一覧|代行業者を比較|リンク変換|パンツ|短パン|バッグ|腕時計|移動|開く|閉じる|画像を貼り付けて検索|同じ配送先、重量、寸法で送料を比較してください。',
ko:'상품, 브랜드, 카테고리 검색…|링크 또는 운송장 번호 붙여넣기|바로가기|상품 목록|구매대행 비교|링크 변환|바지|반바지|가방|시계|이동|열기|닫기|사진 붙여넣기|동일한 목적지, 무게, 크기로 배송비를 비교하세요.',
vi:'Sản phẩm, thương hiệu, danh mục…|Dán liên kết hoặc mã vận đơn|Lối tắt|Sản phẩm|So sánh đại lý|Đổi liên kết|Quần dài|Quần đùi|Túi|Đồng hồ|Chọn|Mở|Đóng|Dán ảnh|So sánh phí vận chuyển với cùng điểm đến, trọng lượng và kích thước.',
th:'ค้นหาสินค้า แบรนด์ หมวดหมู่…|วางลิงก์หรือเลขติดตามพัสดุ|ทางลัด|สินค้า|เปรียบเทียบตัวแทน|แปลงลิงก์|กางเกงขายาว|กางเกงขาสั้น|กระเป๋า|นาฬิกา|เลือก|เปิด|ปิด|วางรูปภาพ|เปรียบเทียบค่าขนส่งโดยใช้ปลายทาง น้ำหนัก และขนาดเดียวกัน',
id:'Produk, merek, kategori…|Tempel tautan atau nomor resi|Pintasan|Katalog|Bandingkan agen|Konversi tautan|Celana|Celana pendek|Tas|Jam tangan|Pilih|Buka|Tutup|Tempel gambar|Bandingkan ongkir dengan tujuan, berat, dan ukuran yang sama.'
}
const finderIcons=[
'M2 15l6-5 2-6 3 1 1 6 7 4v4H2zM2 16h19M8 10l4 2',
'M8 3l-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4c-1 4-7 4-8 0z',
'M9 8Q4 1 12 1t3 7l5 2 2 10-4 1-2-7v8H8v-8l-2 7-4-1 2-10 5-2 3 3 3-3M12 11v5',
'M9 2h6l1 3 4 2 2 13-4 1-2-10v11H8V11L6 21l-4-1L4 7l4-2zM9 2l3 6 3-6M12 8v14',
'M6 2h12l2 20h-6l-2-13-2 13H4zM6 5h12',
'M5 4h14l2 15h-7l-2-6-2 6H3zM5 7h14',
'M4 8h16l2 13H2zM8 10V6a4 4 0 018 0v4',
'M8 6V1h8v5m0 12v5H8v-5M12 5a7 7 0 100 14 7 7 0 100-14M12 8v4l3 1',
'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l9 5',
'M12 2v19M5 21h14M3 6h18M6 6l-4 9h8zM18 6l-4 9h8z',
'M9 15l6-6M10 7l2-2a5 5 0 017 7l-2 2M14 17l-2 2a5 5 0 01-7-7l2-2',
'M17 10a7 7 0 11-14 0 7 7 0 1114 0M15 15l6 6',
'M4 9V3h4M4 15v6h4M16 3h4v6M16 21h4v-6M9 9v6m3-6v6m3-6v6'
]
const drawIcon=n=>'<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+finderIcons[n]+'"/></svg>'
function finder(lang,labels){
 const camera='<svg aria-hidden="true"><use href="#camera"/></svg>'
 const popular='Popular|热门搜索|Beliebt|Populares|Populaires|Popolari|Popularne|Populares|Populare|Populärt|Populair|Populære|Suositut|Δημοφιλή|Oblíbené|Népszerű|Популярни|Obľúbené|Popularno|人気|인기 검색어|Phổ biến|ยอดนิยม|Populer'.split('|')[Object.keys(menus).indexOf(lang)]
 const t={shoes:labels[8],'t-shirts':labels[10],sweatshirts:labels[9],jackets:labels[11],search:labels[5],category:labels[2],popular,manual:labels[4],open:labels[97]}

 const w=finderWords[lang].split('|'),v=[lang==='en'?'Search by image':labels[52],'',labels[53],labels[54],labels[38]],sheet='/?lang='+lang+'&p=1'
 const hot=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 const cats=[t.shoes,t['t-shirts'],lang==='en'?'Hoodies':t.sweatshirts,t.jackets,...w.slice(6,10)]
 const paths=['c=1','c=3','c=2','c=4','q=pants','q=shorts','q=bag','q=watch']
 const photo=lang==='en'?'Choose image':v[2]
 const trigger='<button type="button" class="find-launch" aria-label="'+t.search+'" aria-haspopup="dialog">'+drawIcon(11)+'</button>'
 const panel=`<dialog id="finder" aria-label="${t.search}" data-sheet="${sheet}">
 <form class="finder-top"><button type="submit" aria-label="${t.search}">${drawIcon(11)}</button><input type="search" maxlength="2048" aria-label="${t.search}" placeholder="${w[0]}" autocomplete="off" autofocus enterkeyhint="search"><button type="button" data-camera aria-label="${photo}">${camera}</button><button type="button" data-close aria-label="${w[12]}">Esc</button></form>
 <div class="finder-body">
 <button type="button" class="finder-drop"><i>${camera}</i><span><strong>${v[0]}</strong><small>${lang==='en'?'Paste an image (Ctrl+V) or drag it here':v[3]}</small></span><b>${photo}</b></button>
 <input type="file" hidden id="finder-file" accept="image/png,image/jpeg,image/gif,image/webp">
 <section id="finder-pics" hidden><img id="finder-preview" hidden alt=""><p role="status" id="finder-status"></p><progress hidden id="finder-progress"></progress><button hidden id="finder-retry">${v[4]}</button><div id="finder-results"></div></section>
 <button type="button" class="finder-paste"><i>${drawIcon(12)}</i>${w[1]}</button>
 <div class="finder-tools" hidden><div role="status"></div><div class="finder-actions"></div></div>
 <section class="finder-groups">
 <h2>${t.popular}</h2><div class="finder-hot">${hot.map(x=>'<a href="'+sheet+'&q='+encodeURIComponent(x)+'">'+x+'</a>').join('')}</div>
 <h2>${lang==='en'?'Categories':t.category}</h2><div class="finder-cats">${cats.map((x,i)=>'<a href="'+sheet+'&'+paths[i]+'">'+drawIcon(i)+x+'</a>').join('')}</div>
 <h2>${w[2]}</h2><div class="finder-links"><a href="${sheet}"><i>${drawIcon(8)}</i>${w[3]}</a><button data-compare><i>${drawIcon(9)}</i>${w[4]}</button><button data-convert><i>${drawIcon(10)}</i>${w[5]}</button></div>
 </section></div>
 <div class="finder-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> ${w[10]}</span><span><kbd>↵</kbd> ${w[11]}</span><span><kbd>Esc</kbd> ${w[12]}</span><span><kbd>Ctrl</kbd> <kbd>V</kbd> ${w[13]}</span></div>
 </dialog><script>(${finderScript})(${JSON.stringify({v,w,search:t.search,manual:t.manual,buy:labels[25],open:t.open})})</script>`
 return {panel,trigger,placeholder:w[0]}
}

function orderLinks(lang){
 const labels={
 en:'How to buy|QC photos|Shipping costs|Track a parcel',zh:'下单指南|查看质检图|估算运费|包裹追踪',de:'Erste Bestellung|QC-Fotos|Versandkosten|Paket verfolgen',fr:'Première commande|Photos QC|Frais de port|Suivi du colis',es:'Primer pedido|Fotos de control|Costes de envío|Seguir el paquete',it:'Primo ordine|Foto QC|Spedizione|Traccia il pacco',nl:'Eerste bestelling|Controlefoto’s|Verzendkosten|Pakket volgen',pt:'Primeiro pedido|Fotos de controlo|Frete|Rastrear pacote',pl:'Pierwszy zakup|Zdjęcia QC|Koszt dostawy|Śledzenie paczki',ro:'Prima comandă|Fotografii QC|Costul livrării|Urmărire colet',sv:'Första köpet|QC-bilder|Fraktpris|Spåra paket',da:'Første køb|QC-fotos|Fragtpris|Spor pakke',fi:'Ensitilaus|QC-kuvat|Toimituskulut|Seuraa pakettia',el:'Πρώτη παραγγελία|Φωτογραφίες QC|Μεταφορικά|Εντοπισμός δέματος',cs:'První nákup|Fotky QC|Cena dopravy|Sledovat balík',hu:'Első rendelés|QC-fotók|Szállítási díj|Csomagkövetés',bg:'Първа поръчка|QC снимки|Цена за доставка|Проследяване',sk:'Prvý nákup|QC fotky|Cena dopravy|Sledovať balík',hr:'Prva narudžba|QC slike|Trošak dostave|Praćenje paketa',ja:'初めての注文|検品写真|送料の目安|荷物の追跡',ko:'첫 주문|검수 사진|배송비|배송 조회',vi:'Đơn đầu tiên|Ảnh kiểm hàng|Phí vận chuyển|Theo dõi đơn',th:'สั่งซื้อครั้งแรก|ภาพตรวจสินค้า|ค่าขนส่ง|ติดตามพัสดุ',id:'Pesanan pertama|Foto QC|Ongkir|Lacak paket'
 }[lang].split('|')
 const links=[0,4,6,9]
 return '<div class="order-links">'+labels.map((x,i)=>'<a href="'+postLink(lang,links[i])+'">'+drawIcon([8,11,9,12][i])+x+'<span>↗</span></a>').join('')+'</div>'
}
