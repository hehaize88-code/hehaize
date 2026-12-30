import {allowedPhoto} from './catalog.js'
import covers from './covers.json' with {type:'json'}
import {cats,esc,source,parseCards,ORIGIN} from '../dictionary.js'
import {translate} from './language.js'
const en=[
'Search Kakobuy finds by name or photo, compare prices and check available QC photos.',
'Quick Guide: How to Buy on Kakobuy',
'Follow these nine steps from your first search to delivery.',
'Browse the spreadsheet by category or search for an item by name.',
'Have a screenshot? Use image search to find similar products.',
'Open a listing and compare the photos, styles and item price.',
'Check the size chart and save the seller link for your chosen style.',
'Estimate shipping to your country before you place the order.',
'Open Kakobuy, confirm the options and pay for the items.',
'When the order reaches the warehouse, review your QC photos.',
'Choose a shipping route and pay for international delivery.',
'Follow the tracking number in your account until the parcel arrives.',
'Ready to start? Pick a category below.',
'Explore our products',
'Kakobuy Guide',
'What does Kakobuy do?',
'Kakobuy is a shopping agent. You choose a product from a seller, then use Kakobuy to arrange the purchase and overseas delivery. This spreadsheet helps you compare listings. You confirm the order and pay on Kakobuy.',
'How to compare similar listings',
'Two sellers may use the same cover photo. Open both listings and compare the item IDs, available sizes and style photos. For a jacket, check the cuffs, pockets and lining. Save the link and a screenshot of the selected option together so you can check the selection again at checkout.',
'What to look for in QC photos',
'Start with the label and size, then compare the front, back and sides with the option you saved. A picture of a different colour in the same listing cannot confirm what arrived for you. If a detail is unclear, request another view before international shipping.',
'How to budget for delivery',
'The price beside an item covers only the listing. Compare shipping quotes using the same destination, weight and package dimensions. A bulky shoe box can change the quote even when the shoes weigh very little. Check the packed measurements and final charges before choosing a route.'
]
const zh=[
'按商品名或图片找同款，对比价格，查看可用的质检实拍。',
'快速指南：如何在 Kakobuy 下单',
'从第一次搜商品到签收包裹，跟着这九步操作。',
'打开电子表格，按分类浏览或输入商品名称。','有截图？用以图搜商品查找相似款。','进入商品详情，对比商品图、款式和价格。','核对尺码表，保存所选款式的卖家链接。','下单前，先估算寄往目的地的运费。','前往 Kakobuy，确认款式、尺码和数量，支付商品费用。','商品到仓后，查看自己订单的质检实拍。','选择运输线路并支付国际运费。','在账户中查看物流单号，跟踪包裹直至签收。',
'准备好了吗？从下方选择一个分类。','探索全部商品','Kakobuy 选购指南',
'Kakobuy 能帮你做什么？','Kakobuy 提供代购服务。你可以在这里比较不同卖家的商品，再前往 Kakobuy 确认订单、支付费用并安排国际配送。',
'相同封面，怎样区分商品？','先核对商品编号，再对比尺码和款式图。比如挑选夹克时，可以放大查看袖口、口袋和内衬。保存卖家链接时也保留一张选款截图，结账时就能再次核对。',
'质检实拍重点看哪里？','先核对标签和尺码，再对照选款截图检查正面、背面和侧面。同一链接下其他颜色的实拍只能作为参考。若关键细节拍得不清楚，可在提交国际配送前申请补拍。',
'怎样估算到手费用？','商品旁的标价只代表商品价格。比较运费时，要使用相同的目的地、重量和包装尺寸。即使鞋子很轻，体积较大的鞋盒也可能影响报价。选择线路前，请核对包装后的尺寸和最终费用。']
export async function landing(l,list,t,url,search,base,n){
 const [copy,images]=await Promise.all([l==='zh'?zh:translate(l,en),Promise.all(cats.map(async c=>{
 const match=x=>allowedPhoto(x.image)&&(c===cats[0]||x.path.startsWith('/'+c+'/'))
 const local=list.filter(match)
 if(c===cats[0])return local.find(x=>!cats.slice(1).some(s=>list.find(y=>y.path.startsWith('/'+s+'/'))===x))||local[0]
 if(local.length)return local[0]
 try{return parseCards(await source('/'+c+'/?page=1')).find(match)}catch{return null}
 }))])
 const tile=i=>{
 const opts=[...new Set([images[i]?.image,...covers[cats[i]]].filter(allowedPhoto))]
 return '<img alt="" referrerpolicy="no-referrer" data-next="'+esc(opts.slice(1).join('|'))+'" onerror="const a=this.dataset.next.split(&quot;|&quot;);if(a[0]){this.src=a.shift();this.dataset.next=a.join(&quot;|&quot;)}else{this.onerror=null;this.src=&quot;/visual/photo?src=&quot;+encodeURIComponent(this.src)}" src="'+esc(opts[0])+'">'
 }
 const w=copy.map(esc),names=t[13].split('|'),routes=['spreadsheet/','image-search/','categories/','articles/sizing/','articles/shipping/','articles/buying/','articles/qc/','articles/shipping/','articles/tracking/']
 return '<style>'+styles+'</style><section class=kintro><h1><span>Kakobuy</span> '+esc(t[1])+'</h1><p>'+w[0]+'</p>'+search+'<h2>✨ '+w[1]+'</h2><strong>'+w[2]+'</strong><ol>'+w.slice(3,12).map((s,i)=>'<li>'+('<a href="'+base+routes[i]+'">'+s+'</a>')+'</li>').join('')+'</ol><a href="#explore">🎯 '+w[12]+'</a></section><section id=explore><h2>'+w[13]+'</h2><div class=tiles>'+[1,3,2,4,5,11,6,7,8,9,10,0].map(i=>'<a href="'+url(cats[i])+'"><b>'+esc(names[i])+'</b>'+tile(i)+'</a>').join('')+'</div></section><section class=kguide><h2>'+w[14]+'</h2>'+[15,17,19,21].map(i=>'<h3>'+w[i]+'</h3><p>'+w[i+1]+'</p>').join('')+'<a class=more href="'+base+'articles/buying/">'+n[1]+' →</a></section>'
}
const styles=`
main{width:100%;padding-top:0;color:#201b1d}.bar,.kend{width:min(94%,1190px);margin:auto}nav .on{border-bottom:2px solid #da1732}
.kintro{text-align:center;background:linear-gradient(170deg,#c7b6a9,#eee6dd 44%,#bac1ca);padding:16px 4% 24px;color:#35231d}
.kintro h1{font-size:clamp(38px,5.4vw,76px);letter-spacing:-.064em;line-height:1.08;margin:0;color:#121111;font-weight:900;word-spacing:-.12em}
.kintro h1 span{color:#d70e26}.kintro p{font-size:19px;margin:6px auto 20px;color:#272121}.kintro h2{font-size:clamp(23px,3vw,34px);color:#cc0c20;margin:0 0 8px}
.kintro strong{color:#a54105;font-size:17px}.kintro ol{counter-reset:num;list-style:none;text-align:left;margin:9px auto 10px;padding:0;width:fit-content;max-width:820px}
.kintro li{display:flex;align-items:baseline;gap:10px;padding:5px 0;font-size:16px;line-height:24px;font-weight:600}
.kintro li:before{counter-increment:num;content:counter(num);font-size:14px;text-align:center;background:linear-gradient(#568fc1,#30699f);border-radius:4px;color:white;flex:0 0 21px;line-height:21px}
.kintro a:hover{text-decoration:underline}.kintro>a{font-weight:bold}
#explore{text-align:center;padding:10px 3% 38px;background:linear-gradient(114deg,#221e25,#471841 55%,#75177c);scroll-margin-top:110px}
#explore h2{font-size:clamp(30px,4vw,50px);margin:0 0 26px;color:#ff535c}
.tiles{max-width:1190px;margin:auto;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:18px}
.tiles a{display:flex;flex-direction:column;align-items:center;background:#fffaf7;border-radius:18px;overflow:hidden;transition:transform .2s}
.tiles a:hover{transform:translateY(-4px)}.tiles b{font-size:21px;letter-spacing:-.04em;line-height:1.1;display:grid;place-items:center;color:#a50f27;min-height:54px;padding:6px;overflow-wrap:anywhere;max-width:100%}
.tiles img{width:100%;aspect-ratio:1;object-fit:cover;margin-top:auto}.tiles span{font-size:60px}
.kguide{width:min(92%,890px);margin:42px auto;line-height:1.65}.kguide h2{text-align:center;font-size:38px}.kguide form{margin:24px auto}.kguide h3{font-size:23px;margin:22px 0 0}.kguide p{margin:6px 0 15px}
@media(max-width:950px){.tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.tiles b{font-size:17px}}
@media(max-width:650px){.kintro{padding:18px 4%}.kintro h1{font-size:9vw}.kintro p{font-size:14px;margin:8px 0 14px}.kintro h2{font-size:21px}.kintro strong,.kintro>a{font-size:14px}.kintro li{font-size:13px;line-height:1.32;padding:4px 0;gap:7px}.kintro li:before{flex-basis:17px;font-size:12px;line-height:17px}.tiles{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.tiles a{border-radius:10px}.tiles b{font-size:14px;min-height:41px}#explore{padding:14px 3% 18px}#explore h2{margin-bottom:16px}.kguide{font-size:14px;margin:22px auto}.kguide h2{font-size:26px}.kguide h3{font-size:18px;margin:15px 0 0}.kguide form{margin:15px auto;gap:5px}.kguide form button{padding:10px}}
`
