const buyingSteps={
 en:['Oopbuy Spreadsheet 2026 · Product finds, QC photos and shipping guides','Quick guide to buying on Oopbuy','From finding an item to tracking your parcel','Browse the spreadsheet or choose a category.','Search by photo, product link or item ID.','Check the size chart, color and style code.','Open the listing on Oopbuy and verify the price.','Place your order for delivery to the warehouse.','Review your QC photos before shipping.','Compare packing options and shipping estimates.','Choose a route and confirm your delivery address.','Save the tracking number and follow your parcel.','Explore our products','Oopbuy shopping guide for 2026','Find the right listing, check the photos and plan your shipment.'],
 zh:['Oopbuy 电子表格 2026 · 商品精选、质检照片和运费指南','如何使用 Oopbuy 购物','从查找商品到查询物流，九步完成购物','打开电子表格或选择感兴趣的分类。','上传图片，或输入商品链接、商品编号搜索。','核对尺码表、颜色和款式编号。','在 Oopbuy 打开商品，确认价格。','提交订单，等待商品送达仓库。','查看仓库质检照片，核对实物。','比较包装方案和预估国际运费。','选择物流线路并确认收货地址。','保存运单号，跟踪包裹。','浏览商品分类','2026 年 Oopbuy 购物指南','从辨别商品链接、核对实拍图到安排发货。']
};
async function home47(u,l){
 const t=messages[l],base='/'+l+'/',labels=t[13].split('|');
 const order=[1,2,3,4,5,6,8,9,11,7,10,0];
 const routes=['spreadsheet/','image-search/','articles/sizing/','articles/prices/','guide/','articles/qc/','articles/consolidation/','articles/shipping/','faq/'];
 const [words,sections,foot,...groups]=await Promise.all([
 buyingSteps[l]||articleWords(buyingSteps.en,l),
 Promise.all(['spreadsheet','links','sizing','qc','shipping','returns'].map(async id=>{
 const story=editorialStory(id),parts=await articleWords([story.title,...story.body.filter(p=>!p.heading).slice(0,2).map(p=>p.text)],l);
 return '<section><h3><a href="'+articleURL(l,id)+'">'+e(parts[0])+'</a></h3>'+parts.slice(1).map(v=>'<p>'+e(v)+'</p>').join('')+'</section>';
 })),readingCards(l),
 ...order.map(async i=>{
 const html=await read('/'+cats[i]+'/').catch(()=>'');
 const chosen=cards(html).find(p=>p.img);
 const total=html.match(/class="results-summary">([\d,]+)/)?.[1]?.replace(/,/g,'');
 const name=i?labels[i]:t[1];
 return '<a href="'+base+'spreadsheet/'+(i?'?category='+cats[i]:'')+'"><strong>'+e(name)+'</strong>'+(i&&chosen?'<img loading="lazy" alt="" src="'+e(chosen.img)+'">':'<span>'+(total?Number(total).toLocaleString(l):'↗')+'</span>')+'</a>';
 })]);
 const hero='<section class="intro47"><h1><span>Oopbuy</span> '+e(t[1])+'</h1><p>'+e(words[0])+'</p><h2><span aria-hidden="true">✨</span> '+e(words[1])+'</h2><b>'+e(words[2])+'</b><ol>'+routes.map((r,i)=>'<li><a href="'+base+r+'">'+e(words[i+3])+'</a></li>').join('')+'</ol>'+search(l)+'</section>';
 const categories='<section class="depart47"><h2>'+e(words[12])+'</h2><div>'+groups.join('')+'</div></section>';
 const article='<article class="text47"><div><h2>'+e(words[13])+'</h2><p>'+e(words[14])+'</p>'+sections.join('')+'</div></article>';
 return layout(u,l,'Oopbuy '+t[1],'<div class="home47">'+hero+categories+article+foot+'</div>'+structuredBlock({'@context':'https://schema.org','@type':'WebSite',name:'Oopbuy '+t[1],url:l==='en'?u.origin+'/':u.origin+base,potentialAction:{'@type':'SearchAction',target:u.origin+base+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}));
}
