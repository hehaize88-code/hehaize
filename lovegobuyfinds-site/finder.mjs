const finderText={
en:'Search items, brands, categories…|Search by image|Paste an image (Ctrl+V) or drag it here|Choose image|Got a link or tracking number? Click to paste it|Popular|Shortcuts|Product Base|Agent Comparison|Link Converter|Navigate|Open|Close|Weidian link or item ID|Track parcel|Shoes|T-shirts|Hoodies|Jackets|Pants|Shorts|Bags|Watches',
'zh-CN':'搜索商品、品牌、分类…|以图搜图|粘贴图片 (Ctrl+V) 或拖到这里|选择图片|有商品链接或运单号？点击粘贴|热门搜索|快捷入口|商品库|代购平台对比|链接转换|选择|打开|关闭|微店链接或商品编号|查询物流|鞋子|T 恤|连帽衫|夹克|长裤|短裤|包袋|手表',
de:'Artikel, Marken, Kategorien suchen…|Bildersuche|Bild einfügen (Strg+V) oder hierher ziehen|Bild wählen|Link oder Sendungsnummer einfügen|Beliebt|Schnellzugriff|Katalog|Agentenvergleich|Link umwandeln|Auswahl|Öffnen|Schließen|Weidian-Link oder Artikel-ID|Paket verfolgen|Schuhe|T-Shirts|Hoodies|Jacken|Hosen|Shorts|Taschen|Uhren',
fr:'Rechercher un produit, une marque, une catégorie…|Recherche par image|Collez une image (Ctrl+V) ou déposez-la ici|Choisir une image|Coller un lien ou un numéro de suivi|Populaires|Raccourcis|Catalogue|Comparer les agents|Convertir un lien|Naviguer|Ouvrir|Fermer|Lien ou identifiant Weidian|Suivre le colis|Chaussures|T-shirts|Sweats à capuche|Vestes|Pantalons|Shorts|Sacs|Montres',
es:'Buscar artículos, marcas, categorías…|Buscar por imagen|Pega una imagen (Ctrl+V) o arrástrala aquí|Elegir imagen|Pegar enlace o número de seguimiento|Populares|Accesos rápidos|Catálogo|Comparar agentes|Convertir enlace|Navegar|Abrir|Cerrar|Enlace o ID de Weidian|Rastrear paquete|Zapatos|Camisetas|Sudaderas|Chaquetas|Pantalones|Pantalones cortos|Bolsos|Relojes',
it:'Cerca prodotti, marchi, categorie…|Cerca per immagine|Incolla (Ctrl+V) o trascina qui una foto|Scegli foto|Incolla link o codice di spedizione|Popolari|Scorciatoie|Catalogo|Confronta agenti|Converti link|Naviga|Apri|Chiudi|Link o ID Weidian|Traccia pacco|Scarpe|Magliette|Felpe|Giacche|Pantaloni|Pantaloncini|Borse|Orologi',
pt:'Pesquisar produtos, marcas, categorias…|Pesquisar por imagem|Cole (Ctrl+V) ou arraste uma imagem aqui|Escolher imagem|Colar link ou código de rastreio|Populares|Atalhos|Catálogo|Comparar agentes|Converter link|Navegar|Abrir|Fechar|Link ou ID Weidian|Rastrear pacote|Calçados|Camisetas|Moletons|Jaquetas|Calças|Shorts|Bolsas|Relógios',
nl:'Zoek producten, merken, categorieën…|Zoeken op foto|Plak (Ctrl+V) of sleep hier een foto|Foto kiezen|Plak een link of volgnummer|Populair|Snelkoppelingen|Catalogus|Agenten vergelijken|Link omzetten|Navigeren|Openen|Sluiten|Weidian-link of artikelnummer|Pakket volgen|Schoenen|T-shirts|Hoodies|Jassen|Broeken|Korte broeken|Tassen|Horloges',
pl:'Szukaj produktów, marek, kategorii…|Szukaj obrazem|Wklej (Ctrl+V) lub przeciągnij zdjęcie|Wybierz zdjęcie|Wklej link lub numer przesyłki|Popularne|Skróty|Katalog|Porównaj agentów|Konwerter linków|Nawiguj|Otwórz|Zamknij|Link lub ID Weidian|Śledź paczkę|Buty|Koszulki|Bluzy|Kurtki|Spodnie|Spodenki|Torby|Zegarki',
ro:'Caută produse, mărci, categorii…|Caută după imagine|Lipește (Ctrl+V) sau trage imaginea aici|Alege imaginea|Lipește un link sau număr de urmărire|Populare|Scurtături|Catalog|Compară agenți|Convertește linkul|Navigare|Deschide|Închide|Link sau ID Weidian|Urmărește coletul|Pantofi|Tricouri|Hanorace|Jachete|Pantaloni|Pantaloni scurți|Genți|Ceasuri',
sv:'Sök varor, märken, kategorier…|Bildsökning|Klistra in (Ctrl+V) eller dra hit bilden|Välj bild|Klistra in länk eller spårningsnummer|Populärt|Genvägar|Katalog|Jämför ombud|Konvertera länk|Navigera|Öppna|Stäng|Weidian-länk eller varunummer|Spåra paket|Skor|T-shirts|Huvtröjor|Jackor|Byxor|Shorts|Väskor|Klockor',
da:'Søg varer, mærker, kategorier…|Billedsøgning|Indsæt (Ctrl+V) eller træk billedet hertil|Vælg billede|Indsæt link eller pakkenummer|Populært|Genveje|Katalog|Sammenlign agenter|Konvertér link|Naviger|Åbn|Luk|Weidian-link eller varenummer|Spor pakke|Sko|T-shirts|Hættetrøjer|Jakker|Bukser|Shorts|Tasker|Ure',
fi:'Hae tuotteita, merkkejä tai luokkia…|Kuvahaku|Liitä (Ctrl+V) tai vedä kuva tähän|Valitse kuva|Liitä linkki tai seurantakoodi|Suositut|Pikavalinnat|Luettelo|Vertaa välittäjiä|Muunna linkki|Siirry|Avaa|Sulje|Weidian-linkki tai tuotetunnus|Seuraa pakettia|Kengät|T-paidat|Hupparit|Takit|Housut|Shortsit|Laukut|Kellot',
el:'Αναζήτηση ειδών, μαρκών, κατηγοριών…|Αναζήτηση εικόνας|Επικολλήστε (Ctrl+V) ή σύρετε εικόνα εδώ|Επιλογή εικόνας|Επικόλληση συνδέσμου ή αριθμού αποστολής|Δημοφιλή|Συντομεύσεις|Κατάλογος|Σύγκριση πρακτόρων|Μετατροπή συνδέσμου|Πλοήγηση|Άνοιγμα|Κλείσιμο|Σύνδεσμος ή ID Weidian|Παρακολούθηση δέματος|Παπούτσια|Μπλουζάκια|Φούτερ|Μπουφάν|Παντελόνια|Σορτς|Τσάντες|Ρολόγια',
cs:'Hledat zboží, značky, kategorie…|Hledat obrázkem|Vložte (Ctrl+V) nebo přetáhněte obrázek|Vybrat obrázek|Vložit odkaz nebo číslo zásilky|Oblíbené|Zkratky|Katalog|Porovnat agenty|Převést odkaz|Pohyb|Otevřít|Zavřít|Odkaz nebo ID Weidian|Sledovat zásilku|Boty|Trička|Mikiny|Bundy|Kalhoty|Šortky|Tašky|Hodinky',
hu:'Termékek, márkák, kategóriák keresése…|Képkeresés|Illeszd be (Ctrl+V) vagy húzd ide a képet|Kép választása|Link vagy csomagszám beillesztése|Népszerű|Parancsikonok|Katalógus|Ügynökök összevetése|Link átalakítása|Mozgás|Megnyitás|Bezárás|Weidian-link vagy azonosító|Csomagkövetés|Cipők|Pólók|Kapucnis pulóverek|Dzsekik|Nadrágok|Rövidnadrágok|Táskák|Órák',
bg:'Търсене на продукти, марки, категории…|Търсене по снимка|Поставете (Ctrl+V) или плъзнете снимка тук|Изберете снимка|Поставете линк или номер за проследяване|Популярни|Преки пътища|Каталог|Сравни агенти|Преобразувай линк|Навигация|Отвори|Затвори|Линк или номер от Weidian|Проследи пратка|Обувки|Тениски|Суитшърти|Якета|Панталони|Шорти|Чанти|Часовници',
sk:'Hľadať produkty, značky, kategórie…|Hľadať obrázkom|Prilepte (Ctrl+V) alebo presuňte obrázok sem|Vybrať obrázok|Vložiť odkaz alebo číslo zásielky|Populárne|Skratky|Katalóg|Porovnať agentov|Previesť odkaz|Pohyb|Otvoriť|Zavrieť|Odkaz alebo ID Weidian|Sledovať zásielku|Topánky|Tričká|Mikiny|Bundy|Nohavice|Šortky|Tašky|Hodinky',
hr:'Pretraži artikle, marke, kategorije…|Pretraga slikom|Zalijepi (Ctrl+V) ili povuci sliku ovdje|Odaberi sliku|Zalijepi poveznicu ili broj pošiljke|Popularno|Prečaci|Katalog|Usporedi agente|Pretvori poveznicu|Navigacija|Otvori|Zatvori|Weidian poveznica ili ID|Prati pošiljku|Cipele|Majice|Dukserice|Jakne|Hlače|Kratke hlače|Torbe|Satovi',
ja:'商品・ブランド・カテゴリを検索…|画像検索|画像を貼り付けるか、ここにドロップ|画像を選択|リンクまたは追跡番号を貼り付け|人気の検索|ショートカット|商品一覧|代行業者を比較|リンク変換|移動|開く|閉じる|微店のリンクまたは商品ID|荷物を追跡|靴|Tシャツ|パーカー|ジャケット|パンツ|ショートパンツ|バッグ|腕時計',
ko:'상품, 브랜드, 카테고리 검색…|이미지 검색|이미지 붙여넣기 또는 끌어다 놓기|이미지 선택|링크 또는 운송장 번호 붙여넣기|인기 검색어|바로가기|상품 목록|구매대행 비교|링크 변환|이동|열기|닫기|웨이디엔 링크 또는 상품 ID|배송 조회|신발|티셔츠|후드티|재킷|바지|반바지|가방|시계',
vi:'Tìm sản phẩm, thương hiệu, danh mục…|Tìm bằng ảnh|Dán ảnh (Ctrl+V) hoặc kéo ảnh vào đây|Chọn ảnh|Dán liên kết hoặc mã vận đơn|Phổ biến|Lối tắt|Kho sản phẩm|So sánh đại lý|Đổi liên kết|Di chuyển|Mở|Đóng|Liên kết hoặc mã Weidian|Theo dõi đơn|Giày|Áo thun|Áo hoodie|Áo khoác|Quần dài|Quần ngắn|Túi|Đồng hồ',
th:'ค้นหาสินค้า แบรนด์ หมวดหมู่…|ค้นหาด้วยภาพ|วางภาพ (Ctrl+V) หรือลากมาที่นี่|เลือกภาพ|วางลิงก์หรือเลขติดตามพัสดุ|ยอดนิยม|ทางลัด|รายการสินค้า|เปรียบเทียบตัวแทน|แปลงลิงก์|เลื่อน|เปิด|ปิด|ลิงก์หรือรหัสสินค้า Weidian|ติดตามพัสดุ|รองเท้า|เสื้อยืด|เสื้อฮู้ด|แจ็กเก็ต|กางเกง|กางเกงขาสั้น|กระเป๋า|นาฬิกา',
id:'Cari produk, merek, kategori…|Cari dengan gambar|Tempel (Ctrl+V) atau seret gambar ke sini|Pilih gambar|Tempel tautan atau nomor resi|Populer|Pintasan|Katalog|Bandingkan agen|Konversi tautan|Navigasi|Buka|Tutup|Tautan atau ID Weidian|Lacak paket|Sepatu|Kaos|Hoodie|Jaket|Celana|Celana pendek|Tas|Jam tangan'
}
const families=['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','short-sets','electronics','other-stuff','jersey']
const glyphs=[
'M3 11l3-6 5 5 4 2 5 1q3 1 2 6H2v-5zM2 16h20M10 9l-2 3m5-1-2 3',
'M8 3l-6 4 2 5 3-2v11h10V10l3 2 2-5-6-4Q12 8 8 3Z',
'M8 7Q8 2 12 2T16 7l4 3 2 10h-4L16 12v10H8V12L6 20H2l2-10zM8 7l4 4 4-4M10 10v4m4-4v4M9 19l2-3h2l2 3',
'M9 3h6l5 4 2 13h-4l-2-9v10H8V11L6 20H2L4 7zM9 3l3 5 3-5m-3 5v13M8 14l2 2m6-2-2 2',
'M6 2h12l1 20h-5L12 9l-2 13H5zM6 5h12M12 5v3',
'M5 4h14l2 15h-7l-2-8-2 8H3zM5 7h14M9 7l-3 4m9-4 3 4',
'M4 8h16l2 13H2zM8 10V7a4 4 0 0 1 8 0v3M5 13h14',
'M8 6l1-5h6l1 5m0 12-1 5H9l-1-5M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0M12 8v4l3 1',
'M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 5l10 5',
'M12 2v19M4 21h16M4 6l8-2 8 2M5 6l-4 9h8zM19 6l-4 9h8z',
'M9 14l6-6m-5 1 5-5a4 4 0 1 1 6 6l-4 4m-3 1-5 5a4 4 0 1 1-6-6l4-4',
'M3 7h5l2-3h4l2 3h5v13H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M8 9v6m4-6v6m4-6v6'
]
const drawIcon=i=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+glyphs[i]+'"/></svg>'
function finderView(lang,t,base,link,escape,route){
 const w=finderText[lang].split('|')
 const popular=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 const urls=['shoes','t-shirts','hoodies-sweaters','jackets'].map(cat=>link({cat})).concat(['Pants','Shorts','Bags','Watch'].map(q=>link({q})))
 const a=(url,label)=>'<a href="'+url+'">'+label+'</a>'
 const camera=drawIcon(11)
 const results=route==='image-search'?'':visualView({lang,t,escape,base}).replace('<h1>'+escape(t.imgSearch)+'</h1>','')
 return `<dialog id="finder" aria-label="${escape(t.search)}" data-base="${base}" data-track="${w[14]}" data-wd="${w[13]}" data-search="${escape(t.search)}" data-paste="${w[4]}">
 <form action="${link()}" class="fd-input">${icon}<input type="search" name="q" autofocus autocomplete="off" enterkeyhint="search" placeholder="${w[0]}" aria-label="${escape(t.search)}"><button type="button" data-pick aria-label="${w[3]}">${camera}</button><button type="button" data-exit aria-label="${w[12]}">Esc</button></form>
 <div class="fd-scroll"><div class="fd-live" aria-live="polite"></div>
 <div class="fd-home">
 <button type="button" class="fd-drop" data-pick><i>${camera}</i><span>${w[1]}<small>${w[2]}</small></span><b>${w[3]}</b></button>
 <button type="button" class="fd-paste"><i>${drawIcon(12)}</i>${w[4]}</button>
 <h3>${w[5]}</h3><div class="fd-tags">${popular.map(q=>a(link({q}),q)).join('')}</div>
 <h3>${escape(t.categories)}</h3><div class="fd-grid">${urls.map((u,i)=>a(u,drawIcon(i)+w[i+15])).join('')}</div>
 <h3>${w[6]}</h3><div class="fd-tools">${a(link(),'<i>'+drawIcon(8)+'</i>'+w[7])}<button type="button" data-mode="compare"><i>${drawIcon(9)}</i>${w[8]}</button><button type="button" data-mode="convert"><i>${drawIcon(10)}</i>${w[9]}</button></div></div>
 <div class="fd-images" hidden>${results}</div></div>
 <div class="fd-help"><span><kbd>↑</kbd><kbd>↓</kbd> ${w[10]}</span><span><kbd>↵</kbd> ${w[11]}</span><span><kbd>Esc</kbd> ${w[12]}</span><span><kbd>Ctrl</kbd> V　${w[1]}</span></div></dialog>
 <script>(${bindFinderSource})()</script>`
}
