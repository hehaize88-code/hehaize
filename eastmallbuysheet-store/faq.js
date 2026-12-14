const prompts={
en:'How do I search with a photo?|Why can’t I copy a style link yet?|Where do I choose the final size?|Does the price include international delivery?|What if there are no QC photos?|How do I switch buying agents?',
zh:'如何用截图找到同款商品？|选了款式为什么还不能复制微店链接？|在商品页选完尺码就能直接下单吗？|切换币种后显示的价格包含国际运费吗？|为什么部分商品没有 QC 质检图？|怎样用同一件商品对比其他代购平台？',
de:'Wie suche ich mit einem Foto?|Warum kann ich den Variantenlink noch nicht kopieren?|Wo bestätige ich die Größe?|Ist der Versand im Preis enthalten?|Warum fehlen QC-Fotos?|Wie wechsle ich den Einkaufsagenten?',
fr:'Comment rechercher avec une photo ?|Pourquoi le lien de variante est-il indisponible ?|Où confirmer la taille ?|Le prix comprend-il la livraison ?|Pourquoi les photos de contrôle manquent-elles ?|Comment changer d’agent ?',
es:'¿Cómo busco con una foto?|¿Por qué no puedo copiar el enlace de la variante?|¿Dónde confirmo la talla?|¿El precio incluye el envío?|¿Por qué faltan fotos de control?|¿Cómo cambio de agente?',
it:'Come cerco con una foto?|Perché non posso copiare il link della variante?|Dove confermo la taglia?|Il prezzo comprende la spedizione?|Perché mancano le foto QC?|Come cambio agente?',
pt:'Como pesquisar por foto?|Por que não consigo copiar o link da variante?|Onde confirmo o tamanho?|O preço inclui o frete?|Por que faltam fotos de inspeção?|Como mudar de agente?',
pl:'Jak szukać po zdjęciu?|Dlaczego nie mogę skopiować linku do wariantu?|Gdzie potwierdzić rozmiar?|Czy cena obejmuje wysyłkę?|Dlaczego brakuje zdjęć kontroli jakości?|Jak zmienić pośrednika?',
nl:'Hoe zoek ik met een foto?|Waarom kan ik de variantlink nog niet kopiëren?|Waar bevestig ik de maat?|Zijn de verzendkosten inbegrepen?|Waarom ontbreken de controlefoto’s?|Hoe wissel ik van aankoopagent?',
ro:'Cum caut după fotografie?|De ce nu pot copia linkul variantei?|Unde confirm mărimea?|Prețul include transportul?|De ce lipsesc fotografiile de control?|Cum schimb agentul?',
sv:'Hur söker jag med en bild?|Varför kan jag inte kopiera variantlänken?|Var bekräftar jag storleken?|Ingår frakt i priset?|Varför saknas kontrollbilder?|Hur byter jag inköpsagent?',
da:'Hvordan søger jeg med et foto?|Hvorfor kan jeg ikke kopiere variantlinket?|Hvor bekræfter jeg størrelsen?|Er fragt inkluderet i prisen?|Hvorfor mangler der kontrolbilleder?|Hvordan skifter jeg indkøbsagent?',
fi:'Miten haen kuvalla?|Miksi en voi kopioida vaihtoehdon linkkiä?|Missä vahvistan koon?|Sisältyykö toimitus hintaan?|Miksi tarkastuskuvat puuttuvat?|Miten vaihdan ostoagenttia?',
el:'Πώς αναζητώ με φωτογραφία;|Γιατί δεν μπορώ να αντιγράψω τον σύνδεσμο της παραλλαγής;|Πού επιβεβαιώνω το μέγεθος;|Περιλαμβάνονται τα μεταφορικά;|Γιατί λείπουν οι φωτογραφίες ελέγχου;|Πώς αλλάζω μεσάζοντα;',
cs:'Jak hledat podle fotky?|Proč nelze zkopírovat odkaz na variantu?|Kde potvrdím velikost?|Zahrnuje cena dopravu?|Proč chybí kontrolní fotky?|Jak změním nákupního agenta?',
hu:'Hogyan kereshetek kép alapján?|Miért nem másolható a változat linkje?|Hol erősítem meg a méretet?|Az ár tartalmazza a szállítást?|Miért hiányoznak az ellenőrzési fotók?|Hogyan válthatok közvetítőt?',
bg:'Как се търси по снимка?|Защо не мога да копирам връзката за варианта?|Къде потвърждавам размера?|Включена ли е доставката?|Защо липсват снимки от проверката?|Как да сменя посредника?',
sk:'Ako vyhľadám podľa fotky?|Prečo nemôžem skopírovať odkaz na variant?|Kde potvrdím veľkosť?|Je v cene doprava?|Prečo chýbajú kontrolné fotky?|Ako zmením nákupného agenta?',
hr:'Kako pretražiti po slici?|Zašto ne mogu kopirati poveznicu varijante?|Gdje potvrđujem veličinu?|Je li dostava uključena u cijenu?|Zašto nema fotografija pregleda?|Kako promijeniti posrednika?',
ja:'写真で検索するには？|なぜ種類別リンクをコピーできませんか？|サイズはどこで確定しますか？|表示価格に送料は含まれますか？|検品写真がないのはなぜですか？|別の購入代行を選ぶには？',
ko:'사진으로 어떻게 검색하나요?|옵션 링크가 복사되지 않는 이유는 무엇인가요?|사이즈는 어디에서 확정하나요?|배송비가 포함된 가격인가요?|검수 사진이 왜 없나요?|다른 구매 대행사를 선택하려면 어떻게 하나요?',
vi:'Tìm bằng ảnh như thế nào?|Vì sao chưa sao chép được liên kết mẫu?|Xác nhận kích cỡ ở đâu?|Giá đã gồm phí vận chuyển chưa?|Vì sao không có ảnh kiểm hàng?|Làm sao để đổi đại lý?',
th:'ค้นหาด้วยรูปภาพอย่างไร|ทำไมยังคัดลอกลิงก์ตัวเลือกไม่ได้|ยืนยันขนาดที่ไหน|ราคารวมค่าจัดส่งหรือไม่|ทำไมไม่มีรูปตรวจสินค้า|เปลี่ยนตัวแทนสั่งซื้ออย่างไร',
id:'Bagaimana cara mencari dengan foto?|Mengapa tautan varian belum bisa disalin?|Di mana saya mengonfirmasi ukuran?|Apakah harga termasuk ongkos kirim?|Mengapa foto pemeriksaan tidak tersedia?|Bagaimana cara mengganti agen?'}
const custom={
en:['Open Image search and choose, drop or paste a picture. Matching runs in your browser. Compare the closest results against the seller’s listing and item number before you order.','A colour may have several sizes. Select every required option so one SKU remains. A listing without variant data offers only its original item link.','Check the size again after opening EastMallBuy. A marketplace link can reopen with its default selection even when you chose a different size here.','No. Changing currency converts the reference item price. Check domestic shipping on the purchase page and estimate international delivery using the packed size and destination.','EastMallBuy says only some listings have QC photos. This directory shows QC only when the source identifies inspection photos. Seller pictures remain separate.','Open Other buying agents below the purchase button. Compare the marketplace number, option, quantity and fees on each destination.'],
zh:['点击搜索栏里的相机，上传、拖入或粘贴图片。浏览器在本地比对相似图片。打开结果后，请核对款式和商品编号。','一个款式可能有多个尺码。选齐规格、确定唯一 SKU 后才能复制款式链接。没有款式数据时，只提供原商品链接。','还需要在 EastMallBuy 核对款式、尺码、数量和库存。部分平台打开链接时会恢复默认选项。','不包含。切换币种只换算参考商品价。国内运费请在购买页确认，国际运费要结合打包后的重量、尺寸和目的地估算。','EastMallBuy 说明只有部分商品提供质检照片。这里仅展示商品源明确标注的质检图，卖家展示图和款式图单独列出。','在购买按钮下方展开“其他代购平台”。打开后请核对商品编号、所选款式和数量，再比较商品价与各项费用。']}
export function directoryFaq(lang,d,t,x,visual){
 const answers=custom[lang]||[d.imageSearch+' → '+visual[2]+'. '+visual[3],d.selectAll,t.s3,t.price+'. '+t.note,d.noQc+'. '+x.noQc,d.details+' → '+d.agents+' → '+d.id]
 return prompts[lang].split('|').map((q,i)=>[q,answers[i]])
}
