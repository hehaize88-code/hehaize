const sheets='en de fr es it pt pl nl ro sv zh da fi el cs hu bg sk hr ja ko vi th id'.split(' ')
const terms='Spreadsheet|Produkttabelle|Catalogue|Catálogo|Catalogo|Catálogo|Katalog|Productlijst|Catalog|Produktlista|商品表格|Produktliste|Tuoteluettelo|Κατάλογος|Katalog|Terméklista|Каталог|Katalóg|Katalog|商品一覧|상품 목록|Danh sách sản phẩm|รายการสินค้า|Katalog'.split('|')
const priority='Priority dispatch|Bevorzugter Versand|Expédition prioritaire|Envío prioritario|Spedizione prioritaria|Envio prioritário|Wysyłka priorytetowa|Prioritaire verzending|Expediere prioritară|Prioriterad leverans|收藏优先发货|Prioriteret afsendelse|Etusijalla toimitus|Αποστολή κατά προτεραιότητα|Přednostní odeslání|Elsőbbségi feladás|Приоритетно изпращане|Prednostné odoslanie|Prioritetna dostava|優先発送|우선 발송|Ưu tiên giao hàng|จัดส่งก่อน|Pengiriman prioritas'.split('|')
export const catalogLabel=lang=>terms[sheets.indexOf(lang)]
export function cleanTitle(value,lang,d){
 return String(value).replace(/[（(]\s*(\d+)\s*style[s]?\s*top\s*[)）]/ig,(_,num)=>' ('+num+' '+d.styles+')').replace(/collection priority delivery|收藏优先发货/gi,priority[sheets.indexOf(lang)]).trim()
}
