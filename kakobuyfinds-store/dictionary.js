import {EXTRA_LOCALES} from './locales.js'
const ORIGIN='https://cnbuycha.com';
const cats=['AllProducts','shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','short-sets','electronics','other-stuff','jersey'];
const locales={en:'English',de:'Deutsch',fr:'Français',es:'Español',it:'Italiano',nl:'Nederlands',pt:'Português',pl:'Polski',ro:'Română',sv:'Svenska',zh:'简体中文',da:'Dansk',fi:'Suomi',el:'Ελληνικά',cs:'Čeština',hu:'Magyar',bg:'Български',sk:'Slovenčina',hr:'Hrvatski',ja:'日本語',ko:'한국어',vi:'Tiếng Việt',th:'ไทย',id:'Bahasa Indonesia'};
const messages={
en:['Home','Spreadsheet','Categories','Guide & FAQ','Join Kakobuy','THE KAKOBUY EDIT','Kakobuy Spreadsheet','Explore the Kakobuy spreadsheet. Browse product photos, compare listed prices and find your next pick.','Search products, brands or item IDs','Search','Explore the spreadsheet','Fresh from the grid','Browse all','All finds|Shoes|Sweatshirts|T-Shirts|Jackets|Pants & Shorts|Headwear|Accessories|Sets|Electronics|Other|Jerseys','Latest','Popular','Price: low to high','View details','Estimated item price · USD','Open in Kakobuy','Original listing','Copy seller link','Copied','Seller photo gallery','Prices, availability and options may change. Confirm the final details in Kakobuy before ordering.','Previous','Next','No matching products. Try another keyword.','Shop by category','A better way to browse.','Find it. Check it. Make it yours.','Browse by category or search a brand. Open a product to see the available seller images and original listing. Continue to Kakobuy to check options and order.','Independent product directory. Not the official Kakobuy website.','Loading the latest listings…','The source is temporarily unavailable. Please retry.','Retry','Seller title','Browse','Product details','Photos from the seller listing; these are not verified warehouse QC photos.','Create your Kakobuy account','Source prices are shown in USD; shipping and agent fees are not included.','Original product names are retained where a reliable translation is unavailable.'],
de:['Startseite','Produktliste','Kategorien','Hilfe & FAQ','Bei Kakobuy anmelden','DIE KAKOBUY AUSWAHL','Gute Funde.\nAlles im Blick.','Entdecke die Kakobuy-Produktliste. Vergleiche Produktbilder und angegebene Preise und finde deinen nächsten Favoriten.','Produkte, Marken oder Artikel-ID suchen','Suchen','Produktliste entdecken','Neu im Katalog','Alle ansehen','Alle Produkte|Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen & Shorts|Kopfbedeckungen|Accessoires|Sets|Elektronik|Sonstiges|Trikots','Neueste','Beliebt','Preis aufsteigend','Details ansehen','Geschätzter Artikelpreis · USD','Bei Kakobuy öffnen','Originalangebot','Verkäuferlink kopieren','Kopiert','Bilder des Verkäufers','Preise, Verfügbarkeit und Varianten können sich ändern. Prüfe die endgültigen Angaben vor der Bestellung bei Kakobuy.','Zurück','Weiter','Keine passenden Produkte. Versuche einen anderen Suchbegriff.','Nach Kategorie stöbern','Einfacher entdecken.','Finden. Prüfen. Auswählen.','Wähle eine Kategorie oder suche eine Marke. Öffne ein Produkt für Verkäuferbilder und den Original-Link. Prüfe Varianten und Bestellung bei Kakobuy.','Unabhängiges Produktverzeichnis. Keine offizielle Kakobuy-Website.','Aktuelle Produkte werden geladen…','Die Quelle ist vorübergehend nicht verfügbar. Bitte erneut versuchen.','Erneut versuchen','Originaltitel','Entdecken','Produktdetails','Bilder aus dem Verkäuferangebot; keine verifizierten QC-Fotos aus dem Lager.','Kakobuy-Konto erstellen','Die Quellpreise sind in USD angegeben; Versand und Agentengebühren sind nicht enthalten.','Originalnamen bleiben erhalten, wenn keine zuverlässige Übersetzung verfügbar ist.'],
fr:['Accueil','Catalogue','Catégories','Guide & FAQ','Rejoindre Kakobuy','LA SÉLECTION KAKOBUY','De belles trouvailles.\nUne vue claire.','Explorez le catalogue Kakobuy. Consultez les photos, comparez les prix affichés et trouvez votre prochain favori.','Rechercher un produit, une marque ou un identifiant','Rechercher','Explorer le catalogue','Nouveautés du catalogue','Tout voir','Tous les produits|Chaussures|Sweats|T-shirts|Vestes|Pantalons & shorts|Chapeaux|Accessoires|Ensembles|Électronique|Autres|Maillots','Nouveautés','Populaires','Prix croissant','Voir les détails','Prix estimé de l’article · USD','Ouvrir sur Kakobuy','Annonce originale','Copier le lien vendeur','Copié','Photos du vendeur','Les prix, disponibilités et options peuvent changer. Vérifiez les détails sur Kakobuy avant de commander.','Précédent','Suivant','Aucun résultat. Essayez un autre mot-clé.','Parcourir les catégories','Une recherche plus simple.','Trouvez. Vérifiez. Choisissez.','Parcourez une catégorie ou recherchez une marque. Ouvrez un produit pour consulter les photos et le lien original. Vérifiez les options et commandez sur Kakobuy.','Catalogue indépendant. Ce site n’est pas le site officiel de Kakobuy.','Chargement des dernières annonces…','La source est temporairement indisponible. Veuillez réessayer.','Réessayer','Titre original','Explorer','Détails du produit','Photos de l’annonce vendeur ; ce ne sont pas des photos QC vérifiées en entrepôt.','Créer un compte Kakobuy','Les prix source sont en USD ; les frais de livraison et d’agent sont exclus.','Les noms originaux sont conservés lorsqu’une traduction fiable est indisponible.'],
es:['Inicio','Catálogo','Categorías','Guía y FAQ','Unirse a Kakobuy','LA SELECCIÓN KAKOBUY','Buenos hallazgos.\nTodo a la vista.','Explora el catálogo Kakobuy. Consulta fotos, compara los precios publicados y encuentra tu próximo favorito.','Buscar productos, marcas o ID','Buscar','Explorar el catálogo','Novedades del catálogo','Ver todo','Todos|Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorras|Accesorios|Conjuntos|Electrónica|Otros|Camisetas deportivas','Novedades','Populares','Precio ascendente','Ver detalles','Precio estimado del artículo · USD','Abrir en Kakobuy','Anuncio original','Copiar enlace del vendedor','Copiado','Fotos del vendedor','Los precios, la disponibilidad y las opciones pueden cambiar. Confirma los detalles en Kakobuy antes de comprar.','Anterior','Siguiente','Sin resultados. Prueba otra palabra clave.','Explorar por categoría','Una forma más sencilla de explorar.','Encuentra. Comprueba. Elige.','Explora una categoría o busca una marca. Abre un producto para ver las fotos y el enlace original. Comprueba las opciones y compra en Kakobuy.','Directorio independiente. No es el sitio oficial de Kakobuy.','Cargando los últimos productos…','La fuente no está disponible temporalmente. Vuelve a intentarlo.','Reintentar','Título original','Explorar','Detalles del producto','Fotos del anuncio del vendedor; no son fotos QC verificadas del almacén.','Crear una cuenta Kakobuy','Los precios de origen están en USD; no incluyen envío ni comisiones del agente.','Los nombres originales se conservan si no hay una traducción fiable.'],
it:['Home','Catalogo','Categorie','Guida e FAQ','Iscriviti a Kakobuy','LA SELEZIONE KAKOBUY','Belle scoperte.\nTutto in vista.','Esplora il catalogo Kakobuy. Guarda le foto, confronta i prezzi indicati e trova il tuo prossimo preferito.','Cerca prodotti, marchi o ID','Cerca','Esplora il catalogo','Novità del catalogo','Vedi tutto','Tutti|Scarpe|Felpe|T-shirt|Giacche|Pantaloni e shorts|Cappelli|Accessori|Completi|Elettronica|Altro|Maglie sportive','Novità','Popolari','Prezzo crescente','Vedi dettagli','Prezzo stimato dell’articolo · USD','Apri su Kakobuy','Annuncio originale','Copia link del venditore','Copiato','Foto del venditore','Prezzi, disponibilità e opzioni possono cambiare. Controlla i dettagli su Kakobuy prima di ordinare.','Precedente','Successivo','Nessun risultato. Prova un’altra parola chiave.','Esplora per categoria','Un modo più semplice di cercare.','Trova. Controlla. Scegli.','Sfoglia una categoria o cerca un marchio. Apri un prodotto per vedere foto e link originale. Controlla le opzioni e ordina su Kakobuy.','Catalogo indipendente. Non è il sito ufficiale di Kakobuy.','Caricamento degli ultimi prodotti…','La fonte è temporaneamente non disponibile. Riprova.','Riprova','Titolo originale','Esplora','Dettagli del prodotto','Foto dell’annuncio del venditore; non sono foto QC verificate in magazzino.','Crea un account Kakobuy','I prezzi di origine sono in USD; spedizione e commissioni dell’agente sono escluse.','I nomi originali sono conservati quando manca una traduzione affidabile.'],
pt:['Início','Catálogo','Categorias','Guia e FAQ','Aderir à Kakobuy','A SELEÇÃO KAKOBUY','Boas descobertas.\nTudo à vista.','Explore o catálogo Kakobuy. Veja fotografias, compare os preços indicados e encontre o seu próximo favorito.','Pesquisar produtos, marcas ou ID','Pesquisar','Explorar o catálogo','Novidades do catálogo','Ver tudo','Todos|Calçado|Sweatshirts|T-shirts|Casacos|Calças e calções|Chapéus|Acessórios|Conjuntos|Eletrónica|Outros|Camisolas desportivas','Novidades','Populares','Preço crescente','Ver detalhes','Preço estimado do artigo · USD','Abrir na Kakobuy','Anúncio original','Copiar link do vendedor','Copiado','Fotografias do vendedor','Os preços, a disponibilidade e as opções podem mudar. Confirme os detalhes na Kakobuy antes de encomendar.','Anterior','Seguinte','Sem resultados. Experimente outra palavra-chave.','Explorar por categoria','Uma forma mais simples de explorar.','Encontre. Confira. Escolha.','Explore uma categoria ou procure uma marca. Abra um produto para ver fotografias e o link original. Confira as opções e encomende na Kakobuy.','Diretório independente. Não é o site oficial da Kakobuy.','A carregar os produtos mais recentes…','A fonte está temporariamente indisponível. Tente novamente.','Tentar novamente','Título original','Explorar','Detalhes do produto','Fotografias do anúncio do vendedor; não são fotografias QC verificadas do armazém.','Criar uma conta Kakobuy','Os preços de origem estão em USD; não incluem envio nem taxas do agente.','Os nomes originais são mantidos quando não existe uma tradução fiável.']};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dec=s=>String(s||'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const abs=s=>{if(!s)return '';try{const u=new URL(dec(s),ORIGIN);return u.protocol==='https:'?u.href:''}catch{return ''}};
function parseCards(html){return [...html.matchAll(/<article\b[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(m=>{let h=m[1];return {path:h.match(/href="([^"]+)"/)?.[1],image:abs(h.match(/<img[^>]*src="([^"]+)"/)?.[1]||''),name:dec(h.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]||''),price:h.match(/class="product-price"[^>]*>([\d.]+)/)?.[1]}}).filter(p=>/^\/[a-z-]+\/\d+\.html$/.test(p.path)&&p.name)}
async function source(path){const r=await fetch(ORIGIN+path,{headers:{'User-Agent':'KakobuyFinds/1.0'},cf:{cacheEverything:true,cacheTtl:180},signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error('Source '+r.status);return r.text()}
function parseDetail(html){const gallery=html.split('data-gallery-track>')[1]?.split('</div></div>')[0]||html.split('class="product-gallery"')[1]?.split('class="product-info"')[0]||'';return {name:dec(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]||''),id:html.match(/class="product-id">ID: (\d+)/)?.[1],price:html.match(/itemprop="price" content="([^"]+)"/)?.[1],images:[...new Set([...gallery.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m=>abs(m[1])))],buy:dec(html.match(/href="(https:\/\/kakobuy\.com\/[^"]+)"/)?.[1]),original:dec(html.match(/href="(https:\/\/weidian\.com\/item[^" ]+)"/)?.[1])}}
messages.zh=['首页','商品目录','商品分类','指南与常见问题','注册 Kakobuy','KAKOBUY 商品精选','发现好物。\n一目了然。','浏览 Kakobuy 商品目录，查看商品图片、比较标示价格，找到心仪商品。','搜索商品、品牌或商品 ID','搜索','浏览全部商品','最新商品','查看全部','全部|鞋类|卫衣|T 恤|外套|裤装与短裤|帽饰|配饰|套装|电子产品|其他|球衣','最新','热门','价格从低到高','查看详情','商品参考价 · USD','前往 Kakobuy 购买','微店原始商品','复制商品微店链接','已复制','商品图片','价格、库存和款式可能变化。下单前请在 Kakobuy 确认最终信息。','上一页','下一页','没有匹配的商品，请尝试其他关键词。','按分类浏览','更方便地发现商品。','发现、查看、挑选。','按分类或品牌搜索，打开详情查看图片和原始链接，再前往 Kakobuy 确认选项并下单。','独立商品目录，并非 Kakobuy 官方网站。','正在加载最新商品…','数据源暂时不可用，请稍后重试。','重试','原始商品名称','浏览','商品详情','以下为商品来源图片，未经核实为仓库 QC 图片。','创建 Kakobuy 账户','来源价格以美元计价，不包含运费及代购服务费。','品牌、型号保持原文，商品类型与描述使用所选语言显示。'];
const languageOrder=['en','de','fr','es','it','pt','zh'];
for(const [lang,data] of Object.entries(EXTRA_LOCALES)){if(!messages[lang])messages[lang]=data.messages;}
const titleRows=`
high-quality jacket|Hochwertige Jacke|Veste de qualité|Chaqueta de calidad|Giacca di qualità|Casaco de qualidade|优质外套
down jacket|Daunenjacke|Doudoune|Chaqueta de plumón|Piumino|Casaco de penas|羽绒服
cotton clothes|Baumwollkleidung|Vêtements en coton|Ropa de algodón|Abbigliamento in cotone|Roupa de algodão|棉质服装
phone case|Handyhülle|Coque de téléphone|Funda de teléfono|Custodia per telefono|Capa de telemóvel|手机壳
card holder|Kartenetui|Porte-cartes|Tarjetero|Portacarte|Porta-cartões|卡包
shoulder bag|Umhängetasche|Sac à bandoulière|Bolso de hombro|Borsa a spalla|Mala de ombro|单肩包
duffle bag|Reisetasche|Sac de voyage|Bolsa de viaje|Borsone|Saco de viagem|旅行包
gift box|Geschenkbox|Coffret cadeau|Caja de regalo|Confezione regalo|Caixa de presente|礼盒
short sleeves|Kurze Ärmel|Manches courtes|Mangas cortas|Maniche corte|Mangas curtas|短袖
short sleeved|Kurzärmelig|À manches courtes|De manga corta|A maniche corte|De manga curta|短袖
long sleeves|Lange Ärmel|Manches longues|Mangas largas|Maniche lunghe|Mangas compridas|长袖
long sleeve|Langarm|Manches longues|Manga larga|Maniche lunghe|Manga comprida|长袖
high heels|High Heels|Talons hauts|Tacones altos|Tacchi alti|Saltos altos|高跟鞋
boxer briefs|Boxershorts|Boxers|Bóxers|Boxer|Boxers|平角内裤
baseball cap|Baseballkappe|Casquette de baseball|Gorra de béisbol|Cappellino da baseball|Boné de basebol|棒球帽
round neck|Rundhals|Col rond|Cuello redondo|Girocollo|Gola redonda|圆领
high quality|Hohe Qualität|Haute qualité|Alta calidad|Alta qualità|Alta qualidade|高品质
high-quality|Hochwertig|De qualité|De calidad|Di qualità|De qualidade|高品质
multi-colorway|Mehrfarbig|Multicolore|Multicolor|Multicolore|Multicolor|多配色
sneakers|Sneaker|Baskets|Zapatillas|Sneakers|Sapatilhas|运动鞋
sneaker|Sneaker|Basket|Zapatilla|Sneaker|Sapatilha|运动鞋
hoodies|Kapuzenpullover|Sweats à capuche|Sudaderas con capucha|Felpe con cappuccio|Camisolas com capuz|连帽卫衣
hoodie|Kapuzenpullover|Sweat à capuche|Sudadera con capucha|Felpa con cappuccio|Camisola com capuz|连帽卫衣
sweatshirts|Sweatshirts|Sweats|Sudaderas|Felpe|Sweatshirts|卫衣
sweatshirt|Sweatshirt|Sweat|Sudadera|Felpa|Sweatshirt|卫衣
sweater|Pullover|Pull|Jersey|Maglione|Camisola|毛衣
jackets|Jacken|Vestes|Chaquetas|Giacche|Casacos|外套
jacket|Jacke|Veste|Chaqueta|Giacca|Casaco|外套
coats|Mäntel|Manteaux|Abrigos|Cappotti|Casacos|大衣
coat|Mantel|Manteau|Abrigo|Cappotto|Casaco|大衣
puffer|Steppjacke|Doudoune|Chaqueta acolchada|Piumino|Casaco acolchoado|蓬松夹克
windbreaker|Windjacke|Coupe-vent|Cortavientos|Giacca a vento|Corta-vento|防风外套
shirts|Hemden|Chemises|Camisas|Camicie|Camisas|衬衫
t-shirt|T-Shirt|T-shirt|Camiseta|T-shirt|T-shirt|T恤
t shirt|T-Shirt|T-shirt|Camiseta|T-shirt|T-shirt|T恤
shirt|Hemd|Chemise|Camisa|Camicia|Camisa|衬衫
tee|T-Shirt|T-shirt|Camiseta|T-shirt|T-shirt|T恤
shorts|Shorts|Short|Pantalones cortos|Pantaloncini|Calções|短裤
pants|Hose|Pantalon|Pantalones|Pantaloni|Calças|长裤
pans|Hose|Pantalon|Pantalones|Pantaloni|Calças|长裤
trousers|Hose|Pantalon|Pantalones|Pantaloni|Calças|长裤
jeans|Jeans|Jean|Vaqueros|Jeans|Calças de ganga|牛仔裤
shoes|Schuhe|Chaussures|Zapatos|Scarpe|Sapatos|鞋
shoe|Schuh|Chaussure|Zapato|Scarpa|Sapato|鞋
boots|Stiefel|Bottes|Botas|Stivali|Botas|靴子
slippers|Hausschuhe|Chaussons|Zapatillas de casa|Pantofole|Chinelos|拖鞋
sandals|Sandalen|Sandales|Sandalias|Sandali|Sandálias|凉鞋
slides|Badesandalen|Claquettes|Chanclas|Ciabatte|Chinelos|一字拖鞋
bags|Taschen|Sacs|Bolsos|Borse|Malas|包袋
bag|Tasche|Sac|Bolso|Borsa|Mala|包袋
backpack|Rucksack|Sac à dos|Mochila|Zaino|Mochila|双肩包
wallet|Geldbörse|Portefeuille|Cartera|Portafoglio|Carteira|钱包
belt|Gürtel|Ceinture|Cinturón|Cintura|Cinto|腰带
hats|Hüte|Chapeaux|Sombreros|Cappelli|Chapéus|帽子
hat|Hut|Chapeau|Sombrero|Cappello|Chapéu|帽子
cap|Kappe|Casquette|Gorra|Cappellino|Boné|帽子
beanie|Strickmütze|Bonnet|Gorro|Berretto|Gorro|针织帽
watch|Uhr|Montre|Reloj|Orologio|Relógio|手表
watches|Uhren|Montres|Relojes|Orologi|Relógios|手表
bracelet|Armband|Bracelet|Pulsera|Bracciale|Pulseira|手链
necklace|Halskette|Collier|Collar|Collana|Colar|项链
ring|Ring|Bague|Anillo|Anello|Anel|戒指
earrings|Ohrringe|Boucles d’oreilles|Pendientes|Orecchini|Brincos|耳环
sunglasses|Sonnenbrille|Lunettes de soleil|Gafas de sol|Occhiali da sole|Óculos de sol|太阳镜
glasses|Brille|Lunettes|Gafas|Occhiali|Óculos|眼镜
scarf|Schal|Écharpe|Bufanda|Sciarpa|Cachecol|围巾
socks|Socken|Chaussettes|Calcetines|Calzini|Meias|袜子
underwear|Unterwäsche|Sous-vêtements|Ropa interior|Biancheria intima|Roupa interior|内衣
perfume|Parfüm|Parfum|Perfume|Profumo|Perfume|香水
vest|Weste|Gilet|Chaleco|Gilet|Colete|马甲
jersey|Trikot|Maillot|Camiseta deportiva|Maglia sportiva|Camisola desportiva|球衣
tracksuit|Trainingsanzug|Survêtement|Chándal|Tuta sportiva|Fato de treino|运动套装
suits|Anzüge|Costumes|Trajes|Completi|Fatos|套装
suit|Anzug|Costume|Traje|Completo|Fato|套装
set|Set|Ensemble|Conjunto|Completo|Conjunto|套装
styles|Varianten|Styles|Estilos|Stili|Estilos|款式
style|Variante|Style|Estilo|Stile|Estilo|款式
colors|Farben|Couleurs|Colores|Colori|Cores|颜色
color|Farbe|Couleur|Color|Colore|Cor|颜色
black|Schwarz|Noir|Negro|Nero|Preto|黑色
white|Weiß|Blanc|Blanco|Bianco|Branco|白色
blue|Blau|Bleu|Azul|Blu|Azul|蓝色
red|Rot|Rouge|Rojo|Rosso|Vermelho|红色
green|Grün|Vert|Verde|Verde|Verde|绿色
yellow|Gelb|Jaune|Amarillo|Giallo|Amarelo|黄色
pink|Rosa|Rose|Rosa|Rosa|Rosa|粉色
brown|Braun|Marron|Marrón|Marrone|Castanho|棕色
gray|Grau|Gris|Gris|Grigio|Cinzento|灰色
grey|Grau|Gris|Gris|Grigio|Cinzento|灰色
beige|Beige|Beige|Beige|Beige|Bege|米色
cotton|Baumwolle|Coton|Algodón|Cotone|Algodão|棉质
leather|Leder|Cuir|Cuero|Pelle|Pele|皮革
denim|Denim|Denim|Denim|Denim|Ganga|牛仔
knitted|Gestrickt|Tricoté|De punto|Lavorato a maglia|De malha|针织
printed|Bedruckt|Imprimé|Estampado|Stampato|Estampado|印花
print|Aufdruck|Imprimé|Estampado|Stampa|Estampado|印花
embroidered|Bestickt|Brodé|Bordado|Ricamato|Bordado|刺绣
loose|Locker|Ample|Holgado|Ampio|Largo|宽松
oversized|Übergroß|Oversize|Oversize|Oversize|Oversize|宽大版型
casual|Freizeit|Décontracté|Informal|Casual|Casual|休闲
fashionable|Modisch|Tendance|De moda|Alla moda|Na moda|时尚
fashion|Mode|Mode|Moda|Moda|Moda|时尚
classic|Klassisch|Classique|Clásico|Classico|Clássico|经典
retro|Retro|Rétro|Retro|Retrò|Retro|复古
sports|Sport|Sport|Deportivo|Sport|Desporto|运动
football|Fußball|Football|Fútbol|Calcio|Futebol|足球
summer|Sommer|Été|Verano|Estate|Verão|夏季
winter|Winter|Hiver|Invierno|Inverno|Inverno|冬季
men|Herren|Hommes|Hombre|Uomo|Homem|男士
women|Damen|Femmes|Mujer|Donna|Mulher|女士
unisex|Unisex|Unisexe|Unisex|Unisex|Unissexo|男女通用
new|Neu|Nouveau|Nuevo|Nuovo|Novo|新款
long|Lang|Long|Largo|Lungo|Comprido|长款
short|Kurz|Court|Corto|Corto|Curto|短款
mechanical|Mechanisch|Mécanique|Mecánico|Meccanico|Mecânico|机械
collection|Kollektion|Collection|Colección|Collezione|Coleção|系列
series|Serie|Série|Serie|Serie|Série|系列
and|und|et|y|e|e|与
with|mit|avec|con|con|com|带
`;
const titleDictionary=titleRows.trim().split('\n').map(r=>r.split('|')).sort((a,b)=>b[0].length-a[0].length);
const brands=/\b(?:Timberland|Louis Vuitton|Christian Louboutin|The North Face|New Balance|Stone Island|Ralph Lauren|Calvin Klein|Chrome Hearts|Denim Tears|Gallery Dept|Golden Goose|Canada Goose|Maison Margiela|Off[- ]White|Fear of God|Palm Angels|Rick Owens|Saint Laurent|Dolce [&＆] Gabbana|Comme des Garçons|Ture Religion|True Religion|Urban Sophistication|Audemars Piguet|Patek Philippe|Travis Scott|Air Force 1(?: Low)?|Air Jordan\s*\d*|Air Max\s*\w*|Yeezy Boost\s*[\d\w]*|ZoomX Vaporfly Next%?|Metcon\s*\d*|XLG Runner Deluxe|Nike|Adidas|Gucci|Prada|Dior|Chanel|Burberry|Balenciaga|Moncler|Amiri|Fendi|Corteiz|Cortez|Trapstar|Supreme|Essentials|Rolex|Stussy|Lacoste|Herm[eè]s|Cartier|Apple|Miu\s*Miu|Rhude|Loewe|MLB|YSL|Carhartt|Givenchy|Armani|Bape|Versace|JBL|Syna|Tommy|Nocta|Celine|Omega|Represent|Dyson|Airpods|Beats|Kobe|Dsquared2?|Valentino|Goyard|Pandora|Labubu|Swatch|Loro Piana|Asics|Salomon|On Running|Converse|Reebok|Puma|Vans|Crocs|UGG|FILA|Kenzo|Balmain|Stone\s*island|Nike Dunk|Dunk|Air|Jordan|Yeezy|LV|CP Company|CP|AMI|CK|NB|AJ|NK|TN|Alcatraz)\b/gi;
function localizedTitle(n,l,path=''){
 const idx=languageOrder.indexOf(l);if(l==='en')return n;
 if(idx<0){let category=path.split('/').find(x=>cats.includes(x));let type=messages[l][13].split('|')[Math.max(0,cats.indexOf(category))];const kind=TYPE_KEYS.findIndex(k=>new RegExp('\\b(?:'+k+')\\b','i').test(n));if(kind>=0)type=TYPE_NAMES[l]?.split('|')[kind]||type;const identities=[...new Set([...(n.match(brands)||[]),...(n.match(/\b(?:[A-Z]{1,4}\d+[A-Za-z\d.\-]*|\d{2,4}[A-Z]{1,3})\b/g)||[])])].join(' ');return (identities?identities+' — ':'')+type;}
 let held=[];let work=dec(n).replace(brands,m=>{held.push(m);return '§'+(held.length-1)+'§'});
 const models=[];work=work.replace(/\b(?:[A-Z]{1,4}\d+[A-Za-z\d.\-]*|\d{2,4}[A-Z]{1,3})\b/g,m=>{models.push(m);return '¤'+(models.length-1)+'¤'});
 let translated=0;const values=[];
 for(const row of titleDictionary){let reg=new RegExp('\\b'+row[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','gi');work=work.replace(reg,()=>{translated++;values.push(row[idx]);return '¶'+(values.length-1)+'¶'})}
 // Untranslated descriptive phrases are not disguised as a finished translation.
 const unresolved=work.replace(/[§¤¶]\d+[§¤¶]/g,'').replace(/\b(?:x|s|for|of|the|a|an|in)\b/gi,'').replace(/[^A-Za-z]/g,'');
 let result=work.replace(/¶(\d+)¶/g,(_,i)=>values[i]).replace(/§(\d+)§/g,(_,i)=>held[i]).replace(/¤(\d+)¤/g,(_,i)=>models[i]).replace(/\s+/g,' ').trim();
 if(unresolved.length>0||translated===0){let cat=path.split('/').find(x=>cats.includes(x));let type=messages[l][13].split('|')[Math.max(0,cats.indexOf(cat))];const typeRow=titleDictionary.find(r=>/jacket|shirt|sneaker|shoe|boot|slipper|sandal|slide|bag|hoodie|sweater|sweatshirt|coat|puffer|windbreaker|jeans|pants|shorts|trouser|wallet|belt|hat|cap|beanie|watch|bracelet|necklace|ring|earring|glasses|scarf|sock|underwear|perfume|vest|jersey|tracksuit|suit|set|holder|case/.test(r[0])&&new RegExp('\\b'+r[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','i').test(n));if(typeRow)type=typeRow[idx];const brandPart=[...new Set([...held,...models])].join(' ');result=(brandPart?brandPart+' — ':'')+type;}
 return result||n;
}
const TYPE_KEYS=['sneakers?','boots?','slippers?|slides?','sandals?','hoodies?','sweaters?','sweatshirts?','jackets?|puffers?|windbreakers?','coats?','t-shirts?|tees?','shirts?','shorts','jeans','pants|trousers','backpacks?','wallets?','bags?','belts?','caps?|hats?|beanies?','watches|watch','bracelets?','necklaces?','rings?','earrings?','glasses|sunglasses','scarves|scarf','socks?','underwear','perfumes?','toys?|dolls?'];
const TYPE_NAMES={
nl:'Sneakers|Laarzen|Slippers|Sandalen|Hoodies|Truien|Sweatshirts|Jassen|Mantels|T-shirts|Overhemden|Shorts|Jeans|Broeken|Rugzakken|Portemonnees|Tassen|Riemen|Hoofddeksels|Horloges|Armbanden|Kettingen|Ringen|Oorbellen|Brillen|Sjaals|Sokken|Ondergoed|Parfum|Speelgoed',
pl:'Buty sportowe|Botki|Klapki|Sandały|Bluzy z kapturem|Swetry|Bluzy|Kurtki|Płaszcze|Koszulki|Koszule|Szorty|Dżinsy|Spodnie|Plecaki|Portfele|Torby|Paski|Nakrycia głowy|Zegarki|Bransoletki|Naszyjniki|Pierścionki|Kolczyki|Okulary|Szaliki|Skarpetki|Bielizna|Perfumy|Zabawki',
ro:'Pantofi sport|Ghete|Papuci|Sandale|Hanorace cu glugă|Pulovere|Bluze sport|Jachete|Paltoane|Tricouri|Cămăși|Pantaloni scurți|Blugi|Pantaloni|Rucsacuri|Portofele|Genți|Curele|Pălării și șepci|Ceasuri|Brățări|Coliere|Inele|Cercei|Ochelari|Eșarfe|Șosete|Lenjerie|Parfumuri|Jucării',
sv:'Sneakers|Stövlar|Tofflor|Sandaler|Huvtröjor|Tröjor|Sweatshirts|Jackor|Kappor|T-shirts|Skjortor|Shorts|Jeans|Byxor|Ryggsäckar|Plånböcker|Väskor|Bälten|Huvudbonader|Klockor|Armband|Halsband|Ringar|Örhängen|Glasögon|Halsdukar|Strumpor|Underkläder|Parfym|Leksaker',
da:'Sneakers|Støvler|Hjemmesko|Sandaler|Hættetrøjer|Sweatre|Sweatshirts|Jakker|Frakker|T-shirts|Skjorter|Shorts|Jeans|Bukser|Rygsække|Punge|Tasker|Bælter|Hovedbeklædning|Ure|Armbånd|Halskæder|Ringe|Øreringe|Briller|Halstørklæder|Strømper|Undertøj|Parfume|Legetøj',
fi:'Lenkkarit|Saappaat|Tohvelit|Sandaalit|Hupparit|Neuleet|Collegepaidat|Takit|Päällystakit|T-paidat|Paidat|Shortsit|Farkut|Housut|Reput|Lompakot|Laukut|Vyöt|Päähineet|Kellot|Rannekorut|Kaulakorut|Sormukset|Korvakorut|Silmälasit|Huivit|Sukat|Alusvaatteet|Hajuvedet|Lelut',
el:'Αθλητικά παπούτσια|Μπότες|Παντόφλες|Σανδάλια|Φούτερ με κουκούλα|Πουλόβερ|Φούτερ|Μπουφάν|Παλτά|Κοντομάνικα|Πουκάμισα|Σορτς|Τζιν|Παντελόνια|Σακίδια|Πορτοφόλια|Τσάντες|Ζώνες|Καπέλα|Ρολόγια|Βραχιόλια|Κολιέ|Δαχτυλίδια|Σκουλαρίκια|Γυαλιά|Κασκόλ|Κάλτσες|Εσώρουχα|Αρώματα|Παιχνίδια',
cs:'Tenisky|Kozačky|Pantofle|Sandály|Mikiny s kapucí|Svetry|Mikiny|Bundy|Kabáty|Trička|Košile|Šortky|Džíny|Kalhoty|Batohy|Peněženky|Tašky|Pásky|Pokrývky hlavy|Hodinky|Náramky|Náhrdelníky|Prsteny|Náušnice|Brýle|Šály|Ponožky|Spodní prádlo|Parfémy|Hračky',
hu:'Sportcipők|Csizmák|Papucsok|Szandálok|Kapucnis pulóverek|Kötött pulóverek|Pulóverek|Dzsekik|Kabátok|Pólók|Ingek|Rövidnadrágok|Farmerek|Nadrágok|Hátizsákok|Pénztárcák|Táskák|Övek|Fejfedők|Órák|Karkötők|Nyakláncok|Gyűrűk|Fülbevalók|Szemüvegek|Sálak|Zoknik|Fehérnemű|Parfümök|Játékok',
bg:'Маратонки|Ботуши|Чехли|Сандали|Суитшърти с качулка|Пуловери|Суитшърти|Якета|Палта|Тениски|Ризи|Къси панталони|Дънки|Панталони|Раници|Портфейли|Чанти|Колани|Шапки|Часовници|Гривни|Колиета|Пръстени|Обеци|Очила|Шалове|Чорапи|Бельо|Парфюми|Играчки',
sk:'Tenisky|Čižmy|Papuče|Sandále|Mikiny s kapucňou|Svetre|Mikiny|Bundy|Kabáty|Tričká|Košele|Šortky|Džínsy|Nohavice|Batohy|Peňaženky|Tašky|Opasky|Pokrývky hlavy|Hodinky|Náramky|Náhrdelníky|Prstene|Náušnice|Okuliare|Šály|Ponožky|Spodná bielizeň|Parfumy|Hračky',
hr:'Tenisice|Čizme|Papuče|Sandale|Majice s kapuljačom|Džemperi|Dukserice|Jakne|Kaputi|Majice kratkih rukava|Košulje|Kratke hlače|Traperice|Hlače|Ruksaci|Novčanici|Torbe|Remeni|Pokrivala za glavu|Satovi|Narukvice|Ogrlice|Prstenje|Naušnice|Naočale|Šalovi|Čarape|Donje rublje|Parfemi|Igračke',
ja:'スニーカー|ブーツ|スリッパ|サンダル|パーカー|セーター|スウェット|ジャケット|コート|Tシャツ|シャツ|ショートパンツ|ジーンズ|パンツ|リュック|財布|バッグ|ベルト|帽子|腕時計|ブレスレット|ネックレス|指輪|イヤリング|眼鏡|マフラー|靴下|下着|香水|おもちゃ',
ko:'운동화|부츠|슬리퍼|샌들|후드티|스웨터|맨투맨|재킷|코트|티셔츠|셔츠|반바지|청바지|바지|백팩|지갑|가방|벨트|모자|시계|팔찌|목걸이|반지|귀걸이|안경|목도리|양말|속옷|향수|장난감',
vi:'Giày thể thao|Bốt|Dép|Xăng đan|Áo hoodie|Áo len|Áo nỉ|Áo khoác|Áo măng tô|Áo thun|Áo sơ mi|Quần đùi|Quần jean|Quần dài|Ba lô|Ví|Túi|Thắt lưng|Mũ|Đồng hồ|Vòng tay|Dây chuyền|Nhẫn|Khuyên tai|Kính|Khăn quàng|Tất|Đồ lót|Nước hoa|Đồ chơi',
th:'รองเท้าผ้าใบ|รองเท้าบูท|รองเท้าแตะ|รองเท้ารัดส้น|เสื้อฮู้ด|เสื้อไหมพรม|เสื้อสเวตเชิ้ต|เสื้อแจ็กเก็ต|เสื้อโค้ท|เสื้อยืด|เสื้อเชิ้ต|กางเกงขาสั้น|กางเกงยีนส์|กางเกงขายาว|กระเป๋าเป้|กระเป๋าสตางค์|กระเป๋า|เข็มขัด|หมวก|นาฬิกา|สร้อยข้อมือ|สร้อยคอ|แหวน|ต่างหู|แว่นตา|ผ้าพันคอ|ถุงเท้า|ชุดชั้นใน|น้ำหอม|ของเล่น',
id:'Sepatu kets|Sepatu bot|Sandal rumah|Sandal|Hoodie|Sweter|Sweatshirt|Jaket|Mantel|Kaos|Kemeja|Celana pendek|Jeans|Celana panjang|Ransel|Dompet|Tas|Ikat pinggang|Topi|Jam tangan|Gelang|Kalung|Cincin|Anting|Kacamata|Syal|Kaus kaki|Pakaian dalam|Parfum|Mainan'};
export {parseCards,parseDetail,cats,locales,messages,source,esc,localizedTitle,ORIGIN}
