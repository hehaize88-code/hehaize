const official='https://www.lolobuy.com/';
const estimate='https://www.lolobuy.com/estimate';
const listSource=publicOrigin+'/en/spreadsheet/';
const exampleSource=publicOrigin+'/en/product/shoes/3475.html';
const sourcesByTopic={
 spreadsheet:[listSource,exampleSource,official],
 'image-search':[publicOrigin+'/en/image-search/',exampleSource],
 'weidian-links':[exampleSource,official],
 'warehouse-qc':[official,exampleSource],
 'shipping-estimate':[estimate],
 'parcel-consolidation':[official,estimate],
 'size-guide':[exampleSource,official],
 'price-and-currency':[exampleSource,estimate,official],
 'first-order':[official,exampleSource,estimate],
 'after-sales':[official,'https://www.lolobuy.com/productDetail/7855734024?url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7855734024']
};
const editionCache=new Map();
async function edition(lang){
 if(!editionCache.has(lang)){
   const bytes=Uint8Array.from(atob(packedEditions[lang]),c=>c.charCodeAt(0));
   const pending=new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
   editionCache.set(lang,pending);
 }
 return editionCache.get(lang);
}
function schema(data){return '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>'}
function qBlock(pair,i){return '<details class="ed-question" id="q-'+(i+1)+'"><summary>'+e(pair[0])+'</summary><p>'+e(pair[1])+'</p></details>'}
function articleCards(l,ed,slugs){
 return '<div class="ed-grid">'+slugs.map(slug=>{const a=ed.posts[slug];return '<a class="ed-card" href="/'+l+'/articles/'+slug+'/"><h3>'+e(a[0])+'</h3><p>'+e(a[1])+'</p></a>'}).join('')+'</div>';
}
function latestBlocks(l,ed){
 const b='/'+l+'/',w=ed.labels;
 return '<section class="ed-section"><div class="sect"><h2>'+e(w[3])+'</h2><a href="'+b+'faq/">'+e(w[5])+'</a></div><div class="ed-grid">'+ed.faq.slice(-3).reverse().map((x,i)=>'<a class="ed-card" href="'+b+'faq/#q-'+(ed.faq.length-i)+'"><h3>'+e(x[0])+'</h3><p>'+e(x[1])+'</p></a>').join('')+'</div></section><section class="ed-section"><div class="sect"><h2>'+e(w[2])+'</h2><a href="'+b+'articles/">'+e(w[4])+'</a></div>'+articleCards(l,ed,[...articleSlugs].reverse().slice(0,3))+'</section>';
}
async function editorialPage(u,l,route,rest){
 const ed=await edition(l),b='/'+l+'/',w=ed.labels;
 if(route==='faq'&&!rest.length){
 const data={'@context':'https://schema.org','@type':'FAQPage',inLanguage:l,mainEntity:ed.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
 return layout(u,l,w[1],'<section class="ed-read"><h1>'+e(w[1])+'</h1>'+ed.faq.map(qBlock).join('')+'</section><script>function openQuestion(){const d=document.getElementById(location.hash.slice(1));if(d&&d.matches("details.ed-question"))d.open=true}openQuestion();addEventListener("hashchange",openQuestion)</script>'+schema(data));
 }
 if(route==='articles'&&!rest.length)return layout(u,l,w[0],'<section class="ed-section"><h1>'+e(w[2])+'</h1>'+articleCards(l,ed,[...articleSlugs].reverse())+'</section>');
 const slug=rest[0];
 if(route!=='articles'||rest.length!==1||!articleSlugs.includes(slug))return layout(u,l,'404','404',404);
 const [name,...paragraphs]=ed.posts[slug];
 const here=u.origin;const refs=sourcesByTopic[slug].map(url=>url.replace(publicOrigin+'/en/',here+b));
 const date='2026-12-15';
 const data={'@context':'https://schema.org','@type':'Article',headline:name,inLanguage:l,datePublished:date,author:{'@type':'Organization',name:'LoloBuy Spreadsheet'},mainEntityOfPage:here+b+'articles/'+slug+'/',citation:refs};
 const markup=paragraphs.map(p=>p.startsWith('## ')?'<h2>'+e(p.slice(3))+'</h2>':'<p>'+e(p)+'</p>').join('');
 return layout(u,l,name,'<article class="ed-read"><a href="'+b+'articles/">'+e(w[0])+'</a><h1>'+e(name)+'</h1><time datetime="'+date+'">'+e(new Intl.DateTimeFormat(l,{dateStyle:'long',timeZone:'UTC'}).format(new Date(date)))+'</time>'+markup+'<aside><h2>'+e(w[10])+'</h2>'+refs.map(url=>'<p><a href="'+e(url)+'">'+e(new URL(url).hostname+new URL(url).pathname)+'</a></p>').join('')+'</aside></article>'+schema(data));
}
