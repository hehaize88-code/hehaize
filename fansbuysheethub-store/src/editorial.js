const readingOrder = ['spreadsheet-finds','weidian-product-links','image-search','clothing-size-guide','sneaker-qc-photos','first-order','order-cost-breakdown','shipping-calculator','warehouse-consolidation','warehouse-after-sales'];
const publicationDate = '2026-11-29';
// Same-day publications are ordered by their editorial release sequence.
const latestReading = [...readingOrder].reverse();
const officialGuide = ['FansBuy · Beginner Guide','https://fansbuy.com/beginnerGuide'];
const helpCentre = ['FansBuy · Help Center','https://fansbuy.com/helpCenter'];
const catalogGuide = ['Fansbuy.net · Spreadsheet','https://fansbuy.net/spreadsheet'];
const sizingGuide = ['Fansbuy.net · Size & QC','https://fansbuy.net/qc-photos'];
const shippingGuide = ['Fansbuy.net · Shipping Calculator','https://fansbuy.net/shipping-calculator'];
const readingSources = [
 [catalogGuide,['Fansbuy.ca · Spreadsheet Guide','https://fansbuy.ca/guide.html']],
 [officialGuide,catalogGuide],
 [['FansBuy Lists · Image search','https://fansbuylists.com/'],catalogGuide],
 [sizingGuide,catalogGuide],[officialGuide,sizingGuide],
 [officialGuide,helpCentre],[officialGuide,shippingGuide],[shippingGuide,officialGuide],
 [officialGuide,helpCentre],[helpCentre,officialGuide]
];
const readingCache = new Map();
async function readingData(lang) {
 if (!readingCache.has(lang)) {
  const compressed = Uint8Array.from(atob(readingBundles[lang]),c=>c.charCodeAt(0));
  const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const data = await new Response(stream).json();
  readingCache.set(lang,data);
 }
 return readingCache.get(lang);
}
function readingSchema(value) {
 return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...value}).replaceAll('<','\\u003c')+'</script>';
}
function articleCard(data,l,slug) {
 const a=data[slug];
 return '<a class="reading-card" href="/'+l+'/articles/'+slug+'/"><h3>'+e(a[0])+'</h3><p>'+e(a[1])+'</p></a>';
}
function questionCard(data,l,n) {
 return '<a class="reading-card" href="/'+l+'/guide/#q-'+(n+1)+'"><h3>'+e(data.faq[2*n])+'</h3><p>'+e(data.faq[2*n+1])+'</p></a>';
}
function recentReading(data,l) {
 const labels=data.labels;
 const section=(heading,link,all,items)=>'<section class="reading-section"><div class="sect"><h2>'+e(heading)+'</h2><a href="/'+l+'/'+link+'/">'+e(all)+'</a></div><div class="reading-grid">'+items+'</div></section>';
 return section(labels[3],'guide',labels[5],[29,28,27].map(n=>questionCard(data,l,n)).join(''))+section(labels[2],'articles',labels[4],latestReading.slice(0,3).map(s=>articleCard(data,l,s)).join(''));
}
function questionBlock(data,n,open=false) {
 return '<details id="q-'+(n+1)+'"'+(open?' open':'')+'><summary>'+e(data.faq[n*2])+'</summary><p>'+e(data.faq[n*2+1])+'</p></details>';
}
function readingPage(u,l,route,parts,data) {
 const labels=data.labels,base='/'+l+'/';
 if(route==='guide' && !parts.length) {
  const qs=Array.from({length:data.faq.length/2},(_,i)=>i);
  const faqSchema=readingSchema({'@type':'FAQPage',inLanguage:l,mainEntity:qs.map(n=>({'@type':'Question',name:data.faq[n*2],acceptedAnswer:{'@type':'Answer',text:data.faq[n*2+1]}}))});
  const groups=readingOrder.map((slug,i)=>'<section><h2>'+e(data[slug][0])+'</h2>'+qs.slice(i*3,i*3+3).map(n=>questionBlock(data,n)).join('')+'</section>').join('');
  return layout(u,l,labels[1],'<article class="reading"><h1>'+e(labels[1])+'</h1><p>'+e(labels[9])+'</p>'+groups+'</article>'+faqSchema+'<script>function openQuestion(){const el=document.getElementById(location.hash.slice(1));if(el?.tagName==="DETAILS")el.open=true}openQuestion();addEventListener("hashchange",openQuestion)</script>',200,labels[9]);
 }
 if(route==='articles' && !parts.length) return layout(u,l,labels[0],'<section class="reading-section listing"><h1>'+e(labels[0])+'</h1><div class="reading-grid">'+latestReading.map(s=>articleCard(data,l,s)).join('')+'</div></section>',200,labels[2]+' · FansBuy');
 const slug=parts[0],index=readingOrder.indexOf(slug);
 if(route!=='articles'||parts.length!==1||index<0)return layout(u,l,'404','404',404);
 const a=data[slug];
 const publicOrigin=u.origin,articleUrl=publicOrigin+base+'articles/'+slug+'/';
 const articleSchema=readingSchema({'@type':'Article',headline:a[0],description:a[1],datePublished:publicationDate,dateModified:publicationDate,mainEntityOfPage:articleUrl,inLanguage:l,author:{'@type':'Organization',name:'FansBuy Finds',url:publicOrigin}});
 const sections=a.slice(2).map((s,i)=>i%2?'<p>'+e(s)+'</p>':'<h2>'+e(s)+'</h2>').join('');
 const sources=readingSources[index].map(([name,url])=>'<li><a href="'+e(url)+'">'+e(name)+'</a></li>').join('');
 const related=[0,1,2].map(n=>questionBlock(data,index*3+n,true)).join('');
 return layout(u,l,a[0],'<article class="reading"><a href="'+base+'articles/">'+e(labels[0])+'</a><h1>'+e(a[0])+'</h1><time datetime="'+publicationDate+'">'+e(new Intl.DateTimeFormat(l,{dateStyle:'long',timeZone:'UTC'}).format(new Date(publicationDate)))+'</time><p class="reading-intro">'+e(a[1])+'</p>'+sections+'<p>'+e(labels[11+index])+'</p><h2>'+e(labels[7])+'</h2>'+related+'<h2>'+e(labels[6])+'</h2><ul>'+sources+'</ul></article>'+articleSchema,200,a[1]);
}
