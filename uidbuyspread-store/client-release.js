const L=(()=>{// Common source-catalog phrases, including actual seller option values.
// A blank cell leaves the source wording intact in that language.
const catalogLanguages = 'nl ro sv da fi el cs hu bg sk hr ja ko vi th id'.split(' ');
const catalogRows = `
accessories|Accessoires|Accesorii|Accessoarer|Tilbehør|Asusteet|Αξεσουάρ|Doplňky|Kiegészítők|Аксесоари|Doplnky|Dodaci|アクセサリー|액세서리|Phụ kiện|เครื่องประดับ|Aksesori
all products|Alle producten|Toate produsele|Alla produkter|Alle produkter|Kaikki tuotteet|Όλα τα προϊόντα|Všechny produkty|Összes termék|Всички продукти|Všetky produkty|Svi proizvodi|すべての商品|모든 상품|Tất cả sản phẩm|สินค้าทั้งหมด|Semua produk
backpack|Rugzakken|Rucsacuri|Ryggsäckar|Rygsække|Reput|Σακίδια|Batohy|Hátizsákok|Раници|Batohy|Ruksaci|リュック|백팩|Ba lô|กระเป๋าเป้|Ransel
backpacks|Rugzakken|Rucsacuri|Ryggsäckar|Rygsække|Reput|Σακίδια|Batohy|Hátizsákok|Раници|Batohy|Ruksaci|リュック|백팩|Ba lô|กระเป๋าเป้|Ransel
bag|Tassen|Genți|Väskor|Tasker|Laukut|Τσάντες|Tašky|Táskák|Чанти|Tašky|Torbe|バッグ|가방|Túi|กระเป๋า|Tas
bags|Tassen|Genți|Väskor|Tasker|Laukut|Τσάντες|Tašky|Táskák|Чанти|Tašky|Torbe|バッグ|가방|Túi|กระเป๋า|Tas
bangle|Armbanden|Brățări|Armband|Armbånd|Rannekorut|Βραχιόλια|Náramky|Karkötők|Гривни|Náramky|Narukvice|ブレスレット|팔찌|Vòng tay|สร้อยข้อมือ|Gelang
beanie|gebreide muts|căciulă|mössa|strikhue|pipo|σκούφος|pletená čepice|kötött sapka|плетена шапка|pletená čiapka|pletena kapa|ニット帽|비니|Mũ len|หมวกไหมพรม|Kupluk
beanies|gebreide muts|căciulă|mössa|strikhue|pipo|σκούφος|pletená čepice|kötött sapka|плетена шапка|pletená čiapka|pletena kapa|ニット帽|비니|Mũ len|หมวกไหมพรม|Kupluk
beige|Beige|Bej|Beige|Beige|Beige|Μπεζ|Béžová|Bézs|Бежово|Béžová|Bež|ベージュ|베이지|Be|เบจ|Krem
belt|Riemen|Curele|Bälten|Bælter|Vyöt|Ζώνες|Pásky|Övek|Колани|Opasky|Remeni|ベルト|벨트|Thắt lưng|เข็มขัด|Ikat pinggang
belts|Riemen|Curele|Bälten|Bælter|Vyöt|Ζώνες|Pásky|Övek|Колани|Opasky|Remeni|ベルト|벨트|Thắt lưng|เข็มขัด|Ikat pinggang
bese quality|Hoge kwaliteit|Calitate superioară|Hög kvalitet|Høj kvalitet|Korkea laatu|Υψηλή ποιότητα|Vysoká kvalita|Kiváló minőség|Високо качество|Vysoká kvalita|Visoka kvaliteta|高品質|고품질|Chất lượng cao|คุณภาพสูง|Kualitas tinggi
best quality|Hoge kwaliteit|Calitate superioară|Hög kvalitet|Høj kvalitet|Korkea laatu|Υψηλή ποιότητα|Vysoká kvalita|Kiváló minőség|Високо качество|Vysoká kvalita|Visoka kvaliteta|高品質|고품질|Chất lượng cao|คุณภาพสูง|Kualitas tinggi
black|Zwart|Negru|Svart|Sort|Musta|Μαύρο|Černá|Fekete|Черно|Čierna|Crna|ブラック|블랙|Đen|ดำ|Hitam
blue|Blauw|Albastru|Blå|Blå|Sininen|Μπλε|Modrá|Kék|Синьо|Modrá|Plava|ブルー|블루|Xanh dương|น้ำเงิน|Biru
bolso|Tassen|Genți|Väskor|Tasker|Laukut|Τσάντες|Tašky|Táskák|Чанти|Tašky|Torbe|バッグ|가방|Túi|กระเป๋า|Tas
bolsos|Tassen|Genți|Väskor|Tasker|Laukut|Τσάντες|Tašky|Táskák|Чанти|Tašky|Torbe|バッグ|가방|Túi|กระเป๋า|Tas
boot|Laarzen|Ghete|Stövlar|Støvler|Saappaat|Μπότες|Kozačky|Csizmák|Ботуши|Čižmy|Čizme|ブーツ|부츠|Bốt|รองเท้าบูท|Sepatu bot
boots|Laarzen|Ghete|Stövlar|Støvler|Saappaat|Μπότες|Kozačky|Csizmák|Ботуши|Čižmy|Čizme|ブーツ|부츠|Bốt|รองเท้าบูท|Sepatu bot
bracelet|Armbanden|Brățări|Armband|Armbånd|Rannekorut|Βραχιόλια|Náramky|Karkötők|Гривни|Náramky|Narukvice|ブレスレット|팔찌|Vòng tay|สร้อยข้อมือ|Gelang
bracelets|Armbanden|Brățări|Armband|Armbånd|Rannekorut|Βραχιόλια|Náramky|Karkötők|Гривни|Náramky|Narukvice|ブレスレット|팔찌|Vòng tay|สร้อยข้อมือ|Gelang
brazalete|Armbanden|Brățări|Armband|Armbånd|Rannekorut|Βραχιόλια|Náramky|Karkötők|Гривни|Náramky|Narukvice|ブレスレット|팔찌|Vòng tay|สร้อยข้อมือ|Gelang
brown|Bruin|Maro|Brun|Brun|Ruskea|Καφέ|Hnědá|Barna|Кафяво|Hnedá|Smeđa|ブラウン|브라운|Nâu|น้ำตาล|Cokelat
camisa|Overhemden|Cămăși|Skjortor|Skjorter|Paidat|Πουκάμισα|Košile|Ingek|Ризи|Košele|Košulje|シャツ|셔츠|Áo sơ mi|เสื้อเชิ้ต|Kemeja
camiseta|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
camisetas|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
cap|Pet|Șapcă|Keps|Kasket|Lippalakki|Καπέλο τζόκεϊ|Kšiltovka|Baseballsapka|Шапка с козирка|Šiltovka|Šilterica|キャップ|캡 모자|Mũ lưỡi trai|หมวกแก๊ป|Topi bisbol
caps|Pet|Șapcă|Keps|Kasket|Lippalakki|Καπέλο τζόκεϊ|Kšiltovka|Baseballsapka|Шапка с козирка|Šiltovka|Šilterica|キャップ|캡 모자|Mũ lưỡi trai|หมวกแก๊ป|Topi bisbol
card holder|Kaarthouder|Suport de carduri|Korthållare|Kortholder|Korttikotelo|Θήκη καρτών|Pouzdro na karty|Kártyatartó|Калъф за карти|Puzdro na karty|Etui za kartice|カードケース|카드 지갑|Ví đựng thẻ|กระเป๋าใส่บัตร|Tempat kartu
cartera|Portemonnees|Portofele|Plånböcker|Punge|Lompakot|Πορτοφόλια|Peněženky|Pénztárcák|Портфейли|Peňaženky|Novčanici|財布|지갑|Ví|กระเป๋าสตางค์|Dompet
casual pants|vrijetijdsbroek|pantaloni casual|fritidsbyxor|fritidsbukser|vapaa-ajan housut|καθημερινό παντελόνι|volnočasové kalhoty|szabadidőnadrág|ежедневен панталон|voľnočasové nohavice|ležerne hlače|カジュアルパンツ|캐주얼 바지|Quần thường ngày|กางเกงลำลอง|Celana kasual
cazadora|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|เสื้อแจ็กเก็ต|Jaket
cazadoras|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|เสื้อแจ็กเก็ต|Jaket
chaleco|gilet|vestă|väst|vest|liivi|γιλέκο|vesta|mellény|елек|vesta|prsluk|ベスト|조끼|Áo gile|เสื้อกั๊ก|Rompi
chaqueta|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|เสื้อแจ็กเก็ต|Jaket
cinturón|Riemen|Curele|Bälten|Bælter|Vyöt|Ζώνες|Pásky|Övek|Колани|Opasky|Remeni|ベルト|벨트|Thắt lưng|เข็มขัด|Ikat pinggang
coat|Mantels|Paltoane|Kappor|Frakker|Päällystakit|Παλτά|Kabáty|Kabátok|Палта|Kabáty|Kaputi|コート|코트|Áo măng tô|เสื้อโค้ท|Mantel
coats|Mantels|Paltoane|Kappor|Frakker|Päällystakit|Παλτά|Kabáty|Kabátok|Палта|Kabáty|Kaputi|コート|코트|Áo măng tô|เสื้อโค้ท|Mantel
color|Kleur|Culoare|Färg|Farve|Väri|Χρώμα|Barva|Szín|Цвят|Farba|Boja|色|색상|Màu|สี|Warna
color scheme|Kleurstelling|Combinație de culori|Färgkombination|Farvekombination|Väriyhdistelmä|Συνδυασμός χρωμάτων|Barevná kombinace|Színösszeállítás|Цветова комбинация|Farebná kombinácia|Kombinacija boja|配色|색상 조합|Phối màu|ชุดสี|Kombinasi warna
colores|kleuren|culori|färger|farver|väriä|χρώματα|barvy|szín|цвята|farby|boje|カラー|색상|Màu sắc|สี|Warna
colors|kleuren|culori|färger|farver|väriä|χρώματα|barvy|szín|цвята|farby|boje|カラー|색상|Màu sắc|สี|Warna
colour|Kleur|Culoare|Färg|Farve|Väri|Χρώμα|Barva|Szín|Цвят|Farba|Boja|色|색상|Màu|สี|Warna
colours||||||||||||カラー|색상|Màu sắc|สี|Warna
cotton|Katoen|Bumbac|Bomull|Bomuld|Puuvilla|Βαμβάκι|Bavlna|Pamut|Памук|Bavlna|Pamuk|コットン|면|Cotton|ผ้าฝ้าย|Katun
cotton fabric|Katoen|Bumbac|Bomull|Bomuld|Puuvilla|Βαμβάκι|Bavlna|Pamut|Памук|Bavlna|Pamuk|コットン|면|Cotton|ผ้าฝ้าย|Katun
crossbody bag|schoudertas|geantă de umăr|axelväska|skuldertaske|olkalaukku|τσάντα ώμου|taška přes rameno|válltáska|чанта за рамо|taška cez rameno|torba za rame|ショルダーバッグ|숄더백|Túi đeo vai|กระเป๋าสะพายไหล่|Tas bahu
dark gray|Donkergrijs|Gri închis|Mörkgrå|Mørkegrå|Tummanharmaa|Σκούρο γκρι|Tmavě šedá|Sötétszürke|Тъмносив|Tmavosivá|Tamnosiva|ダークグレー|진회색|Xám đậm|เทาเข้ม|Abu-abu tua
denim|Denim|Denim|Denim|Denim|Denim|Τζιν ύφασμα|Džínovina|Farmeranyag|Деним|Džínsovina|Traper|デニム|데님|Vải denim|ผ้ายีนส์|Denim
denim jacket|spijkerjack|geacă de blugi|jeansjacka|denimjakke|farkkutakki|τζιν μπουφάν|džínová bunda|farmerdzseki|дънково яке|rifľová bunda|traper jakna|デニムジャケット|데님 재킷|Áo khoác bò|เสื้อแจ็กเก็ตยีนส์|Jaket denim
doll|Speelgoed|Jucării|Leksaker|Legetøj|Lelut|Παιχνίδια|Hračky|Játékok|Играчки|Hračky|Igračke|おもちゃ|장난감|Đồ chơi|ของเล่น|Mainan
dolls|Speelgoed|Jucării|Leksaker|Legetøj|Lelut|Παιχνίδια|Hračky|Játékok|Играчки|Hračky|Igračke|おもちゃ|장난감|Đồ chơi|ของเล่น|Mainan
down coat|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
down jacket|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
down jackets|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
duffel bag|reistas|geantă de voiaj|sportbag|sportstaske|urheilukassi|σακβουαγιάζ|cestovní taška|utazótáska|пътна чанта|cestovná taška|putna torba|ボストンバッグ|더플백|Túi du lịch|กระเป๋าเดินทาง|Tas perjalanan
duffle bag|reistas|geantă de voiaj|sportbag|sportstaske|urheilukassi|σακβουαγιάζ|cestovní taška|utazótáska|пътна чанта|cestovná taška|putna torba|ボストンバッグ|더플백|Túi du lịch|กระเป๋าเดินทาง|Tas perjalanan
earring|Oorbellen|Cercei|Örhängen|Øreringe|Korvakorut|Σκουλαρίκια|Náušnice|Fülbevalók|Обеци|Náušnice|Naušnice|イヤリング|귀걸이|Khuyên tai|ต่างหู|Anting
earrings|Oorbellen|Cercei|Örhängen|Øreringe|Korvakorut|Σκουλαρίκια|Náušnice|Fülbevalók|Обеци|Náušnice|Naušnice|イヤリング|귀걸이|Khuyên tai|ต่างหู|Anting
electronics|Elektronica|Electronice|Elektronik|Elektronik|Elektroniikka|Ηλεκτρονικά|Elektronika|Elektronika|Електроника|Elektronika|Elektronika|電子機器|전자제품|Đồ điện tử|อุปกรณ์อิเล็กทรอนิกส์|Elektronik
estilos|varianten|variante|varianter|varianter|vaihtoehtoa|σχέδια|varianty|változat|варианта|varianty|varijante|種類|가지 스타일|kiểu|แบบ|varian
eyeglasses|Brillen|Ochelari|Glasögon|Briller|Silmälasit|Γυαλιά|Brýle|Szemüvegek|Очила|Okuliare|Naočale|眼鏡|안경|Kính|แว่นตา|Kacamata
fashionable and versatile|modieus en veelzijdig|modern și versatil|modern och mångsidig|moderne og alsidig|muodikas ja monikäyttöinen|μοντέρνο και ευέλικτο|módní a univerzální|divatos és sokoldalú|модерен и универсален|módny a všestranný|moderno i svestrano|おしゃれで合わせやすい|세련되고 활용도 높은|thời trang, dễ phối|ทันสมัยและเข้ากับหลายสไตล์|modis dan serbaguna
football jersey|Voetbalshirt|Tricou de fotbal|Fotbollströja|Fodboldtrøje|Jalkapallopaita|Φανέλα ποδοσφαίρου|Fotbalový dres|Futballmez|Футболна фланелка|Futbalový dres|Nogometni dres|サッカーユニフォーム|축구 유니폼|Áo bóng đá|เสื้อฟุตบอล|Jersey sepak bola
football jerseys|Voetbalshirt|Tricou de fotbal|Fotbollströja|Fodboldtrøje|Jalkapallopaita|Φανέλα ποδοσφαίρου|Fotbalový dres|Futballmez|Футболна фланелка|Futbalový dres|Nogometni dres|サッカーユニフォーム|축구 유니폼|Áo bóng đá|เสื้อฟุตบอล|Jersey sepak bola
for men and women|voor dames en heren|pentru femei și bărbați|för dam och herr|til kvinder og mænd|naisille ja miehille|για άνδρες και γυναίκες|pro muže a ženy|férfiaknak és nőknek|за мъже и жени|pre mužov a ženy|za muškarce i žene|男女兼用|남녀 공용|Dành cho nam và nữ|สำหรับผู้ชายและผู้หญิง|Untuk pria dan wanita
gift box|Geschenkdoos|Cutie cadou|Presentask|Gaveæske|Lahjarasia|Κουτί δώρου|Dárková krabička|Díszdoboz|Подаръчна кутия|Darčeková škatuľka|Darovna kutija|ギフトボックス|선물 상자|Hộp quà|กล่องของขวัญ|Kotak hadiah
glasses|Brillen|Ochelari|Glasögon|Briller|Silmälasit|Γυαλιά|Brýle|Szemüvegek|Очила|Okuliare|Naočale|眼鏡|안경|Kính|แว่นตา|Kacamata
gold|Goud|Auriu|Guld|Guld|Kulta|Χρυσό|Zlatá|Arany|Златист|Zlatá|Zlatna|ゴールド|골드|Vàng kim|ทอง|Emas
gorra|Pet|Șapcă|Keps|Kasket|Lippalakki|Καπέλο τζόκεϊ|Kšiltovka|Baseballsapka|Шапка с козирка|Šiltovka|Šilterica|キャップ|캡 모자|Mũ lưỡi trai|หมวกแก๊ป|Topi bisbol
gray|Grijs|Gri|Grå|Grå|Harmaa|Γκρι|Šedá|Szürke|Сиво|Sivá|Siva|グレー|그레이|Xám|เทา|Abu-abu
green|Groen|Verde|Grön|Grøn|Vihreä|Πράσινο|Zelená|Zöld|Зелено|Zelená|Zelena|グリーン|그린|Xanh lá|เขียว|Hijau
grey|Grijs|Gri|Grå|Grå|Harmaa|Γκρι|Šedá|Szürke|Сиво|Sivá|Siva|グレー|그레이|Xám|เทา|Abu-abu
hat|Hoofddeksels|Pălării și șepci|Huvudbonader|Hovedbeklædning|Päähineet|Καπέλα|Pokrývky hlavy|Fejfedők|Шапки|Pokrývky hlavy|Pokrivala za glavu|帽子|모자|Mũ|หมวก|Topi
hats|Hoofddeksels|Pălării și șepci|Huvudbonader|Hovedbeklædning|Päähineet|Καπέλα|Pokrývky hlavy|Fejfedők|Шапки|Pokrývky hlavy|Pokrivala za glavu|帽子|모자|Mũ|หมวก|Topi
head wear|Hoofddeksels|Articole pentru cap|Huvudbonader|Hovedbeklædning|Päähineet|Καπέλα και σκούφοι|Pokrývky hlavy|Fejfedők|Шапки|Pokrývky hlavy|Pokrivala za glavu|帽子|모자|Mũ|หมวก|Penutup kepala
headwear|Hoofddeksels|Articole pentru cap|Huvudbonader|Hovedbeklædning|Päähineet|Καπέλα και σκούφοι|Pokrývky hlavy|Fejfedők|Шапки|Pokrývky hlavy|Pokrivala za glavu|帽子|모자|Mũ|หมวก|Penutup kepala
high quality|Hoge kwaliteit|Calitate superioară|Hög kvalitet|Høj kvalitet|Korkea laatu|Υψηλή ποιότητα|Vysoká kvalita|Kiváló minőség|Високо качество|Vysoká kvalita|Visoka kvaliteta|高品質|고품질|Chất lượng cao|คุณภาพสูง|Kualitas tinggi
high-quality jacket|hoogwaardig jack|geacă de calitate|jacka av hög kvalitet|jakke af høj kvalitet|laadukas takki|μπουφάν υψηλής ποιότητας|kvalitní bunda|minőségi dzseki|висококачествено яке|kvalitná bunda|kvalitetna jakna|上質なジャケット|고급 재킷|Áo khoác chất lượng cao|เสื้อแจ็กเก็ตคุณภาพสูง|Jaket berkualitas tinggi
hooded jacket|Jas met capuchon|Geacă cu glugă|Huvjacka|Jakke med hætte|Hupullinen takki|Μπουφάν με κουκούλα|Bunda s kapucí|Kapucnis dzseki|Яке с качулка|Bunda s kapucňou|Jakna s kapuljačom|フード付きジャケット|후드 재킷|Áo khoác có mũ|เสื้อแจ็กเก็ตมีฮู้ด|Jaket bertudung
hooded sweatshirt|Hoodies|Hanorace cu glugă|Huvtröjor|Hættetrøjer|Hupparit|Φούτερ με κουκούλα|Mikiny s kapucí|Kapucnis pulóverek|Суитшърти с качулка|Mikiny s kapucňou|Majice s kapuljačom|パーカー|후드티|Áo hoodie|เสื้อฮู้ด|Hoodie
hoodi|Hoodies|Hanorace cu glugă|Huvtröjor|Hættetrøjer|Hupparit|Φούτερ με κουκούλα|Mikiny s kapucí|Kapucnis pulóverek|Суитшърти с качулка|Mikiny s kapucňou|Majice s kapuljačom|パーカー|후드티|Áo hoodie|เสื้อฮู้ด|Hoodie
hoodie|Hoodies|Hanorace cu glugă|Huvtröjor|Hættetrøjer|Hupparit|Φούτερ με κουκούλα|Mikiny s kapucí|Kapucnis pulóverek|Суитшърти с качулка|Mikiny s kapucňou|Majice s kapuljačom|パーカー|후드티|Áo hoodie|เสื้อฮู้ด|Hoodie
hoodies|Hoodies|Hanorace cu glugă|Huvtröjor|Hættetrøjer|Hupparit|Φούτερ με κουκούλα|Mikiny s kapucí|Kapucnis pulóverek|Суитшърти с качулка|Mikiny s kapucňou|Majice s kapuljačom|パーカー|후드티|Áo hoodie|เสื้อฮู้ด|Hoodie
hoodies/sweaters|Hoodies & truien|Pulovere|Hoodies och tröjor|Hætteglas og sweatere|Puvut ja puserot|Ακούσια και πουλόβερ|Svetry a svetry|Takaró és pulóver|Hoodia и пуловери|Mikiny a svetre|Hoodia i džemperi|パーカー・セーター|후드티·스웨터|Áo hoodie và áo len|เสื้อฮู้ดและเสื้อไหมพรม|Hoodie dan sweter
jacket|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|เสื้อแจ็กเก็ต|Jaket
jackets|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|แจ็กเก็ต|Jaket
jeans|Jeans|Blugi|Jeans|Jeans|Farkut|Τζιν|Džíny|Farmerek|Дънки|Džínsy|Traperice|ジーンズ|청바지|Quần jean|กางเกงยีนส์|Jeans
jersey|Sportshirts|Tricouri sportive|Sporttröjor|Sportstrøjer|Pelipaidat|Αθλητικές φανέλες|Dresy|Mezek|Спортни фланелки|Dresy|Dresovi|ユニフォーム|스포츠 유니폼|Áo đấu|เสื้อกีฬา|Jersey
jerseys|Sportshirts|Tricouri sportive|Sporttröjor|Sportstrøjer|Pelipaidat|Αθλητικές φανέλες|Dresy|Mezek|Спортни фланелки|Dresy|Dresovi|ユニフォーム|스포츠 유니폼|Áo đấu|เสื้อกีฬา|Jersey
jewellery|Sieraden|Bijuterii|Smycken|Smykker|Korut|Κοσμήματα|Šperky|Ékszerek|Бижута|Šperky|Nakit|ジュエリー|주얼리|Trang sức|เครื่องประดับอัญมณี|Perhiasan
jewelry|Sieraden|Bijuterii|Smycken|Smykker|Korut|Κοσμήματα|Šperky|Ékszerek|Бижута|Šperky|Nakit|ジュエリー|주얼리|Trang sức|เครื่องประดับอัญมณี|Perhiasan
joggers|Joggingbroek|Pantaloni de trening|Joggingbyxor|Joggingbukser|Collegehousut|Παντελόνι φόρμας|Tepláky|Melegítőnadrág|Спортно долнище|Tepláky|Donji dio trenirke|ジョガーパンツ|조거 팬츠|Quần thể thao|กางเกงวอร์ม|Celana joger
khaki|Kaki|Kaki|Khaki|Khaki|Khaki|Χακί|Khaki|Khaki|Каки|Khaki|Kaki|カーキ|카키|Kaki|กากี|Khaki
knit|Gebreid|Tricotat|Stickad|Strikket|Neulottu|Πλεκτό|Pletené|Kötött|Плетено|Pletené|Pleteno|ニット|니트|Dệt kim|ผ้าถัก|Rajutan
knitted|Gebreid|Tricotat|Stickad|Strikket|Neulottu|Πλεκτό|Pletené|Kötött|Плетено|Pletené|Pleteno|ニット|니트|Dệt kim|ผ้าถัก|Rajutan
knitted hat|gebreide muts|căciulă|mössa|strikhue|pipo|σκούφος|pletená čepice|kötött sapka|плетена шапка|pletená čiapka|pletena kapa|ニット帽|비니|Mũ len|หมวกไหมพรม|Kupluk
leather|Leer|Piele|Läder|Læder|Nahka|Δέρμα|Kůže|Bőr|Кожа|Koža|Koža|レザー|가죽|Da|หนัง|Kulit
leather wallet|leren portemonnee|portofel din piele|läderplånbok|læderpung|nahkalompakko|δερμάτινο πορτοφόλι|kožená peněženka|bőr pénztárca|кожен портфейл|kožená peňaženka|kožni novčanik|革財布|가죽 지갑|Ví da|กระเป๋าสตางค์หนัง|Dompet kulit
light gray|Lichtgrijs|Gri deschis|Ljusgrå|Lysegrå|Vaaleanharmaa|Ανοιχτό γκρι|Světle šedá|Világosszürke|Светлосив|Svetlosivá|Svijetlosiva|ライトグレー|연회색|Xám nhạt|เทาอ่อน|Abu-abu muda
long sleeves|lange mouwen|cu mâneci lungi|långa ärmar|lange ærmer|pitkät hihat|μακριά μανίκια|dlouhé rukávy|hosszú ujjú|с дълги ръкави|dlhé rukávy|dugi rukavi|長袖|긴소매|tay dài|แขนยาว|lengan panjang
men|Heren|Bărbați|Herr|Herre|Miesten|Ανδρικό|Pánské|Férfi|Мъжки|Pánske|Muški|メンズ|남성용|Nam|ผู้ชาย|Pria
men's|Heren|Bărbați|Herr|Herre|Miesten|Ανδρικό|Pánské|Férfi|Мъжки|Pánske|Muški|メンズ|남성용|Nam|ผู้ชาย|Pria
men’s|Heren|Bărbați|Herr|Herre|Miesten|Ανδρικό|Pánské|Férfi|Мъжки|Pánske|Muški|メンズ|남성용|Nam|ผู้ชาย|Pria
messenger bag|schoudertas|geantă de umăr|axelväska|skuldertaske|olkalaukku|τσάντα ώμου|taška přes rameno|válltáska|чанта за рамо|taška cez rameno|torba za rame|ショルダーバッグ|숄더백|Túi đeo vai|กระเป๋าสะพายไหล่|Tas bahu
models|modellen|modele|modeller|modeller|mallia|μοντέλα|modely|modell|модела|modely|modela|モデル|모델|mẫu|รุ่น|model
navy|Marineblauw|Bleumarin|Marinblå|Marineblå|Laivastonsininen|Μπλε ναυτικό|Námořnická modrá|Tengerészkék|Тъмносин|Námornícka modrá|Tamnoplava|ネイビー|네이비|Xanh hải quân|กรมท่า|Biru dongker
necklace|Kettingen|Coliere|Halsband|Halskæder|Kaulakorut|Κολιέ|Náhrdelníky|Nyakláncok|Колиета|Náhrdelníky|Ogrlice|ネックレス|목걸이|Dây chuyền|สร้อยคอ|Kalung
necklaces|Kettingen|Coliere|Halsband|Halskæder|Kaulakorut|Κολιέ|Náhrdelníky|Nyakláncok|Колиета|Náhrdelníky|Ogrlice|ネックレス|목걸이|Dây chuyền|สร้อยคอ|Kalung
one size|Eén maat|Mărime universală|En storlek|Én størrelse|Yksi koko|Ένα μέγεθος|Univerzální velikost|Egyméretes|Универсален размер|Univerzálna veľkosť|Univerzalna veličina|フリーサイズ|단일 사이즈|Một cỡ|ขนาดเดียว|Satu ukuran
orange|Oranje|Portocaliu|Orange|Orange|Oranssi|Πορτοκαλί|Oranžová|Narancssárga|Оранжево|Oranžová|Narančasta|オレンジ|오렌지|Cam|ส้ม|Oranye
original gift box (quality guaranteed, no returns or exchanges)|Originele geschenkdoos (kwaliteit gegarandeerd, geen retour of omruiling)|Cutie cadou originală (calitate garantată, fără retur sau schimb)|Originalpresentask (garanterad kvalitet, ingen retur eller bytesrätt)|Original gaveæske (garanteret kvalitet, ingen returnering eller ombytning)|Alkuperäinen lahjarasia (laatutakuu, ei palautus- eikä vaihto-oikeutta)|Αυθεντικό κουτί δώρου (εγγυημένη ποιότητα, χωρίς επιστροφές ή αλλαγές)|Originální dárková krabička (zaručená kvalita, bez možnosti vrácení či výměny)|Eredeti díszdoboz (garantált minőség, visszaküldés és csere nélkül)|Оригинална подаръчна кутия (гарантирано качество, без връщане или замяна)|Originálna darčeková škatuľka (zaručená kvalita, bez možnosti vrátenia alebo výmeny)|Izvorna darovna kutija (zajamčena kvaliteta, bez povrata ili zamjene)|純正ギフトボックス（品質保証、返品・交換不可）|정품 선물 상자 (품질 보증, 반품 및 교환 불가)|Hộp quà nguyên bản (bảo đảm chất lượng, không đổi trả)|กล่องของขวัญแท้ (รับประกันคุณภาพ ไม่รับคืนหรือเปลี่ยน)|Kotak hadiah asli (kualitas terjamin, tidak dapat dikembalikan atau ditukar)
other stuff|Overige|Altele|Övrigt|Andet|Muut|Άλλα|Ostatní|Egyéb|Други|Ostatné|Ostalo|その他|기타|Khác|อื่น ๆ|Lainnya
oversized|ruime pasvorm|croială largă|rymlig passform|løs pasform|väljä malli|φαρδιά γραμμή|volný střih|bő szabás|свободна кройка|voľný strih|široki kroj|ゆったりしたシルエット|오버핏|dáng rộng|ทรงหลวม|potongan longgar
pantalones|Broeken|Pantaloni|Byxor|Bukser|Housut|Παντελόνια|Kalhoty|Nadrágok|Панталони|Nohavice|Hlače|パンツ|바지|Quần dài|กางเกงขายาว|Celana panjang
pants|Broeken|Pantaloni|Byxor|Bukser|Housut|Παντελόνια|Kalhoty|Nadrágok|Панталони|Nohavice|Hlače|パンツ|바지|Quần dài|กางเกงขายาว|Celana panjang
pants/shorts|Broeken / Shorts|Pantaloni / Pantaloni scurți|Byxor / Shorts|Bukser / Shorts|Housut / Shortsit|Παντελόνια / Σορτς|Kalhoty / Šortky|Nadrágok / Rövidnadrágok|Панталони / Къси панталони|Nohavice / Šortky|Hlače / Kratke hlače|パンツ / ショートパンツ|바지 / 반바지|Quần dài / Quần short|กางเกงขายาว / กางเกงขาสั้น|Celana panjang / Celana pendek
perfume|Parfum|Parfumuri|Parfym|Parfume|Hajuvedet|Αρώματα|Parfémy|Parfümök|Парфюми|Parfumy|Parfemi|香水|향수|Nước hoa|น้ำหอม|Parfum
perfumes|Parfum|Parfumuri|Parfym|Parfume|Hajuvedet|Αρώματα|Parfémy|Parfümök|Парфюми|Parfumy|Parfemi|香水|향수|Nước hoa|น้ำหอม|Parfum
phone case|Telefoonhoesje|Husă de telefon|Mobilskal|Mobilcover|Puhelinkuori|Θήκη κινητού|Kryt na telefon|Telefontok|Калъф за телефон|Kryt na telefón|Maska za mobitel|スマホケース|휴대폰 케이스|Ốp điện thoại|เคสโทรศัพท์|Casing ponsel
pink|Roze|Roz|Rosa|Lyserød|Vaaleanpunainen|Ροζ|Růžová|Rózsaszín|Розово|Ružová|Ružičasta|ピンク|핑크|Hồng|ชมพู|Merah muda
plaid jacket for men|geruit herenjack|geacă în carouri pentru bărbați|rutig herrjacka|ternet herrejakke|miesten ruututakki|ανδρικό καρό μπουφάν|pánská kostkovaná bunda|férfi kockás dzseki|мъжко карирано яке|pánska károvaná bunda|muška karirana jakna|メンズチェック柄ジャケット|남성용 체크 재킷|Áo khoác kẻ ô nam|เสื้อแจ็กเก็ตลายสก๊อตผู้ชาย|Jaket kotak-kotak pria
polo|poloshirt|tricou polo|pikétröja|polotrøje|poolopaita|μπλούζα πόλο|polokošile|galléros póló|поло тениска|polokošeľa|polo majica|ポロシャツ|폴로 셔츠|Áo polo|เสื้อโปโล|Kaus polo
polo shirt|poloshirt|tricou polo|pikétröja|polotrøje|poolopaita|μπλούζα πόλο|polokošile|galléros póló|поло тениска|polokošeľa|polo majica|ポロシャツ|폴로 셔츠|Áo polo|เสื้อโปโล|Kaus polo
polo shirts|poloshirt|tricou polo|pikétröja|polotrøje|poolopaita|μπλούζα πόλο|polokošile|galléros póló|поло тениска|polokošeľa|polo majica|ポロシャツ|폴로 셔츠|Áo polo|เสื้อโปโล|Kaus polo
print|Bedrukt|Imprimat|Med tryck|Med tryk|Painokuvioitu|Με στάμπα|S potiskem|Nyomott mintás|С принт|S potlačou|S tiskom|プリント|프린트|In họa tiết|ลายพิมพ์|Motif cetak
printed|Bedrukt|Imprimat|Med tryck|Med tryk|Painokuvioitu|Με στάμπα|S potiskem|Nyomott mintás|С принт|S potlačou|S tiskom|プリント|프린트|In họa tiết|ลายพิมพ์|Motif cetak
puffer|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
puffer jacket|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
puffers|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
pullover|Truien|Pulovere|Tröjor|Sweatre|Neuleet|Πουλόβερ|Svetry|Kötött pulóverek|Пуловери|Svetre|Džemperi|セーター|스웨터|Áo len|เสื้อไหมพรม|Sweter
purple|Paars|Mov|Lila|Lilla|Violetti|Μωβ|Fialová|Lila|Лилаво|Fialová|Ljubičasta|パープル|퍼플|Tím|ม่วง|Ungu
quilted jacket|Gewatteerde jas|Geacă matlasată|Quiltad jacka|Quiltet jakke|Tikkitakki|Καπιτονέ μπουφάν|Prošívaná bunda|Steppelt dzseki|Капитонирано яке|Prešívaná bunda|Prošivena jakna|キルティングジャケット|퀼팅 재킷|Áo khoác chần bông|เสื้อแจ็กเก็ตบุนวม|Jaket berlapis
red|Rood|Roșu|Röd|Rød|Punainen|Κόκκινο|Červená|Piros|Червено|Červená|Crvena|レッド|레드|Đỏ|แดง|Merah
reloj|Horloges|Ceasuri|Klockor|Ure|Kellot|Ρολόγια|Hodinky|Órák|Часовници|Hodinky|Satovi|腕時計|시계|Đồng hồ|นาฬิกา|Jam tangan
ring|Ringen|Inele|Ringar|Ringe|Sormukset|Δαχτυλίδια|Prsteny|Gyűrűk|Пръстени|Prstene|Prstenje|指輪|반지|Nhẫn|แหวน|Cincin
rings|Ringen|Inele|Ringar|Ringe|Sormukset|Δαχτυλίδια|Prsteny|Gyűrűk|Пръстени|Prstene|Prstenje|指輪|반지|Nhẫn|แหวน|Cincin
running shoes|hardloopschoenen|pantofi de alergare|löparskor|løbesko|juoksukengät|παπούτσια για τρέξιμο|běžecké boty|futócipő|обувки за бягане|bežecké topánky|tenisice za trčanje|ランニングシューズ|러닝화|Giày chạy bộ|รองเท้าวิ่ง|Sepatu lari
sandal|Sandalen|Sandale|Sandaler|Sandaler|Sandaalit|Σανδάλια|Sandály|Szandálok|Сандали|Sandále|Sandale|サンダル|샌들|Xăng đan|รองเท้ารัดส้น|Sandal
sandals|Sandalen|Sandale|Sandaler|Sandaler|Sandaalit|Σανδάλια|Sandály|Szandálok|Сандали|Sandále|Sandale|サンダル|샌들|Xăng đan|รองเท้ารัดส้น|Sandal
scarf|Sjaals|Eșarfe|Halsdukar|Halstørklæder|Huivit|Κασκόλ|Šály|Sálak|Шалове|Šály|Šalovi|マフラー|목도리|Khăn quàng|ผ้าพันคอ|Syal
scarves|Sjaals|Eșarfe|Halsdukar|Halstørklæder|Huivit|Κασκόλ|Šály|Sálak|Шалове|Šály|Šalovi|マフラー|목도리|Khăn quàng|ผ้าพันคอ|Syal
set|Set|Set|Set|Sæt|Setti|Σετ|Souprava|Szett|Комплект|Súprava|Komplet|セット|세트|Bộ|ชุด|Setelan
sets|Set|Set|Set|Sæt|Setti|Σετ|Souprava|Szett|Комплект|Súprava|Komplet|セット|세트|Bộ|ชุด|Setelan
shirt|Overhemden|Cămăși|Skjortor|Skjorter|Paidat|Πουκάμισα|Košile|Ingek|Ризи|Košele|Košulje|シャツ|셔츠|Áo sơ mi|เสื้อเชิ้ต|Kemeja
shirts|Overhemden|Cămăși|Skjortor|Skjorter|Paidat|Πουκάμισα|Košile|Ingek|Ризи|Košele|Košulje|シャツ|셔츠|Áo sơ mi|เสื้อเชิ้ต|Kemeja
shoe|Schoenen|Încălțăminte|Skor|Sko|Kengät|Παπούτσια|Obuv|Cipők|Обувки|Obuv|Obuća|靴|신발|Giày dép|รองเท้า|Sepatu
shoes|Schoenen|Încălțăminte|Skor|Sko|Kengät|Παπούτσια|Obuv|Cipők|Обувки|Obuv|Obuća|靴|신발|Giày dép|รองเท้า|Sepatu
shoes sneakers|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
short|Shorts|Pantaloni scurți|Shorts|Shorts|Shortsit|Σορτς|Šortky|Rövidnadrágok|Къси панталони|Šortky|Kratke hlače|||||
short set|Sets met shorts|Seturi cu pantaloni scurți|Set med shorts|Sæt med shorts|Shortsiasut|Σετ με σορτς|Soupravy se šortkami|Rövidnadrágos szettek|Комплекти с къси панталони|Súpravy so šortkami|Kompleti s kratkim hlačama|ショートパンツのセット|반바지 세트|Bộ đồ quần short|ชุดกางเกงขาสั้น|Setelan celana pendek
short sets|Sets met shorts|Seturi cu pantaloni scurți|Set med shorts|Sæt med shorts|Shortsiasut|Σετ με σορτς|Soupravy se šortkami|Rövidnadrágos szettek|Комплекти с къси панталони|Súpravy so šortkami|Kompleti s kratkim hlačama|ショートパンツのセット|반바지 세트|Bộ đồ quần short|ชุดกางเกงขาสั้น|Setelan celana pendek
short sleeves|korte mouwen|cu mâneci scurte|korta ärmar|korte ærmer|lyhyet hihat|κοντά μανίκια|krátké rukávy|rövid ujjú|с къси ръкави|krátke rukávy|kratki rukavi|半袖|반소매|tay ngắn|แขนสั้น|lengan pendek
shorts|Shorts|Pantaloni scurți|Shorts|Shorts|Shortsit|Σορτς|Šortky|Rövidnadrágok|Къси панталони|Šortky|Kratke hlače|ショートパンツ|반바지|Quần đùi|กางเกงขาสั้น|Celana pendek
shoulder bag|schoudertas|geantă de umăr|axelväska|skuldertaske|olkalaukku|τσάντα ώμου|taška přes rameno|válltáska|чанта за рамо|taška cez rameno|torba za rame|ショルダーバッグ|숄더백|Túi đeo vai|กระเป๋าสะพายไหล่|Tas bahu
silver|Zilver|Argintiu|Silver|Sølv|Hopea|Ασημί|Stříbrná|Ezüst|Сребрист|Strieborná|Srebrna|シルバー|실버|Bạc|เงิน|Perak
size|Maat|Mărime|Storlek|Størrelse|Koko|Μέγεθος|Velikost|Méret|Размер|Veľkosť|Veličina|サイズ|사이즈|Kích cỡ|ขนาด|Ukuran
sleeves|mouwen|mâneci|ärmar|ærmer|hihat|μανίκια|rukávy|ujjak|ръкави|rukávy|rukavi|袖|소매|tay áo|แขนเสื้อ|lengan
slide|Slippers|Papuci|Tofflor|Hjemmesko|Tohvelit|Παντόφλες|Pantofle|Papucsok|Чехли|Papuče|Papuče|スリッパ|슬리퍼|Dép|รองเท้าแตะ|Sandal rumah
slides|Slippers|Papuci|Tofflor|Hjemmesko|Tohvelit|Παντόφλες|Pantofle|Papucsok|Чехли|Papuče|Papuče|スリッパ|슬리퍼|Dép|รองเท้าแตะ|Sandal rumah
slim fit|Aansluitend model|Croi cambrat|Smal passform|Smal pasform|Kapea malli|Στενή γραμμή|Přiléhavý střih|Karcsúsított|Вталена кройка|Priliehavý strih|Uski kroj|スリムフィット|슬림핏|Dáng ôm|ทรงเข้ารูป|Potongan ramping
slipper|Slippers|Papuci|Tofflor|Hjemmesko|Tohvelit|Παντόφλες|Pantofle|Papucsok|Чехли|Papuče|Papuče|スリッパ|슬리퍼|Dép|รองเท้าแตะ|Sandal rumah
slippers|Slippers|Papuci|Tofflor|Hjemmesko|Tohvelit|Παντόφλες|Pantofle|Papucsok|Чехли|Papuče|Papuče|スリッパ|슬리퍼|Dép|รองเท้าแตะ|Sandal rumah
sneaker|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
sneaker shoes|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
sneakers|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
snrakersa|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
soccer jersey|Voetbalshirt|Tricou de fotbal|Fotbollströja|Fodboldtrøje|Jalkapallopaita|Φανέλα ποδοσφαίρου|Fotbalový dres|Futballmez|Футболна фланелка|Futbalový dres|Nogometni dres|サッカーユニフォーム|축구 유니폼|Áo bóng đá|เสื้อฟุตบอล|Jersey sepak bola
sock|Sokken|Șosete|Strumpor|Strømper|Sukat|Κάλτσες|Ponožky|Zoknik|Чорапи|Ponožky|Čarape|靴下|양말|Tất|ถุงเท้า|Kaus kaki
socks|Sokken|Șosete|Strumpor|Strømper|Sukat|Κάλτσες|Ponožky|Zoknik|Чорапи|Ponožky|Čarape|靴下|양말|Tất|ถุงเท้า|Kaus kaki
standard gift box|Standaardgeschenkdoos|Cutie cadou standard|Standardpresentask|Standardgaveæske|Tavallinen lahjarasia|Τυπικό κουτί δώρου|Standardní dárková krabička|Normál díszdoboz|Стандартна подаръчна кутия|Štandardná darčeková škatuľka|Standardna darovna kutija|標準ギフトボックス|기본 선물 상자|Hộp quà tiêu chuẩn|กล่องของขวัญมาตรฐาน|Kotak hadiah standar
standard sizing|Standaardmaatvoering|Mărimi standard|Standardstorlekar|Standardstørrelser|Vakiomitoitus|Τυπικά μεγέθη|Standardní velikosti|Szabványos méretezés|Стандартни размери|Štandardné veľkosti|Standardne veličine|標準サイズ|표준 사이즈|Kích cỡ tiêu chuẩn|ขนาดมาตรฐาน|Ukuran standar
style|Variant|Variantă|Variant|Variant|Malli|Σχέδιο|Varianta|Változat|Вариант|Variant|Varijanta|スタイル|스타일|Kiểu|แบบ|Varian
styles|varianten|variante|varianter|varianter|vaihtoehtoa|σχέδια|varianty|változat|варианта|varianty|varijante|種類|가지 스타일|kiểu|แบบ|varian
styles available|Variant|Variantă|Variant|Variant|Malli|Σχέδιο|Varianta|Változat|Вариант|Variant|Varijanta|スタイル|스타일|Kiểu|แบบ|Varian
stylish and warm outerwear|stijlvolle en warme bovenkleding|îmbrăcăminte elegantă și călduroasă|snygga och varma ytterkläder|stilfuldt og varmt overtøj|tyylikäs ja lämmin ulkovaate|κομψό και ζεστό πανωφόρι|stylové a teplé svrchní oblečení|stílusos és meleg felsőruházat|стилна и топла връхна дреха|štýlové a teplé vrchné oblečenie|moderna i topla gornja odjeća|暖かくおしゃれなアウター|따뜻하고 세련된 아우터|Áo khoác ấm và thời trang|เสื้อคลุมกันหนาวมีสไตล์|Pakaian luar hangat dan bergaya
sudadera|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
sudaderas|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
suit|Set|Set|Set|Sæt|Setti|Σετ|Souprava|Szett|Комплект|Súprava|Komplet|セット|세트|Bộ|ชุด|Setelan
suits|Set|Set|Set|Sæt|Setti|Σετ|Souprava|Szett|Комплект|Súprava|Komplet|セット|세트|Bộ|ชุด|Setelan
sunglass|Zonnebril|Ochelari de soare|Solglasögon|Solbriller|Aurinkolasit|Γυαλιά ηλίου|Sluneční brýle|Napszemüveg|Слънчеви очила|Slnečné okuliare|Sunčane naočale|サングラス|선글라스|Kính râm|แว่นกันแดด|Kacamata hitam
sunglasses|Zonnebril|Ochelari de soare|Solglasögon|Solbriller|Aurinkolasit|Γυαλιά ηλίου|Sluneční brýle|Napszemüveg|Слънчеви очила|Slnečné okuliare|Sunčane naočale|サングラス|선글라스|Kính râm|แว่นกันแดด|Kacamata hitam
sweater|Truien|Pulovere|Tröjor|Sweatre|Neuleet|Πουλόβερ|Svetry|Kötött pulóverek|Пуловери|Svetre|Džemperi|セーター|스웨터|Áo len|เสื้อไหมพรม|Sweter
sweaters|Truien|Pulovere|Tröjor|Sweatre|Neuleet|Πουλόβερ|Svetry|Kötött pulóverek|Пуловери|Svetre|Džemperi|セーター|스웨터|Áo len|เสื้อไหมพรม|Sweter
sweatpants|Joggingbroek|Pantaloni de trening|Joggingbyxor|Joggingbukser|Collegehousut|Παντελόνι φόρμας|Tepláky|Melegítőnadrág|Спортно долнище|Tepláky|Donji dio trenirke|ジョガーパンツ|조거 팬츠|Quần thể thao|กางเกงวอร์ม|Celana joger
sweatshirt|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
sweatshirts|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
sweatsirt|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
t shirt|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t shirts|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t-shir|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t-shirt|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t-shirts|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t-sirt|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
tee|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
tees|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
toy|Speelgoed|Jucării|Leksaker|Legetøj|Lelut|Παιχνίδια|Hračky|Játékok|Играчки|Hračky|Igračke|おもちゃ|장난감|Đồ chơi|ของเล่น|Mainan
toys|Speelgoed|Jucării|Leksaker|Legetøj|Lelut|Παιχνίδια|Hračky|Játékok|Играчки|Hračky|Igračke|おもちゃ|장난감|Đồ chơi|ของเล่น|Mainan
trainer|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
trainers|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
trousers|Broeken|Pantaloni|Byxor|Bukser|Housut|Παντελόνια|Kalhoty|Nadrágok|Панталони|Nohavice|Hlače|パンツ|바지|Quần dài|กางเกงขายาว|Celana panjang
tshirt|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
tshirts|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
underpants|Ondergoed|Lenjerie|Underkläder|Undertøj|Alusvaatteet|Εσώρουχα|Spodní prádlo|Fehérnemű|Бельо|Spodná bielizeň|Donje rublje|下着|속옷|Đồ lót|ชุดชั้นใน|Pakaian dalam
underwear|Ondergoed|Lenjerie|Underkläder|Undertøj|Alusvaatteet|Εσώρουχα|Spodní prádlo|Fehérnemű|Бельо|Spodná bielizeň|Donje rublje|下着|속옷|Đồ lót|ชุดชั้นใน|Pakaian dalam
various top brands|diverse topmerken|diverse mărci de top|flera ledande märken|forskellige førende mærker|eri huippumerkkejä|διάφορες κορυφαίες μάρκες|různé přední značky|különböző élvonalbeli márkák|различни водещи марки|rôzne popredné značky|razne vodeće marke|人気ブランド各種|다양한 인기 브랜드|nhiều thương hiệu hàng đầu|หลากหลายแบรนด์ชั้นนำ|beragam merek terkemuka
vest|gilet|vestă|väst|vest|liivi|γιλέκο|vesta|mellény|елек|vesta|prsluk|ベスト|조끼|Áo gile|เสื้อกั๊ก|Rompi
vests|gilet|vestă|väst|vest|liivi|γιλέκο|vesta|mellény|елек|vesta|prsluk|ベスト|조끼|Áo gile|เสื้อกั๊ก|Rompi
walle|Portemonnees|Portofele|Plånböcker|Punge|Lompakot|Πορτοφόλια|Peněženky|Pénztárcák|Портфейли|Peňaženky|Novčanici|財布|지갑|Ví|กระเป๋าสตางค์|Dompet
wallet|Portemonnees|Portofele|Plånböcker|Punge|Lompakot|Πορτοφόλια|Peněženky|Pénztárcák|Портфейли|Peňaženky|Novčanici|財布|지갑|Ví|กระเป๋าสตางค์|Dompet
wallets|Portemonnees|Portofele|Plånböcker|Punge|Lompakot|Πορτοφόλια|Peněženky|Pénztárcák|Портфейли|Peňaženky|Novčanici|財布|지갑|Ví|กระเป๋าสตางค์|Dompet
washed|gewassen|prespălat|tvättad|vasket|pesty|πλυμένο|opraný vzhled|mosott|с изпран ефект|opraný vzhľad|isprano|ウォッシュ加工|워싱 가공|xử lý giặt|ผ่านการฟอก|efek pudar
watch|Horloges|Ceasuri|Klockor|Ure|Kellot|Ρολόγια|Hodinky|Órák|Часовници|Hodinky|Satovi|腕時計|시계|Đồng hồ|นาฬิกา|Jam tangan
watches|Horloges|Ceasuri|Klockor|Ure|Kellot|Ρολόγια|Hodinky|Órák|Часовници|Hodinky|Satovi|腕時計|시계|Đồng hồ|นาฬิกา|Jam tangan
waterproof automatic ring watch|waterbestendig automatisch ringhorloge|ceas-inel automat rezistent la apă|vattentålig automatisk ringklocka|vandtæt automatisk ringur|vedenkestävä automaattinen sormuskello|αδιάβροχο αυτόματο ρολόι δαχτυλίδι|vodotěsné automatické prstýnkové hodinky|vízálló automata gyűrűóra|водоустойчив автоматичен часовник пръстен|vodotesné automatické prsteňové hodinky|vodootporni automatski sat u obliku prstena|防水自動巻きリングウォッチ|방수 자동 반지 시계|đồng hồ nhẫn tự động chống nước|นาฬิกาแหวนอัตโนมัติกันน้ำ|jam cincin otomatis tahan air
white|Wit|Alb|Vit|Hvid|Valkoinen|Λευκό|Bílá|Fehér|Бяло|Biela|Bijela|ホワイト|화이트|Trắng|ขาว|Putih
wind breaker|Windjack|Geacă de vânt|Vindjacka|Vindjakke|Tuulitakki|Αντιανεμικό|Větrovka|Széldzseki|Ветровка|Vetrovka|Vjetrovka|ウインドブレーカー|바람막이|Áo khoác gió|เสื้อกันลม|Jaket angin
windbreaker|Windjack|Geacă de vânt|Vindjacka|Vindjakke|Tuulitakki|Αντιανεμικό|Větrovka|Széldzseki|Ветровка|Vetrovka|Vjetrovka|ウインドブレーカー|바람막이|Áo khoác gió|เสื้อกันลม|Jaket angin
windbreakers|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|||||
without a gift box|Zonder geschenkdoos|Fără cutie cadou|Utan presentask|Uden gaveæske|Ilman lahjarasiaa|Χωρίς κουτί δώρου|Bez dárkové krabičky|Díszdoboz nélkül|Без подаръчна кутия|Bez darčekovej škatuľky|Bez darovne kutije|ギフトボックスなし|선물 상자 없음|Không kèm hộp quà|ไม่มีกล่องของขวัญ|Tanpa kotak hadiah
women|Dames|Femei|Dam|Dame|Naisten|Γυναικείο|Dámské|Női|Дамски|Dámske|Ženski|レディース|여성용|Nữ|ผู้หญิง|Wanita
women's|Dames|Femei|Dam|Dame|Naisten|Γυναικείο|Dámské|Női|Дамски|Dámske|Ženski|レディース|여성용|Nữ|ผู้หญิง|Wanita
women’s|Dames|Femei|Dam|Dame|Naisten|Γυναικείο|Dámské|Női|Дамски|Dámske|Ženski|レディース|여성용|Nữ|ผู้หญิง|Wanita
yellow|Geel|Galben|Gul|Gul|Keltainen|Κίτρινο|Žlutá|Sárga|Жълто|Žltá|Žuta|イエロー|옐로|Vàng|เหลือง|Kuning
zapatillas|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
zapatos|Schoenen|Încălțăminte|Skor|Sko|Kengät|Παπούτσια|Obuv|Cipők|Обувки|Obuv|Obuća|靴|신발|Giày dép|รองเท้า|Sepatu
zip up|Met ritssluiting|Cu fermoar|Med dragkedja|Med lynlås|Vetoketjullinen|Με φερμουάρ|Na zip|Cipzáras|С цип|Na zips|S patentnim zatvaračem|ジップアップ|집업|Khóa kéo|แบบรูดซิป|Ritsleting
zip-up|Met ritssluiting|Cu fermoar|Med dragkedja|Med lynlås|Vetoketjullinen|Με φερμουάρ|Na zip|Cipzáras|С цип|Na zips|S patentnim zatvaračem|ジップアップ|집업|Khóa kéo|แบบรูดซิป|Ritsleting
`.trim().split('\n');
const catalogWords = Object.fromEntries(catalogLanguages.map(code => [code, new Map()]));
for (const row of catalogRows) {
  const [source, ...translations] = row.split('|');
  translations.forEach((value,index) => {
    if(value) catalogWords[catalogLanguages[index]].set(source,value);
  });
}


// Gzipped per-language title translations, keyed by the exact public source label.
// These are translations only; product IDs, listings, availability and images are read live.

const eastCopy = {
  "bg": {
    "home": "Начало",
    "sheet": "Таблица с продукти",
    "categories": "Категории",
    "register": "Регистрация",
    "hero": "Продуктова таблица на UIDBuy",
    "intro": "Разгледайте каталога, сравнете снимките на продавачите и отворете избрания продукт в UIDBuy.",
    "browse": "Разгледайте таблицата",
    "search": "Търсене",
    "placeholder": "Търсене на обувки, якета, чанти…",
    "latest": "Най-нови продукти",
    "all": "Всички продукти",
    "price": "Цена на продукта",
    "buy": "Отваряне в UIDBuy",
    "next": "Следваща",
    "prev": "Предишна",
    "empty": "Няма съвпадащи продукти. Опитайте с друга дума.",
    "retry": "Нов опит",
    "error": "Каталогът не може да се зареди.",
    "gallery": "Снимки на продукта",
    "back": "Назад",
    "faq": "Често задавани въпроси",
    "q1": "Къде да направя поръчката?",
    "a1": "Отворете продукта в UIDBuy, изберете вариант и направете поръчката.",
    "q2": "Какво включва цената?",
    "a2": "Каталогът показва обявената цена на продукта. Проверете избрания вариант, таксите и доставката в UIDBuy.",
    "q3": "Откъде са снимките?",
    "a3": "Галерията съдържа снимки от обявата. Снимките от проверката в склада ще намерите в поръчката си в UIDBuy.",
    "page": "Страница",
    "language": "Език",
    "currency": "Валута",
    "fxError": "Валутният курс е недостъпен. Показана е първоначалната цена.",
    "imgSearch": "Търсене по снимка",
    "uploadImage": "Изберете снимка",
    "imageUrl": "Адрес на снимката",
    "imageHint": "Изберете снимка или поставете адрес на снимка от каталога.",
    "searching": "Сравняване на снимките…",
    "matches": "Подобни продукти",
    "imageError": "Снимката не може да се прочете. Използвайте JPG, PNG, WebP или адрес на снимка от каталога.",
    "agents": "Други посредници",
    "copyItem": "Копиране на връзката към Weidian",
    "copyStyle": "Копиране на връзката към варианта",
    "styles": "Варианти",
    "qc": "Снимки от проверката на качеството",
    "detailPhotos": "Детайлни снимки",
    "noQc": "Няма предоставени снимки от проверката.",
    "noStyles": "Няма посочени варианти.",
    "copied": "Копирано",
    "copyManually": "Маркирайте и копирайте връзката.",
    "chooseOptions": "Изберете опции",
    "option": "Опция",
    "size": "Размер",
    "color": "Цвят",
    "skuChoice": "Изберете всички опции, за да копирате връзката към конкретния вариант.",
    "productId": "Номер на продукта"
  },
  "sk": {
    "home": "Domov",
    "sheet": "Tabuľka produktov",
    "categories": "Kategórie",
    "register": "Registrovať sa",
    "hero": "Tabuľka produktov UIDBuy",
    "intro": "Prezrite si katalóg, porovnajte fotografie predajcov a otvorte produkt na UIDBuy.",
    "browse": "Prehliadať tabuľku",
    "search": "Hľadať",
    "placeholder": "Hľadať obuv, bundy, tašky…",
    "latest": "Najnovšie produkty",
    "all": "Všetky produkty",
    "price": "Cena produktu",
    "buy": "Otvoriť na UIDBuy",
    "next": "Ďalšia",
    "prev": "Predchádzajúca",
    "empty": "Nenašli sa žiadne produkty. Skúste iný výraz.",
    "retry": "Skúsiť znova",
    "error": "Katalóg sa nepodarilo načítať.",
    "gallery": "Fotografie produktu",
    "back": "Späť",
    "faq": "Časté otázky",
    "q1": "Kde môžem objednať?",
    "a1": "Otvorte produkt na UIDBuy, vyberte si variant a odošlite objednávku.",
    "q2": "Čo zahŕňa cena?",
    "a2": "Katalóg uvádza cenu produktu podľa ponuky. Cenu zvoleného variantu, poplatky a dopravu si overte na UIDBuy.",
    "q3": "Odkiaľ pochádzajú fotografie?",
    "a3": "Galéria zobrazuje fotografie z pôvodnej ponuky. Fotografie z kontroly kvality v sklade nájdete vo svojej objednávke na UIDBuy.",
    "page": "Strana",
    "language": "Jazyk",
    "currency": "Mena",
    "fxError": "Výmenné kurzy nie sú dostupné. Zobrazuje sa pôvodná cena.",
    "imgSearch": "Vyhľadávanie podľa obrázka",
    "uploadImage": "Vybrať fotografiu",
    "imageUrl": "Adresa obrázka",
    "imageHint": "Vyberte fotografiu alebo vložte adresu obrázka z katalógu.",
    "searching": "Porovnávanie fotografií…",
    "matches": "Podobné produkty",
    "imageError": "Obrázok sa nepodarilo načítať. Skúste súbor JPG, PNG, WebP alebo adresu obrázka z katalógu.",
    "agents": "Ďalší nákupní sprostredkovatelia",
    "copyItem": "Kopírovať odkaz na Weidian",
    "copyStyle": "Kopírovať odkaz na variant",
    "styles": "Varianty",
    "qc": "Fotografie z kontroly kvality",
    "detailPhotos": "Detailné fotografie",
    "noQc": "Fotografie z kontroly kvality nie sú k dispozícii.",
    "noStyles": "Varianty nie sú uvedené.",
    "copied": "Skopírované",
    "copyManually": "Označte a skopírujte odkaz.",
    "chooseOptions": "Vyberte možnosti",
    "option": "Možnosť",
    "size": "Veľkosť",
    "color": "Farba",
    "skuChoice": "Vyberte všetky možnosti a skopírujte odkaz na tento variant.",
    "productId": "ID produktu"
  },
  "hr": {
    "home": "Početna",
    "sheet": "Tablica proizvoda",
    "categories": "Kategorije",
    "register": "Registracija",
    "hero": "Tablica proizvoda UIDBuy",
    "intro": "Pregledajte katalog, usporedite fotografije prodavača i otvorite proizvod na UIDBuyu.",
    "browse": "Pregledaj tablicu",
    "search": "Pretraži",
    "placeholder": "Pretražite obuću, jakne, torbe…",
    "latest": "Najnoviji proizvodi",
    "all": "Svi proizvodi",
    "price": "Cijena proizvoda",
    "buy": "Otvori na UIDBuyu",
    "next": "Sljedeća",
    "prev": "Prethodna",
    "empty": "Nema odgovarajućih proizvoda. Pokušajte s drugim pojmom.",
    "retry": "Pokušaj ponovno",
    "error": "Katalog se nije mogao učitati.",
    "gallery": "Fotografije proizvoda",
    "back": "Natrag",
    "faq": "Česta pitanja",
    "q1": "Gdje mogu naručiti?",
    "a1": "Otvorite proizvod na UIDBuyu, odaberite varijantu i pošaljite narudžbu.",
    "q2": "Što je uključeno u cijenu?",
    "a2": "Katalog prikazuje cijenu iz oglasa. Na UIDBuyu provjerite cijenu odabrane varijante, naknade i dostavu.",
    "q3": "Odakle su fotografije?",
    "a3": "Galerija prikazuje fotografije iz izvornog oglasa. Fotografije provjere kvalitete u skladištu potražite u svojoj narudžbi na UIDBuyu.",
    "page": "Stranica",
    "language": "Jezik",
    "currency": "Valuta",
    "fxError": "Tečaj nije dostupan. Prikazana je izvorna cijena.",
    "imgSearch": "Pretraživanje slikom",
    "uploadImage": "Odaberite fotografiju",
    "imageUrl": "Adresa slike",
    "imageHint": "Odaberite fotografiju ili zalijepite adresu slike iz kataloga.",
    "searching": "Uspoređivanje fotografija…",
    "matches": "Slični proizvodi",
    "imageError": "Slika se nije mogla učitati. Pokušajte s datotekom JPG, PNG ili WebP ili s adresom slike iz kataloga.",
    "agents": "Drugi posrednici za kupnju",
    "copyItem": "Kopiraj poveznicu na Weidian",
    "copyStyle": "Kopiraj poveznicu na varijantu",
    "styles": "Varijante",
    "qc": "Fotografije kontrole kvalitete",
    "detailPhotos": "Fotografije detalja",
    "noQc": "Nema dostupnih fotografija kontrole kvalitete.",
    "noStyles": "Varijante nisu navedene.",
    "copied": "Kopirano",
    "copyManually": "Označite i kopirajte poveznicu.",
    "chooseOptions": "Odaberite opcije",
    "option": "Opcija",
    "size": "Veličina",
    "color": "Boja",
    "skuChoice": "Odaberite sve opcije kako biste kopirali poveznicu na tu varijantu.",
    "productId": "ID proizvoda"
  },
  "ja": {
    "home": "ホーム",
    "sheet": "商品一覧表",
    "categories": "カテゴリー",
    "register": "新規登録",
    "hero": "UIDBuy 商品一覧表",
    "intro": "カタログで販売者の写真を見比べ、気になる商品を UIDBuy で確認できます。",
    "browse": "商品一覧表を見る",
    "search": "検索",
    "placeholder": "靴、ジャケット、バッグなどを検索…",
    "latest": "新着商品",
    "all": "すべての商品",
    "price": "商品価格",
    "buy": "UIDBuy で開く",
    "next": "次へ",
    "prev": "前へ",
    "empty": "該当する商品が見つかりません。別のキーワードで検索してください。",
    "retry": "再試行",
    "error": "カタログを読み込めませんでした。",
    "gallery": "商品写真",
    "back": "戻る",
    "faq": "よくある質問",
    "q1": "どこで注文できますか？",
    "a1": "商品を UIDBuy で開き、色やサイズを選んで注文してください。",
    "q2": "表示価格には何が含まれますか？",
    "a2": "カタログには出品時の商品価格を表示しています。選択した仕様の価格、手数料、送料は UIDBuy でご確認ください。",
    "q3": "写真はどこから取得していますか？",
    "a3": "ギャラリーには元の商品ページの写真を掲載しています。倉庫で撮影された検品写真は UIDBuy の注文詳細でご確認ください。",
    "page": "ページ",
    "language": "言語",
    "currency": "通貨",
    "fxError": "為替レートを取得できないため、元の通貨で表示しています。",
    "imgSearch": "画像検索",
    "uploadImage": "写真を選択",
    "imageUrl": "画像の URL",
    "imageHint": "写真を選ぶか、カタログ内の画像の URL を貼り付けてください。",
    "searching": "写真を照合中…",
    "matches": "類似商品",
    "imageError": "画像を読み込めませんでした。JPG、PNG、WebP のファイルか、カタログ内の画像の URL をお試しください。",
    "agents": "その他の購入代行サービス",
    "copyItem": "微店（Weidian）のリンクをコピー",
    "copyStyle": "選択した仕様のリンクをコピー",
    "styles": "バリエーション",
    "qc": "検品写真",
    "detailPhotos": "商品詳細の写真",
    "noQc": "検品写真は掲載されていません。",
    "noStyles": "選択できる仕様は掲載されていません。",
    "copied": "コピーしました",
    "copyManually": "リンクを選択してコピーしてください。",
    "chooseOptions": "仕様を選択",
    "option": "オプション",
    "size": "サイズ",
    "color": "色",
    "skuChoice": "すべての項目を選ぶと、その組み合わせのリンクをコピーできます。",
    "productId": "商品 ID"
  },
  "ko": {
    "home": "홈",
    "sheet": "상품 목록표",
    "categories": "카테고리",
    "register": "회원 가입",
    "hero": "UIDBuy 상품 목록표",
    "intro": "카탈로그에서 판매자 사진을 비교하고 원하는 상품을 UIDBuy에서 확인하세요.",
    "browse": "상품 목록표 보기",
    "search": "검색",
    "placeholder": "신발, 재킷, 가방 검색…",
    "latest": "신상품",
    "all": "전체 상품",
    "price": "상품 가격",
    "buy": "UIDBuy에서 보기",
    "next": "다음",
    "prev": "이전",
    "empty": "일치하는 상품이 없습니다. 다른 검색어를 입력해 보세요.",
    "retry": "다시 시도",
    "error": "카탈로그를 불러올 수 없습니다.",
    "gallery": "상품 사진",
    "back": "뒤로",
    "faq": "자주 묻는 질문",
    "q1": "어디에서 주문하나요?",
    "a1": "UIDBuy에서 상품을 열고 옵션을 선택한 후 주문하세요.",
    "q2": "표시 가격에는 무엇이 포함되나요?",
    "a2": "카탈로그에는 판매자가 표시한 상품 가격이 나옵니다. 선택한 옵션의 가격과 수수료, 배송비는 UIDBuy에서 확인하세요.",
    "q3": "사진은 어디에서 가져오나요?",
    "a3": "갤러리에는 원래 상품 페이지의 사진이 표시됩니다. 창고 검수 사진은 UIDBuy 주문 내역에서 확인하세요.",
    "page": "페이지",
    "language": "언어",
    "currency": "통화",
    "fxError": "환율을 불러올 수 없어 원래 통화로 표시합니다.",
    "imgSearch": "이미지 검색",
    "uploadImage": "사진 선택",
    "imageUrl": "이미지 URL",
    "imageHint": "사진을 선택하거나 카탈로그 이미지 URL을 붙여 넣으세요.",
    "searching": "사진 비교 중…",
    "matches": "비슷한 상품",
    "imageError": "이미지를 읽을 수 없습니다. JPG, PNG, WebP 파일 또는 카탈로그 이미지 URL을 이용하세요.",
    "agents": "다른 구매대행 서비스",
    "copyItem": "웨이디엔 링크 복사",
    "copyStyle": "선택한 옵션 링크 복사",
    "styles": "스타일",
    "qc": "검수 사진",
    "detailPhotos": "상세 사진",
    "noQc": "제공된 검수 사진이 없습니다.",
    "noStyles": "제공된 스타일 옵션이 없습니다.",
    "copied": "복사됨",
    "copyManually": "링크를 선택하여 복사하세요.",
    "chooseOptions": "옵션 선택",
    "option": "옵션",
    "size": "사이즈",
    "color": "색상",
    "skuChoice": "모든 옵션을 선택하면 해당 조합의 링크를 복사할 수 있습니다.",
    "productId": "상품 ID"
  },
  "vi": {
    "home": "Trang chủ",
    "sheet": "Bảng sản phẩm",
    "categories": "Danh mục",
    "register": "Đăng ký",
    "hero": "Bảng sản phẩm UIDBuy",
    "intro": "Duyệt danh mục, so sánh ảnh của người bán và mở sản phẩm trên UIDBuy.",
    "browse": "Xem bảng sản phẩm",
    "search": "Tìm kiếm",
    "placeholder": "Tìm giày, áo khoác, túi…",
    "latest": "Sản phẩm mới nhất",
    "all": "Tất cả sản phẩm",
    "price": "Giá sản phẩm",
    "buy": "Mở trên UIDBuy",
    "next": "Tiếp",
    "prev": "Trước",
    "empty": "Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác.",
    "retry": "Thử lại",
    "error": "Không tải được danh mục.",
    "gallery": "Ảnh sản phẩm",
    "back": "Quay lại",
    "faq": "Câu hỏi thường gặp",
    "q1": "Tôi đặt hàng ở đâu?",
    "a1": "Mở sản phẩm trên UIDBuy, chọn phân loại rồi đặt hàng.",
    "q2": "Giá hiển thị bao gồm những gì?",
    "a2": "Danh mục hiển thị giá niêm yết của sản phẩm. Hãy kiểm tra giá của phân loại đã chọn, phí dịch vụ và phí vận chuyển trên UIDBuy.",
    "q3": "Ảnh do ai cung cấp?",
    "a3": "Thư viện hiển thị ảnh từ trang bán hàng gốc. Bạn có thể xem ảnh kiểm hàng tại kho trong chi tiết đơn hàng trên UIDBuy.",
    "page": "Trang",
    "language": "Ngôn ngữ",
    "currency": "Tiền tệ",
    "fxError": "Không lấy được tỷ giá. Giá được hiển thị theo đơn vị tiền tệ gốc.",
    "imgSearch": "Tìm bằng hình ảnh",
    "uploadImage": "Chọn ảnh",
    "imageUrl": "Đường dẫn ảnh",
    "imageHint": "Chọn ảnh hoặc dán đường dẫn đến một ảnh trong danh mục.",
    "searching": "Đang so sánh ảnh…",
    "matches": "Sản phẩm tương tự",
    "imageError": "Không đọc được ảnh. Hãy thử tệp JPG, PNG, WebP hoặc đường dẫn đến ảnh trong danh mục.",
    "agents": "Nền tảng mua hộ khác",
    "copyItem": "Sao chép liên kết Weidian",
    "copyStyle": "Sao chép liên kết phân loại",
    "styles": "Phân loại",
    "qc": "Ảnh kiểm hàng",
    "detailPhotos": "Ảnh chi tiết",
    "noQc": "Chưa có ảnh kiểm hàng.",
    "noStyles": "Chưa có thông tin phân loại.",
    "copied": "Đã sao chép",
    "copyManually": "Chọn và sao chép liên kết.",
    "chooseOptions": "Chọn phân loại",
    "option": "Tùy chọn",
    "size": "Kích cỡ",
    "color": "Màu sắc",
    "skuChoice": "Chọn đủ các tùy chọn để sao chép liên kết của đúng phân loại đó.",
    "productId": "Mã sản phẩm"
  },
  "th": {
    "home": "หน้าแรก",
    "sheet": "ตารางสินค้า",
    "categories": "หมวดหมู่",
    "register": "สมัครสมาชิก",
    "hero": "ตารางสินค้า UIDBuy",
    "intro": "เลือกดูสินค้า เปรียบเทียบรูปจากผู้ขาย แล้วเปิดสินค้าที่สนใจบน UIDBuy",
    "browse": "ดูตารางสินค้า",
    "search": "ค้นหา",
    "placeholder": "ค้นหารองเท้า แจ็กเก็ต กระเป๋า…",
    "latest": "สินค้าใหม่ล่าสุด",
    "all": "สินค้าทั้งหมด",
    "price": "ราคาสินค้า",
    "buy": "เปิดบน UIDBuy",
    "next": "ถัดไป",
    "prev": "ก่อนหน้า",
    "empty": "ไม่พบสินค้าที่ตรงกัน ลองใช้คำค้นอื่น",
    "retry": "ลองอีกครั้ง",
    "error": "โหลดแค็ตตาล็อกไม่ได้",
    "gallery": "รูปสินค้า",
    "back": "ย้อนกลับ",
    "faq": "คำถามที่พบบ่อย",
    "q1": "สั่งซื้อได้ที่ไหน",
    "a1": "เปิดสินค้าบน UIDBuy เลือกตัวเลือกที่ต้องการ แล้วสั่งซื้อ",
    "q2": "ราคาที่แสดงรวมอะไรบ้าง",
    "a2": "แค็ตตาล็อกแสดงราคาที่ผู้ขายระบุ โปรดตรวจสอบราคาของตัวเลือกที่เลือก ค่าบริการ และค่าจัดส่งบน UIDBuy",
    "q3": "รูปภาพมาจากไหน",
    "a3": "แกลเลอรีแสดงรูปจากหน้าสินค้าต้นฉบับ ดูรูปตรวจคุณภาพจากคลังสินค้าได้ในรายละเอียดคำสั่งซื้อบน UIDBuy",
    "page": "หน้า",
    "language": "ภาษา",
    "currency": "สกุลเงิน",
    "fxError": "ไม่สามารถโหลดอัตราแลกเปลี่ยนได้ จึงแสดงราคาในสกุลเงินเดิม",
    "imgSearch": "ค้นหาด้วยรูปภาพ",
    "uploadImage": "เลือกรูป",
    "imageUrl": "ลิงก์รูปภาพ",
    "imageHint": "เลือกรูปหรือวางลิงก์รูปภาพจากแค็ตตาล็อก",
    "searching": "กำลังเปรียบเทียบรูปภาพ…",
    "matches": "สินค้าที่คล้ายกัน",
    "imageError": "ไม่สามารถอ่านรูปภาพได้ ลองใช้ไฟล์ JPG, PNG, WebP หรือลิงก์รูปภาพจากแค็ตตาล็อก",
    "agents": "บริการรับสั่งซื้ออื่น",
    "copyItem": "คัดลอกลิงก์ Weidian",
    "copyStyle": "คัดลอกลิงก์ตัวเลือกที่เลือก",
    "styles": "แบบสินค้า",
    "qc": "รูปตรวจคุณภาพ",
    "detailPhotos": "รูปแสดงรายละเอียด",
    "noQc": "ยังไม่มีรูปตรวจคุณภาพ",
    "noStyles": "ยังไม่มีตัวเลือกแบบสินค้า",
    "copied": "คัดลอกแล้ว",
    "copyManually": "เลือกลิงก์แล้วคัดลอก",
    "chooseOptions": "เลือกตัวเลือกสินค้า",
    "option": "ตัวเลือก",
    "size": "ขนาด",
    "color": "สี",
    "skuChoice": "เลือกตัวเลือกให้ครบเพื่อคัดลอกลิงก์ของสินค้ารูปแบบนั้น",
    "productId": "รหัสสินค้า"
  },
  "id": {
    "home": "Beranda",
    "sheet": "Lembar produk",
    "categories": "Kategori",
    "register": "Daftar",
    "hero": "Lembar Produk UIDBuy",
    "intro": "Jelajahi katalog, bandingkan foto penjual, lalu buka produk di UIDBuy.",
    "browse": "Lihat lembar produk",
    "search": "Cari",
    "placeholder": "Cari sepatu, jaket, tas…",
    "latest": "Produk terbaru",
    "all": "Semua produk",
    "price": "Harga produk",
    "buy": "Buka di UIDBuy",
    "next": "Berikutnya",
    "prev": "Sebelumnya",
    "empty": "Tidak ada produk yang cocok. Coba kata kunci lain.",
    "retry": "Coba lagi",
    "error": "Katalog tidak dapat dimuat.",
    "gallery": "Foto produk",
    "back": "Kembali",
    "faq": "Pertanyaan umum",
    "q1": "Di mana saya bisa memesan?",
    "a1": "Buka produk di UIDBuy, pilih variannya, lalu buat pesanan.",
    "q2": "Apa saja yang termasuk dalam harga?",
    "a2": "Katalog menampilkan harga produk yang tercantum di halaman penjual. Periksa harga varian yang dipilih, biaya layanan, dan ongkos kirim di UIDBuy.",
    "q3": "Dari mana foto produk berasal?",
    "a3": "Galeri menampilkan foto dari halaman produk asli. Foto pemeriksaan kualitas di gudang dapat dilihat di detail pesanan UIDBuy Anda.",
    "page": "Halaman",
    "language": "Bahasa",
    "currency": "Mata uang",
    "fxError": "Kurs tidak tersedia. Harga ditampilkan dalam mata uang asal.",
    "imgSearch": "Pencarian gambar",
    "uploadImage": "Pilih foto",
    "imageUrl": "URL gambar",
    "imageHint": "Pilih foto atau tempel URL gambar dari katalog.",
    "searching": "Membandingkan foto…",
    "matches": "Produk serupa",
    "imageError": "Gambar tidak dapat dibaca. Coba berkas JPG, PNG, WebP, atau URL gambar dari katalog.",
    "agents": "Agen pembelian lain",
    "copyItem": "Salin tautan Weidian",
    "copyStyle": "Salin tautan varian",
    "styles": "Varian",
    "qc": "Foto pemeriksaan kualitas",
    "detailPhotos": "Foto detail",
    "noQc": "Foto pemeriksaan kualitas belum tersedia.",
    "noStyles": "Pilihan varian belum tersedia.",
    "copied": "Disalin",
    "copyManually": "Pilih dan salin tautan.",
    "chooseOptions": "Pilih opsi",
    "option": "Opsi",
    "size": "Ukuran",
    "color": "Warna",
    "skuChoice": "Pilih semua opsi untuk menyalin tautan varian tersebut.",
    "productId": "ID produk"
  }
};


const westCopy = {
  nl: {
    home: "Startpagina",
    sheet: "Productoverzicht",
    categories: "Categorieën",
    register: "Registreren",
    hero: "UIDBuy-productoverzicht",
    intro: "Blader door de catalogus, vergelijk de foto’s van de verkoper en bekijk het artikel op UIDBuy.",
    browse: "Bekijk het productoverzicht",
    search: "Zoeken",
    placeholder: "Zoek naar schoenen, jassen, tassen…",
    latest: "Nieuwste producten",
    all: "Alle producten",
    price: "Artikelprijs",
    buy: "Openen op UIDBuy",
    next: "Volgende",
    prev: "Vorige",
    empty: "Geen producten gevonden. Probeer een andere zoekterm.",
    retry: "Opnieuw proberen",
    error: "De catalogus kan niet worden geladen.",
    gallery: "Productfoto’s",
    back: "Terug",
    faq: "Veelgestelde vragen",
    q1: "Waar kan ik bestellen?",
    a1: "Open het artikel op UIDBuy, kies de gewenste uitvoering en plaats je bestelling.",
    q2: "Wat is bij de prijs inbegrepen?",
    a2: "De catalogus toont de prijs uit de advertentie. Controleer de gekozen uitvoering, bijkomende kosten en verzendkosten op UIDBuy.",
    q3: "Waar komen de foto’s vandaan?",
    a3: "De galerij toont foto’s uit de oorspronkelijke advertentie. Foto’s van de kwaliteitscontrole in het magazijn vind je bij je bestelling op UIDBuy.",
    page: "Pagina",
    language: "Taal",
    currency: "Valuta",
    fxError: "De wisselkoersen zijn niet beschikbaar. Je ziet de oorspronkelijke prijs.",
    imgSearch: "Zoeken op afbeelding",
    uploadImage: "Kies een foto",
    imageUrl: "Afbeeldings-URL",
    imageHint: "Kies een foto of plak de URL van een afbeelding uit de catalogus.",
    searching: "Foto’s vergelijken…",
    matches: "Vergelijkbare producten",
    imageError: "De afbeelding kan niet worden gelezen. Probeer een JPG-, PNG- of WebP-bestand, of een afbeeldings-URL uit de catalogus.",
    agents: "Andere aankoopagenten",
    copyItem: "Weidian-link kopiëren",
    copyStyle: "Link naar deze variant kopiëren",
    styles: "Uitvoeringen",
    qc: "Foto’s van de kwaliteitscontrole",
    detailPhotos: "Detailfoto’s",
    noQc: "Er zijn geen foto’s van de kwaliteitscontrole beschikbaar.",
    noStyles: "Er zijn geen uitvoeringen opgegeven.",
    copied: "Gekopieerd",
    copyManually: "Selecteer en kopieer de link.",
    chooseOptions: "Kies opties",
    option: "Optie",
    size: "Maat",
    color: "Kleur",
    skuChoice: "Kies voor elke optie een waarde om de link naar deze variant te kopiëren.",
    productId: "Product-ID",
  },
  ro: {
    home: "Acasă",
    sheet: "Tabel de produse",
    categories: "Categorii",
    register: "Creează un cont",
    hero: "Tabel de produse UIDBuy",
    intro: "Răsfoiește catalogul, compară fotografiile vânzătorului și deschide produsul pe UIDBuy.",
    browse: "Răsfoiește tabelul",
    search: "Caută",
    placeholder: "Caută pantofi, jachete, genți…",
    latest: "Cele mai noi produse",
    all: "Toate produsele",
    price: "Prețul produsului",
    buy: "Deschide pe UIDBuy",
    next: "Înainte",
    prev: "Înapoi",
    empty: "Nu s-au găsit produse. Încearcă alt termen de căutare.",
    retry: "Încearcă din nou",
    error: "Catalogul nu a putut fi încărcat.",
    gallery: "Fotografii ale produsului",
    back: "Înapoi",
    faq: "Întrebări frecvente",
    q1: "Unde pot plasa o comandă?",
    a1: "Deschide produsul pe UIDBuy, alege varianta dorită și plasează comanda.",
    q2: "Ce include prețul?",
    a2: "Catalogul afișează prețul din anunț. Verifică pe UIDBuy varianta aleasă, comisioanele și costul livrării.",
    q3: "De unde provin fotografiile?",
    a3: "Galeria conține fotografii din anunțul original. Găsești fotografiile de la controlul calității din depozit în detaliile comenzii tale pe UIDBuy.",
    page: "Pagină",
    language: "Limbă",
    currency: "Monedă",
    fxError: "Cursurile de schimb nu sunt disponibile. Se afișează prețul inițial.",
    imgSearch: "Căutare după imagine",
    uploadImage: "Alege o fotografie",
    imageUrl: "Adresa imaginii",
    imageHint: "Alege o fotografie sau lipește adresa unei imagini din catalog.",
    searching: "Se compară fotografiile…",
    matches: "Produse similare",
    imageError: "Imaginea nu a putut fi citită. Încearcă un fișier JPG, PNG sau WebP ori adresa unei imagini din catalog.",
    agents: "Alți agenți de cumpărături",
    copyItem: "Copiază linkul Weidian",
    copyStyle: "Copiază linkul variantei",
    styles: "Variante",
    qc: "Fotografii de la controlul calității",
    detailPhotos: "Fotografii de detaliu",
    noQc: "Nu sunt disponibile fotografii de la controlul calității.",
    noStyles: "Nu au fost indicate variante.",
    copied: "Copiat",
    copyManually: "Selectează și copiază linkul.",
    chooseOptions: "Alege opțiunile",
    option: "Opțiune",
    size: "Mărime",
    color: "Culoare",
    skuChoice: "Selectează toate opțiunile pentru a copia linkul variantei dorite.",
    productId: "ID produs",
  },
  sv: {
    home: "Hem",
    sheet: "Produktblad",
    categories: "Kategorier",
    register: "Skapa konto",
    hero: "UIDBuys produktblad",
    intro: "Bläddra i katalogen, jämför säljarens bilder och öppna produkten på UIDBuy.",
    browse: "Bläddra i produktbladet",
    search: "Sök",
    placeholder: "Sök efter skor, jackor, väskor…",
    latest: "Senaste produkterna",
    all: "Alla produkter",
    price: "Produktpris",
    buy: "Öppna på UIDBuy",
    next: "Nästa",
    prev: "Föregående",
    empty: "Inga produkter hittades. Prova en annan sökterm.",
    retry: "Försök igen",
    error: "Det gick inte att läsa in katalogen.",
    gallery: "Produktbilder",
    back: "Tillbaka",
    faq: "Vanliga frågor",
    q1: "Var lägger jag min beställning?",
    a1: "Öppna produkten på UIDBuy, välj variant och lägg din beställning.",
    q2: "Vad ingår i priset?",
    a2: "Katalogen visar priset i annonsen. Kontrollera vald variant, avgifter och frakt på UIDBuy.",
    q3: "Varifrån kommer bilderna?",
    a3: "Galleriet visar bilder från den ursprungliga annonsen. Bilder från lagrets kvalitetskontroll finns under din beställning på UIDBuy.",
    page: "Sida",
    language: "Språk",
    currency: "Valuta",
    fxError: "Valutakurserna är inte tillgängliga. Det ursprungliga priset visas.",
    imgSearch: "Bildsökning",
    uploadImage: "Välj en bild",
    imageUrl: "Bildadress",
    imageHint: "Välj en bild eller klistra in adressen till en bild från katalogen.",
    searching: "Jämför bilder…",
    matches: "Liknande produkter",
    imageError: "Det gick inte att läsa bilden. Prova en JPG-, PNG- eller WebP-fil eller adressen till en bild från katalogen.",
    agents: "Andra inköpsagenter",
    copyItem: "Kopiera Weidian-länk",
    copyStyle: "Kopiera länk till varianten",
    styles: "Varianter",
    qc: "Bilder från kvalitetskontrollen",
    detailPhotos: "Detaljbilder",
    noQc: "Inga bilder från kvalitetskontrollen har tillhandahållits.",
    noStyles: "Inga varianter har angetts.",
    copied: "Kopierat",
    copyManually: "Markera och kopiera länken.",
    chooseOptions: "Välj alternativ",
    option: "Alternativ",
    size: "Storlek",
    color: "Färg",
    skuChoice: "Gör ett val för varje alternativ för att kopiera länken till varianten.",
    productId: "Produkt-ID",
  },
  da: {
    home: "Forside",
    sheet: "Produktoversigt",
    categories: "Kategorier",
    register: "Opret konto",
    hero: "UIDBuys produktoversigt",
    intro: "Gå på opdagelse i kataloget, sammenlign sælgerens billeder, og åbn produktet på UIDBuy.",
    browse: "Se produktoversigten",
    search: "Søg",
    placeholder: "Søg efter sko, jakker, tasker…",
    latest: "Nyeste produkter",
    all: "Alle produkter",
    price: "Produktpris",
    buy: "Åbn på UIDBuy",
    next: "Næste",
    prev: "Forrige",
    empty: "Ingen produkter fundet. Prøv en anden søgning.",
    retry: "Prøv igen",
    error: "Kataloget kunne ikke indlæses.",
    gallery: "Produktbilleder",
    back: "Tilbage",
    faq: "Ofte stillede spørgsmål",
    q1: "Hvor bestiller jeg?",
    a1: "Åbn produktet på UIDBuy, vælg den ønskede variant, og afgiv din bestilling.",
    q2: "Hvad er med i prisen?",
    a2: "Kataloget viser prisen fra annoncen. Tjek den valgte variant, gebyrerne og fragten på UIDBuy.",
    q3: "Hvor kommer billederne fra?",
    a3: "Galleriet viser billeder fra den oprindelige annonce. Du finder billeder fra lagerets kvalitetskontrol under din ordre på UIDBuy.",
    page: "Side",
    language: "Sprog",
    currency: "Valuta",
    fxError: "Valutakurserne er ikke tilgængelige. Den oprindelige pris vises.",
    imgSearch: "Billedsøgning",
    uploadImage: "Vælg et billede",
    imageUrl: "Billedadresse",
    imageHint: "Vælg et billede, eller indsæt adressen på et billede fra kataloget.",
    searching: "Sammenligner billeder…",
    matches: "Lignende produkter",
    imageError: "Billedet kunne ikke læses. Prøv en JPG-, PNG- eller WebP-fil eller adressen på et billede fra kataloget.",
    agents: "Andre indkøbsagenter",
    copyItem: "Kopiér Weidian-link",
    copyStyle: "Kopiér link til varianten",
    styles: "Varianter",
    qc: "Billeder fra kvalitetskontrollen",
    detailPhotos: "Detaljebilleder",
    noQc: "Der er ingen billeder fra kvalitetskontrollen.",
    noStyles: "Der er ingen angivne varianter.",
    copied: "Kopieret",
    copyManually: "Markér og kopiér linket.",
    chooseOptions: "Vælg muligheder",
    option: "Valgmulighed",
    size: "Størrelse",
    color: "Farve",
    skuChoice: "Vælg en mulighed i hver gruppe for at kopiere linket til varianten.",
    productId: "Produkt-id",
  },
  fi: {
    home: "Etusivu",
    sheet: "Tuotetaulukko",
    categories: "Tuoteryhmät",
    register: "Rekisteröidy",
    hero: "UIDBuyn tuotetaulukko",
    intro: "Selaa luetteloa, vertaile myyjän kuvia ja avaa tuote UIDBuyssa.",
    browse: "Selaa tuotetaulukkoa",
    search: "Hae",
    placeholder: "Hae kenkiä, takkeja, laukkuja…",
    latest: "Uusimmat tuotteet",
    all: "Kaikki tuotteet",
    price: "Tuotteen hinta",
    buy: "Avaa UIDBuyssa",
    next: "Seuraava",
    prev: "Edellinen",
    empty: "Tuotteita ei löytynyt. Kokeile toista hakusanaa.",
    retry: "Yritä uudelleen",
    error: "Luetteloa ei voitu ladata.",
    gallery: "Tuotekuvat",
    back: "Takaisin",
    faq: "Usein kysytyt kysymykset",
    q1: "Missä teen tilauksen?",
    a1: "Avaa tuote UIDBuyssa, valitse haluamasi vaihtoehdot ja tee tilaus.",
    q2: "Mitä hintaan sisältyy?",
    a2: "Luettelossa näkyy myynti-ilmoituksen hinta. Tarkista valitsemasi vaihtoehto, palvelumaksut ja toimituskulut UIDBuysta.",
    q3: "Mistä kuvat ovat peräisin?",
    a3: "Gallerian kuvat ovat alkuperäisestä myynti-ilmoituksesta. Varaston laaduntarkastuskuvat löydät tilauksesi tiedoista UIDBuyssa.",
    page: "Sivu",
    language: "Kieli",
    currency: "Valuutta",
    fxError: "Valuuttakursseja ei ole saatavilla. Hinta näytetään alkuperäisessä valuutassa.",
    imgSearch: "Kuvahaku",
    uploadImage: "Valitse kuva",
    imageUrl: "Kuvan osoite",
    imageHint: "Valitse kuva tai liitä luettelossa olevan kuvan osoite.",
    searching: "Verrataan kuvia…",
    matches: "Samankaltaiset tuotteet",
    imageError: "Kuvaa ei voitu lukea. Kokeile JPG-, PNG- tai WebP-tiedostoa tai luettelossa olevan kuvan osoitetta.",
    agents: "Muut ostovälittäjät",
    copyItem: "Kopioi Weidian-linkki",
    copyStyle: "Kopioi linkki valittuun vaihtoehtoon",
    styles: "Tuotevaihtoehdot",
    qc: "Laaduntarkastuskuvat",
    detailPhotos: "Yksityiskohtakuvat",
    noQc: "Laaduntarkastuskuvia ei ole saatavilla.",
    noStyles: "Tuotevaihtoehtoja ei ole ilmoitettu.",
    copied: "Kopioitu",
    copyManually: "Valitse ja kopioi linkki.",
    chooseOptions: "Valitse vaihtoehdot",
    option: "Vaihtoehto",
    size: "Koko",
    color: "Väri",
    skuChoice: "Tee valinta jokaisessa ryhmässä, niin voit kopioida linkin valitsemaasi vaihtoehtoon.",
    productId: "Tuotetunnus",
  },
  el: {
    home: "Αρχική",
    sheet: "Πίνακας προϊόντων",
    categories: "Κατηγορίες",
    register: "Εγγραφή",
    hero: "Πίνακας προϊόντων UIDBuy",
    intro: "Περιηγήσου στον κατάλογο, σύγκρινε τις φωτογραφίες του πωλητή και άνοιξε το προϊόν στο UIDBuy.",
    browse: "Προβολή πίνακα προϊόντων",
    search: "Αναζήτηση",
    placeholder: "Αναζήτησε παπούτσια, μπουφάν, τσάντες…",
    latest: "Νεότερα προϊόντα",
    all: "Όλα τα προϊόντα",
    price: "Τιμή προϊόντος",
    buy: "Άνοιγμα στο UIDBuy",
    next: "Επόμενη",
    prev: "Προηγούμενη",
    empty: "Δεν βρέθηκαν προϊόντα. Δοκίμασε άλλη αναζήτηση.",
    retry: "Νέα προσπάθεια",
    error: "Δεν ήταν δυνατή η φόρτωση του καταλόγου.",
    gallery: "Φωτογραφίες προϊόντος",
    back: "Πίσω",
    faq: "Συχνές ερωτήσεις",
    q1: "Πού μπορώ να κάνω παραγγελία;",
    a1: "Άνοιξε το προϊόν στο UIDBuy, διάλεξε την παραλλαγή που θέλεις και κάνε την παραγγελία σου.",
    q2: "Τι περιλαμβάνει η τιμή;",
    a2: "Ο κατάλογος εμφανίζει την τιμή της αγγελίας. Έλεγξε στο UIDBuy την παραλλαγή που επέλεξες, τις προμήθειες και τα μεταφορικά.",
    q3: "Από πού προέρχονται οι φωτογραφίες;",
    a3: "Οι φωτογραφίες προέρχονται από την αρχική αγγελία. Θα βρεις τις φωτογραφίες του ελέγχου ποιότητας της αποθήκης στα στοιχεία της παραγγελίας σου στο UIDBuy.",
    page: "Σελίδα",
    language: "Γλώσσα",
    currency: "Νόμισμα",
    fxError: "Οι συναλλαγματικές ισοτιμίες δεν είναι διαθέσιμες. Εμφανίζεται η αρχική τιμή.",
    imgSearch: "Αναζήτηση με εικόνα",
    uploadImage: "Επιλογή φωτογραφίας",
    imageUrl: "Διεύθυνση εικόνας",
    imageHint: "Διάλεξε μια φωτογραφία ή επικόλλησε τη διεύθυνση μιας εικόνας από τον κατάλογο.",
    searching: "Σύγκριση φωτογραφιών…",
    matches: "Παρόμοια προϊόντα",
    imageError: "Δεν ήταν δυνατή η ανάγνωση της εικόνας. Δοκίμασε αρχείο JPG, PNG ή WebP ή τη διεύθυνση μιας εικόνας από τον κατάλογο.",
    agents: "Άλλοι μεσάζοντες αγορών",
    copyItem: "Αντιγραφή συνδέσμου Weidian",
    copyStyle: "Αντιγραφή συνδέσμου παραλλαγής",
    styles: "Παραλλαγές",
    qc: "Φωτογραφίες ελέγχου ποιότητας",
    detailPhotos: "Φωτογραφίες λεπτομερειών",
    noQc: "Δεν υπάρχουν φωτογραφίες ελέγχου ποιότητας.",
    noStyles: "Δεν έχουν οριστεί παραλλαγές.",
    copied: "Αντιγράφηκε",
    copyManually: "Επίλεξε και αντέγραψε τον σύνδεσμο.",
    chooseOptions: "Επιλογή χαρακτηριστικών",
    option: "Επιλογή",
    size: "Μέγεθος",
    color: "Χρώμα",
    skuChoice: "Διάλεξε μία επιλογή σε κάθε ομάδα για να αντιγράψεις τον σύνδεσμο της συγκεκριμένης παραλλαγής.",
    productId: "Κωδικός προϊόντος",
  },
  cs: {
    home: "Domů",
    sheet: "Tabulka produktů",
    categories: "Kategorie",
    register: "Registrovat se",
    hero: "Tabulka produktů UIDBuy",
    intro: "Projděte si katalog, porovnejte fotografie prodejce a otevřete produkt na UIDBuy.",
    browse: "Procházet tabulku produktů",
    search: "Hledat",
    placeholder: "Hledat boty, bundy, tašky…",
    latest: "Nejnovější produkty",
    all: "Všechny produkty",
    price: "Cena produktu",
    buy: "Otevřít na UIDBuy",
    next: "Další",
    prev: "Předchozí",
    empty: "Nebyly nalezeny žádné produkty. Zkuste jiný hledaný výraz.",
    retry: "Zkusit znovu",
    error: "Katalog se nepodařilo načíst.",
    gallery: "Fotografie produktu",
    back: "Zpět",
    faq: "Časté dotazy",
    q1: "Kde si mohu produkt objednat?",
    a1: "Otevřete produkt na UIDBuy, vyberte požadovanou variantu a odešlete objednávku.",
    q2: "Co zahrnuje uvedená cena?",
    a2: "V katalogu vidíte cenu z nabídky prodejce. Vybranou variantu, poplatky a cenu dopravy si ověřte na UIDBuy.",
    q3: "Odkud pocházejí fotografie?",
    a3: "Galerie obsahuje fotografie z původní nabídky. Fotografie z kontroly kvality ve skladu najdete v podrobnostech své objednávky na UIDBuy.",
    page: "Stránka",
    language: "Jazyk",
    currency: "Měna",
    fxError: "Směnné kurzy nejsou dostupné. Zobrazuje se původní cena.",
    imgSearch: "Vyhledávání podle obrázku",
    uploadImage: "Vybrat fotografii",
    imageUrl: "Adresa obrázku",
    imageHint: "Vyberte fotografii nebo vložte adresu obrázku z katalogu.",
    searching: "Porovnávání fotografií…",
    matches: "Podobné produkty",
    imageError: "Obrázek se nepodařilo načíst. Zkuste soubor JPG, PNG nebo WebP nebo adresu obrázku z katalogu.",
    agents: "Další nákupní zprostředkovatelé",
    copyItem: "Kopírovat odkaz na Weidian",
    copyStyle: "Kopírovat odkaz na variantu",
    styles: "Varianty",
    qc: "Fotografie z kontroly kvality",
    detailPhotos: "Detailní fotografie",
    noQc: "Fotografie z kontroly kvality nejsou k dispozici.",
    noStyles: "Žádné varianty nebyly uvedeny.",
    copied: "Zkopírováno",
    copyManually: "Označte a zkopírujte odkaz.",
    chooseOptions: "Vybrat možnosti",
    option: "Možnost",
    size: "Velikost",
    color: "Barva",
    skuChoice: "Vyberte možnost v každé skupině a poté zkopírujte odkaz na zvolenou variantu.",
    productId: "ID produktu",
  },
  hu: {
    home: "Kezdőlap",
    sheet: "Terméktáblázat",
    categories: "Kategóriák",
    register: "Regisztráció",
    hero: "UIDBuy terméktáblázat",
    intro: "Böngéssz a katalógusban, hasonlítsd össze az eladó fotóit, majd nyisd meg a terméket a UIDBuy oldalán.",
    browse: "A terméktáblázat megnyitása",
    search: "Keresés",
    placeholder: "Cipők, kabátok, táskák keresése…",
    latest: "Legújabb termékek",
    all: "Összes termék",
    price: "Termék ára",
    buy: "Megnyitás a UIDBuy oldalán",
    next: "Következő",
    prev: "Előző",
    empty: "Nincs találat. Próbálj másik keresőkifejezést.",
    retry: "Újrapróbálás",
    error: "A katalógust nem sikerült betölteni.",
    gallery: "Termékfotók",
    back: "Vissza",
    faq: "Gyakori kérdések",
    q1: "Hol adhatom le a rendelést?",
    a1: "Nyisd meg a terméket a UIDBuy oldalán, válaszd ki a kívánt változatot, és add le a rendelést.",
    q2: "Mit tartalmaz az ár?",
    a2: "A katalógusban a hirdetésben szereplő ár látható. A kiválasztott változatot, a díjakat és a szállítási költséget a UIDBuy oldalán ellenőrizheted.",
    q3: "Honnan származnak a fotók?",
    a3: "A galéria az eredeti hirdetés fotóit tartalmazza. A raktári minőség-ellenőrzés fotóit a UIDBuy oldalán, a rendelésed részleteinél találod.",
    page: "Oldal",
    language: "Nyelv",
    currency: "Pénznem",
    fxError: "Az árfolyamok nem érhetők el. Az eredeti ár jelenik meg.",
    imgSearch: "Képkeresés",
    uploadImage: "Fotó kiválasztása",
    imageUrl: "Kép URL-címe",
    imageHint: "Válassz egy fotót, vagy illeszd be egy katalógusbeli kép URL-címét.",
    searching: "Fotók összehasonlítása…",
    matches: "Hasonló termékek",
    imageError: "A képet nem sikerült beolvasni. Próbálj JPG-, PNG- vagy WebP-fájlt, vagy illeszd be egy katalógusbeli kép URL-címét.",
    agents: "Más vásárlási közvetítők",
    copyItem: "Weidian-hivatkozás másolása",
    copyStyle: "A változat hivatkozásának másolása",
    styles: "Változatok",
    qc: "Minőség-ellenőrzési fotók",
    detailPhotos: "Részletfotók",
    noQc: "Nincsenek minőség-ellenőrzési fotók.",
    noStyles: "Nincsenek megadva választható változatok.",
    copied: "Másolva",
    copyManually: "Jelöld ki és másold ki a hivatkozást.",
    chooseOptions: "Lehetőségek kiválasztása",
    option: "Lehetőség",
    size: "Méret",
    color: "Szín",
    skuChoice: "Válassz minden csoportból egy lehetőséget, hogy kimásolhasd a kiválasztott változat hivatkozását.",
    productId: "Termékazonosító",
  },
};



const languages = {
  en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français',
  it: 'Italiano', pl: 'Polski', pt: 'Português', 'zh-CN': '简体中文',
  nl:'Nederlands', ro:'Română', sv:'Svenska', da:'Dansk', fi:'Suomi', el:'Ελληνικά',
  cs:'Čeština', hu:'Magyar', bg:'Български', sk:'Slovenčina', hr:'Hrvatski',
  ja:'日本語', ko:'한국어', vi:'Tiếng Việt', th:'ไทย', id:'Bahasa Indonesia'
};

const fields = 'home sheet categories register hero intro browse search placeholder latest all price buy next prev empty retry error gallery back faq q1 a1 q2 a2 q3 a3 page language'.split(' ');
const messages = {
  en: [
    'Home','Spreadsheet','Categories','Register','UIDBuy Spreadsheet','Explore the catalog, compare seller photos and open the item on UIDBuy.',
    'Browse the spreadsheet','Search','Search shoes, jackets, bags…','Latest products','All products','Item price','Open on UIDBuy','Next','Previous',
    'No matching products. Try another search.','Try again','The catalog could not be loaded.','Product photos','Back','FAQ',
    'Where do I place an order?','Open the product on UIDBuy to choose your options and place your order.',
    'What does the price include?','The catalog shows the listed item price. Check the selected option, fees and shipping on UIDBuy.',
    'Who provides the photos?','The gallery shows images from the original product listing. For warehouse QC photos, check your order on UIDBuy.',
    'Page','Language'],
  de: [
    'Startseite','Produkttabelle','Kategorien','Registrieren','UIDBuy-Produkttabelle','Durchsuche den Katalog, vergleiche die Verkäuferfotos und öffne den Artikel auf UIDBuy.',
    'Produkttabelle ansehen','Suchen','Schuhe, Jacken, Taschen suchen…','Neueste Artikel','Alle Artikel','Artikelpreis','Auf UIDBuy öffnen','Weiter','Zurück',
    'Keine passenden Artikel. Versuche einen anderen Suchbegriff.','Erneut versuchen','Der Katalog konnte nicht geladen werden.','Produktbilder','Zurück','Häufige Fragen',
    'Wo kann ich bestellen?','Öffne den Artikel auf UIDBuy, wähle die gewünschte Variante und gib dort deine Bestellung auf.',
    'Was ist im Preis enthalten?','Der Katalog zeigt den angegebenen Artikelpreis. Prüfe Variante, Gebühren und Versand auf UIDBuy.',
    'Woher stammen die Fotos?','Die Galerie zeigt die Bilder aus dem ursprünglichen Angebot. Fotos der Qualitätskontrolle findest du bei deiner Bestellung auf UIDBuy.',
    'Seite','Sprache'],
  es: [
    'Inicio','Hoja de cálculo','Categorías','Registrarse','Hoja de cálculo de UIDBuy','Explora el catálogo, compara las fotos del vendedor y abre el artículo en UIDBuy.',
    'Explorar la hoja de cálculo','Buscar','Buscar zapatos, chaquetas, bolsos…','Últimos artículos','Todos los artículos','Precio del artículo','Abrir en UIDBuy','Siguiente','Anterior',
    'No se encontraron artículos. Prueba con otra búsqueda.','Reintentar','No se pudo cargar el catálogo.','Fotos del artículo','Volver','Preguntas frecuentes',
    '¿Dónde hago el pedido?','Abre el artículo en UIDBuy para elegir una variante y hacer el pedido.',
    '¿Qué incluye el precio?','El catálogo muestra el precio anunciado. Comprueba la variante elegida, las comisiones y el envío en UIDBuy.',
    '¿De dónde vienen las fotos?','La galería muestra las imágenes del anuncio original. Consulta las fotos de control de calidad en tu pedido de UIDBuy.',
    'Página','Idioma'],
  fr: [
    'Accueil','Tableur','Catégories',"S’inscrire",'Tableur UIDBuy','Parcourez le catalogue, comparez les photos du vendeur et ouvrez la fiche sur UIDBuy.',
    'Parcourir le tableur','Rechercher','Rechercher des chaussures, vestes, sacs…','Derniers articles','Tous les articles','Prix de l’article','Ouvrir sur UIDBuy','Suivant','Précédent',
    'Aucun article trouvé. Essayez un autre terme.','Réessayer','Impossible de charger le catalogue.','Photos de l’article','Retour','Questions fréquentes',
    'Où passer commande ?','Ouvrez la fiche sur UIDBuy pour choisir une variante et passer commande.',
    'Que comprend le prix ?','Le catalogue affiche le prix annoncé de l’article. Vérifiez la variante, les frais et la livraison sur UIDBuy.',
    'D’où viennent les photos ?','La galerie reprend les images de l’annonce d’origine. Consultez les photos du contrôle qualité dans votre commande UIDBuy.',
    'Page','Langue'],
  it: [
    'Home','Foglio di calcolo','Categorie','Registrati','Foglio di calcolo UIDBuy','Esplora il catalogo, confronta le foto del venditore e apri il prodotto su UIDBuy.',
    'Sfoglia il foglio di calcolo','Cerca','Cerca scarpe, giacche, borse…','Ultimi prodotti','Tutti i prodotti','Prezzo del prodotto','Apri su UIDBuy','Avanti','Indietro',
    'Nessun prodotto trovato. Prova un altro termine.','Riprova','Impossibile caricare il catalogo.','Foto del prodotto','Indietro','Domande frequenti',
    'Dove posso ordinare?','Apri il prodotto su UIDBuy per scegliere la variante ed effettuare l’ordine.',
    'Cosa include il prezzo?','Il catalogo mostra il prezzo indicato per il prodotto. Verifica variante, commissioni e spedizione su UIDBuy.',
    'Chi fornisce le foto?','La galleria mostra le immagini dell’annuncio originale. Trovi le foto del controllo qualità nel tuo ordine su UIDBuy.',
    'Pagina','Lingua'],
  pl: [
    'Strona główna','Arkusz produktów','Kategorie','Zarejestruj się','Arkusz produktów UIDBuy','Przeglądaj katalog, porównuj zdjęcia sprzedawcy i otwieraj produkty w UIDBuy.',
    'Przeglądaj arkusz','Szukaj','Szukaj butów, kurtek, toreb…','Najnowsze produkty','Wszystkie produkty','Cena produktu','Otwórz w UIDBuy','Dalej','Wstecz',
    'Brak pasujących produktów. Spróbuj innej frazy.','Spróbuj ponownie','Nie udało się wczytać katalogu.','Zdjęcia produktu','Wstecz','Częste pytania',
    'Gdzie złożyć zamówienie?','Otwórz produkt w UIDBuy, wybierz wariant i złóż zamówienie.',
    'Co obejmuje cena?','Katalog podaje cenę produktu z oferty. Sprawdź wybrany wariant, opłaty i koszt wysyłki w UIDBuy.',
    'Skąd pochodzą zdjęcia?','Galeria zawiera zdjęcia z oryginalnej oferty. Zdjęcia z kontroli jakości znajdziesz w swoim zamówieniu w UIDBuy.',
    'Strona','Język'],
  pt: [
    'Início','Planilha','Categorias','Criar conta','Planilha UIDBuy','Explore o catálogo, compare as fotos do vendedor e abra o produto na UIDBuy.',
    'Explorar a planilha','Buscar','Buscar calçados, jaquetas, bolsas…','Produtos recentes','Todos os produtos','Preço do produto','Abrir na UIDBuy','Próxima','Anterior',
    'Nenhum produto encontrado. Tente outro termo.','Tentar novamente','Não foi possível carregar o catálogo.','Fotos do produto','Voltar','Perguntas frequentes',
    'Onde faço o pedido?','Abra o produto na UIDBuy para escolher a variante e fazer o pedido.',
    'O que o preço inclui?','O catálogo mostra o preço anunciado do produto. Confira a variante escolhida, as taxas e o frete na UIDBuy.',
    'De onde vêm as fotos?','A galeria mostra as imagens do anúncio original. Consulte as fotos do controle de qualidade no seu pedido na UIDBuy.',
    'Página','Idioma'],
  'zh-CN': [
    '首页','电子表格','商品分类','注册','UIDBuy 商品电子表格','浏览商品、对比卖家图片，选好后前往 UIDBuy 查看商品。',
    '浏览电子表格','搜索','搜索鞋子、夹克、包袋…','最新商品','全部商品','商品价格','在 UIDBuy 查看','下一页','上一页',
    '没有找到匹配的商品，试试其他关键词。','重新加载','暂时无法加载商品目录。','商品图片','返回','常见问题',
    '在哪里下单？','打开商品的 UIDBuy 页面，选择款式、尺码和数量后下单。',
    '显示的价格包含什么？','目录展示商品标价。所选款式的实际价格、服务费和运费请在 UIDBuy 核对。',
    '商品图片来自哪里？','相册展示原商品页面提供的图片。仓库质检照片请在对应的 UIDBuy 订单中查看。',
    '页','语言']
};

const copy = Object.fromEntries(Object.entries(messages).map(([lang, values]) => {
  if (values.length !== fields.length) throw new Error('Incomplete translations for ' + lang);
  return [lang, Object.fromEntries(fields.map((field, index) => [field, values[index]]))];
}));


const featureFields = 'currency fxError imgSearch uploadImage imageUrl imageHint searching matches imageError agents copyItem copyStyle styles qc detailPhotos noQc noStyles copied copyManually chooseOptions option size color skuChoice productId'.split(' ');
const featureMessages = {
  en: [
    'Currency','Exchange rates unavailable. Showing the original price.','Image search','Choose a photo','Image URL','Choose a photo or paste a catalog image URL.','Comparing photos…','Similar products','Could not read the image. Try a JPG, PNG, WebP or a catalog image URL.',
    'Other buying agents','Copy Weidian link','Copy style link','Styles','QC photos','Detail photos','No QC photos supplied.','No style options supplied.','Copied','Select and copy the link.','Choose options','Option','Size','Color','Select each option to copy the link for that variant.','Product ID'],
  de: [
    'Währung','Wechselkurse nicht verfügbar. Der Originalpreis wird angezeigt.','Bildersuche','Foto auswählen','Bild-URL','Wähle ein Foto oder füge die URL eines Katalogbilds ein.','Fotos werden verglichen…','Ähnliche Artikel','Bild nicht lesbar. Versuche ein JPG, PNG, WebP oder die URL eines Katalogbilds.',
    'Weitere Einkaufsagenten','Weidian-Link kopieren','Variantenlink kopieren','Varianten','QC-Fotos','Detailfotos','Keine QC-Fotos vorhanden.','Keine Varianten angegeben.','Kopiert','Link markieren und kopieren.','Optionen wählen','Option','Größe','Farbe','Wähle alle Optionen aus, um den Link für diese Variante zu kopieren.','Artikel-ID'],
  es: [
    'Moneda','Tipos de cambio no disponibles. Se muestra el precio original.','Búsqueda por imagen','Elegir una foto','URL de la imagen','Elige una foto o pega la URL de una imagen del catálogo.','Comparando fotos…','Productos similares','No se pudo leer la imagen. Prueba con un archivo JPG, PNG o WebP o con la URL de una imagen del catálogo.',
    'Otros agentes de compra','Copiar enlace de Weidian','Copiar enlace de la variante','Variantes','Fotos de control de calidad','Fotos de detalle','No hay fotos de control de calidad disponibles.','No se han indicado variantes.','Copiado','Selecciona y copia el enlace.','Elegir opciones','Opción','Talla','Color','Selecciona todas las opciones para copiar el enlace de esa variante.','ID del producto'],
  fr: [
    'Devise','Taux de change indisponibles. Le prix d’origine est affiché.','Recherche par image','Choisir une photo','URL de l’image','Choisissez une photo ou collez l’URL d’une image du catalogue.','Comparaison des photos…','Articles similaires','Image illisible. Essayez un fichier JPG, PNG ou WebP, ou l’URL d’une image du catalogue.',
    'Autres agents d’achat','Copier le lien Weidian','Copier le lien de la variante','Variantes','Photos de contrôle qualité','Photos de détail','Aucune photo de contrôle qualité fournie.','Aucune variante indiquée.','Copié','Sélectionnez et copiez le lien.','Choisir les options','Option','Taille','Couleur','Choisissez chaque option pour copier le lien de cette variante.','Identifiant du produit'],
  it: [
    'Valuta','Tassi di cambio non disponibili. Viene mostrato il prezzo originale.','Ricerca per immagine','Scegli una foto','URL immagine','Scegli una foto o incolla l’URL di un’immagine del catalogo.','Confronto delle foto…','Prodotti simili','Impossibile leggere l’immagine. Prova un file JPG, PNG o WebP oppure l’URL di un’immagine del catalogo.',
    'Altri agenti di acquisto','Copia il link Weidian','Copia il link della variante','Varianti','Foto del controllo qualità','Foto dei dettagli','Nessuna foto del controllo qualità disponibile.','Nessuna variante indicata.','Copiato','Seleziona e copia il link.','Scegli le opzioni','Opzione','Taglia','Colore','Seleziona tutte le opzioni per copiare il link della variante.','ID prodotto'],
  pl: [
    'Waluta','Kursy walut są niedostępne. Podano cenę oryginalną.','Wyszukiwanie obrazem','Wybierz zdjęcie','Adres URL zdjęcia','Wybierz zdjęcie lub wklej adres zdjęcia z katalogu.','Porównywanie zdjęć…','Podobne produkty','Nie udało się odczytać zdjęcia. Użyj pliku JPG, PNG lub WebP albo adresu zdjęcia z katalogu.',
    'Inni pośrednicy zakupowi','Kopiuj link do Weidian','Kopiuj link do wariantu','Warianty','Zdjęcia z kontroli jakości','Zdjęcia szczegółów','Brak zdjęć z kontroli jakości.','Brak dostępnych wariantów.','Skopiowano','Zaznacz i skopiuj link.','Wybierz opcje','Opcja','Rozmiar','Kolor','Wybierz wszystkie opcje, aby skopiować link do wariantu.','ID produktu'],
  pt: [
    'Moeda','Taxas de câmbio indisponíveis. O preço original é exibido.','Busca por imagem','Escolher uma foto','URL da imagem','Escolha uma foto ou cole a URL de uma imagem do catálogo.','Comparando fotos…','Produtos semelhantes','Não foi possível ler a imagem. Tente um arquivo JPG, PNG ou WebP ou a URL de uma imagem do catálogo.',
    'Outros agentes de compra','Copiar link da Weidian','Copiar link da variante','Variantes','Fotos do controle de qualidade','Fotos dos detalhes','Nenhuma foto do controle de qualidade disponível.','Nenhuma variante informada.','Copiado','Selecione e copie o link.','Escolher opções','Opção','Tamanho','Cor','Selecione cada opção para copiar o link desta variante.','ID do produto'],
  'zh-CN': [
    '货币','汇率暂不可用，显示原币价格。','以图搜商品','选择图片','图片网址','选择一张照片，或粘贴商品目录中的图片网址。','正在比对图片…','相似商品','无法读取图片，请尝试 JPG、PNG、WebP 格式，或使用商品目录中的图片网址。',
    '其他代购平台','复制微店链接','复制款式链接','款式','质检照片','商品详情图','暂无质检照片。','暂无款式选项。','已复制','请选中并复制链接。','选择规格','选项','尺码','颜色','选好各项规格后，即可复制该款式的链接。','商品编号']
};
for (const [lang, values] of Object.entries(featureMessages)) {
  if (values.length !== featureFields.length) throw new Error('Missing feature labels for ' + lang);
  featureFields.forEach((field,index) => { copy[lang][field] = values[index]; });
}

// Column order follows languages. Keep marketplace names, model numbers and SKU suffixes intact.
const terms = [
 ['All Products','Alle Artikel','Todos los artículos','Tous les articles','Tutti i prodotti','Wszystkie produkty','Todos os produtos','全部商品'],
 ['Hoodies/Sweaters','Hoodies/Pullover','Sudaderas/Jerséis','Sweats à capuche/Pulls','Felpe con cappuccio/Maglioni','Bluzy z kapturem/Swetry','Moletons/Suéteres','连帽衫/毛衣'],
 ['Pants/Shorts','Hosen/Shorts','Pantalones/Pantalones cortos','Pantalons/Shorts','Pantaloni/Pantaloncini','Spodnie/Szorty','Calças/Shorts','长裤/短裤'],
 ['Other Stuff','Sonstiges','Otros artículos','Autres articles','Altri articoli','Pozostałe produkty','Outros produtos','其他商品'],
 ['Short Sets','Sommersets','Conjuntos cortos','Ensembles courts','Completi corti','Komplety letnie','Conjuntos curtos','短装套装'],
 ['T-Shirts','T-Shirts','Camisetas','T-shirts','Magliette','Koszulki','Camisetas','T恤'],
 ['Sweatshirts','Sweatshirts','Sudaderas','Sweats','Felpe','Bluzy','Moletons','卫衣'],
 ['Hoodies','Kapuzenpullover','Sudaderas con capucha','Sweats à capuche','Felpe con cappuccio','Bluzy z kapturem','Moletons com capuz','连帽衫'],
 ['Sweaters','Pullover','Jerséis','Pulls','Maglioni','Swetry','Suéteres','毛衣'],
 ['Jackets','Jacken','Chaquetas','Vestes','Giacche','Kurtki','Jaquetas','夹克'],
 ['Shoes','Schuhe','Zapatos','Chaussures','Scarpe','Buty','Calçados','鞋子'],
 ['Headwear','Kopfbedeckungen','Gorras y sombreros','Couvre-chefs','Copricapi','Nakrycia głowy','Bonés e chapéus','帽饰'],
 ['Accessories','Accessoires','Accesorios','Accessoires','Accessori','Akcesoria','Acessórios','配饰'],
 ['Electronics','Elektronik','Electrónica','Électronique','Elettronica','Elektronika','Eletrônicos','电子产品'],
 ['Jersey','Trikots','Camisetas deportivas','Maillots','Maglie sportive','Koszulki sportowe','Camisas esportivas','球衣'],
 ['Shorts','Shorts','Pantalones cortos','Shorts','Pantaloncini','Szorty','Shorts','短裤'],
 ['Pants','Hosen','Pantalones','Pantalons','Pantaloni','Spodnie','Calças','长裤'],
 ['Bags','Taschen','Bolsos','Sacs','Borse','Torby','Bolsas','包袋'],
 ['Wallets','Geldbörsen','Carteras','Portefeuilles','Portafogli','Portfele','Carteiras','钱包'],
 ['Sneakers','Sneaker','Zapatillas','Baskets','Sneakers','Sneakersy','Tênis','运动鞋'],
 ['Socks','Socken','Calcetines','Chaussettes','Calze','Skarpety','Meias','袜子'],
 ['Watches','Uhren','Relojes','Montres','Orologi','Zegarki','Relógios','手表'],
 ['Jewelry','Schmuck','Joyas','Bijoux','Gioielli','Biżuteria','Joias','首饰']
];
const codes = Object.keys(languages);
for (const row of terms) {
  for (const code of catalogLanguages) row.push(catalogWords[code].get(row[0].toLowerCase()) || row[0]);
}
function key(text) {
  return String(text).normalize('NFKC').trim().toLowerCase().replace(/[-_]/g,' ').replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ');
}

const titleRows = `
closed-toe roman sandals|Closed-toe Roman sandals|Geschlossene Römersandalen|Sandalias romanas de punta cerrada|Spartiates à bout fermé|Sandali alla romana a punta chiusa|Sandały rzymianki z zakrytymi palcami|Sandálias romanas de bico fechado|包头罗马凉鞋
distressed paint-splatter jeans|Distressed paint-splatter jeans|Jeans in Used-Optik mit Farbspritzern|Vaqueros desgastados con salpicaduras de pintura|Jean usé à éclaboussures de peinture|Jeans effetto vissuto con schizzi di vernice|Przecierane dżinsy z efektem farby|Jeans desgastados com respingos de tinta|做旧泼墨牛仔裤
lace-up breathable high-top sneakers|Breathable lace-up high-top sneakers|Atmungsaktive High-Top-Sneaker mit Schnürung|Zapatillas altas transpirables con cordones|Baskets montantes respirantes à lacets|Sneaker alte traspiranti con lacci|Sznurowane przewiewne sneakersy za kostkę|Tênis de cano alto respiráveis com cadarço|透气系带高帮运动鞋
high-top sneakers|High-top sneakers|High-Top-Sneaker|Zapatillas altas|Baskets montantes|Sneaker alte|Sneakersy za kostkę|Tênis de cano alto|高帮运动鞋
low-top sneakers|Low-top sneakers|Low-Top-Sneaker|Zapatillas bajas|Baskets basses|Sneaker basse|Niskie sneakersy|Tênis de cano baixo|低帮运动鞋
high-top|high-top|hoch geschnitten|de caña alta|montant|a collo alto|za kostkę|de cano alto|高帮
low-top|low-top|niedrig geschnitten|de caña baja|bas|a collo basso|z niską cholewką|de cano baixo|低帮
lace-up|lace-up|mit Schnürung|con cordones|à lacets|con lacci|sznurowane|com cadarço|系带
breathable|breathable|atmungsaktiv|transpirable|respirant|traspirante|przewiewne|respirável|透气
colorful|multicolored|mehrfarbig|multicolor|multicolore|multicolore|wielokolorowe|multicolorido|多彩
lambswool|lambswool|Lammwolle|lana de cordero|laine d’agneau|lana d’agnello|wełna jagnięca|lã de cordeiro|羊羔毛
gradient|gradient|Farbverlauf|degradado|dégradé|sfumato|gradient|degradê|渐变
fabric|fabric|Stoff|tejido|tissu|tessuto|tkanina|tecido|织物
non-slip|non-slip|rutschfest|antideslizante|antidérapant|antiscivolo|antypoślizgowe|antiderrapante|防滑
wear-resistant|wear-resistant|abriebfest|resistente al desgaste|résistant à l’usure|resistente all’usura|odporne na ścieranie|resistente ao desgaste|耐磨
glossy finish|glossy finish|Glanzfinish|acabado brillante|finition brillante|finitura lucida|błyszczące wykończenie|acabamento brilhante|亮面
athletic shoes|Athletic shoes|Sportschuhe|Calzado deportivo|Chaussures de sport|Scarpe sportive|Buty sportowe|Calçados esportivos|运动鞋
embroidered|embroidered|bestickt|bordado|brodé|ricamato|haftowane|bordado|刺绣
platform beach sandals|Platform beach sandals|Plateau-Strandsandalen|Sandalias de playa con plataforma|Sandales de plage à plateforme|Sandali da spiaggia con plateau|Sandały plażowe na platformie|Sandálias de praia com plataforma|厚底沙滩凉鞋
studded|studded|mit Nieten|con tachuelas|clouté|con borchie|z ćwiekami|com tachas|铆钉装饰
warm coat|Warm coat|Warmer Mantel|Abrigo cálido|Manteau chaud|Cappotto caldo|Ciepły płaszcz|Casaco quente|保暖外套
pants/shorts|Pants & shorts|Hosen und Shorts|Pantalones y shorts|Pantalons et shorts|Pantaloni e shorts|Spodnie i szorty|Calças e shorts|裤装与短裤
hoodies/sweaters|Hoodies & sweaters|Hoodies und Pullover|Sudaderas y jerséis|Sweats à capuche et pulls|Felpe e maglioni|Bluzy z kapturem i swetry|Moletons e suéteres|连帽衫与毛衣
short sets,short set|Short set|Sommer-Set|Conjunto corto|Ensemble court|Completo corto|Komplet z szortami|Conjunto com shorts|短装套装
other stuff|Other items|Sonstiges|Otros artículos|Autres articles|Altri articoli|Pozostałe produkty|Outros produtos|其他商品
headwear|Headwear|Kopfbedeckung|Gorro o sombrero|Couvre-chef|Copricapo|Nakrycia głowy|Bonés e chapéus|帽饰
accessories|Accessories|Accessoires|Accesorios|Accessoires|Accessori|Akcesoria|Acessórios|配饰
electronics|Electronics|Elektronik|Electrónica|Électronique|Elettronica|Elektronika|Eletrônicos|电子产品
quilted jacket|Quilted jacket|Steppjacke|Chaqueta acolchada|Veste matelassée|Giacca trapuntata|Kurtka pikowana|Jaqueta matelassê|绗缝夹克
puffer jacket,down jacket,down jackets,down coat|Down jacket|Daunenjacke|Plumífero|Doudoune|Piumino|Kurtka puchowa|Jaqueta de plumas|羽绒服
windbreaker,windbreakers|Windbreaker|Windjacke|Cortavientos|Coupe-vent|Giacca a vento|Wiatrówka|Corta-vento|防风夹克
knitted hat,beanie,beanies|Beanie|Strickmütze|Gorro de punto|Bonnet|Berretto in maglia|Czapka dzianinowa|Gorro de tricô|针织帽
bucket hat|Bucket hat|Fischerhut|Sombrero de pescador|Bob|Cappello da pescatore|Kapelusz rybacki|Chapéu bucket|渔夫帽
baseball cap|Baseball cap|Baseballkappe|Gorra de béisbol|Casquette de baseball|Cappellino da baseball|Czapka z daszkiem|Boné de beisebol|棒球帽
long sleeved shirt,long-sleeved shirt,long sleeve shirt|Long-sleeved shirt|Langarmhemd|Camisa de manga larga|Chemise à manches longues|Camicia a maniche lunghe|Koszula z długim rękawem|Camisa de manga longa|长袖衬衫
short sleeved shirt,short sleeve shirt|Short-sleeved shirt|Kurzarmhemd|Camisa de manga corta|Chemise à manches courtes|Camicia a maniche corte|Koszula z krótkim rękawem|Camisa de manga curta|短袖衬衫
longsleeves,longsleeve,long-sleeve t-shirt,long sleeve t-shirt,long-sleeved t-shirt|Long-sleeved T-shirt|Langarmshirt|Camiseta de manga larga|T-shirt à manches longues|Maglietta a maniche lunghe|Koszulka z długim rękawem|Camiseta de manga longa|长袖T恤
hoodies,hoodie,hooded sweatshirt,hoodi|Hoodie|Kapuzenpullover|Sudadera con capucha|Sweat à capuche|Felpa con cappuccio|Bluza z kapturem|Moletom com capuz|连帽衫
sweatshirts,sweatshirt,sweatsirt,sudadera,sudaderas|Sweatshirt|Sweatshirt|Sudadera|Sweat|Felpa|Bluza|Moletom|卫衣
sweaters,sweater,pullover,jumper|Sweater|Pullover|Jersey|Pull|Maglione|Sweter|Suéter|毛衣
t-shirts,t-shirt,t shirts,t shirt,tshirts,tshirt,t-sirt,t-shir,tees,tee,camiseta,camisetas|T-shirt|T-Shirt|Camiseta|T-shirt|Maglietta|Koszulka|Camiseta|T恤
denim jacket|Denim jacket|Jeansjacke|Chaqueta vaquera|Veste en jean|Giacca di jeans|Kurtka dżinsowa|Jaqueta jeans|牛仔夹克
jackets,jacket,cazadora,cazadoras,chaqueta|Jacket|Jacke|Chaqueta|Veste|Giacca|Kurtka|Jaqueta|夹克
cardigans,cardigan|Cardigan|Strickjacke|Cárdigan|Gilet en maille|Cardigan|Kardigan|Cardigã|针织开衫
coats,coat|Coat|Mantel|Abrigo|Manteau|Cappotto|Płaszcz|Casaco|大衣
vests,vest,chaleco|Vest|Weste|Chaleco|Gilet|Gilet|Kamizelka|Colete|背心
shirts,shirt,camisa|Shirt|Hemd|Camisa|Chemise|Camicia|Koszula|Camisa|衬衫
polo shirt,polo shirts,polo|Polo shirt|Poloshirt|Polo|Polo|Polo|Koszulka polo|Camisa polo|Polo衫
football jerseys,football jersey,soccer jersey|Football jersey|Fußballtrikot|Camiseta de fútbol|Maillot de football|Maglia da calcio|Koszulka piłkarska|Camisa de futebol|足球球衣
jerseys,jersey|Jersey|Trikot|Camiseta deportiva|Maillot|Maglia sportiva|Koszulka sportowa|Camisa esportiva|球衣
trousers,pants,pantalones|Pants|Hose|Pantalón|Pantalon|Pantaloni|Spodnie|Calças|长裤
sweatpants,joggers|Sweatpants|Jogginghose|Pantalón de chándal|Pantalon de jogging|Pantaloni da tuta|Spodnie dresowe|Calça de moletom|运动裤
cargo pants,cargo trousers|Cargo pants|Cargohose|Pantalón cargo|Pantalon cargo|Pantaloni cargo|Bojówki|Calça cargo|工装裤
shorts|Shorts|Shorts|Pantalón corto|Short|Shorts|Szorty|Shorts|短裤
jeans,jean|Jeans|Jeans|Vaqueros|Jean|Jeans|Dżinsy|Jeans|牛仔裤
tracksuits,tracksuit|Tracksuit|Trainingsanzug|Chándal|Survêtement|Tuta sportiva|Dres|Agasalho|运动套装
suits,suit,sets,set|Set|Set|Conjunto|Ensemble|Completo|Komplet|Conjunto|套装
underwear|Underwear|Unterwäsche|Ropa interior|Sous-vêtements|Intimo|Bielizna|Roupa íntima|内衣
briefs,boxers,boxer|Underpants|Unterhose|Calzoncillos|Slip|Mutande|Majtki|Cueca|内裤
tights,leggings|Leggings|Leggings|Mallas|Legging|Leggings|Legginsy|Legging|紧身裤
bikini,bikinis|Bikini|Bikini|Bikini|Bikini|Bikini|Bikini|Biquíni|比基尼
dress,dresses|Dress|Kleid|Vestido|Robe|Abito|Sukienka|Vestido|连衣裙
shoes,shoe,zapatos|Shoes|Schuhe|Zapatos|Chaussures|Scarpe|Buty|Calçados|鞋款
sneakers,sneaker,trainers,zapatillas|Sneakers|Sneaker|Zapatillas|Baskets|Sneaker|Sneakersy|Tênis|运动鞋
slides,slide,slippers,slipper|Slippers|Pantoletten|Chanclas|Mules|Ciabatte|Klapki|Chinelos|拖鞋
sandals,sandal|Sandals|Sandalen|Sandalias|Sandales|Sandali|Sandały|Sandálias|凉鞋
boots,boot|Boots|Stiefel|Botas|Bottes|Stivali|Buty z cholewką|Botas|靴子
loafers,loafer|Loafers|Slipper|Mocasines|Mocassins|Mocassini|Mokasyny|Mocassins|乐福鞋
socks,sock|Socks|Socken|Calcetines|Chaussettes|Calze|Skarpety|Meias|袜子
phone case,phone cases,mobile phone case|Phone case|Handyhülle|Funda de móvil|Coque de téléphone|Custodia per telefono|Etui na telefon|Capa de celular|手机壳
shoulder bag,crossbody bag,messenger bag|Shoulder bag|Umhängetasche|Bandolera|Sac à bandoulière|Borsa a tracolla|Torba na ramię|Bolsa tiracolo|斜挎包
tote bag,shopping bag|Tote bag|Tragetasche|Bolso tote|Cabas|Borsa shopper|Torba na zakupy|Bolsa de compras|托特包
bags,bag,bolso,bolsos|Bag|Tasche|Bolso|Sac|Borsa|Torba|Bolsa|包
handbags,handbag,purse|Handbag|Handtasche|Bolso de mano|Sac à main|Borsa a mano|Torebka|Bolsa de mão|手提包
backpack,backpacks|Backpack|Rucksack|Mochila|Sac à dos|Zaino|Plecak|Mochila|双肩包
wallets,wallet,walle,cartera|Wallet|Geldbörse|Cartera|Portefeuille|Portafoglio|Portfel|Carteira|钱包
card holder,cardholder|Card holder|Kartenetui|Tarjetero|Porte-cartes|Portacarte|Etui na karty|Porta-cartões|卡包
belts,belt,cinturón|Belt|Gürtel|Cinturón|Ceinture|Cintura|Pasek|Cinto|腰带
bracelets,bracelet,bangle,brazalete|Bracelet|Armband|Pulsera|Bracelet|Bracciale|Bransoletka|Pulseira|手链
necklaces,necklace|Necklace|Halskette|Collar|Collier|Collana|Naszyjnik|Colar|项链
earrings,earring|Earrings|Ohrringe|Pendientes|Boucles d’oreilles|Orecchini|Kolczyki|Brincos|耳环
rings,ring|Ring|Ring|Anillo|Bague|Anello|Pierścionek|Anel|戒指
watches,watch,reloj|Watch|Armbanduhr|Reloj|Montre|Orologio|Zegarek|Relógio|腕表
scarves,scarf|Scarf|Schal|Bufanda|Écharpe|Sciarpa|Szalik|Cachecol|围巾
hats,hat|Hat|Hut|Sombrero|Chapeau|Cappello|Kapelusz|Chapéu|帽子
caps,cap,gorra|Cap|Kappe|Gorra|Casquette|Cappellino|Czapka z daszkiem|Boné|棒球帽
sunglasses,sunglass|Sunglasses|Sonnenbrille|Gafas de sol|Lunettes de soleil|Occhiali da sole|Okulary przeciwsłoneczne|Óculos de sol|太阳镜
glasses,eyeglasses|Glasses|Brille|Gafas|Lunettes|Occhiali|Okulary|Óculos|眼镜
jewelry,jewellery|Jewelry|Schmuck|Joyas|Bijoux|Gioielli|Biżuteria|Joias|珠宝
perfumes,perfume,fragrance|Perfume|Parfüm|Perfume|Parfum|Profumo|Perfumy|Perfume|香水
gloves,glove|Gloves|Handschuhe|Guantes|Gants|Guanti|Rękawiczki|Luvas|手套
keychain,keyring|Key ring|Schlüsselanhänger|Llavero|Porte-clés|Portachiavi|Brelok|Chaveiro|钥匙扣
earbuds,earphones,headphones|Headphones|Kopfhörer|Auriculares|Écouteurs|Cuffie|Słuchawki|Fones de ouvido|耳机
hairdryer,hair dryer|Hair dryer|Haartrockner|Secador|Sèche-cheveux|Asciugacapelli|Suszarka do włosów|Secador de cabelo|吹风机
speakers,speaker|Speaker|Lautsprecher|Altavoz|Enceinte|Altoparlante|Głośnik|Alto-falante|扬声器
umbrella|Umbrella|Regenschirm|Paraguas|Parapluie|Ombrello|Parasol|Guarda-chuva|雨伞
plush|Plush toy|Plüschtier|Peluche|Peluche|Peluche|Pluszak|Pelúcia|毛绒玩具
mechanical watch|Mechanical watch|Mechanische Uhr|Reloj mecánico|Montre mécanique|Orologio meccanico|Zegarek mechaniczny|Relógio mecânico|机械表
styles,style,estilos|styles|Varianten|variantes|variantes|varianti|warianty|variantes|款式
colors,colours,color,colour,colores|colors|Farben|colores|coloris|colori|kolory|cores|配色
high quality,top quality,best quality|high quality|hochwertig|alta calidad|haute qualité|alta qualità|wysoka jakość|alta qualidade|高品质
high version|high version|höhere Ausführung|versión superior|version supérieure|versione superiore|wersja premium|versão premium|高配版
collection|collection|Kollektion|colección|collection|collezione|kolekcja|coleção|系列
series|series|Serie|serie|série|serie|seria|série|系列
version|version|Ausführung|versión|version|versione|wersja|versão|版本
women’s,women's,womens,women,woman,ladies|women’s|Damen|mujer|femme|donna|damskie|feminino|女款
men’s,men's,mens,men,man|men’s|Herren|hombre|homme|uomo|męskie|masculino|男款
children,kids|kids|Kinder|infantil|enfant|bambini|dziecięce|infantil|儿童
zip up,zip-up|zip-up|mit Reißverschluss|con cremallera|zippé|con zip|z zamkiem|com zíper|拉链款
long-sleeved,long sleeved,long sleeve,long sleeves|long sleeves|Langarm|manga larga|manches longues|maniche lunghe|z długim rękawem|mangas longas|长袖
short-sleeved,short sleeved,short sleeve,short sleeves|short sleeves|Kurzarm|manga corta|manches courtes|maniche corte|z krótkim rękawem|mangas curtas|短袖
limited edition|limited edition|Sonderedition|edición limitada|édition limitée|edizione limitata|edycja limitowana|edição limitada|限量版
cotton|cotton|Baumwolle|algodón|coton|cotone|bawełna|algodão|棉
leather|leather|Leder|piel|cuir|pelle|skóra|couro|皮革
canvas|canvas|Canvas|lona|toile|tela|płótno|lona|帆布
denim|denim|Denim|tejido vaquero|denim|denim|denim|jeans|牛仔布
knitted,knit|knit|Strick|punto|maille|maglia|dzianinowy|de tricô|针织
embroidered|embroidered|bestickt|bordado|brodé|ricamato|haftowany|bordado|刺绣
graphic print,printed|printed|bedruckt|estampado|imprimé|stampato|nadruk graficzny|estampa gráfica|印花
quilted|quilted|gesteppt|acolchado|matelassé|trapuntato|pikowany|matelassê|绗缝
distressed|distressed|Used-Look|efecto desgastado|effet usé|effetto usurato|postarzany|desgastado|做旧
slim fit|slim fit|schmale Passform|corte ajustado|coupe ajustée|vestibilità aderente|dopasowany krój|corte ajustado|修身
wide leg|wide leg|weites Bein|pernera ancha|jambes larges|gamba larga|szeroka nogawka|perna larga|阔腿
wireless|wireless|kabellos|inalámbrico|sans fil|senza fili|bezprzewodowy|sem fio|无线
black|black|Schwarz|negro|noir|nero|czarny|preto|黑色
white|white|Weiß|blanco|blanc|bianco|biały|branco|白色
blue|blue|Blau|azul|bleu|blu|niebieski|azul|蓝色
green|green|Grün|verde|vert|verde|zielony|verde|绿色
red|red|Rot|rojo|rouge|rosso|czerwony|vermelho|红色
pink|pink|Rosa|rosa|rose|rosa|różowy|rosa|粉色
grey,gray|grey|Grau|gris|gris|grigio|szary|cinza|灰色
brown|brown|Braun|marrón|marron|marrone|brązowy|marrom|棕色
gold|gold|Gold|dorado|or|oro|złoty|dourado|金色
silver|silver|Silber|plateado|argent|argento|srebrny|prateado|银色
iphone case|iPhone case|iPhone-Hülle|Funda para iPhone|Coque pour iPhone|Custodia per iPhone|Etui na iPhone|Capa de iPhone|iPhone 手机壳
flip-flops,flip flops|Flip-flops|Zehentrenner|Chanclas|Tongs|Infradito|Japonki|Chinelos de dedo|人字拖
clogs|Clogs|Clogs|Zuecos|Sabots|Zoccoli|Chodaki|Tamancos|包头拖鞋
mules|Mules|Pantoletten|Mules|Mules|Sabot|Klapki mule|Mules|穆勒鞋
high heel,high heels|High heels|Pumps|Zapatos de tacón|Talons hauts|Tacchi alti|Buty na obcasie|Sapatos de salto alto|高跟鞋
ski goggles|Ski goggles|Skibrille|Gafas de esquí|Masque de ski|Maschera da sci|Gogle narciarskie|Óculos de esqui|滑雪镜
waist pack,belt bag|Waist pack|Gürteltasche|Riñonera|Sac banane|Marsupio|Nerka|Pochete|腰包
minibag,mini bag|Mini bag|Minitasche|Minibolso|Mini-sac|Mini borsa|Mała torebka|Minibolsa|迷你包
card case|Card case|Kartenetui|Tarjetero|Porte-cartes|Portacarte|Etui na karty|Porta-cartões|卡包
slacks|Slacks|Stoffhose|Pantalón de vestir|Pantalon habillé|Pantaloni eleganti|Spodnie wizytowe|Calças sociais|休闲西裤
zip jacket|Zip jacket|Reißverschlussjacke|Chaqueta con cremallera|Veste zippée|Giacca con zip|Kurtka na zamek|Jaqueta com zíper|拉链夹克
goggles|Goggles|Schutzbrille|Gafas protectoras|Lunettes de protection|Occhiali protettivi|Gogle|Óculos de proteção|护目镜
mask|Mask|Maske|Máscara|Masque|Maschera|Maska|Máscara|面罩
camping mug|Camping mug|Campingbecher|Taza de camping|Tasse de camping|Tazza da campeggio|Kubek turystyczny|Caneca de camping|露营杯
stainless steel|stainless steel|Edelstahl|acero inoxidable|acier inoxydable|acciaio inossidabile|stal nierdzewna|aço inoxidável|不锈钢
drawstring|drawstring|Kordelzug|cordón ajustable|cordon de serrage|coulisse|sznurek|cordão|抽绳
crew neck,crewneck|crew neck|Rundhals|cuello redondo|col rond|girocollo|okrągły dekolt|gola redonda|圆领
crew neck top,yoga top,top|Top|Oberteil|Top|Haut|Top|Top|Blusa|上衣
tanks,tank top|Tank top|Tanktop|Camiseta de tirantes|Débardeur|Canotta|Top bez rękawów|Regata|吊带背心
new arrival,new arrivals|new arrival|Neuheit|novedad|nouveauté|novità|nowość|novidade|新款
new|new|neu|nuevo|nouveau|nuovo|nowy|novo|新款
classic|classic|klassisch|clásico|classique|classico|klasyczny|clássico|经典款
loose-fitting,loose fitting,loose|loose fit|weite Passform|corte holgado|coupe ample|vestibilità ampia|luźny krój|modelagem ampla|宽松版型
casual|casual|lässig|informal|décontracté|casual|codzienny|casual|休闲
comfortable|comfortable|bequem|cómodo|confortable|comodo|wygodny|confortável|舒适款
design|design|Design|diseño|design|design|wzór|design|设计
new design|new design|neues Design|nuevo diseño|nouveau design|nuovo design|nowy wzór|novo design|新设计
patchwork|patchwork|Patchwork|patchwork|patchwork|patchwork|patchwork|patchwork|拼接
striped|striped|gestreift|a rayas|rayé|a righe|w paski|listrado|条纹
crew|crew|Crew|crew|crew|crew|o okrągłym dekolcie|de gola redonda|圆领
lightweight|lightweight|leicht|ligero|léger|leggero|lekki|leve|轻量
reversible|reversible|wendbar|reversible|réversible|reversibile|dwustronny|reversível|双面
winter|winter|Winter|invierno|hiver|inverno|zimowy|de inverno|冬季
sports|sports|Sport|deporte|sport|sport|sportowy|esportivo|运动
vintage|vintage|Vintage|vintage|vintage|vintage|vintage|vintage|复古
fleece|fleece|Fleece|forro polar|polaire|pile|polar|fleece|摇粒绒
printed,print|print|Druck|estampado|imprimé|stampa|nadruk|estampa|印花
pendant|pendant|Anhänger|colgante|pendentif|ciondolo|zawieszka|pingente|吊坠
jewelled,rhinestone|rhinestone|Strass|pedrería|strass|strass|cyrkonie|strass|水钻
half-zip|half zip|halber Reißverschluss|media cremallera|demi-zip|mezza zip|krótki zamek|meio zíper|半拉链
full zip|full zip|durchgehender Reißverschluss|cremallera completa|zip intégral|zip intera|pełny zamek|zíper inteiro|全拉链
best quality,bese quality|high quality|hochwertig|alta calidad|haute qualité|alta qualità|wysoka jakość|alta qualidade|高品质
styles available|styles available|Varianten verfügbar|variantes disponibles|variantes disponibles|varianti disponibili|dostępne warianty|variantes disponíveis|可选款式
best|best|beste|mejor|meilleur|migliore|najlepszy|melhor|优选
stylish|stylish|modisch|de moda|élégant|alla moda|stylowy|elegante|时尚款
and|and|und|y|et|e|i|e|和
with|with|mit|con|avec|con|z|com|带
wind breaker|Windbreaker|Windjacke|Cortavientos|Coupe-vent|Giacca a vento|Wiatrówka|Corta-vento|防风夹克
hair straighteners,hair straightener,straightener|Hair straightener|Haarglätter|Plancha de pelo|Lisseur|Piastra per capelli|Prostownica|Prancha de cabelo|直发器
ski googles|Ski goggles|Skibrille|Gafas de esquí|Masque de ski|Maschera da sci|Gogle narciarskie|Óculos de esqui|滑雪镜
trainers,trainer,snrakersa|Trainers|Sneaker|Zapatillas|Baskets|Sneakers|Sneakersy|Tênis|运动鞋
headset|Headset|Headset|Auriculares|Casque audio|Cuffie|Zestaw słuchawkowy|Headset|耳机
mobile phone,cell phone|Mobile phone|Mobiltelefon|Teléfono móvil|Téléphone portable|Cellulare|Telefon komórkowy|Celular|手机
phone holder|Phone holder|Handyhalterung|Soporte para móvil|Support de téléphone|Supporto per telefono|Uchwyt na telefon|Suporte para celular|手机支架
car mounted|Car-mounted|fürs Auto|para coche|pour voiture|per auto|samochodowy|para carro|车载
puffers,puffer|Puffer jacket|Steppjacke|Chaqueta acolchada|Doudoune|Piumino|Kurtka puchowa|Jaqueta acolchoada|棉服
sunglasses,sunglass|Sunglasses|Sonnenbrille|Gafas de sol|Lunettes de soleil|Occhiali da sole|Okulary przeciwsłoneczne|Óculos de sol|太阳镜
pulsera|Bracelet|Armband|Pulsera|Bracelet|Bracciale|Bransoletka|Pulseira|手链
vestido|Dress|Kleid|Vestido|Robe|Abito|Sukienka|Vestido|连衣裙
bolsa|Bag|Tasche|Bolso|Sac|Borsa|Torba|Bolsa|包袋
pantalón corto,antalón corto|Shorts|Shorts|Pantalón corto|Short|Pantaloncini|Szorty|Shorts|短裤
gift box|Gift box|Geschenkbox|Caja de regalo|Coffret cadeau|Confezione regalo|Pudełko prezentowe|Caixa de presente|礼盒
duffle bag,duffel bag|Travel bag|Reisetasche|Bolsa de viaje|Sac de voyage|Borsone|Torba podróżna|Bolsa de viagem|旅行包
waist bag|Waist bag|Gürteltasche|Riñonera|Sac banane|Marsupio|Nerka|Pochete|腰包
hand luggage|Hand luggage|Handgepäck|Equipaje de mano|Bagage à main|Bagaglio a mano|Bagaż podręczny|Bagagem de mão|随身行李
duffle,duffel|Travel bag|Reisetasche|Bolsa de viaje|Sac de voyage|Borsone|Torba podróżna|Bolsa de viagem|旅行包
flip-flop,flip flop|Flip-flop|Zehentrenner|Chancla|Tong|Infradito|Japonka|Chinelo de dedo|人字拖
dress shirt|Dress shirt|Oberhemd|Camisa de vestir|Chemise habillée|Camicia elegante|Koszula wizytowa|Camisa social|正装衬衫
training shoes,running shoes|Running shoes|Laufschuhe|Zapatillas de running|Chaussures de course|Scarpe da corsa|Buty do biegania|Tênis de corrida|跑鞋
hooded jacket|Hooded jacket|Kapuzenjacke|Chaqueta con capucha|Veste à capuche|Giacca con cappuccio|Kurtka z kapturem|Jaqueta com capuz|连帽夹克
denim shorts|Denim shorts|Jeansshorts|Pantalones cortos vaqueros|Short en jean|Pantaloncini di jeans|Szorty dżinsowe|Shorts jeans|牛仔短裤
boxer briefs|Boxer briefs|Boxershorts|Bóxers|Boxers|Boxer|Bokserki|Cueca boxer|平角内裤
button down shirt|Button-down shirt|Button-down-Hemd|Camisa con cuello abotonado|Chemise à col boutonné|Camicia con colletto button-down|Koszula z kołnierzykiem na guziki|Camisa com colarinho abotoado|纽扣领衬衫
jacket for men|Men’s jacket|Herrenjacke|Chaqueta de hombre|Veste pour homme|Giacca da uomo|Kurtka męska|Jaqueta masculina|男士夹克
sneaker shoes,shoes sneakers|Sneakers|Sneaker|Zapatillas|Baskets|Sneakers|Sneakersy|Tênis|运动鞋
protective case|Protective case|Schutzhülle|Funda protectora|Coque de protection|Custodia protettiva|Etui ochronne|Capa protetora|保护壳
hair clip|Hair clip|Haarspange|Pinza de pelo|Barrette|Fermaglio per capelli|Spinka do włosów|Presilha de cabelo|发夹
bag decoration|Bag charm|Taschenanhänger|Colgante para bolso|Bijou de sac|Charm per borsa|Zawieszka do torby|Pingente de bolsa|包饰
reflective|reflective|reflektierend|reflectante|réfléchissant|riflettente|odblaskowy|refletivo|反光
unisex|unisex|Unisex|unisex|unisexe|unisex|unisex|unissex|男女通用
waterproof|waterproof|wasserdicht|impermeable|imperméable|impermeabile|wodoodporny|impermeável|防水
hooded|hooded|mit Kapuze|con capucha|à capuche|con cappuccio|z kapturem|com capuz|连帽
clothing,clothes|Clothing|Kleidung|Ropa|Vêtements|Abbigliamento|Odzież|Roupas|服装
shoulder|shoulder|Schulter|hombro|épaule|spalla|ramię|ombro|肩
long socks|Long socks|Lange Socken|Calcetines largos|Chaussettes hautes|Calze lunghe|Długie skarpety|Meias longas|长袜
clog|Clog|Clog|Zueco|Sabot|Zoccolo|Chodak|Tamanco|木屐
cherry|cherry|Kirsche|cereza|cerise|ciliegia|wiśnia|cereja|樱桃
cotton clothes|Cotton clothing|Baumwollkleidung|Ropa de algodón|Vêtements en coton|Abbigliamento in cotone|Odzież bawełniana|Roupa de algodão|棉质服装
running|running|Laufen|running|course|corsa|bieganie|corrida|跑步
style,styles available|Style|Variante|Variante|Variante|Variante|Wariant|Variante|款式
`.trim().split('\n').map(row => row.split('|'));
const protectedNames = ['New York City','New Balance NB','New Rock','New Look','New Era Cap','New Balance Numeric','New Balance Made in USA','New Balance Made in UK','Nike Air Force 1 Low','Air Jordan 1 Low','Air Jordan 1 High','Jordan 1 Low','Jordan 1 High','Dolce and Gabbana','Burberry London','A Bathing Ape','Louis Vuitton','Miu Miu','The Row','New Era','New York','New Orleans','New Jersey','New England','Chrome Hearts','Fear of God','Stone Island','New Balance','Stone Roses','Golden State','White Mountaineering','Black Sabbath','Black Scale','Black Diamond','Red Bull','Red Sox','Pink Panther','Blue Jays','Green Bay','Golden Goose','The North Face','Stone Island','Fear of God','Off White','Off-White','White Mountaineering','Canada Goose','New Balance','Palm Angels','Chrome Hearts','Golden Goose','Red Wing','Blue Moon','Blue Version','Nike Air Force','Air Jordan','Air Max','Apple Watch','Apple Watch Series','Polo Ralph Lauren','Polo Bear','Pink Floyd','Black Cat','Black Phantom','Black Opium','Black Orchid','White Fox','Broken Planet','Silver Bullet','Blue Tint','Pure White','Air Force','Purple Brand','Green Goblin','Red Thunder','Blue Chill','Brown Thomas','Stone Cold','Gold Label','Silver Shadow','Gold Collection','Black Label'];

const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function wordPattern(words) {
  return new RegExp('(?<![\\p{L}])(?:' + [...words].sort((a,b) => b.length-a.length).map(escapeRegExp).join('|') + ')(?![\\p{L}])','giu');
}
const brandNames = new Set(protectedNames.map(v => v.toLowerCase()));
const preferredSearchTerm = {
  'puffer jacket':'down jacket', suits:'set', sneakers:'sneaker', trousers:'pants', slides:'slipper',
  'short sleeved shirt':'short sleeve shirt', 'long sleeved shirt':'long sleeve shirt', sweatpants:'jogger'
};
// Additional terms observed in live catalog titles. Each row follows the language selector order.
const descriptorRows = `
splatter paint graffiti jeans,paint splatter graffiti jeans|Jeans mit Graffiti und Farbspritzern|vaqueros con grafitis y salpicaduras de pintura|jean à graffitis et éclaboussures de peinture|jeans con graffiti e schizzi di vernice|dżinsy z graffiti i rozpryskami farby|jeans com grafite e respingos de tinta|泼墨涂鸦牛仔裤|jeans met graffiti en verfspatten|blugi cu graffiti și stropi de vopsea|jeans med graffiti och färgstänk|jeans med graffiti og malingstænk|graffiti- ja maaliroiskekuvioiset farkut|τζιν με γκράφιτι και πιτσιλιές μπογιάς|džíny s graffiti a cákanci barvy|graffitis, festékfröccsenéses farmer|дънки с графити и пръски боя|džínsy s grafitmi a fŕkancami farby|traperice s grafitima i mrljama boje|ペンキ飛沫とグラフィティ柄のジーンズ|페인트 스플래터 그래피티 청바지|quần jeans họa tiết graffiti và vệt sơn bắn|กางเกงยีนส์ลายกราฟฟิตีและสีสาด|jeans bermotif grafiti dan percikan cat
vintage washed denim jeans|Jeans in Vintage-Waschung|vaqueros con lavado vintage|jean délavé de style vintage|jeans in denim con lavaggio vintage|dżinsy z efektem sprania vintage|jeans com lavagem vintage|复古水洗牛仔裤|jeans met vintagewassing|blugi cu aspect vintage prespălat|jeans med vintagetvätt|jeans med vintagevask|vintagepestyt farkut|τζιν με vintage ξεθώριασμα|džíny s vintage opráním|vintage mosású farmer|дънки с винтидж избелване|džínsy s vintage praním|traperice s vintage efektom ispiranja|ヴィンテージウォッシュのジーンズ|빈티지 워싱 청바지|quần jeans giặt bạc màu phong cách vintage|กางเกงยีนส์ฟอกสไตล์วินเทจ|jeans dengan efek pudar vintage
distressed wide-leg jeans|weite Jeans im Used-Look|vaqueros de pernera ancha con efecto desgastado|jean large effet usé|jeans a gamba larga effetto usurato|dżinsy z szerokimi nogawkami i przetarciami|jeans de pernas largas com efeito desgastado|做旧阔腿牛仔裤|wijde jeans met versleten afwerking|blugi largi cu aspect uzat|vida jeans med slitningar|jeans med brede ben og slidt look|kulutetut leveälahkeiset farkut|φαρδύ τζιν με φθορές|džíny se širokými nohavicemi a odřeným vzhledem|bő szárú koptatott farmer|широки дънки със състарен ефект|široké džínsy s obnoseným vzhľadom|široke traperice s pohabanim detaljima|ダメージ加工のワイドジーンズ|디스트레스드 와이드 청바지|quần jeans ống rộng tạo hiệu ứng sờn|กางเกงยีนส์ขากว้างแต่งขาด|jeans lebar beraksen usang
quick-drying pants|schnell trocknende Hose|pantalón de secado rápido|pantalon à séchage rapide|pantaloni ad asciugatura rapida|szybkoschnące spodnie|calça de secagem rápida|速干裤|sneldrogende broek|pantaloni cu uscare rapidă|snabbtorkande byxor|hurtigttørrende bukser|nopeasti kuivuvat housut|παντελόνι που στεγνώνει γρήγορα|rychleschnoucí kalhoty|gyorsan száradó nadrág|бързосъхнещ панталон|rýchloschnúce nohavice|brzosušeće hlače|速乾パンツ|속건성 바지|quần nhanh khô|กางเกงแห้งเร็ว|celana cepat kering
classic loose-fitting crew neck|klassischer, locker geschnittener Rundhalsstil|diseño clásico holgado de cuello redondo|coupe ample classique à col rond|modello classico ampio a girocollo|klasyczny luźny krój z okrągłym dekoltem|modelo clássico de corte solto com gola redonda|经典宽松圆领款|klassiek ruim model met ronde hals|croială clasică lejeră cu guler rotund|klassisk ledig modell med rund halsringning|klassisk løs model med rund hals|klassinen väljä malli pyöreällä pääntiellä|κλασική άνετη γραμμή με στρογγυλή λαιμόκοψη|klasický volný střih s kulatým výstřihem|klasszikus bő szabás, kerek nyakkivágás|класически свободен модел с обло деколте|klasický voľný strih s okrúhlym výstrihom|klasičan širok kroj s okruglim izrezom|クラシックなゆったりしたクルーネック|클래식 루즈핏 크루넥|kiểu cổ tròn dáng rộng cổ điển|ทรงหลวมคอกลมแบบคลาสสิก|model klasik berpotongan longgar dan berkerah bulat
letter-embroidered,letter embroidered|mit Buchstabenstickerei|con letras bordadas|à lettres brodées|con lettere ricamate|z haftowanymi literami|com letras bordadas|字母刺绣|met geborduurde letters|cu litere brodate|med broderade bokstäver|med broderede bogstaver|kirjaimin kirjailtu|με κεντημένα γράμματα|s vyšívanými písmeny|hímzett betűkkel|с бродирани букви|s vyšívanými písmenami|s izvezenim slovima|レタリング刺繍入り|레터링 자수|thêu chữ|ปักตัวอักษร|bersulam huruf
butterfly|Schmetterling|mariposa|papillon|farfalla|motyl|borboleta|蝴蝶|vlinder|fluture|fjäril|sommerfugl|perhonen|πεταλούδα|motýl|pillangó|пеперуда|motýľ|leptir|蝶|나비|bướm|ผีเสื้อ|kupu-kupu
new drawstring|neues Modell mit Kordelzug|nuevo modelo con cordón ajustable|nouveau modèle à cordon de serrage|nuovo modello con coulisse|nowy model ze ściągaczem|novo modelo com cordão ajustável|新款抽绳设计|nieuw model met trekkoord|model nou cu șnur reglabil|ny modell med dragsko|ny model med løbesnor|uusi malli kiristysnyörillä|νέο σχέδιο με κορδόνι|nový model se stahovací šňůrkou|új húzózsinóros modell|нов модел с връзка за пристягане|nový model so sťahovacou šnúrkou|novi model s vezicom za stezanje|新作ドローコードデザイン|신상 드로스트링 디자인|mẫu mới có dây rút|ดีไซน์เชือกรูดแบบใหม่|model baru bertali serut
embroidered chocolate|schokoladenbraun mit Stickerei|marrón chocolate con bordados|brun chocolat brodé|color cioccolato con ricamo|czekoladowy z haftem|marrom chocolate com bordado|巧克力色刺绣款|chocoladebruin met borduurwerk|ciocolatiu cu broderie|chokladbrun med broderi|chokoladebrun med broderi|suklaanruskea, kirjailtu|σοκολατί με κέντημα|čokoládově hnědý s výšivkou|csokoládébarna, hímzéssel|шоколадовокафяв с бродерия|čokoládovohnedý s výšivkou|čokoladnosmeđi s vezom|チョコレート色の刺繍入り|초콜릿색 자수 디자인|màu nâu sô cô la có thêu|สีน้ำตาลช็อกโกแลตพร้อมงานปัก|cokelat tua dengan sulaman
closed-toe roman sandals|geschlossene Römersandalen|sandalias romanas de punta cerrada|spartiates à bout fermé|sandali alla romana a punta chiusa|sandały rzymianki z zakrytymi palcami|sandálias romanas de bico fechado|包头罗马凉鞋|Romeinse sandalen met gesloten neus|sandale romane cu vârf închis|romerska sandaler med stängd tå|romerske sandaler med lukket tå|umpikärkiset roomalaissandaalit|ρωμαϊκά σανδάλια με κλειστά δάχτυλα|římské sandály s uzavřenou špičkou|zárt orrú római szandál|римски сандали със затворени пръсти|rímske sandále s uzavretou špičkou|rimske sandale sa zatvorenim prstima|つま先を覆うグラディエーターサンダル|앞이 막힌 글래디에이터 샌들|xăng đan La Mã bít mũi|รองเท้าแตะกลาดิเอเตอร์แบบปิดหัว|sandal Romawi berujung tertutup
new baroque flip-flops|neue Zehentrenner im Barockstil|nuevas chanclas de estilo barroco|nouvelles tongs de style baroque|nuove infradito in stile barocco|nowe japonki w stylu barokowym|novos chinelos de estilo barroco|新款巴洛克风格人字拖|nieuwe teenslippers in barokstijl|șlapi noi în stil baroc|nya flipflops i barockstil|nye klipklapper i barokstil|uudet barokkityyliset varvassandaalit|νέες σαγιονάρες σε μπαρόκ στιλ|nové žabky v barokním stylu|új barokk stílusú papucs|нови джапанки в бароков стил|nové žabky v barokovom štýle|nove japanke u baroknom stilu|新作バロック調ビーチサンダル|신상 바로크풍 플립플롭|dép xỏ ngón kiểu Baroque mới|รองเท้าแตะคีบสไตล์บาโรกแบบใหม่|sandal jepit bergaya barok terbaru
casual|lässig|informal|décontracté|casual|casualowy|casual|休闲|casual|casual|ledig|afslappet|rento|καθημερινό|ležérní|lezser|ежедневен|ležérny|ležeran|カジュアル|캐주얼|thường ngày|ลำลอง|kasual
straight-leg pants|Hose mit geradem Bein|pantalón de pierna recta|pantalon droit|pantaloni a gamba dritta|spodnie z prostą nogawką|calça de corte reto|直筒裤|broek met rechte pijpen|pantaloni drepți|byxor med raka ben|bukser med lige ben|suorat housut|παντελόνι σε ίσια γραμμή|kalhoty s rovnými nohavicemi|egyenes szárú nadrág|панталон с прав крачол|nohavice s rovným strihom|hlače ravnih nogavica|ストレートパンツ|스트레이트 팬츠|quần ống đứng|กางเกงทรงตรง|celana potongan lurus
with laces,lace-up|zum Schnüren|con cordones|à lacets|con lacci|sznurowane|com cadarços|系带|met veters|cu șireturi|med snörning|med snørebånd|nauhallinen|με κορδόνια|se šněrováním|fűzős|с връзки|so šnúrkami|s vezicama|レースアップ|레이스업|có dây buộc|แบบผูกเชือก|bertali
new arrival,new arrivals,new|Neuheit|novedad|nouveauté|novità|nowość|novidade|新款|nieuw|noutate|nyhet|nyhed|uutuus|νέα άφιξη|novinka|újdonság|нов модел|novinka|novitet|新作|신상품|mẫu mới|มาใหม่|model baru
stylish,fashionable|stilvoll|con estilo|élégant|elegante|stylowy|elegante|时尚|stijlvol|elegant|snygg|stilfuld|tyylikäs|κομψό|stylový|stílusos|стилен|štýlový|moderan|スタイリッシュ|세련된|sành điệu|มีสไตล์|bergaya
simple|schlicht|sencillo|simple|semplice|prosty|simples|简约|eenvoudig|simplu|enkel|enkel|yksinkertainen|απλό|jednoduchý|egyszerű|изчистен|jednoduchý|jednostavan|シンプル|심플|đơn giản|เรียบง่าย|sederhana
fashion|Mode|moda|mode|moda|moda|moda|时尚|mode|modă|mode|mode|muoti|μόδα|móda|divat|мода|móda|moda|ファッション|패션|thời trang|แฟชั่น|mode
running shoes,running sneakers|Laufschuhe|zapatillas de running|chaussures de running|scarpe da corsa|buty do biegania|tênis de corrida|跑鞋|hardloopschoenen|pantofi de alergare|löparskor|løbesko|juoksukengät|παπούτσια τρεξίματος|běžecké boty|futócipő|обувки за бягане|bežecká obuv|tenisice za trčanje|ランニングシューズ|러닝화|giày chạy bộ|รองเท้าวิ่ง|sepatu lari
multicolor,multi-color,multi-colorway,multicolour|mehrfarbig|multicolor|multicolore|multicolore|wielokolorowy|multicolorido|多色|veelkleurig|multicolor|flerfärgad|flerfarvet|monivärinen|πολύχρωμο|vícebarevný|többszínű|многоцветен|viacfarebný|višebojni|マルチカラー|다색|nhiều màu|หลากสี|aneka warna
low-top sneakers,low top sneakers|Halbsneaker|zapatillas de caña baja|baskets basses|sneakers basse|niskie sneakersy|tênis de cano baixo|低帮运动鞋|lage sneakers|teniși cu guler jos|låga sneakers|lave sneakers|matalavartiset tennarit|χαμηλά αθλητικά παπούτσια|nízké tenisky|alacsony szárú sportcipő|ниски маратонки|nízke tenisky|niske tenisice|ローカットスニーカー|로우탑 스니커즈|giày thể thao cổ thấp|รองเท้าผ้าใบหุ้มส้นทรงเตี้ย|sepatu kets berpotongan rendah
wristwatch,wristwatches|Armbanduhr|reloj de pulsera|montre-bracelet|orologio da polso|zegarek na rękę|relógio de pulso|腕表|polshorloge|ceas de mână|armbandsur|armbåndsur|rannekello|ρολόι χειρός|náramkové hodinky|karóra|ръчен часовник|náramkové hodinky|ručni sat|腕時計|손목시계|đồng hồ đeo tay|นาฬิกาข้อมือ|jam tangan
mechanical|mechanisch|mecánico|mécanique|meccanico|mechaniczny|mecânico|机械|mechanisch|mecanic|mekanisk|mekanisk|mekaaninen|μηχανικό|mechanický|mechanikus|механичен|mechanický|mehanički|機械式|기계식|cơ khí|กลไก|mekanis
diamond,diamonds|Diamant|diamante|diamant|diamante|diament|diamante|钻石|diamant|diamant|diamant|diamant|timantti|διαμάντι|diamant|gyémánt|диамант|diamant|dijamant|ダイヤモンド|다이아몬드|kim cương|เพชร|berlian
drawstring|Kordelzug|cordón ajustable|cordon de serrage|coulisse|ściągacz|cordão ajustável|抽绳|trekkoord|șnur reglabil|dragsko|løbesnor|kiristysnyöri|κορδόνι περίσφιξης|stahovací šňůrka|húzózsinór|връзка за пристягане|sťahovacia šnúrka|vezica za stezanje|ドローコード|드로스트링|dây rút|เชือกรูด|tali serut
washed|gewaschen|lavado|délavé|lavato|sprany|lavado|水洗|gewassen|prespălat|tvättad|vasket|pesty|ξεβαμμένο|sepraný|mosott|пран|praný|isprani|ウォッシュ加工|워싱 가공|giặt wash|ฟอก|dicuci
distressed|im Used-Look|desgastado|effet usé|effetto usurato|postarzany|desgastado|做旧|verweerd|uzat|sliten|slidt|kulutettu|φθαρμένο|obnošený vzhled|koptatott|състарен|ošúchaný|iznošen izgled|ダメージ加工|디스트레스드|kiểu sờn rách|แต่งขาด|efek usang
and|und|y|et|e|i|e|和|en|și|och|og|ja|και|a|és|и|a|i|・|및|và|และ|dan
with|mit|con|avec|con|z|com|带|met|cu|med|med|sisältää|με|s|és|с|s|s|付き|포함|với|พร้อม|dengan
logo|Logo|Logotipo|Logo|Logo|Logo|Logotipo|标志|Logo|Siglă|Logotyp|Logo|Logo|Λογότυπο|Logo|Logó|Лого|Logo|Logotip|ロゴ|로고|Biểu trưng|โลโก้|Logo
tracksuit,tracksuits|Trainingsanzug|Chándal|Survêtement|Tuta sportiva|Dres|Fato de treino|运动套装|Trainingspak|Trening|Träningsoverall|Træningsdragt|Verryttelypuku|Φόρμα|Tepláková souprava|Melegítő|Анцуг|Tepláková súprava|Trenirka|トラックスーツ|트레이닝복|Bộ đồ thể thao|ชุดวอร์ม|Setelan olahraga
longsleeve,longsleeves|Langarmshirt|Camiseta de manga larga|T-shirt à manches longues|Maglia a maniche lunghe|Koszulka z długim rękawem|Camiseta de manga comprida|长袖上衣|Shirt met lange mouwen|Bluză cu mânecă lungă|Långärmad tröja|Langærmet trøje|Pitkähihainen paita|Μακρυμάνικη μπλούζα|Tričko s dlouhým rukávem|Hosszú ujjú felső|Блуза с дълъг ръкав|Tričko s dlhým rukávom|Majica dugih rukava|長袖シャツ|긴팔 셔츠|Áo dài tay|เสื้อแขนยาว|Atasan lengan panjang
fleece|Fleece|Forro polar|Polaire|Pile|Polar|Tecido polar|抓绒|Fleece|Polar|Fleece|Fleece|Fleece|Φλις|Flís|Polár|Полар|Flís|Flis|フリース|플리스|Nỉ lông|ผ้าฟลีซ|Fleece
baseball cap,baseball caps|Baseballkappe|Gorra de béisbol|Casquette de baseball|Cappellino da baseball|Czapka bejsbolowa|Boné de beisebol|棒球帽|Baseballpet|Șapcă de baseball|Basebollkeps|Baseballkasket|Baseball-lippis|Καπέλο μπέιζμπολ|Baseballová čepice|Baseballsapka|Бейзболна шапка|Baseballová šiltovka|Bejzbolska kapa|ベースボールキャップ|야구 모자|Mũ bóng chày|หมวกเบสบอล|Topi bisbol
monogram|Monogramm|Monograma|Monogramme|Monogramma|Monogram|Monograma|字母组合|Monogram|Monogramă|Monogram|Monogram|Monogrammi|Μονόγραμμα|Monogram|Monogram|Монограм|Monogram|Monogram|モノグラム|모노그램|Chữ lồng|โมโนแกรม|Monogram
classic|Klassisch|Clásico|Classique|Classico|Klasyczny|Clássico|经典款|Klassiek|Clasic|Klassisk|Klassisk|Klassinen|Κλασικό|Klasický|Klasszikus|Класически|Klasický|Klasični|クラシック|클래식|Cổ điển|คลาสสิก|Klasik
vintage|Vintage|Vintage|Vintage|Vintage|Vintage|Vintage|复古|Vintage|Vintage|Vintage|Vintage|Vintage|Βίντατζ|Vintage|Vintage|Винтидж|Vintage|Vintage|ヴィンテージ|빈티지|Phong cách hoài cổ|วินเทจ|Vintage
collection,collections|Kollektion|Colección|Collection|Collezione|Kolekcja|Coleção|系列|Collectie|Colecție|Kollektion|Kollektion|Mallisto|Συλλογή|Kolekce|Kollekció|Колекция|Kolekcia|Kolekcija|コレクション|컬렉션|Bộ sưu tập|คอลเลกชัน|Koleksi
chain,chains|Kette|Cadena|Chaîne|Catena|Łańcuszek|Corrente|链条|Ketting|Lanț|Kedja|Kæde|Ketju|Αλυσίδα|Řetízek|Lánc|Верижка|Retiazka|Lanac|チェーン|체인|Dây xích|โซ่|Rantai
embroidered|mit Stickerei|con bordado|avec broderie|con ricamo|z haftem|com bordado|刺绣|met borduursel|cu broderie|med broderi|med broderi|kirjailtu|με κέντημα|s výšivkou|hímzett|с бродерия|s výšivkou|s vezom|刺繍入り|자수|thêu|ปักลาย|bersulam
loafers,loafer|Loafer|Mocasines|Mocassins|Mocassini|Mokasyny|Mocassins|乐福鞋|Loafers|Mocasini|Loafers|Loafers|Loaferit|Μοκασίνια|Mokasíny|Mokaszin|Мокасини|Mokasíny|Mokasinke|ローファー|로퍼|Giày lười|รองเท้าโลฟเฟอร์|Loafer
gloves,glove|Handschuhe|Guantes|Gants|Guanti|Rękawiczki|Luvas|手套|Handschoenen|Mănuși|Handskar|Handsker|Käsineet|Γάντια|Rukavice|Kesztyű|Ръкавици|Rukavice|Rukavice|手袋|장갑|Găng tay|ถุงมือ|Sarung tangan
keychain,keychains|Schlüsselanhänger|Llavero|Porte-clés|Portachiavi|Brelok|Porta-chaves|钥匙扣|Sleutelhanger|Breloc|Nyckelring|Nøglering|Avaimenperä|Μπρελόκ|Přívěsek na klíče|Kulcstartó|Ключодържател|Prívesok na kľúče|Privjesak za ključeve|キーホルダー|열쇠고리|Móc khóa|พวงกุญแจ|Gantungan kunci
cardigan,cardigans|Strickjacke|Cárdigan|Gilet en maille|Cardigan|Kardigan|Cardigã|针织开衫|Vest|Cardigan|Kofta|Cardigan|Neuletakki|Ζακέτα|Propínací svetr|Kardigán|Жилетка|Kardigán|Kardigan|カーディガン|카디건|Áo khoác len|เสื้อคาร์ดิแกน|Kardigan
earbuds|In-Ear-Kopfhörer|Auriculares intraurales|Écouteurs intra-auriculaires|Auricolari|Słuchawki douszne|Fones intra-auriculares|入耳式耳机|Oordopjes|Căști intraauriculare|In-ear-hörlurar|Øretelefoner|Nappikuulokkeet|Ακουστικά ψείρες|Špuntová sluchátka|Fülhallgató|Слушалки тапи|Štuple do uší|Slušalice za uši|イヤホン|이어버드|Tai nghe nhét tai|หูฟังเอียร์บัด|Earbud
wireless|kabellos|inalámbrico|sans fil|senza fili|bezprzewodowe|sem fio|无线|draadloos|fără fir|trådlös|trådløs|langaton|ασύρματο|bezdrátové|vezeték nélküli|безжично|bezdrôtové|bežično|ワイヤレス|무선|không dây|ไร้สาย|nirkabel
striped|gestreift|a rayas|à rayures|a righe|w paski|às riscas|条纹|gestreept|în dungi|randig|stribet|raidallinen|ριγέ|pruhovaný|csíkos|на райета|pruhovaný|prugasti|ストライプ|줄무늬|kẻ sọc|ลายทาง|bergaris
high-q|hochwertig|alta calidad|haute qualité|alta qualità|wysoka jakość|alta qualidade|高品质|hoge kwaliteit|calitate superioară|hög kvalitet|høj kvalitet|korkea laatu|υψηλή ποιότητα|vysoká kvalita|kiváló minőség|високо качество|vysoká kvalita|visoka kvaliteta|高品質|고품질|chất lượng cao|คุณภาพสูง|kualitas tinggi
cheap|preisgünstig|económico|économique|economico|niedrogi|econômico|平价|voordelig|accesibil|prisvärd|prisvenlig|edullinen|οικονομικό|cenově dostupné|kedvező árú|на достъпна цена|cenovo dostupné|povoljan|低価格|저가형|giá rẻ|ราคาประหยัด|terjangkau
football,soccer|Fußball|Fútbol|Football|Calcio|Piłka nożna|Futebol|足球|Voetbal|Fotbal|Fotboll|Fodbold|Jalkapallo|Ποδόσφαιρο|Fotbal|Labdarúgás|Футбол|Futbal|Nogomet|サッカー|축구|Bóng đá|ฟุตบอล|Sepak bola
baseball|Baseball|Béisbol|Baseball|Baseball|Baseball|Beisebol|棒球|Honkbal|Baseball|Baseboll|Baseball|Baseball|Μπέιζμπολ|Baseball|Baseball|Бейзбол|Bejzbal|Bejzbol|野球|야구|Bóng chày|เบสบอล|Bisbol
low-top,low top|niedriger Schaft|de caña baja|tige basse|a collo basso|z niską cholewką|de cano baixo|低帮|laag model|model jos|lågt skaft|lavt skaft|matalavartinen|χαμηλό|nízký střih|alacsony szárú|нисък модел|nízky strih|niski model|ローカット|로우톱|cổ thấp|ข้อสั้น|potongan rendah
high-top,high top|hoher Schaft|de caña alta|tige haute|a collo alto|z wysoką cholewką|de cano alto|高帮|hoog model|model înalt|högt skaft|højt skaft|korkeavartinen|ψηλό|vysoký střih|magas szárú|висок модел|vysoký strih|visoki model|ハイカット|하이톱|cổ cao|หุ้มข้อ|potongan tinggi
`.trim().split('\n').map(row=>row.split('|'));
const titleLexicon = new Map();
const reverseLexicon = codes.map(() => new Map());
for (const [sources, ...labels] of titleRows) {
  const aliases = sources.split(',');
  const queryTerm = preferredSearchTerm[aliases[0]] || aliases.find(term => aliases[0] === term+'s') || aliases[0];
  for (const term of aliases) titleLexicon.set(term, labels);
  labels.forEach((label,index) => {
    if (!reverseLexicon[index].has(label.toLowerCase())) reverseLexicon[index].set(label.toLowerCase(),queryTerm);
  });
}
const spanishSearchAliases = new Set(['brazalete','bolsa','cartera','pulsera','vestido','pantalón corto','antalón corto']);
const catalogPatterns = {};
for (const code of catalogLanguages) {
  const lexicon = catalogWords[code];
  // Align variants such as plural spellings and seller typos with the same
  // searchable noun, while retaining compound phrases supplied by the source.
  for (const [sources] of titleRows) {
    const aliases = sources.split(',');
    const known = aliases.find(alias=>lexicon.has(alias));
    if (known) for (const alias of aliases) if(!lexicon.has(alias)) lexicon.set(alias,lexicon.get(known));
  }
  const reverse = reverseLexicon[codes.indexOf(code)];
  for (const [source,label] of lexicon) if(!reverse.has(label.toLowerCase())) reverse.set(label.toLowerCase(),source);
  for (const [sources] of titleRows) {
    const aliases=sources.split(',');
    const queryTerm=preferredSearchTerm[aliases[0]] || aliases.find(term=>aliases[0]===term+'s') || aliases[0];
    // Pick the spelling available in the feed over translated or misspelled aliases.
    const label=lexicon.get(queryTerm);
    if(label && !spanishSearchAliases.has(queryTerm)) reverse.set(label.toLowerCase(),queryTerm);
  }
  for(const source of ['down jacket','hoodie','jacket','sweater','sweatshirt','sunglasses','card holder','standard gift box','running shoes','shoulder bag','high quality','bag','t-shirt','style','styles','color','size']){
    const label=lexicon.get(source);
    if(label) reverse.set(label.toLowerCase(),source);
  }
  catalogPatterns[code]=wordPattern([...lexicon.keys(),...brandNames]);
}
for(const [sources,...labels] of descriptorRows){
  const aliases=sources.split(',');
  for(const term of aliases){
    if(!titleLexicon.has(term))titleLexicon.set(term,[term,...labels]);
    for(const code of catalogLanguages){
      if(!catalogWords[code].has(term))catalogWords[code].set(term,labels[codes.indexOf(code)-1]);
    }
  }
  labels.forEach((label,index)=>{
    const reverse=reverseLexicon[index+1];
    if(!reverse.has(label.toLowerCase()))reverse.set(label.toLowerCase(),aliases[0]);
  });
}
for(const code of catalogLanguages){
  catalogPatterns[code]=wordPattern([...catalogWords[code].keys(),...brandNames]);
}
for (const row of terms) {
  row.forEach((term,index) => {
    if(!reverseLexicon[index].has(term.toLowerCase())) reverseLexicon[index].set(term.toLowerCase(),row[0]);
  });
}
const titlePattern = wordPattern([...titleLexicon.keys(),...brandNames]);
const searchPatterns = reverseLexicon.map(dict => wordPattern([...dict.keys(),...brandNames]));
const skuRows = [
  ['标准礼盒|標準禮盒','Standard gift box','Standard-Geschenkbox','Caja de regalo estándar','Coffret cadeau standard','Confezione regalo standard','Standardowe pudełko prezentowe','Caixa de presente padrão','标准礼盒'],
  ['原装礼盒（品质保证，不退不换）','Original gift box (quality guaranteed, no returns or exchanges)','Original-Geschenkbox (Qualitätsgarantie, keine Rückgabe oder Umtausch)','Caja de regalo original (calidad garantizada, sin devoluciones ni cambios)','Coffret cadeau d’origine (qualité garantie, sans retour ni échange)','Confezione regalo originale (qualità garantita, senza resi o cambi)','Oryginalne pudełko prezentowe (gwarancja jakości, bez zwrotów i wymiany)','Caixa de presente original (qualidade garantida, sem devoluções ou trocas)','原装礼盒（品质保证，不退不换）'],
  ['无礼盒|無禮盒','Without a gift box','Ohne Geschenkbox','Sin caja de regalo','Sans coffret cadeau','Senza confezione regalo','Bez pudełka prezentowego','Sem caixa de presente','无礼盒'],
  ['标准尺码|標準尺碼','Standard sizing','Standardgröße','Tallaje estándar','Taille standard','Taglia standard','Standardowa rozmiarówka','Tamanho padrão','标准尺码'],
  ['配色|颜色组合|顏色組合|拼色|撞色','Color scheme','Farbkombination','Combinación de colores','Coloris','Combinazione di colori','Kolorystyka','Combinação de cores','配色'],
  ['颜色|色号|顏色','Color','Farbe','Color','Couleur','Colore','Kolor','Cor','颜色'],
  ['尺寸|尺码|尺碼|碼數','Size','Größe','Talla','Taille','Taglia','Rozmiar','Tamanho','尺码'],
  ['款式|款型|型号|型號','Style','Variante','Variante','Variante','Variante','Wariant','Variante','款式'],
  ['均码|均碼|通码|通碼','One size','Einheitsgröße','Talla única','Taille unique','Taglia unica','Rozmiar uniwersalny','Tamanho único','均码'],
  ['男款|男士|男式','Men’s','Herren','Hombre','Homme','Uomo','Męski','Masculino','男款'],
  ['女款|女士|女式','Women’s','Damen','Mujer','Femme','Donna','Damski','Feminino','女款'],
  ['浅灰色|淺灰色|浅灰|淺灰','Light gray','Hellgrau','Gris claro','Gris clair','Grigio chiaro','Jasnoszary','Cinza-claro','浅灰色'],
  ['深灰色|深灰','Dark gray','Dunkelgrau','Gris oscuro','Gris foncé','Grigio scuro','Ciemnoszary','Cinza-escuro','深灰色'],
  ['藏青色|藏青|海军蓝|海軍藍','Navy','Marineblau','Azul marino','Bleu marine','Blu navy','Granatowy','Azul-marinho','藏青色'],
  ['米色|米白色|米白','Beige','Beige','Beis','Beige','Beige','Beżowy','Bege','米色'],
  ['卡其色|卡其','Khaki','Khaki','Caqui','Kaki','Cachi','Khaki','Cáqui','卡其色'],
  ['紫色|紫','Purple','Violett','Morado','Violet','Viola','Fioletowy','Roxo','紫色'],
  ['黄色|黃色|黄|黃','Yellow','Gelb','Amarillo','Jaune','Giallo','Żółty','Amarelo','黄色'],
  ['橙色|橘色','Orange','Orange','Naranja','Orange','Arancione','Pomarańczowy','Laranja','橙色'],
  ['黑色|黑','Black','Schwarz','Negro','Noir','Nero','Czarny','Preto','黑色'],
  ['白色|白','White','Weiß','Blanco','Blanc','Bianco','Biały','Branco','白色'],
  ['藍色|蓝色|蓝|藍','Blue','Blau','Azul','Bleu','Blu','Niebieski','Azul','蓝色'],
  ['红色|紅色|红|紅','Red','Rot','Rojo','Rouge','Rosso','Czerwony','Vermelho','红色'],
  ['绿色|綠色|绿|綠','Green','Grün','Verde','Vert','Verde','Zielony','Verde','绿色'],
  ['灰色|灰','Gray','Grau','Gris','Gris','Grigio','Szary','Cinza','灰色'],
  ['棕色|咖啡色|棕','Brown','Braun','Marrón','Marron','Marrone','Brązowy','Marrom','棕色'],
  ['粉红色|粉紅色|粉色|粉','Pink','Rosa','Rosa','Rose','Rosa','Różowy','Rosa','粉色'],
  ['银色|銀色','Silver','Silber','Plateado','Argenté','Argento','Srebrny','Prateado','银色'],
  ['金色','Gold','Gold','Dorado','Doré','Oro','Złoty','Dourado','金色'],
  ['套装|套裝','Set','Set','Conjunto','Ensemble','Completo','Komplet','Conjunto','套装']
];
const skuTerms = new Map();
const skuEnglish = new Map();
for(const [chinese,...labels] of skuRows) {
  for(const code of catalogLanguages) labels.push(catalogWords[code].get(labels[0].toLowerCase()) || labels[0]);
  for(const word of chinese.split('|')) skuTerms.set(word,labels);
  skuEnglish.set(labels[0].toLowerCase(),labels);
}
const skuChinesePattern = new RegExp([...skuTerms.keys()].sort((a,b)=>b.length-a.length).join('|'),'gu');
const skuEnglishPattern = wordPattern(skuEnglish.keys());
const spanishLabel = /^(?:sudaderas?|camisetas?|cazadoras?|chaqueta|camisa|pantalones|zapatos|zapatillas|bolsos?|cartera|cinturón|brazalete|reloj|gorra|chaleco|estilos|colores)$/;
// Translate compounds in Chinese source titles and options before processing Latin terms.
const chineseLabels = new Map(skuTerms);
const zhIndex = codes.indexOf('zh-CN');
for (const labels of [...terms, ...titleLexicon.values()]) {
  const zh = labels[zhIndex];
  if (zh && /^[\p{Script=Han}]+$/u.test(zh) && !chineseLabels.has(zh)) {
    chineseLabels.set(zh, codes.map((code, i) => catalogWords[code]?.get(labels[0].toLowerCase()) || labels[i] || labels[0]));
  }
}
const chinesePattern = new RegExp([...chineseLabels.keys()].sort((a,b)=>b.length-a.length).map(escapeRegExp).join('|'),'gu');
function translateChinese(text, index) {
  if (index === zhIndex) return text;
  return text.replace(chinesePattern, word => ' '+chineseLabels.get(word)[index]+' ').replace(/\s+/g,' ').trim();
}
function localName(name,lang='en') {
  const value=String(name??'').trim();
  const index=Math.max(0,codes.indexOf(lang));
  const exact=/^(.*?)([\s#_-]*\d[\d./_-]*)?$/.exec(value);
  if (exact) {
    const category=terms.find(words=>key(words[0])===key(exact[1]));
    if(category) return category[index]+(exact[2]||'');
  }
  const sourceLabel = lang === 'en' ? value : value.replace(/([\p{L}])['’]s(?=\s)/gu, '$1');
  let translated = sourceLabel.replace(catalogPatterns[lang] || titlePattern, match=>{
    const term=match.toLowerCase();
    if(brandNames.has(term) || (index===0 && !spanishLabel.test(term))) return match;
    return catalogWords[lang]?.get(term) || titleLexicon.get(term)?.[index] || match;
  }).replace(/\s+/g,' ');
  if(lang==='pl') {
    translated = translated.replace(/(\d+)\s*(warianty|kolory)\b/giu,(_,count,word)=>{
      const forms=word.toLowerCase()==='kolory'?['kolor','kolory','kolorów']:['wariant','warianty','wariantów'];
      const n=Number(count),plural=n%10>=2&&n%10<=4&&(n%100<12||n%100>14);
      return count+' '+forms[n===1?0:plural?1:2];
    });
  }
  return translateChinese(translated,index);
}

function localOption(name,lang='en') {
  const value=String(name??'').trim(), index=Math.max(0,codes.indexOf(lang));
  const exact=skuEnglish.get(value.toLowerCase());
  if(exact) return exact[index];
  const numbered = /^(style|colou?r|size)(\s*[-#]?\s*\d+)?$/i.exec(value);
  if(numbered) return skuEnglish.get(numbered[1].toLowerCase().replace('colour','color'))[index]+(numbered[2]||'');
  return localName(value.replace(skuEnglishPattern,word=>skuEnglish.get(word.toLowerCase())[index]),lang);
}

function sourceQuery(q,lang='en') {
  const value=String(q??'').trim(), index=Math.max(0,codes.indexOf(lang));
  if(index===0) return value;
  // Numbered category names are used as seller product titles. Keep the
  // source's plural spelling and model separator when searching an exact ID.
  const numbered=/^(.*?)([\s#_-]+\d[\d./_-]*)$/.exec(value);
  if(numbered) {
    const category=terms.find(words=>key(words[index])===key(numbered[1]));
    if(category) return category[0]+numbered[2];
  }
  return value.replace(searchPatterns[index],match=>{
    if(brandNames.has(match.toLowerCase())) return match;
    return reverseLexicon[index].get(match.toLowerCase())||match;
  });
}



Object.assign(copy,westCopy,eastCopy);

return {copy,languages,localName,localOption,sourceQuery}})();
const slugs=["uidbuy-spreadsheet","weidian-links","image-search","weidian-sku","qc-photos","shipping-calculator","clothing-size-chart","currency-and-costs","warehouse-and-tracking","returns-and-exchanges"];
const finderCopy={"en": ["Search items, brands, categories…", "Paste an image (Ctrl+V) or drag it here", "Choose image", "Got a link or a tracking number?", "Click to paste it", "Pants", "Shorts", "Bags", "Watches", "Shortcuts", "Product Base", "Agent Comparison", "Link Converter", "Navigate", "Open", "Track parcel", "Paste a Weidian link or product ID", "Compare the same item across agents. Check fees and shipping at checkout.", "Paste with Ctrl+V or type here", "Open in UIDBuy", "Enter a valid product link or tracking number", "Check the product ID before ordering", "Or search the full catalog", "See all results"], "zh-CN": ["搜索商品、品牌、分类…", "粘贴图片（Ctrl+V）或拖到这里", "选择图片", "有商品链接或物流单号？", "点击粘贴", "长裤", "短裤", "箱包", "手表", "快捷工具", "商品库", "代购平台对比", "链接转换", "选择", "打开", "查询物流", "粘贴微店链接或商品 ID", "在不同平台查看同一件商品，运费和服务费以各平台结算页为准。", "按 Ctrl+V 粘贴或直接输入", "在 UIDBuy 打开", "请输入有效的商品链接或物流单号", "下单前请核对商品 ID", "或搜索全部商品", "查看全部结果"], "ko": ["품목, 브랜드, 카테고리 검색…", "이미지를 붙여넣거나(Ctrl+V) 여기에 드래그하세요.", "이미지 선택", "링크나 추적 번호가 있나요?", "클릭해서 붙여넣으세요", "바지", "반바지", "가방", "시계", "단축키", "제품 기반", "에이전트 비교", "링크 변환기", "탐색", "열기", "소포 추적", "Weidian 링크 또는 제품 ID를 붙여넣으세요.", "상담원 간에 동일한 항목을 비교합니다. 결제 시 수수료와 배송비를 확인하세요.", "Ctrl+V를 눌러 붙여넣거나 여기에 입력하세요.", "UIDBuy에서 열기", "유효한 제품 링크 또는 추적 번호를 입력하세요.", "주문 전 상품ID를 확인해주세요", "또는 전체 카탈로그를 검색하세요", "모든 결과 보기"], "th": ["ค้นหารายการ แบรนด์ หมวดหมู่...", "วางรูปภาพ (Ctrl+V) หรือลากมาที่นี่", "เลือกรูปภาพ", "มีลิงค์หรือหมายเลขติดตามไหม?", "คลิกเพื่อวาง", "กางเกง", "กางเกงขาสั้น", "กระเป๋า", "นาฬิกา", "ทางลัด", "ฐานผลิตภัณฑ์", "การเปรียบเทียบตัวแทน", "ลิงค์แปลง", "นำทาง", "เปิด", "ติดตามพัสดุ", "วางลิงก์ Weidian หรือรหัสผลิตภัณฑ์", "เปรียบเทียบรายการเดียวกันระหว่างตัวแทน ตรวจสอบค่าธรรมเนียมและการจัดส่งเมื่อชำระเงิน", "วางด้วย Ctrl+V หรือพิมพ์ที่นี่", "เปิดใน UIDBuy", "ป้อนลิงค์ผลิตภัณฑ์หรือหมายเลขติดตามที่ถูกต้อง", "ตรวจสอบรหัสผลิตภัณฑ์ก่อนสั่งซื้อ", "หรือค้นหาแคตตาล็อกฉบับเต็ม", "ดูผลลัพธ์ทั้งหมด"], "id": ["Cari item, merek, kategori…", "Tempel gambar (Ctrl+V) atau seret ke sini", "Pilih gambar", "Punya tautan atau nomor pelacakan?", "Klik untuk menempelkannya", "Celana", "Celana pendek", "Tas", "Jam tangan", "Jalan pintas", "Basis Produk", "Perbandingan Agen", "Pengonversi Tautan", "Navigasi", "Buka", "Lacak paket", "Tempelkan tautan Weidian atau ID produk", "Bandingkan item yang sama antar agen. Periksa biaya dan pengiriman saat checkout.", "Tempel dengan Ctrl+V atau ketik di sini", "Buka di UIDBuy", "Masukkan tautan produk atau nomor pelacakan yang valid", "Periksa ID produk sebelum memesan", "Atau cari di katalog lengkap", "Lihat semua hasil"], "vi": ["Tìm kiếm mặt hàng, nhãn hiệu, danh mục…", "Dán hình ảnh (Ctrl+V) hoặc kéo nó vào đây", "Chọn hình ảnh", "Có một liên kết hoặc một số theo dõi?", "Bấm để dán nó", "quần", "quần short", "Túi xách", "Đồng hồ", "Phím tắt", "Cơ sở sản phẩm", "So sánh đại lý", "Trình chuyển đổi liên kết", "Điều hướng", "Mở", "Theo dõi bưu kiện", "Dán liên kết Weidian hoặc ID sản phẩm", "So sánh cùng một mặt hàng giữa các đại lý. Kiểm tra phí và vận chuyển khi thanh toán.", "Dán bằng Ctrl+V hoặc gõ vào đây", "Mở trong UIDBuy", "Nhập liên kết sản phẩm hoặc số theo dõi hợp lệ", "Kiểm tra ID sản phẩm trước khi đặt hàng", "Hoặc tìm kiếm danh mục đầy đủ", "Xem tất cả kết quả"], "hr": ["Pretražite artikle, marke, kategorije…", "Zalijepite sliku (Ctrl+V) ili je povucite ovdje", "Odaberite sliku", "Imate poveznicu ili broj za praćenje?", "Kliknite da ga zalijepite", "Hlače", "kratke hlače", "Torbe", "Satovi", "Prečaci", "Baza proizvoda", "Usporedba agenata", "Pretvarač veza", "Navigacija", "Otvoreno", "Pratite paket", "Zalijepite Weidian vezu ili ID proizvoda", "Usporedite istu stavku među agentima. Provjerite naknade i dostavu na blagajni.", "Zalijepite pomoću Ctrl+V ili upišite ovdje", "Otvori u UIDBuyu", "Unesite valjanu vezu proizvoda ili broj za praćenje", "Provjerite ID proizvoda prije naručivanja", "Ili pretražite cijeli katalog", "Pogledajte sve rezultate"], "fi": ["Hae kohteita, brändejä, luokkia…", "Liitä kuva (Ctrl+V) tai vedä se tähän", "Valitse kuva", "Onko sinulla linkki tai seurantanumero?", "Liitä se napsauttamalla", "Housut", "Shortsit", "Laukut", "Kellot", "Pikanäppäimet", "Tuotepohja", "Agentin vertailu", "Linkkimuunnin", "Navigoi", "Avaa", "Seuraa pakettia", "Liitä Weidian-linkki tai tuotetunnus", "Vertaa samaa tuotetta eri agenttien välillä. Tarkista maksut ja toimituskulut kassalla.", "Liitä painamalla Ctrl+V tai kirjoita tähän", "Avaa UIDBuyssa", "Anna kelvollinen tuotelinkki tai seurantanumero", "Tarkista tuotetunnus ennen tilaamista", "Tai etsi koko luettelosta", "Katso kaikki tulokset"], "sk": ["Vyhľadajte položky, značky, kategórie…", "Prilepte obrázok (Ctrl+V) alebo ho presuňte sem", "Vyberte obrázok", "Máte odkaz alebo sledovacie číslo?", "Kliknutím ho prilepíte", "Nohavice", "Šortky", "Tašky", "Hodinky", "Skratky", "Produktová základňa", "Porovnanie agentov", "Prevodník odkazov", "Navigovať", "Otvorte", "Sledovať zásielku", "Prilepte odkaz Weidian alebo ID produktu", "Porovnajte rovnakú položku medzi agentmi. Skontrolujte poplatky a dopravu pri pokladni.", "Prilepte pomocou Ctrl+V alebo napíšte sem", "Otvoriť v UIDBuy", "Zadajte platný odkaz na produkt alebo číslo zásielky", "Pred objednaním skontrolujte ID produktu", "Alebo vyhľadajte celý katalóg", "Zobraziť všetky výsledky"], "bg": ["Търсене на артикули, марки, категории...", "Поставете изображение (Ctrl+V) или го плъзнете тук", "Изберете изображение", "Имате връзка или номер за проследяване?", "Кликнете, за да го поставите", "Панталони", "Шорти", "Чанти", "часовници", "Преки пътища", "Продуктова база", "Сравнение на агенти", "Преобразувател на връзки", "Навигирайте", "Отворете", "Проследяване на пратка", "Поставете Weidian връзка или идентификатор на продукт", "Сравнете един и същи артикул между агенти. Проверете таксите и доставката при плащане.", "Поставете с Ctrl+V или въведете тук", "Отворете в UIDBuy", "Въведете валидна връзка към продукта или номер за проследяване", "Проверете ID на продукта, преди да поръчате", "Или потърсете в пълния каталог", "Вижте всички резултати"], "ja": ["アイテム、ブランド、カテゴリーを検索…", "画像を貼り付ける（Ctrl+V）か、ここにドラッグします", "画像を選択してください", "リンクまたは追跡番号はありますか?", "クリックして貼り付けます", "パンツ", "ショーツ", "バッグ", "時計", "ショートカット", "製品ベース", "エージェントの比較", "リンクコンバータ", "ナビゲート", "開く", "小包を追跡する", "Weidian リンクまたは製品 ID を貼り付けます", "エージェント間で同じアイテムを比較します。チェックアウト時に手数料と送料を確認してください。", "Ctrl+V で貼り付けるか、ここに入力します", "UIDBuyで開く", "有効な製品リンクまたは追跡番号を入力してください", "ご注文前にプロダクトIDをご確認ください", "または完全なカタログを検索してください", "すべての結果を見る"], "hu": ["Tételek, márkák, kategóriák keresése…", "Illesszen be egy képet (Ctrl+V), vagy húzza ide", "Válasszon képet", "Van linkje vagy követőszáma?", "Kattintson a beillesztéséhez", "Nadrág", "Rövidnadrág", "Táskák", "Órák", "Parancsikonok", "Termékbázis", "Ügynök összehasonlítás", "Link konverter", "Navigáljon", "Nyissa meg", "Kövesse nyomon a csomagot", "Illesszen be egy Weidian linket vagy termékazonosítót", "Hasonlítsa össze ugyanazt az elemet az ügynökök között. Ellenőrizze a díjakat és a szállítást a pénztárnál.", "Illessze be a Ctrl+V billentyűkombinációval, vagy írja be ide", "Nyissa meg az UIDBuy-ban", "Adjon meg egy érvényes terméklinket vagy nyomkövetési számot", "Megrendelés előtt ellenőrizze a termékazonosítót", "Vagy keressen a teljes katalógusban", "Az összes eredmény megtekintése"], "nl": ["Zoek items, merken, categorieën…", "Plak een afbeelding (Ctrl+V) of sleep deze hierheen", "Kies afbeelding", "Heb je een link of een trackingnummer?", "Klik om het te plakken", "Broek", "Korte broek", "Zakken", "Horloges", "Snelkoppelingen", "Productbasis", "Agentvergelijking", "Link-converter", "Navigeren", "Openen", "Pakket volgen", "Plak een Weidian-link of product-ID", "Vergelijk hetzelfde item tussen agenten. Controleer de kosten en verzendkosten bij het afrekenen.", "Plakken met Ctrl+V of typ hier", "Openen in UIDKoop", "Voer een geldige productlink of trackingnummer in", "Controleer de product-ID voordat u bestelt", "Of doorzoek de volledige catalogus", "Bekijk alle resultaten"], "ro": ["Căutați articole, mărci, categorii...", "Lipiți o imagine (Ctrl+V) sau trageți-o aici", "Alege imaginea", "Aveți un link sau un număr de urmărire?", "Faceți clic pentru a-l lipi", "pantaloni", "pantaloni scurți", "Genți", "Ceasuri", "Comenzi rapide", "Baza de produse", "Comparație de agenți", "Convertor de legături", "Navigați", "Deschide", "Urmăriți coletul", "Lipiți un link Weidian sau un ID de produs", "Comparați același articol între agenți. Verificați taxele și livrarea la casă.", "Lipiți cu Ctrl+V sau tastați aici", "Deschideți în UIDBuy", "Introduceți un link de produs valid sau un număr de urmărire", "Verificați ID-ul produsului înainte de a comanda", "Sau căutați în catalogul complet", "Vedeți toate rezultatele"], "cs": ["Hledat položky, značky, kategorie…", "Vložte obrázek (Ctrl+V) nebo jej přetáhněte sem", "Vyberte obrázek", "Máte odkaz nebo sledovací číslo?", "Kliknutím jej vložíte", "Kalhoty", "Šortky", "Tašky", "Hodinky", "Zkratky", "Produktová základna", "Srovnání agentů", "Převaděč odkazů", "Navigovat", "Otevřít", "Sledovat zásilku", "Vložte odkaz Weidian nebo ID produktu", "Porovnejte stejnou položku mezi agenty. Zkontrolujte poplatky a dopravu u pokladny.", "Vložte pomocí Ctrl+V nebo napište sem", "Otevřít v UIDBuy", "Zadejte platný odkaz na produkt nebo číslo zásilky", "Před objednáním zkontrolujte ID produktu", "Nebo prohledejte celý katalog", "Zobrazit všechny výsledky"], "sv": ["Sök artiklar, varumärken, kategorier...", "Klistra in en bild (Ctrl+V) eller dra den hit", "Välj bild", "Har du en länk eller ett spårningsnummer?", "Klicka för att klistra in den", "Byxor", "Shorts", "Väskor", "Klockor", "Genvägar", "Produktbas", "Agentjämförelse", "Länkkonverterare", "Navigera", "Öppna", "Spåra paket", "Klistra in en Weidian-länk eller produkt-ID", "Jämför samma artikel mellan agenter. Kontrollera avgifter och frakt i kassan.", "Klistra in med Ctrl+V eller skriv här", "Öppna i UIDBuy", "Ange en giltig produktlänk eller spårningsnummer", "Kontrollera produkt-ID innan du beställer", "Eller sök i hela katalogen", "Se alla resultat"], "el": ["Αναζήτηση ειδών, επωνυμιών, κατηγοριών…", "Επικολλήστε μια εικόνα (Ctrl+V) ή σύρετέ την εδώ", "Επιλέξτε εικόνα", "Έχετε έναν σύνδεσμο ή έναν αριθμό παρακολούθησης;", "Κάντε κλικ για να το επικολλήσετε", "Παντελόνι", "Σορτς", "Τσάντες", "Ρολόγια", "Συντομεύσεις", "Βάση προϊόντων", "Σύγκριση πρακτόρων", "Μετατροπέας συνδέσμων", "Πλοήγηση", "Ανοίξτε", "Παρακολούθηση δέματος", "Επικολλήστε έναν σύνδεσμο Weidian ή ένα αναγνωριστικό προϊόντος", "Συγκρίνετε το ίδιο αντικείμενο μεταξύ των αντιπροσώπων. Ελέγξτε τις χρεώσεις και την αποστολή στο ταμείο.", "Επικολλήστε με Ctrl+V ή πληκτρολογήστε εδώ", "Άνοιγμα στο UIDBuy", "Εισαγάγετε έναν έγκυρο σύνδεσμο προϊόντος ή έναν αριθμό παρακολούθησης", "Ελέγξτε το αναγνωριστικό προϊόντος πριν την παραγγελία", "Ή αναζητήστε τον πλήρη κατάλογο", "Δείτε όλα τα αποτελέσματα"], "da": ["Søg efter varer, mærker, kategorier...", "Indsæt et billede (Ctrl+V), eller træk det hertil", "Vælg billede", "Har du et link eller et sporingsnummer?", "Klik for at indsætte det", "Bukser", "Shorts", "Tasker", "Ure", "Genveje", "Produkt Base", "Agent sammenligning", "Link konverter", "Naviger", "Åbn", "Spor pakke", "Indsæt et Weidian-link eller produkt-id", "Sammenlign den samme vare på tværs af agenter. Tjek gebyrer og forsendelse ved kassen.", "Indsæt med Ctrl+V eller skriv her", "Åbn i UIDBuy", "Indtast et gyldigt produktlink eller sporingsnummer", "Tjek produkt-id'et før du bestiller", "Eller søg i hele kataloget", "Se alle resultater"], "pt": ["Pesquise itens, marcas, categorias…", "Cole uma imagem (Ctrl+V) ou arraste-a aqui", "Escolha a imagem", "Tem um link ou número de rastreamento?", "Clique para colar", "Calças", "Calções", "Bolsas", "Relógios", "Atalhos", "Base de Produto", "Comparação de Agentes", "Conversor de links", "Navegar", "Abrir", "Rastrear pacote", "Cole um link Weidian ou ID do produto", "Compare o mesmo item entre agentes. Verifique taxas e frete na finalização da compra.", "Cole com Ctrl+V ou digite aqui", "Abrir no UIDBuy", "Insira um link de produto válido ou número de rastreamento", "Verifique o ID do produto antes de fazer o pedido", "Ou pesquise o catálogo completo", "Ver todos os resultados"], "it": ["Cerca articoli, marchi, categorie...", "Incolla un'immagine (Ctrl+V) o trascinala qui", "Scegli l'immagine", "Hai un link o un numero di tracciamento?", "Fare clic per incollarlo", "Pantaloni", "Pantaloncini", "Borse", "Orologi", "Scorciatoie", "Base del prodotto", "Confronto tra agenti", "Convertitore di collegamenti", "Navigare", "Aperto", "Traccia il pacco", "Incolla un collegamento Weidian o un ID prodotto", "Confronta lo stesso articolo tra gli agenti. Controlla le tariffe e la spedizione al momento del pagamento.", "Incolla con Ctrl+V o digita qui", "Apri in UIDBuy", "Inserisci un collegamento al prodotto valido o un numero di tracciamento", "Controllare l'ID del prodotto prima di ordinare", "Oppure cerca nel catalogo completo", "Vedi tutti i risultati"], "pl": ["Wyszukaj elementy, marki, kategorie…", "Wklej obraz (Ctrl+V) lub przeciągnij go tutaj", "Wybierz obraz", "Masz link lub numer śledzenia?", "Kliknij, aby go wkleić", "Spodnie", "Szorty", "Torby", "Zegarki", "Skróty", "Baza produktów", "Porównanie agentów", "Konwerter linków", "Nawiguj", "Otwórz", "Śledź paczkę", "Wklej link Weidian lub identyfikator produktu", "Porównaj ten sam przedmiot u różnych agentów. Sprawdź opłaty i wysyłkę przy kasie.", "Wklej za pomocą Ctrl+V lub wpisz tutaj", "Otwórz w UIDBuy", "Wprowadź prawidłowy link do produktu lub numer śledzenia", "Przed złożeniem zamówienia sprawdź identyfikator produktu", "Lub przeszukaj cały katalog", "Zobacz wszystkie wyniki"], "fr": ["Rechercher des articles, des marques, des catégories…", "Collez une image (Ctrl+V) ou faites-la glisser ici", "Choisir une image", "Vous avez un lien ou un numéro de suivi ?", "Cliquez pour le coller", "Pantalon", "Short", "Sacs", "Montres", "Raccourcis", "Base de produits", "Comparaison des agents", "Convertisseur de lien", "Naviguer", "Ouvert", "Suivre le colis", "Collez un lien Weidian ou un identifiant de produit", "Comparez le même élément entre les agents. Vérifiez les frais et l’expédition à la caisse.", "Collez avec Ctrl+V ou tapez ici", "Ouvrir dans UIDAcheter", "Entrez un lien de produit ou un numéro de suivi valide", "Vérifiez l'identifiant du produit avant de commander", "Ou recherchez dans le catalogue complet", "Voir tous les résultats"], "es": ["Busca artículos, marcas, categorías…", "Pegue una imagen (Ctrl+V) o arrástrela aquí", "Elige imagen", "¿Tienes un enlace o un número de seguimiento?", "Haga clic para pegarlo", "Pantalones", "Pantalones cortos", "Bolsas", "Relojes", "Atajos", "Base de productos", "Comparación de agentes", "Convertidor de enlaces", "Navegar", "Abierto", "Seguimiento del paquete", "Pegue un enlace de Weidian o un ID de producto", "Compare el mismo artículo entre agentes. Consulta tarifas y envío al finalizar la compra.", "Pega con Ctrl+V o escribe aquí", "Abrir en UIDComprar", "Ingrese un enlace de producto válido o un número de seguimiento", "Verifique la identificación del producto antes de realizar el pedido.", "O buscar en el catálogo completo", "Ver todos los resultados"], "de": ["Suchen Sie nach Artikeln, Marken, Kategorien ...", "Fügen Sie ein Bild ein (Strg+V) oder ziehen Sie es hierher", "Bild auswählen", "Haben Sie einen Link oder eine Tracking-Nummer?", "Klicken Sie, um es einzufügen", "Hosen", "Shorts", "Taschen", "Uhren", "Verknüpfungen", "Produktbasis", "Agentenvergleich", "Linkkonverter", "Navigieren", "Offen", "Paket verfolgen", "Fügen Sie einen Weidian-Link oder eine Produkt-ID ein", "Vergleichen Sie dasselbe Element über mehrere Agenten hinweg. Überprüfen Sie die Gebühren und Versandkosten an der Kasse.", "Mit Strg+V einfügen oder hier eingeben", "In UIDBuy öffnen", "Geben Sie einen gültigen Produktlink oder eine gültige Sendungsverfolgungsnummer ein", "Überprüfen Sie vor der Bestellung die Produkt-ID", "Oder durchsuchen Sie den vollständigen Katalog", "Alle Ergebnisse anzeigen"]};
function setupFinder(){
 const f=finderCopy[code].map(esc),dlg=document.createElement('dialog')
 Object.assign(paths,{shorts:'M5 4h14l2 15h-7l-2-6-2 6H3zM5 7h14',watch:'M9 6V2h6v4M9 18v4h6v-4M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 9v3l2 1',link:'M9 15l6-6M6 12l-2 2a4 4 0 0 0 6 6l3-3M18 12l2-2a4 4 0 0 0-6-6l-3 3',scale:'M12 2v19M6 21h12M3 6l9-2 9 2M5 6l-4 9q4 4 8 0zm14 0-4 9q4 4 8 0z',box:'M2 7l10-5 10 5v11l-10 4-10-4zM2 7l10 5 10-5M12 12v10M7 5l10 5'})
 dlg.id='finder';dlg.setAttribute('aria-label',t.search)
 const sheetURL=v=>'/spreadsheet?q='+encodeURIComponent(v)
 const ii=n=>'<i>'+icon(n)+'</i>'
 const tags=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar']
 const cells=[['shoe',1],['tee',3],['hood',2],['jacket',4],['pants','Pants'],['shorts','Shorts'],['bag','Bag'],['watch','Watch']]
 dlg.innerHTML='<div class="fbar"><div><button id="fgo" aria-label="'+esc(t.search)+'">'+icon('search')+'</button><input type="search" id="fquery" autocomplete="off" maxlength="1024" aria-label="'+esc(t.search)+'" placeholder="'+f[0]+'"><button id="fcam" aria-label="'+esc(t.imgSearch)+'">'+icon('cam')+'</button><button id="fexit">Esc</button></div></div>'+
 '<div class="fin"><div class="fresults" id="fresults" aria-live="polite"></div><div id="fstart"><button class="wide" id="fdrop">'+ii('cam')+'<span><strong>'+(code==='en'?'Search by image':esc(t.imgSearch))+'</strong><small>'+f[1]+'</small></span><em>'+f[2]+'</em></button>'+
 '<button class="wide" id="fpaste">'+ii('link')+'<span><b>'+f[3]+'</b> '+f[4]+'</span></button>'+
 '<h3>'+esc(z[3])+'</h3><div class="fchips">'+tags.map(x=>'<a href="'+sheetURL(x)+'">'+x+'</a>').join('')+'</div>'+
 '<h3>'+esc(t.categories)+'</h3><div class="fgrid">'+cells.map(([n,c],i)=>'<a href="'+(i<4?'/spreadsheet?c='+c:sheetURL(c))+'">'+icon(n)+(i<4?esc(category(c)):f[i+1])+'</a>').join('')+'</div>'+
 '<h3>'+f[9]+'</h3><div class="fgrid fshort"><a href="/spreadsheet">'+ii('box')+f[10]+'</a><button id="fcompare">'+ii('scale')+f[11]+'</button><button id="fconvert">'+ii('link')+f[12]+'</button></div></div></div>'+
 '<div class="fhelp"><span><kbd>↑</kbd> <kbd>↓</kbd> '+f[13]+'</span><span><kbd>↵</kbd> '+f[14]+'</span><span><kbd>Esc</kbd> '+esc(z[15])+'</span><span><kbd>Ctrl</kbd> <kbd>V</kbd> '+f[1].split("(")[0]+'</span></div>'
 document.body.append(dlg)
 const input=$('fquery'),out=$('fresults'),drop=$('fdrop')
 let mode='',pos=-1,version=0,delay,opener
 function open(el){
  if(dlg.open)return
  opener=el;mode='';input.value='';dlg.showModal();dlg.scrollTop=0;refresh();input.focus();input.select()
 }
 function image(file){
  if(file?.type.startsWith('image/')){dlg.close();runFile(file)}
 }
 $('fcam').onclick=drop.onclick=()=>$('upload').click()
 dlg.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
 dlg.ondragleave=e=>{if(!dlg.contains(e.relatedTarget))drop.classList.remove('over')}
 dlg.ondrop=e=>{e.preventDefault();drop.classList.remove('over');image(e.dataTransfer.files[0])}
 dlg.addEventListener('paste',e=>{const file=e.clipboardData.files[0];if(file?.type.startsWith('image/')){e.preventDefault();e.stopPropagation();image(file)}})
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
 dlg.onclose=()=>{version++;clearTimeout(delay);if(opener?.isConnected)opener.blur()}
 $('fexit').onclick=()=>dlg.close()
 function tool(which){
  input.value='';mode=which;refresh();input.focus()
 }
 $('fcompare').onclick=()=>tool('compare');$('fconvert').onclick=()=>tool('convert')
 $('fpaste').onclick=async()=>{
  tool('paste')
  try{const s=(await navigator.clipboard.readText()).trim();if(s&&dlg.open&&!input.value){input.value=s.slice(0,1024);refresh()}}catch{input.focus()}
 }
 function itemID(v){
  if(/^\d{8,14}$/.test(v))return v
  try{
   let u=new URL(v)
   if(!/^https?:$/.test(u.protocol))return
   if(/^(www\.)?weidian\.com$/i.test(u.hostname))return u.searchParams.get('itemID')?.match(/^\d{8,14}$/)?.[0]
   if(/^(www\.)?uidbuy\.com$/i.test(u.hostname))return u.pathname.match(/^\/product\/3\/(\d{8,14})\/?$/)?.[1]
  }catch{}
 }
 function target(href,label){return '<a target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">'+icon('link')+label+'</a>'}
 function agentLinks(id){
  const wd='https://weidian.com/item.html?itemID='+id
  return '<h3>'+f[11]+' · '+id+'</h3><p>'+f[17]+'</p>'+[['UIDBuy',uid(id)],['HipoBuy','https://hipobuy.com/product/weidian/'+id],['Oopbuy','https://oopbuy.com/product/weidian/'+id],['Kakobuy','https://kakobuy.com/item/details?url='+encodeURIComponent(wd)],['Weidian',wd]].map(([label,url])=>target(url,label+' ↗')).join('')
 }
 function refresh(){
  let v=input.value.trim(),id=itemID(v),seq=++version
  clearTimeout(delay);pos=-1;out.innerHTML=''
  $('fstart').hidden=!!(v||mode)
  input.placeholder=mode==='paste'?finderCopy[code][18]:mode?finderCopy[code][16]:matchMedia('(max-width:460px)').matches?t.placeholder:finderCopy[code][0]
  const back='<button data-home>← '+esc(t.search)+'</button>'
  if(!v){if(mode)out.innerHTML=back+'<h3>'+f[mode==='compare'?11:mode==='convert'?12:3]+'</h3><p>'+(mode==='compare'?f[17]:mode==='paste'?f[18]:f[16])+'</p>';return}
  let track=/^(?=.{8,35}$)(?=.*\d{5})[A-Za-z0-9-]+$/.test(v)
  if(id||track||mode||/^https?:\/\//i.test(v)){
   out.innerHTML=(id?(mode==='compare'?agentLinks(id):target(uid(id),f[19]+' · '+id)+'<button data-compare>'+ii('scale')+f[11]+'</button>'):'')+
    (track&&(!id||!mode||mode==='paste')?target('https://www.17track.net/en#nums='+encodeURIComponent(v),f[15]+' · 17TRACK ↗'):'')+
    (!id&&!track?'<p>'+f[20]+'</p>':'')+back
   return
  }
  const allLink='<a class="fprimary" href="'+sheetURL(v.slice(0,100))+'">'+icon('search')+f[23]+' · '+esc(v.slice(0,100))+'</a>'
  out.innerHTML=allLink+'<p>'+esc(t.search)+'…'+'</p>'
  delay=setTimeout(async()=>{
   try{
    let {items}=await api({q:L.sourceQuery(v.slice(0,100),code)})
    if(seq!==version)return
    out.innerHTML=allLink+(items.length?items.slice(0,6).map(x=>'<a href="'+esc(x.path)+'">'+img(x.photo,name(x.title))+'<span>'+esc(name(x.title))+'</span>'+amount(x.price)+'</a>').join(''):'<p>'+esc(t.empty)+'</p>')
    pos=-1
   }catch{if(seq===version)out.innerHTML=allLink+'<p>'+esc(t.error)+'</p>'}
  },230)
 }
 out.onclick=e=>{if(e.target.closest('[data-home]'))tool('');if(e.target.closest('[data-compare]')){mode='compare';refresh()}}
 input.oninput=()=>{if(!input.value)mode='';refresh()}
 const options=()=>[...dlg.querySelectorAll('.fin a,.fin button')].filter(el=>el.getClientRects().length)
 function go(){let els=options();if(pos>=0)els[pos]?.click();else if(input.value.trim())out.querySelector('a')?.click();else input.focus()}
 $('fgo').onclick=go
 dlg.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();dlg.close();return}
  if(e.key==='Enter'&&e.target===input){e.preventDefault();go()}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();let els=options();if(!els.length)return
   pos=pos<0?(e.key==='ArrowDown'?0:els.length-1):(pos+(e.key==='ArrowDown'?1:-1)+els.length)%els.length
   els.forEach((el,i)=>el.classList.toggle('hi',i===pos));els[pos].scrollIntoView({block:'nearest'});input.focus({preventScroll:true})
  }
 }
 const sel='form[action="/spreadsheet"] input[name="q"],.ftrigger'
 document.addEventListener('click',e=>{let el=e.target.closest(sel);if(el)open(el)})
 document.addEventListener('submit',e=>{if(e.target.matches('form[action="/spreadsheet"]')&&!e.target.elements.q.value.trim()){e.preventDefault();open(e.target.elements.q)}})
 document.addEventListener('keydown',e=>{if(!dlg.open&&!modal.open&&((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))){e.preventDefault();open()}})
}

const paths={bag:'M4 6h16l1 15H3L4 6M8 9v4a4 4 0 0 0 8 0V9M9 6a3 3 0 1 1 6 0',heart:'M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z',globe:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M2.5 12h19M12 2.5q-9 9.5 0 19 9-9.5 0-19',down:'m6 9 6 6 6-6',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',sort:'M3 6h18M3 12h12M3 18h6',all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',shoe:'m3 7 4 2 4-3 5 6 5 2q2 1 1 5H2zM3 16h19M12 11l2-2',tee:'M8 3 2 6l2 6 3-2v11h10V10l3 2 2-6-6-3q-4 6-8 0Z',pants:'M6 3h12l2 18h-6l-2-11-2 11H4ZM6 7h12',hat:'M3 15a9 9 0 0 1 18 0H3l5 4h13l-3-4M12 6q-4 3-3 9',jacket:'M8 3h8l4 4 2 12-4 1-1-7v8H7v-8l-1 7-4-1L4 7ZM8 3l4 6 4-6M12 9v12',close:'M6 6l12 12M6 18 18 6',hood:'M8 6q0-5 4-5t4 5l5 4v10h-4v2H7v-2H3V10ZM8 6l4 4 4-4M9 18l1-3h4l1 3'}
const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
paths.cam='M3 6h4l2-3h6l2 3h4v15H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'
const $=id=>document.getElementById(id),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),all=s=>[...document.querySelectorAll(s)],main=$('main'),modal=$('modal')
const code=Object.hasOwn(L.languages,localStorage.lang49)?localStorage.lang49:localStorage.lang49==='zh'?'zh-CN':'en',t=L.copy[code],name=x=>localized(x,false),opt=x=>localized(x,true),cats='AllProducts shoes hoodies-sweaters t-shirts jackets pants-shorts headwear accessories short-sets electronics other-stuff jersey'.split(' ')
const get=async u=>{let r=await fetch(u);if(!r.ok)throw Error(u);return r.json()},api=params=>get('/api?'+new URLSearchParams(params)),curList='USD CNY EUR GBP CAD AUD JPY KRW PLN CHF SEK DKK NOK CZK HUF RON THB VND IDR BRL MXN INR NZD SGD HKD AED'.split(' ')
let cur=localStorage.currency49||'USD',fx={rates:{USD:1}},likes=JSON.parse(localStorage.likes49||'[]'),z,url=new URL(location.href),route=url.pathname,q=url.searchParams,cat=Number(q.get('c'))||0,query=q.get('q')||'',page=Math.max(1,parseInt(q.get('page'))||1),sort=q.get('sort')||'',result,matchPaths=[],timer
const highlighted=new Map()
function fileID(src){
 let u=new URL(src,location.origin);if(u.pathname==='/cdn')u=new URL(u.searchParams.get('src'))
 let h=2166136261
 for(const x of u.pathname.split('/').pop())h=Math.imul(h^x.charCodeAt(0),16777619)
 return h&65535
}
function localized(input,option){
 let v=String(input??'').trim()
 if(!v)return v
 const render=option?L.localOption:L.localName
 if(code==='en')return render(v,code)
 const phrases=z[115]||{}
 v=v.replace(/(\d+)\s*styles?\s+top\b/ig,'$1 styles').replace(/(\d+)\s*styles?\b/ig,'$1 '+t.styles)
 const values=[]
 if(phraseRE)v=v.replace(phraseRE,(s)=>{let label=phrases[s.toLowerCase()];if(!label)return s;values.push(label);return '◆'+(values.length-1)+'◆'})
 return render(v,code).replace(/◆(\d+)◆/g,(_,i)=>values[+i])
}
let phraseRE
const money=p=>new Intl.NumberFormat(code,{style:'currency',currency:fx.rates[cur]?cur:'USD'}).format(p*(fx.rates[cur]||1)),amount=p=>'<b data-price="'+Number(p)+'">'+money(p)+'</b>',img=(src,title='',lazy=true)=>'<img '+(lazy?'loading="lazy" ':'')+'alt="'+esc(title)+'" src="'+esc(src)+'">',action=(href,label,cls='btn')=>'<a class="'+cls+'" href="'+esc(href)+'" '+(href.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':'')+'>'+esc(label)+'</a>',uid=id=>'https://www.uidbuy.com/product/3/'+id,section=(s,link,label)=>'<div class="line title"><h2>'+esc(s)+'</h2>'+(link?action(link,label||z[34],'more'):'')+'</div>'
const choices=(id,list,active,label)=>'<label class="small">'+label+icon('down')+'<select aria-label="'+esc(id==='lang'?t.language:id==='cur'?t.currency:z[4])+'" id="'+id+'">'+Object.entries(list).map(([k,v])=>'<option value="'+k+'" '+(k===active?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'
const notify=s=>{clearTimeout(timer);$('notice').hidden=false;$('notice').textContent=s;timer=setTimeout(()=>$('notice').hidden=true,3500)}
const show=html=>{modal.innerHTML='<button aria-label="'+esc(z[15])+'" class="ico" data-act="close">'+icon('close')+'</button>'+html;modal.showModal()}
modal.onclick=e=>{if(e.target===modal)modal.close()}
function topBar(){
 $('header').innerHTML='<div class="wrap line"><a href="/"><img src="/logo.webp" alt="UIDBuy"></a><nav>'+[['/',t.home],['/spreadsheet',t.sheet],['/categories',t.categories],['/image-search',t.imgSearch],['/guides',z[0]],['/faq',t.faq]].map(([p,v])=>action(p,v,route===p?'active':'')).join('')+'</nav><div class="tools"><button class="ftrigger" aria-label="'+esc(t.search)+'">'+icon("search")+'</button>'+choices('lang',L.languages,code,icon('globe')+code.slice(0,2).toUpperCase())+choices('cur',Object.fromEntries(curList.map(c=>[c,c])),cur,cur)+'<a class="ico '+(route==='/saved'?'on':'')+'" href="/saved" aria-label="'+esc(z[51])+'">'+icon('heart')+'</a>'+action('https://www.uidbuy.com/register',t.register)+'</div></div>'
 $('lang').onchange=e=>{localStorage.lang49=e.target.value;location.reload()}
 $('cur').onchange=e=>{let next=e.target.value;if(!fx.rates[next]){notify(t.fxError);topBar();return}cur=localStorage.currency49=next;topBar();all('[data-price]').forEach(n=>n.textContent=money(+n.dataset.price))}
 $('foot').innerHTML='<div class="wrap"><div class="line"><strong>UIDBuy Spreadsheet</strong><div class="row">'+action('/guides/weidian-links',z[39],'')+action('/guides/qc-photos',t.qc,'')+action('/guides/shipping-calculator',z[38],'')+action('/faq',t.faq,'')+'</div></div><p>'+esc(z[14])+'</p><div class="row" id="rates"></div></div>'
 if(fx.time_last_update_unix)$('rates').innerHTML=esc(z[53])+' · '+new Date(1000*fx.time_last_update_unix).toLocaleDateString(code)+' · '+action('https://www.exchangerate-api.com','ExchangeRate-API','more')
}
const search=()=>'<form action="/spreadsheet">'+icon('search')+'<input type="search" name="q" aria-label="'+esc(t.search)+'" value="'+esc(query)+'" maxlength="100" placeholder="'+esc(t.placeholder)+'"><button type="button" class="ico" data-act="camera" aria-label="'+esc(t.imgSearch)+'">'+icon('cam')+'</button><button class="btn">'+esc(t.search)+'</button></form>'
const category=i=>i?z[22+i]:t.all
const strip=()=>'<div class="strip row">'+cats.map((_,i)=>'<a class="pill '+(cat===i?'active':'')+'" href="/spreadsheet?c='+i+'">'+icon(['all','shoe','hood','tee','jacket','pants','hat','bag','tee','all','all','tee'][i])+esc(category(i))+'</a>').join('')+'</div>'
const card=(x,i)=>'<div class="card"><a href="'+esc(x.path)+(highlighted.has(x.path)?'?photo='+highlighted.get(x.path):'')+'">'+img(x.photo,name(x.title),i>9)+'<span title="'+esc(name(x.title))+'">'+esc(name(x.title))+'</span>'+amount(x.price)+'</a><button aria-label="'+esc(z[1])+'" class="ico '+(likes.includes(x.path)?'on':'')+'" data-save="'+esc(x.path)+'">'+icon('heart')+'</button></div>'
const grid=items=>'<div class="grid">'+items.map(card).join('')+'</div>'
const faqs=n=>Array.from({length:n},(_,i)=>'<details><summary>'+esc(z[55+i*2])+'</summary><p>'+esc(z[56+i*2])+'</p></details>').join('')
const guides=(n,skip=-1)=>'<div class="reading">'+slugs.map((s,i)=>i===skip?'':'<a class="guide" href="/guides/'+s+'"><small>'+esc([t.sheet,z[40],t.imgSearch,t.styles,t.qc,z[38],t.size,t.currency,z[38],z[41]][i])+'</small>'+esc(z[105+i])+'</a>').filter(Boolean).slice(0,n).join('')+'</div>'
const loading=()=>'<div class="grid">'+('<div class="loading"></div>').repeat(5)+'</div>'
const crumb=(v,path='/spreadsheet')=>'<div class="crumb">'+action('/',t.home,'')+' / '+action(path,v,'')+'</div>'
const bare=s=>'<div class="middle">'+esc(s)+'</div>'
const fail=()=>bare(t.error)+'<div class="middle"><button class="pill" data-act="retry">'+esc(t.retry)+'</button></div>'
async function home(){
 const h=({"id":["Belanja di China, Kirim Ke Mana Saja","Masukkan nama produk atau link","Jaket","kaus","Topi","Sepatu","Tempatkan pesanan","Tempel tautan produk untuk memulai","QC & penyimpanan","Tinjau foto sebelum dikirim","Pengiriman internasional","Bandingkan opsi dan tarif pengiriman","Pengumuman","Layanan Satu Pintu","Menempatkan Pesanan Anda","Pengiriman ke Gudang Kami","Jaminan Kualitas","Pengiriman Global","Temukan item dan konfirmasikan pilihan Anda di UIDBuy.","Ikuti pengiriman penjual ke gudang di China.","Periksa foto gudang dengan model dan ukuran yang Anda pesan.","Gabungkan item dan pilih rute pengiriman ke alamat Anda.","Kembali ke atas","Situs web resmi","Perkiraan pengiriman"],"th":["ช้อปที่จีน ส่งได้ทุกที่","กรอกชื่อผลิตภัณฑ์หรือลิงค์","แจ็คเก็ต","เสื้อสเวตเตอร์","หมวก","รองเท้า","สั่งซื้อ","วางลิงก์ผลิตภัณฑ์เพื่อเริ่มต้น","การควบคุมคุณภาพและการจัดเก็บ","ตรวจสอบรูปภาพก่อนจัดส่ง","การจัดส่งสินค้าระหว่างประเทศ","เปรียบเทียบตัวเลือกการจัดส่งและอัตรา","ประกาศ","บริการแบบครบวงจร","การสั่งซื้อของคุณ","จัดส่งไปยังคลังสินค้าของเรา","การประกันคุณภาพ","จัดส่งทั่วโลก","ค้นหารายการและยืนยันการเลือกของคุณใน UIDBuy","ติดตามการส่งมอบของผู้ขายไปยังคลังสินค้าในประเทศจีน","ตรวจสอบภาพถ่ายคลังสินค้าเทียบกับสไตล์และขนาดที่คุณสั่งซื้อ","รวมรายการและเลือกเส้นทางการจัดส่งไปยังที่อยู่ของคุณ","กลับไปด้านบน","เว็บไซต์อย่างเป็นทางการ","ประมาณการจัดส่ง"],"hr":["Kupujte u Kini, šaljite bilo gdje","Unesite naziv proizvoda ili vezu","Jakna","trenirka","Šeširi","Cipele","Naručite","Za početak zalijepite vezu proizvoda","QC i skladištenje","Pregledajte fotografije prije slanja","Međunarodna dostava","Usporedite mogućnosti dostave i cijene","Najava","Usluga na jednom mjestu","Slanje narudžbe","Dostava u naše skladište","Osiguranje kvalitete","Globalna dostava","Pronađite artikl i potvrdite svoj odabir na UIDBuyu.","Pratite isporuku prodavatelja do skladišta u Kini.","Provjerite fotografije skladišta u odnosu na stil i veličinu koju ste naručili.","Kombinirajte artikle i odaberite rutu dostave na svoju adresu.","Povratak na vrh","Službena web stranica","Procjena dostave"],"ko":["중국에서 쇼핑하고 어디든 배송 가능","제품 이름 또는 링크를 입력하세요.","재킷","스웨트셔츠","모자","신발","주문하기","시작하려면 제품 링크를 붙여넣으세요.","QC 및 보관","배송 전 사진 검토","국제 배송","배송 옵션 및 요금 비교","발표","원스톱 서비스","주문하기","창고로 배송","품질 보증","글로벌 배송","UIDBuy에서 항목을 찾고 선택 사항을 확인하세요.","판매자가 중국 창고로 배송하는 과정을 따르세요.","주문한 스타일 및 크기와 비교하여 창고 사진을 확인하세요.","항목을 결합하고 주소로 배송 경로를 선택하십시오.","맨 위로 돌아가기","공식 홈페이지","예상 배송비"],"vi":["Mua sắm tại Trung Quốc, giao hàng tới mọi nơi","Nhập tên sản phẩm hoặc liên kết","Áo khoác","Áo nỉ","Mũ","Giày","Đặt hàng","Dán liên kết sản phẩm để bắt đầu","Kiểm soát chất lượng & lưu trữ","Xem lại ảnh trước khi vận chuyển","vận chuyển quốc tế","So sánh các lựa chọn giao hàng và giá cước","Thông báo","Dịch vụ một cửa","Đặt hàng của bạn","Giao hàng đến kho của chúng tôi","Đảm bảo chất lượng","Giao hàng toàn cầu","Tìm một mặt hàng và xác nhận lựa chọn của bạn trên UIDBuy.","Theo dõi người bán giao hàng về kho tại Trung Quốc.","Kiểm tra hình ảnh kho hàng theo kiểu dáng và kích thước bạn đã đặt hàng.","Kết hợp các mặt hàng và chọn tuyến đường vận chuyển đến địa chỉ của bạn.","Quay lại đầu trang","Trang web chính thức","ước tính vận chuyển"],"ja":["中国で買い物、どこへでも発送","製品名またはリンクを入力してください","ジャケット","スウェットシャツ","帽子","靴","注文する","製品リンクを貼り付けて開始してください","品質管理と保管","発送前に写真を確認してください","国際配送","配送オプションと料金を比較する","お知らせ","ワンストップサービス","ご注文について","当社倉庫への配送","品質保証","グローバル配信","UIDBuy でアイテムを見つけて選択を確認します。","販売者の中国倉庫への配送を追跡します。","倉庫の写真を注文したスタイルとサイズと照らし合わせて確認してください。","商品を組み合わせて、住所への配送ルートを選択します。","トップに戻る","公式サイト","発送目安"],"sk":["Nakupujte v Číne, doručte kamkoľvek","Zadajte názov produktu alebo odkaz","Bunda","Mikina","Klobúky","Topánky","Zadávajte objednávky","Začnite prilepením odkazu na produkt","Kontrola kvality a skladovanie","Pred odoslaním skontrolujte fotografie","Medzinárodná preprava","Porovnajte možnosti doručenia a ceny","Oznámenie","Jednorazová služba","Zadanie vašej objednávky","Doručenie do nášho skladu","Zabezpečenie kvality","Globálne doručenie","Nájdite položku a potvrďte svoj výber na UIDBuy.","Sledujte doručenie predajcu do skladu v Číne.","Skontrolujte fotografie skladu podľa štýlu a veľkosti, ktoré ste si objednali.","Skombinujte položky a vyberte si trasu doručenia na vašu adresu.","Späť na začiatok","Oficiálna webová stránka","Odhad prepravy"],"fi":["Osta Kiinasta, lähetä minne tahansa","Kirjoita tuotteen nimi tai linkki","Takki","Huppari","Hatut","Kengät","Tee tilaukset","Aloita liittämällä tuotelinkki","QC & varastointi","Tarkista kuvat ennen toimitusta","Kansainvälinen toimitus","Vertaa toimitusvaihtoehtoja ja hintoja","Ilmoitus","Yhden luukun palvelu","Tilauksen tekeminen","Toimitus varastoomme","Laadunvarmistus","Maailmanlaajuinen toimitus","Etsi kohde ja vahvista valintasi UIDBuyssa.","Seuraa myyjän toimitusta varastoon Kiinassa.","Tarkista varastokuvat tilaamaasi tyyliin ja kokoon nähden.","Yhdistä tuotteet ja valitse toimitusreitti osoitteeseesi.","Takaisin alkuun","Virallinen verkkosivusto","Toimitusarvio"],"hu":["Vásároljon Kínában, szállítson bárhová","Adja meg a termék nevét vagy linkjét","Kabát","Pulóver","Kalapok","Cipők","Megrendeléseket leadni","A kezdéshez illesszen be egy terméklinket","QC és tárolás","Szállítás előtt tekintse át a fényképeket","Nemzetközi szállítás","Hasonlítsa össze a szállítási lehetőségeket és árakat","Közlemény","Egyablakos szolgáltatás","Rendelés leadása","Kiszállítás Raktárunkba","Minőségbiztosítás","Globális szállítás","Keressen egy elemet, és erősítse meg választását az UIDBuy oldalon.","Kövesse az eladó szállítását a kínai raktárba.","Ellenőrizze a raktári fényképeket a megrendelt stílussal és mérettel.","Kombinálja a tételeket, és válassza ki a szállítási útvonalat a címére.","Vissza az elejére","Hivatalos honlap","Szállítási becslés"],"bg":["Пазарувайте в Китай, изпращайте навсякъде","Въведете име на продукта или връзка","Яке","Суичър","Шапки","Обувки","Правете поръчки","Поставете връзка към продукт, за да започнете","QC и съхранение","Преглед на снимките преди изпращане","Международна доставка","Сравнете опциите за доставка и тарифите","Съобщение","Обслужване на едно гише","Поставяне на вашата поръчка","Доставка до нашия склад","Гарантиране на качеството","Глобална доставка","Избери артикул и потвърди избора си в UIDBuy.","Проследи доставката до склада в Китай.","Сравни снимките с поръчания модел и размер.","Обедини артикулите и избери доставка до своя адрес.","Обратно в началото","Официален сайт","Оценка на доставката"],"cs":["Nakupujte v Číně, zasílejte kamkoli","Zadejte název produktu nebo odkaz","Bunda","Mikina","Klobouky","Boty","Zadávejte objednávky","Začněte vložením odkazu na produkt","QC a úložiště","Před odesláním zkontrolujte fotografie","Mezinárodní přeprava","Porovnejte možnosti doručení a sazby","Oznámení","Jednorázová služba","Zadání objednávky","Doručení do našeho skladu","Zajištění kvality","Globální doručení","Najděte položku a potvrďte svůj výběr na UIDBuy.","Sledujte doručení prodejce do skladu v Číně.","Zkontrolujte fotografie skladu podle stylu a velikosti, které jste si objednali.","Kombinujte položky a vyberte si trasu dopravy na vaši adresu.","Zpět nahoru","Oficiální stránky","Odhad přepravy"],"el":["Αγορά στην Κίνα, Αποστολή οπουδήποτε","Εισαγάγετε όνομα προϊόντος ή σύνδεσμο","Μπουφάν","Φούτερ","Καπέλα","Παπούτσια","Κάντε παραγγελίες","Επικολλήστε έναν σύνδεσμο προϊόντος για να ξεκινήσετε","QC & αποθήκευση","Ελέγξτε τις φωτογραφίες πριν από την αποστολή","Διεθνής ναυτιλία","Συγκρίνετε επιλογές παράδοσης και τιμές","Ανακοίνωση","Υπηρεσία One-Stop","Τοποθέτηση της παραγγελίας σας","Παράδοση στην αποθήκη μας","Διασφάλιση Ποιότητας","Παγκόσμια παράδοση","Βρείτε ένα αντικείμενο και επιβεβαιώστε την επιλογή σας στο UIDBuy.","Ακολουθήστε την παράδοση του πωλητή στην αποθήκη στην Κίνα.","Ελέγξτε τις φωτογραφίες της αποθήκης σε σχέση με το στυλ και το μέγεθος που παραγγείλατε.","Συνδυάστε αντικείμενα και επιλέξτε μια διαδρομή αποστολής στη διεύθυνσή σας.","Επιστροφή στην κορυφή","Επίσημος ιστότοπος","Εκτίμηση αποστολής"],"ro":["Cumpărați China, expediați oriunde","Introduceți numele produsului sau linkul","jachetă","Hanorac","Pălării","Pantofi","Plasați comenzi","Lipiți un link de produs pentru a începe","QC și stocare","Examinați fotografiile înainte de expediere","Livrare internațională","Comparați opțiunile de livrare și tarifele","Anunț","Serviciu unic","Plasarea comenzii dvs","Livrare la depozitul nostru","Asigurarea calității","Livrare globală","Găsiți un articol și confirmați selecția pe UIDBuy.","Urmăriți livrarea vânzătorului către depozitul din China.","Verificați fotografiile din depozit față de stilul și dimensiunea pe care le-ați comandat.","Combinați articolele și alegeți o cale de expediere către adresa dvs.","Înapoi sus","Site oficial","Deviz de livrare"],"nl":["Koop China, verzend overal","Voer de productnaam of link in","Jas","Sweatshirt","Hoeden","Schoenen","Bestellingen plaatsen","Plak een productlink om aan de slag te gaan","Kwaliteitscontrole en opslag","Bekijk foto's vóór verzending","Internationale verzending","Vergelijk bezorgopties en tarieven","Aankondiging","One-stop-service","Het plaatsen van uw bestelling","Levering in ons magazijn","Kwaliteitsborging","Wereldwijde levering","Zoek een item en bevestig uw selectie op UIDBuy.","Volg de levering van de verkoper in het magazijn in China.","Controleer magazijnfoto's met de stijl en maat die u heeft besteld.","Combineer artikelen en kies een verzendroute naar jouw adres.","Terug naar boven","Officiële website","Verzending schatting"],"sv":["Handla Kina, skicka vart som helst","Ange produktnamn eller länk","Jacka","Tröja","Hattar","Skor","Lägg beställningar","Klistra in en produktlänk för att komma igång","QC & lagring","Granska bilder innan leverans","Internationell frakt","Jämför leveransalternativ och priser","Meddelande","One-stop-tjänst","Gör din beställning","Leverans till vårt lager","Kvalitetssäkring","Global leverans","Hitta en vara och bekräfta ditt val på UIDBuy.","Följ säljarens leverans till lagret i Kina.","Kontrollera lagerfoton mot den stil och storlek du beställt.","Kombinera varor och välj en fraktväg till din adress.","Tillbaka till toppen","Officiell webbplats","Fraktuppskattning"],"da":["Shop Kina, send hvor som helst","Indtast produktnavn eller link","Jakke","Sweatshirt","Hatte","Sko","Afgiv ordrer","Indsæt et produktlink for at komme i gang","QC og opbevaring","Gennemgå billeder inden forsendelse","International forsendelse","Sammenlign leveringsmuligheder og priser","Meddelelse","One-stop service","Afgivelse af din ordre","Levering til vores lager","Kvalitetssikring","Global levering","Find en vare og bekræft dit valg på UIDBuy.","Følg sælgers levering til lageret i Kina.","Tjek lagerbilleder i forhold til den stil og størrelse, du har bestilt.","Kombiner varer og vælg en forsendelsesrute til din adresse.","Tilbage til toppen","Officiel hjemmeside","Forsendelsesoverslag"],"zh-CN":["中国好物，全球送达","输入商品名称或微店链接","夹克","卫衣","帽子","鞋子","选购下单","粘贴商品链接，前往 UIDBuy 下单","质检与仓储","发货前核对仓库质检图","国际配送","比较配送线路与运费","公告","一站式服务","选购商品","国内配送","仓库质检","全球配送","查找商品，在 UIDBuy 确认款式和尺码。","查看卖家发往国内仓库的物流进度。","通过仓库照片核对款式、尺码和外观。","选择需要合箱的商品，比较国际运输线路。","返回顶部","官方网站","运费估算"],"pt":["Compre na China, envie para qualquer lugar","Insira o nome do produto ou link","Jaqueta","Moletom","Chapéus","Sapatos","Fazer pedidos","Cole o link de um produto para começar","Controle de qualidade e armazenamento","Revise as fotos antes de enviar","Envio internacional","Compare opções e taxas de entrega","Anúncio","Serviço único","Fazendo seu pedido","Entrega em nosso armazém","Garantia de qualidade","Entrega Global","Encontre um item e confirme sua seleção no UIDBuy.","Acompanhe a entrega do vendedor no armazém na China.","Verifique as fotos do armazém em relação ao estilo e tamanho que você solicitou.","Combine itens e escolha uma rota de envio para seu endereço.","Voltar ao topo","Site oficial","Estimativa de envio"],"pl":["Kupuj w Chinach i wysyłaj gdziekolwiek","Wpisz nazwę produktu lub link","Kurtka","Bluza","Kapelusze","Buty","Składaj zamówienia","Aby rozpocząć, wklej link do produktu","Kontrola jakości i przechowywanie","Przejrzyj zdjęcia przed wysyłką","Wysyłka międzynarodowa","Porównaj opcje dostawy i stawki","Ogłoszenie","Usługa w jednym miejscu","Złożenie zamówienia","Dostawa do naszego magazynu","Zapewnienie jakości","Globalna dostawa","Znajdź przedmiot i potwierdź swój wybór w UIDBuy.","Śledź dostawę sprzedawcy do magazynu w Chinach.","Sprawdź zdjęcia magazynu pod kątem zamówionego stylu i rozmiaru.","Połącz przedmioty i wybierz trasę wysyłki na swój adres.","Powrót do góry","Oficjalna strona internetowa","Szacunkowa wysyłka"],"it":["Acquista in Cina, spedisci ovunque","Inserisci il nome o il collegamento del prodotto","Giacca","Felpa","Cappelli","Scarpe","Effettua ordini","Incolla un collegamento al prodotto per iniziare","Controllo qualità e conservazione","Rivedere le foto prima della spedizione","Spedizione internazionale","Confronta le opzioni e le tariffe di consegna","Annuncio","Servizio unico","Effettuare l'ordine","Consegna al nostro magazzino","Garanzia di qualità","Consegna globale","Trova un articolo e conferma la selezione su UIDBuy.","Segui la consegna del venditore al magazzino in Cina.","Controlla le foto del magazzino rispetto allo stile e alle dimensioni che hai ordinato.","Combina gli articoli e scegli un percorso di spedizione al tuo indirizzo.","Torna all'inizio","Sito ufficiale","Stima della spedizione"],"fr":["Achetez en Chine, expédiez n'importe où","Entrez le nom du produit ou le lien","Veste","Sweat-shirt","Chapeaux","Chaussures","Passer des commandes","Collez un lien de produit pour commencer","Contrôle qualité et stockage","Examinez les photos avant l'expédition","Expédition internationale","Comparez les options et les tarifs de livraison","Annonce","Service à guichet unique","Passer votre commande","Livraison à notre entrepôt","Assurance qualité","Livraison mondiale","Recherchez un article et confirmez votre sélection sur UIDBuy.","Suivez la livraison du vendeur jusqu’à l’entrepôt en Chine.","Vérifiez les photos de l'entrepôt par rapport au style et à la taille que vous avez commandés.","Combinez les articles et choisissez un itinéraire d'expédition vers votre adresse.","Retour en haut","Site officiel","Devis d'expédition"],"es":["Compre en China, envíe a cualquier parte","Ingrese el nombre del producto o el enlace","chaqueta","Sudadera","Sombreros","Zapatos","Realizar pedidos","Pegue el enlace de un producto para comenzar","Control de calidad y almacenamiento","Revisar fotos antes del envío.","Envío internacional","Compara opciones y tarifas de entrega","Anuncio","Servicio integral","Realizar su pedido","Entrega a Nuestro Almacén","Garantía de calidad","Entrega global","Encuentre un artículo y confirme su selección en UIDBuy.","Siga la entrega del vendedor al almacén en China.","Verifique las fotos del almacén con el estilo y el tamaño que solicitó.","Combine artículos y elija una ruta de envío a su dirección.","Volver arriba","Sitio web oficial","Estimación de envío"],"de":["Kaufen Sie in China ein und versenden Sie überall hin","Geben Sie den Produktnamen oder Link ein","Jacke","Sweatshirt","Hüte","Schuhe","Bestellungen aufgeben","Fügen Sie einen Produktlink ein, um loszulegen","Qualitätskontrolle und Lagerung","Überprüfen Sie die Fotos vor dem Versand","Internationaler Versand","Vergleichen Sie Lieferoptionen und Preise","Ankündigung","One-Stop-Service","Ihre Bestellung aufgeben","Lieferung an unser Lager","Qualitätssicherung","Globale Lieferung","Suchen Sie einen Artikel und bestätigen Sie Ihre Auswahl auf UIDBuy.","Verfolgen Sie die Lieferung des Verkäufers an das Lager in China.","Vergleichen Sie die Lagerfotos mit dem Stil und der Größe, die Sie bestellt haben.","Kombinieren Sie Artikel und wählen Sie eine Versandroute an Ihre Adresse.","Zurück nach oben","Offizielle Website","Kostenvoranschlag für den Versand"],"en":["Shop China, Ship Anywhere","Enter product name / Weidian link","Jacket","Sweatshirt","Hats","Shoes","Place orders","Paste a product link to get started","QC & storage","Review photos before shipping","International shipping","Compare delivery options and rates","Announcement","One-Stop Service","Placing Your Order","Delivery to Our Warehouse","Quality Assurance","Global Delivery","Find an item and confirm your selection on UIDBuy.","Follow the seller’s delivery to the warehouse in China.","Check warehouse photos against the style and size you ordered.","Combine items and choose a shipping route to your address.","Back to top","Official website","Shipping estimate"]})[code].map(esc),official="https://www.uidbuy.com/"
 document.body.classList.add('landing')
 document.title=code==='en'?'UIDBuy Spreadsheet | Search Finds, Prices & QC Photos':t.hero+' | '+h[0]
 const banner=document.createElement('div')
 banner.className='campaign'
 banner.innerHTML='<a href="'+official+'" target="_blank" rel="noopener"><img src="/art/1.webp" alt="UIDBuy · '+h[23]+'"></a><button class="dismiss" aria-label="'+esc(z[15])+'">'+icon('close')+'</button>'
 document.body.prepend(banner)
 const dock=()=>document.body.classList.toggle('docked',scrollY>banner.offsetHeight+40)
 banner.querySelector('button').onclick=()=>{banner.remove();document.body.style.setProperty('--ribbon','0px');dock()}
 addEventListener('scroll',dock,{passive:true})
 const find=search().replace(esc(t.placeholder),esc(finderCopy[code][0])).replace('<button class="btn">','<button class="btn">'+icon('search'))
 const quick='<div class="popular">'+action('/spreadsheet',t.sheet,'')+[4,2,6,1].map((c,i)=>'<a href="/spreadsheet?c='+c+'">'+icon(['jacket','hood','hat','shoe'][i])+h[i+2]+'</a>').join('')+'</div>'
 const steps='<div class="steps">'+['weidian-links','qc-photos','shipping-calculator'].map((k,i)=>'<a href="/guides/'+k+'"><i>'+(i+1)+'</i><b>'+h[6+2*i]+'</b><span>'+h[7+2*i]+'</span></a>').join('')+'</div>'
 const news='<div class="news"><a class="wrap" href="/guides/shipping-calculator"><svg viewBox="0 0 24 24"><path d="M3 9h4l13-6v18L7 15H3zM7 9v6l2 6h3l-2-5"/></svg><b>'+h[12]+'</b><span>'+esc(z[110])+'</span></a></div>'
 const promos='<div class="promos">'+['/faq','/guides/weidian-links',official].map((p,i)=>'<a href="'+p+'" '+(i===2?'target="_blank" rel="noopener"':'')+'><img src="/art/'+(i+2)+'.webp" alt="'+[esc(t.faq),h[14],h[23]][i]+'"></a>').join('')+'</div>'
 const services='<section class="service"><h2>'+h[13]+'</h2><div class="services">'+['/spreadsheet','/guides/warehouse-and-tracking','/guides/qc-photos','/guides/shipping-calculator'].map((p,i)=>'<a href="'+p+'"><img loading="lazy" src="/art/'+(i+7)+'.webp" alt=""><b>'+h[14+i]+'</b><p>'+h[18+i]+'</p></a>').join('')+'</div></section>'
 main.innerHTML='<section class="sky"><img class="space" src="/art/6.webp" alt="" fetchpriority="high"><div class="wrap"><h1>'+(code==='en'?'UIDBuy Spreadsheet':esc(t.hero))+'</h1>'+find+quick+steps+'</div></section>'+news+'<div class="wrap">'+strip()+section(t.latest,'/spreadsheet',t.browse)+'<div id="latest">'+loading()+'</div>'+promos+services+'<div class="block">'+section(z[5],'/guides',z[7])+guides(4)+'</div><div class="block">'+section(t.faq,'/faq',z[22])+faqs(5)+'</div></div>'
 const notes=document.querySelector('[data-field-notes="home"]')
 if(notes)main.querySelector('.news').after(notes)
 dock()
 main.querySelector('form').addEventListener('submit',e=>{
 const input=e.target.elements.q.value.trim(),id=input.match(/^(?:https?:\/\/(?:www\.)?weidian\.com\/item\.html\?[^#]*?itemID=|https?:\/\/(?:www\.)?uidbuy\.com\/product\/3\/)(\d{8,14})(?:[&#?].*)?$/i)?.[1]
 if(id){e.preventDefault();location.href=uid(id)}
 })
 try{let {items,total}=await api({c:0});document.querySelector('.popular a').append(' · '+total.toLocaleString(code));$('latest').innerHTML=grid(items.slice(0,10))}catch{$('latest').innerHTML=fail()}
}
async function sheet(){
 if(!cats[cat])cat=0
 if(cat&&!query)document.title=category(cat)+' | '+t.hero
 main.innerHTML='<div class="wrap page"><div class="line"><h1>'+esc(t.sheet)+'</h1>'+search()+'</div>'+strip()+'<div class="line title"><div class="row"><h2>'+esc(query||category(cat))+'</h2><span class="muted" id="total"></span></div>'+choices('order',{'':z[4],click:z[3],price:t.price},sort,icon('sort')+esc(sort==='price'?t.price:sort==='click'?z[3]:z[4]))+'</div><div id="list">'+loading()+'</div><div id="pg" class="row pag"></div></div>'
 $('order').onchange=e=>{q.set('sort',e.target.value);q.delete('page');location.href=url.href}
 document.querySelector('.strip .active')?.scrollIntoView({block:'nearest',inline:'nearest'})
 const num=query.match(/(?:itemID=|^)(\d{8,14})(?:&|$)/i)?.[1]
 let data=await api({c:cat,q:num||L.sourceQuery(query,code),page,sort})
 let max=Math.max(1,Math.ceil(data.total/60))
 if(page>max&&data.total){q.set('page',max);location.replace(url.href);return}
 $('total').textContent=data.total.toLocaleString(code)
 $('list').innerHTML=data.items.length?grid(data.items):'<div class="middle">'+esc(t.empty)+(num?action(uid(num),t.buy):'')+action('/spreadsheet',t.all,'pill')+'</div>'
 if(max>1){
 const dest=n=>{const p=new URL(url);p.searchParams.set('page',n);return p.pathname+p.search}
 $('pg').innerHTML=(page>1?action(dest(page-1),t.prev,'pill'):'')+'<input type="number" id="num" aria-label="'+esc(t.page)+'" value="'+page+'" min="1" max="'+max+'"> / '+max+' <button class="btn" id="jump">'+esc(z[45])+'</button>'+(page<max?action(dest(page+1),t.next,'pill'):'')
 $('jump').onclick=()=>location.href=dest(Math.max(1,Math.min(max,parseInt($('num').value)||1)));$('num').onkeydown=e=>{if(e.key==='Enter')$('jump').click()}
 }
}
async function categories(){
 main.innerHTML='<div class="wrap page"><h1>'+esc(t.categories)+'</h1>'+strip()+'<div class="grid" id="cg"></div></div>'
 let i=1
 async function next(){while(i<cats.length){const n=i++,el=$('cat'+n);let data=await api({c:n}).catch(()=>null);el.innerHTML=(data?.items[0]?img(data.items[0].photo,category(n)):'')+'<span>'+esc(category(n))+'</span><b>'+esc(data?.total)+'</b>'}}
 $('cg').innerHTML=cats.slice(1).map((_,j)=>'<a id="cat'+(j+1)+'" class="card" href="/spreadsheet?c='+(j+1)+'">'+esc(category(j+1))+'</a>').join('')
 await Promise.all([next(),next(),next()])
}
let chosen=[],groups=[],skus=[],activeSku='',weidian='',d
function selectPhoto(src){
 $('big').src=src;all('.thumbs button').forEach(b=>b.classList.toggle('active',b.firstChild.getAttribute('src')===src))
}
function choose(i,j){
 let v=groups[i].values[j];chosen[i]=v
 if(v.img)selectPhoto(v.img)
 $('label'+i).textContent=opt(v.name)
 all('#g'+i+' button').forEach((b,k)=>b.classList.toggle('active',k===j))
 let complete=groups.every((_,k)=>chosen[k])
 activeSku=complete?skus.find(([sku,ids])=>ids.length===groups.length&&chosen.every(v=>ids.includes(v.id)))?.[0]||'':''
 $('copy').textContent=activeSku?t.copyStyle:t.copyItem
 $('sku').textContent=activeSku?'SKU '+activeSku+' · '+z[54]:complete&&skus.length?z[50]:t.skuChoice
}
function drag(el){
 let y,sy,pulling=false
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||e.clientX>=el.getBoundingClientRect().left+el.clientWidth)return;y=e.clientY;sy=el.scrollTop;pulling=false})
 el.addEventListener('pointermove',e=>{if(y==null||!(e.buttons&1))return;if(Math.abs(y-e.clientY)>4){pulling=true;el.setPointerCapture(e.pointerId);el.scrollTop=sy+y-e.clientY}})
 el.addEventListener('pointerup',()=>{y=null;setTimeout(()=>pulling=false,30)})
 el.addEventListener('click',e=>{if(pulling)e.stopImmediatePropagation()},true)
}
function stockLabel(d){
 const labels={en:'In stock|Out of stock',de:'Auf Lager|Ausverkauft',fr:'En stock|Épuisé',es:'Disponible|Agotado',it:'Disponibile|Esaurito',pt:'Em estoque|Esgotado',pl:'Dostępny|Wyprzedany','zh-CN':'有货|缺货',nl:'Op voorraad|Uitverkocht',sv:'I lager|Slutsåld',da:'På lager|Udsolgt',fi:'Varastossa|Loppu',el:'Διαθέσιμο|Εξαντλημένο',cs:'Skladem|Vyprodáno',sk:'Na sklade|Vypredané',hr:'Na zalihi|Rasprodano',bg:'В наличност|Изчерпано',ro:'În stoc|Stoc epuizat',hu:'Raktáron|Elfogyott',ja:'在庫あり|在庫切れ',ko:'재고 있음|품절',vi:'Còn hàng|Hết hàng',id:'Tersedia|Habis',th:'มีสินค้า|สินค้าหมด'}
 return d.availability?' <small style="font-size:13px;font-weight:500">'+(labels[code]||labels.en).split('|')[d.availability==='InStock'?0:1]+'</small>':''
}
async function detail(){
 main.innerHTML='<div class="wrap page narrow">'+crumb(t.sheet)+loading()+'</div>'
 d=await api({item:route})
 weidian=d.id?'https://weidian.com/item.html?itemID='+d.id:''
 main.innerHTML='<div class="wrap page narrow">'+crumb(t.sheet)+'<div class="detail"><div class="gallery"><div class="line"><span>'+esc(t.gallery)+'</span><small>'+d.photos.length+'</small></div><button class="mainImg" data-act="zoom"><img id="big" src="'+esc(d.photos[0])+'" alt="'+esc(name(d.title))+'"></button><div class="thumbs">'+d.photos.map((p,i)=>'<button data-pic="'+i+'" class="'+(i?'':'active')+'">'+img(p,name(d.title))+'</button>').join('')+'</div></div><div class="info"><h1>'+esc(name(d.title))+'</h1><p class="muted">'+esc(t.productId)+' '+esc(d.id||route.split('/')[2].split('.')[0])+'</p><div class="amount">'+amount(d.price)+stockLabel(d)+'</div>'+(d.id?action(uid(d.id),t.buy)+'<div class="duo"><button id="agents" class="pill">'+icon('all')+esc(t.agents)+icon('down')+'</button><button class="pill" id="copy">'+esc(t.copyItem)+'</button></div>':'')+'<div id="options">'+esc(t.styles)+' …</div><p id="sku" class="hint"></p></div></div><div class="qc">'+section(t.qc)+(d.qc.length?'<div class="grid">'+d.qc.map(p=>'<button data-qc>'+img(p,t.qc)+'</button>').join('')+'</div>':'<p class="muted">'+esc(t.noQc)+' '+esc(z[8])+'</p>')+action('/guides/qc-photos',z[109],'more')+'</div></div>'
 const hit=Number(q.get('photo'))
 if(hit){const chosenPic=d.photos.find(v=>fileID(v)===hit);if(chosenPic)selectPhoto(chosenPic)}
 document.title=name(d.title)+' | UIDBuy'
 if(!d.id){$('options').textContent=t.noStyles;return}
 $('agents').onclick=()=>show('<h2>'+esc(t.agents)+'</h2>'+d.agents.map(([label,href])=>action(href,label,'pill')).join(''))
 $('copy').onclick=async()=>{let link=weidian+(activeSku?'&skuId='+activeSku:'');try{await navigator.clipboard.writeText(link);notify(t.copied)}catch{show('<p>'+esc(t.copyManually)+'</p><input class="copybox" readonly value="'+esc(link)+'">');modal.querySelector('input').select()}}
 let o=await get('/options?item='+encodeURIComponent(route)).catch(()=>({}))
 groups=o.groups||[];skus=o.skus||[]
 $('options').innerHTML=groups.length?groups.map((g,i)=>'<div class="group"><b>'+esc(g.values.some(v=>v.img)?t.styles:/size|尺码|尺寸/i.test(g.name)?t.size:/color|颜色/i.test(g.name)?t.color:t.option)+'</b><span id="label'+i+'"></span><div class="opts" id="g'+i+'">'+g.values.map((v,j)=>'<button data-pair="'+i+','+j+'" title="'+esc(opt(v.name))+'" class="'+(v.img?'':'noPic')+'">'+(v.img?img(v.img,opt(v.name)):esc(opt(v.name)))+'</button>').join('')+'</div></div>').join(''):esc(t.noStyles)
 all('.opts').forEach(drag)
 if(groups.length){$('sku').textContent=t.skuChoice;groups.forEach((g,i)=>{if(g.values.length===1)choose(i,0)
 if(hit){let j=g.values.findIndex(v=>v.img&&fileID(v.img)===hit);if(j>=0){selectPhoto(g.values[j].img);let el=$('g'+i);el.scrollTop=el.children[j].offsetTop-el.children[0].offsetTop}}
 })}
}
function imageFeatures(image) {
  function pixels(width) {
    const canvas=document.createElement('canvas');
    canvas.width=width; canvas.height=8;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#fff'; ctx.fillRect(0,0,width,8);
    ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,0,0,width,8);
    return ctx.getImageData(0,0,width,8).data;
  }
  const tile=pixels(8), color=[];
  for(let y=0;y<4;y++) for(let x=0;x<4;x++) for(let c=0;c<3;c++) {
    let total=0;
    for(let dy=0;dy<2;dy++) for(let dx=0;dx<2;dx++) total+=tile[((y*2+dy)*8+x*2+dx)*4+c]>>3;
    color.push(Math.round(total/4));
  }
  const gray=pixels(9),lum=i=>.299*gray[i]+.587*gray[i+1]+.114*gray[i+2];
  let bits='';
  for(let y=0;y<8;y++) for(let x=0;x<8;x++) {
    const pos=(y*9+x)*4;
    bits+=lum(pos+4)>lum(pos)?'1':'0';
  }
  const width=image.naturalWidth||image.width,height=image.naturalHeight||image.height;
  const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
  function area(cols,rows) {
    const cells=[];
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const sx=Math.floor(x*width/cols),sy=Math.floor(y*height/rows);
      const sw=Math.max(1,Math.floor((x+1)*width/cols)-sx),sh=Math.max(1,Math.floor((y+1)*height/rows)-sy);
      // Bound memory for very large camera originals; ordinary catalog photos use native cell means.
      const scale=Math.min(1,384/Math.max(sw,sh));c.width=Math.max(1,Math.round(sw*scale));c.height=Math.max(1,Math.round(sh*scale));
      ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
      ctx.drawImage(image,sx,sy,sw,sh,0,0,c.width,c.height);
      const a=ctx.getImageData(0,0,c.width,c.height).data,rgb=[0,0,0];
      for(let i=0;i<a.length;i+=4){rgb[0]+=a[i];rgb[1]+=a[i+1];rgb[2]+=a[i+2]}
      cells.push(rgb.map(v=>Math.round(v/(a.length/4))));
    }
    return cells;
  }
  const grayArea=area(9,8).map(rgb=>.299*rgb[0]+.587*rgb[1]+.114*rgb[2]);
  let areaBits='';
  for(let y=0;y<8;y++)for(let x=0;x<8;x++)areaBits+=grayArea[y*9+x]>grayArea[y*9+x+1]?'1':'0';
  const areaHash=Array.from({length:16},(_,i)=>parseInt(areaBits.slice(i*4,i*4+4),2));
  return {areaHash,areaColor:area(4,4).flat().map(v=>v>>3),color,hash:Array.from({length:16},(_,i)=>parseInt(bits.slice(i*4,i*4+4),2))};
}
function rank(feat,raw,filename=""){
 const fid=filename.length>=20?fileID("/"+encodeURI(filename)):null
 const table=Array.from({length:256},(_,v)=>v.toString(2).split('1').length-1)
 const modes=[0,1].map(m=>{
 const a=m?feat.areaColor:feat.color,h=m?feat.areaHash:feat.hash
 let arr=Array.from({length:8},(_,i)=>h[2*i]*16+h[2*i+1])
 for(let i=0;i<48;i+=3)arr.push(Math.floor((a[i]+a[i+1]+a[i+2])/3))
 for(let j=0;j<3;j++)arr.push(Math.floor(a.filter((_,k)=>k%3===j).reduce((s,x)=>s+x,0)/16))
 return arr
 })
 highlighted.clear();const scores=new Map(),photos=new Map()
 for(let offset=0;offset+32<=raw.length;offset+=32){
 let key=raw[offset]+(raw[offset+1]<<8)+((raw[offset+2]&127)<<16),target=modes[raw[offset+2]>>7],ham=0,diff=0
 for(let k=0;k<8;k++)ham+=table[raw[offset+3+k]^target[k]]
 for(let k=8;k<27;k++)diff+=(raw[offset+3+k]-target[k])**2
 let score=.67*Math.sqrt(diff/19)/31+.33*ham/64
 if(fid===raw[offset+30]+256*raw[offset+31]&&score<.14)score-=.3
 if(!scores.has(key)||scores.get(key)>score){scores.set(key,score);photos.set(key,raw[offset+30]+256*raw[offset+31])}
 }
 return [...scores].sort((a,b)=>a[1]-b[1]).slice(0,20).map(([k])=>{let p='/'+cats[k>>16]+'/'+(k&65535)+'.html';highlighted.set(p,photos.get(k));return p})
}
async function resolvePaths(paths,parent){
 if(!paths.length)return
 parent.innerHTML=paths.map(()=>'<div class="loading"></div>').join('')
 let nodes=[...parent.children],i=0
 async function run(){while(i<paths.length){let j=i++,p=paths[j];try{const x=await api({item:p});nodes[j].outerHTML=card({...x,path:p,photo:x.photos.find(v=>fileID(v)===highlighted.get(p))||x.photos[0]},j)}catch{nodes[j].outerHTML=action(p,t.retry,'pill')}}}
 await Promise.all([run(),run(),run(),run()])
}
function searchView(){
 main.innerHTML='<div class="wrap page">'+crumb(t.sheet)+'<h1>'+esc(t.imgSearch)+'</h1><div class="drop" id="drop">'+icon('cam')+'<button class="btn" data-act="camera">'+esc(t.uploadImage)+'</button><div id="preview"></div><span id="status"></span></div><div id="matches" class="grid"></div></div>'
 let drop=$('drop')
 drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');runFile(e.dataTransfer.files[0])}
}
let counter=0,buffer,loadedAt=0
async function runFile(file){
 if(!file)return
 if($('finder')?.open)$('finder').close()
 if(!$('matches')){document.body.classList.remove('landing','docked');document.querySelector('.campaign')?.remove();history.pushState({},'', '/image-search');searchView();scrollTo(0,0)}
 let stamp=++counter
 $('status').textContent=t.searching;$('matches').innerHTML=''
 const src=URL.createObjectURL(file)
 try{
 let photo=new Image();photo.alt=t.imgSearch;photo.src=src;await photo.decode();if(stamp!==counter)return
 $('preview').replaceChildren(photo)
 if(!buffer||Date.now()-loadedAt>300000){
  try{
   const r=await fetch('/visual?v=sync49')
   if(!r.ok)throw Error()
   const fresh=new Uint8Array(await r.arrayBuffer())
   if(!fresh.length||fresh.length%32)throw Error()
   buffer=fresh;loadedAt=r.headers.get('X-Synced-Covers')==='unavailable'?0:Date.now()
  }catch(e){if(!buffer)throw e}
 }
 if(stamp!==counter)return
 let ranked=rank(imageFeatures(photo),buffer,file.name)
 $('status').textContent=t.matches
 await resolvePaths(ranked,$('matches'))
 }catch{if(stamp===counter)$('status').textContent=t.imageError}finally{URL.revokeObjectURL(src)}
}
$('upload').onchange=e=>{runFile(e.target.files[0]);e.target.value=''}
addEventListener('paste',e=>{if(e.clipboardData.files[0]?.type.startsWith('image/'))runFile(e.clipboardData.files[0])})
addEventListener('popstate',()=>location.reload())
async function guide(){
 const slug=route.split('/')[2],idx=slugs.indexOf(slug)
 const load=lang=>get('/article?v=4&slug='+slug+'&lang='+lang)
 let a=await load(code).catch(()=>load('en'))
 document.title=z[105+idx]+' | UIDBuy'
 main.innerHTML='<article>'+crumb(z[0],'/guides')+'<h1>'+esc(z[105+idx])+'</h1>'+a.body.map(s=>s.startsWith('## ')?'<h2>'+esc(s.slice(3))+'</h2>':'<p>'+esc(s)+'</p>').join('')+'<div class="source">'+action('https://uidbuy.com/page/beginnerGuide','UIDBuy · '+z[39],'')+action('https://www.uidbuy.com/','UIDBuy','')+action('https://play.google.com/store/apps/details?id=com.uidbuy.mall','UIDBuy · Google Play','')+action('/spreadsheet',t.browse,'')+'</div></article><div class="wrap block">'+section(z[42],'/guides',z[7])+guides(4,idx)+'</div>'
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return
 let {act,save,pic,pair,qc}=b.dataset
 if(act==='camera')$('upload').click()
 if(act==='close')modal.close()
 if(act==='retry')location.reload()
 if(save){
 likes=likes.includes(save)?likes.filter(p=>p!==save):likes.concat(save);localStorage.likes49=JSON.stringify(likes)
 b.classList.toggle('on',likes.includes(save));b.setAttribute('aria-pressed',String(likes.includes(save)))
 if(route==='/saved'&&!likes.includes(save)){b.closest('.card').remove();if(!likes.length)location.reload()}
 }
 if(pic!=null)selectPhoto(d.photos[+pic])
 if(pair)choose(...pair.split(',').map(Number))
 if(act==='zoom'||qc!=null){show(img(qc!=null?b.firstChild.src:$('big').src,name(d.title),false));modal.querySelector('img').className='preview';modal.style.width='min(850px,94vw)';modal.onclose=()=>modal.style.width=''}
})
document.addEventListener('error',e=>{
 const el=e.target
 if(el.tagName!=='IMG')return
 if(el.src.includes('/cdn?src=')&&!el.dataset.alt){el.dataset.alt=1;let v=new URL(el.src).searchParams.get('src');if(/^https:\/\/(?:[\w.-]+\.geilicdn\.com|qcfinder\.eu|r2\.qcitems\.com)\//.test(v)){el.src=v;return}}
 if(el.closest('.opts')){let b=el.parentElement;b.className='noPic';b.textContent=b.title;return}
 let link=el.closest('a')
 if(link&&!el.dataset.other&&link.pathname.endsWith('.html')){el.dataset.other=1;api({item:link.pathname}).then(x=>{let p=x.photos.find(p=>new URL(p,location.href).href!==el.src);if(p)el.src=p}).catch(()=>{})}
},true)
async function start(){
 document.documentElement.lang=code;document.title=t.hero
 z=await get('/labels49?lang='+code)
 if(z[115]&&Object.keys(z[115]).length)phraseRE=new RegExp('(?<![a-zA-Z])(?:'+Object.keys(z[115]).sort((a,b)=>b.length-a.length).join('|')+')(?![a-zA-Z])','ig')
 topBar();setupFinder()
 const pageNames={'/spreadsheet':t.sheet,'/faq':t.faq,'/saved':z[51],'/categories':t.categories,'/guides':z[0],'/image-search':t.imgSearch}
 if(pageNames[route])document.title=pageNames[route]+' | UIDBuy'
 get('/rates').then(r=>{fx=r;if(!r.rates[cur])cur='USD';topBar();all('[data-price]').forEach(n=>n.textContent=money(n.dataset.price))}).catch(()=>{cur='USD';topBar();notify(t.fxError)})
 if(route==='/')return home()
 if(route==='/spreadsheet')return sheet()
 if(route==='/categories')return categories()
 if(route==='/image-search')return searchView()
 if(route==='/saved'){main.innerHTML='<div class="wrap page"><h1>'+esc(z[51])+'</h1><div class="grid block" id="savedGrid"></div></div>';if(!likes.length)$('savedGrid').innerHTML=bare(z[52]);else await resolvePaths(likes.slice().reverse(),$('savedGrid'));return}
 if(route==='/faq'){main.innerHTML='<div class="text">'+crumb(t.sheet)+'<h1>'+esc(t.faq)+'</h1>'+faqs(25)+'</div>';return}
 if(route==='/guides'){main.innerHTML='<div class="wrap page">'+crumb(t.sheet)+'<h1>'+esc(z[0])+'</h1><div class="block">'+guides(10)+'</div></div>';return}
 if(route.startsWith('/guides/'))return guide()
 return detail()
}
start().catch(err=>{main.innerHTML=fail();console.error(err.message)})
