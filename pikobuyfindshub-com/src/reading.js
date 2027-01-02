const readingOrder=['spreadsheet-finds','weidian-variants','photo-search','hoodie-sizing','sneaker-qc','first-order','shipping-estimate','parcel-packing','parcel-tracking','returns'];
const guideUrl='https://www.pikobuy.com/guide', shippingUrl='https://www.pikobuy.com/shipping-cost', returnUrl='https://www.pikobuy.com/protocol/returns', searchIdeas='https://pikospreadsheets.com/search-ideas.html';
const references={
 'spreadsheet-finds':[searchIdeas,'https://pikobuy.to/spreadsheet'], 'weidian-variants':[guideUrl,'https://pikobuysheet.es/pikobuy-spreadsheet-weidian'],
 'photo-search':['https://www.pikobuy.com/home',searchIdeas],'hoodie-sizing':[searchIdeas,guideUrl],
 'sneaker-qc':['https://qc-items.com/qc-finder/pikobuy/',guideUrl], 'first-order':[guideUrl],
 'shipping-estimate':[shippingUrl,'https://pikobuy.to/shipping-calculator'],'parcel-packing':[shippingUrl,'https://www.pikobuy.com/contact'],
 'parcel-tracking':[guideUrl,'https://www.pikobuy.com/contact'],'returns':[returnUrl,'https://www.pikobuy.com/contact']
};
const publication='2026-11-29';
const frontMatter=slug=>[articles[slug][0].slice(2),articles[slug][1]];
const translatedBlocks=new Map();
const editionCache=new Map();
async function staticReading(l,id){
 if(!readingEditions[l])return null;
 if(!editionCache.has(l)){
  const bytes=Uint8Array.from(atob(readingEditions[l]),c=>c.charCodeAt(0));
  const json=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
  editionCache.set(l,json.content);
 }
 const book=editionCache.get(l),latest=[...readingOrder].reverse();
 if(id==='latest')return [...book.faq.slice(-2),...book.faq.slice(-4,-2),...latest.slice(0,3).flatMap(s=>book[s].slice(0,2))];
 if(id==='index')return latest.flatMap(s=>book[s].slice(0,2));
 return book[id];
}
async function readingTranslation(group,l) {
 const opts={client:'dict-chrome-ex',sl:'en',tl:l==='zh'?'zh-CN':l};
 const query=new URLSearchParams(opts);
 for(const line of group)query.append('q',line);
 const config={cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':604800,'400-599':0}},signal:AbortSignal.timeout(6500)};
 try{
  const response=await fetch('https://translate.googleapis.com/translate_a/t?'+query,config);
  if(response.ok){
   const result=(await response.json()).map(x=>Array.isArray(x)?x[0]:x);
   if(result.length===group.length&&result.every(x=>typeof x==='string'&&x.trim()))return result;
  }
 }catch{}
 const single=new URLSearchParams({client:'gtx',sl:'en',tl:opts.tl,dt:'t',q:group.join('\n')});
 const retry=await fetch('https://translate.googleapis.com/translate_a/single?'+single,{...config,signal:AbortSignal.timeout(6500)});
 if(retry.ok){
  const data=await retry.json();
  const result=data[0].map(s=>s[0]||'').join('').trim().split(/\r?\n/);
  if(result.length===group.length&&result.every(x=>x.trim()))return result;
 }
 throw Error('translation');
}
async function readingText(l,id,lines){
 if(l==='en')return lines;
 const edition=await staticReading(l,id);if(edition)return edition;
 const key=publicOrigin+'/_reading-cache/2/'+l+'/'+id;
 if(translatedBlocks.has(key))return translatedBlocks.get(key);
 const edge=globalThis.caches?.default,hit=await edge?.match(key);
 if(hit)return hit.json();
 const groups=[];let group=[],size=0;
 for(const line of lines){
  const n=encodeURIComponent(line).length;
  if(group.length&&size+n>3300){groups.push(group);group=[];size=0}
  group.push(line);size+=n;
 }
 if(group.length)groups.push(group);
 const translated=(await Promise.all(groups.map(g=>readingTranslation(g,l)))).flat();
 if(translatedBlocks.size>=350)translatedBlocks.delete(translatedBlocks.keys().next().value);
 translatedBlocks.set(key,translated);
 if(edge)await edge.put(key,Response.json(translated,{headers:{'Cache-Control':'public,max-age=2592000'}})).catch(()=>{});
 return translated;
}
function markup(data){return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...data}).replaceAll('<','\\u003c')+'</script>'}
function sourceLinks(l,urls){
 return '<aside class="sources"><strong>'+e(readingLabels[l][6])+'</strong><ul>'+urls.map(url=>'<li><a href="'+e(url)+'">'+e(new URL(url).hostname.replace(/^www\./,'')+' · '+decodeURI(new URL(url).pathname).split('/').filter(Boolean).pop().replace(/[-_]/g,' '))+'</a></li>').join('')+'</ul></aside>';
}
function readingCard(href,title,summary){
 return '<a class="read-card" href="'+e(href)+'"><h3>'+e(title)+'</h3><p>'+e(summary)+'</p></a>';
}
async function recentCards(l){
 const b='/'+l+'/',labels=readingLabels[l],latest=readingOrder.slice(-3).reverse(),q=questions.slice(-2).reverse();
 const lines=await readingText(l,'latest',[...q.flat(),...latest.flatMap(frontMatter)]);
 const section=(heading,link,label,items)=>'<section class="read-section"><div class=sect><h2>'+e(heading)+'</h2><a href="'+b+link+'/">'+e(label)+'</a></div><div class=read-cards>'+items.join('')+'</div></section>';
 return section(labels[3],'guide',labels[5],q.map((_,i)=>readingCard(b+'guide/#q-'+(questions.length-i),lines[2*i],lines[2*i+1])))+section(labels[2],'articles',labels[4],latest.map((slug,i)=>readingCard(b+'articles/'+slug+'/',lines[4+i*2],lines[5+i*2])));
}
async function hubHome(u,l){
 const t=messages[l],b='/'+l+'/';
 const [h,latest]=await Promise.all([read('/AllProducts/'),recentCards(l)]);
 const products=cards(h).slice(0,12);
 if(!products.length)throw Error('catalogue');
 await prepareProductNames(products.map(p=>p.name),l);
 const quick=[1,4,2,11].map(i=>[b+'spreadsheet/?category='+cats[i],t[13].split('|')[i]]);
 const hero='<section class="piko-hero"><div><h1>PikoBuy<br>'+e(t[1])+'</h1><p class="hero-summary">'+e(t[31])+'</p>'+search(l)+'<div class="hero-tools">'+quick.map(([href,label])=>'<a href="'+e(href)+'">'+e(label)+' ↗</a>').join('')+'</div></div><img class="brand-mascot" src="https://www.pikobuy.com/images/home/lanhu-hero-mascot.png" alt="" fetchpriority="high"></section>';
 return layout(u,l,'PikoBuy '+t[1],hero+'<section><div class=sect><h2>'+e(t[11])+'</h2><a href="'+b+'spreadsheet/">'+e(t[12])+'</a></div>'+chipList(l,'AllProducts')+'<div class=grid>'+products.map(p=>tile(p,l)).join('')+'</div></section>'+latest);
}
async function faqPage(u,l){
 const labels=readingLabels[l],lines=await readingText(l,'faq',questions.flat());
 const qs=questions.map((_,i)=>[lines[2*i],lines[2*i+1]]);
 const details=qs.map(([q,a],i)=>'<details id="q-'+(i+1)+'"><summary>'+e(q)+'</summary><p>'+e(a)+'</p></details>').join('');
 return layout(u,l,labels[1],'<section class=reading><h1>'+e(labels[1])+'</h1>'+details+sourceLinks(l,[guideUrl,shippingUrl,returnUrl,searchIdeas])+'</section><script>function reveal(){const d=document.getElementById(location.hash.slice(1));if(d instanceof HTMLDetailsElement)d.open=true}reveal();addEventListener("hashchange",reveal)</script>'+markup({'@type':'FAQPage',mainEntity:qs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}));
}
async function articlePage(u,l,slug){
 const b='/'+l+'/articles/',labels=readingLabels[l];
 if(!slug){
  const slugs=[...readingOrder].reverse(),lines=await readingText(l,'index',slugs.flatMap(frontMatter));
  return layout(u,l,labels[0],'<section class=listing><h1>'+e(labels[0])+'</h1><div class=read-cards>'+slugs.map((s,i)=>readingCard(b+s+'/',lines[i*2],lines[i*2+1])).join('')+'</div></section>');
 }
 if(!Object.hasOwn(articles,slug))return layout(u,l,'404','404',404);
 const rows=articles[slug],lines=await readingText(l,slug,rows.map(s=>s.replace(/^#{1,2} /,'')));
 const content=rows.slice(2).map((s,i)=>{const tag=s.startsWith('## ')?'h2':'p';return '<'+tag+'>'+e(lines[i+2])+'</'+tag+'>'}).join('');
 return layout(u,l,lines[0],'<article class=reading><a class=back href="'+b+'">← '+e(labels[0])+'</a><h1>'+e(lines[0])+'</h1><p class=standfirst>'+e(lines[1])+'</p><small>'+e(labels[8])+' · <time datetime="'+publication+'">'+new Intl.DateTimeFormat(l,{dateStyle:'long',timeZone:'UTC'}).format(new Date(publication))+'</time></small>'+content+sourceLinks(l,references[slug])+'</article>'+markup({'@type':'Article',headline:lines[0],description:lines[1],inLanguage:l,datePublished:publication,mainEntityOfPage:publicOrigin+b+slug+'/',author:{'@type':'Organization',name:'PikoBuy Finds Hub'}}));
}
