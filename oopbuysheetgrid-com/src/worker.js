const origin='https://cnbuycha.com';
messages.zh[1]='电子表格';messages.zh[8]='搜索商品名称、商品 ID 或链接';messages.zh[3]='购买指南';messages.zh[11]='最新商品';messages.en[3]='Buying guide';
const register='https://oopbuy.com/register?inviteCode=U68CWQBN5';
const decode=s=>String(s??'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=s=>decode(String(s??'').replace(/<[^>]+>/g,'')).trim();
function media(value){
 if(!value)return '';
 try{
  const url=new URL(decode(value),origin);
  return url.protocol==='https:'&&!url.username&&!url.password&&!url.port?url.href:'';
 }catch{return ''}
}
const productPath=/^\/[a-z-]+\/\d+\.html$/;
async function read(path){const res=await fetch(origin+path,{cf:{cacheTtl:180,cacheEverything:true},signal:AbortSignal.timeout(18000)});if(!res.ok)throw new Error(String(res.status));return res.text()}
function cards(h){return [...h.matchAll(/<article\b[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(([,s])=>({path:s.match(/href="([^"]+)"/)?.[1],name:text(s.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]),img:media(s.match(/<img[^>]*src="([^"]+)"/)?.[1]),price:s.match(/class="product-price"[^>]*>([\d.]+)/)?.[1]})).filter(p=>productPath.test(p.path)&&p.name)}
function detail(h){const g=h.match(/data-gallery-track>([\s\S]*?)<button/)?.[1]||'';return {name:text(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]),id:h.match(/class="product-id">ID:\s*(\d+)/)?.[1],price:h.match(/itemprop="price" content="([^"]+)"/)?.[1],imgs:[...new Set([...g.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m=>media(m[1])).filter(Boolean))],original:decode(h.match(/href="(https:\/\/weidian\.com\/item\.html\?[^"]+)"/)?.[1])}}
function searchTerm(value){
 if(!/^https?:\/\//i.test(value))return value;
 try{const u=new URL(value);if(['weidian.com','www.weidian.com'].includes(u.hostname))return u.searchParams.get('itemID')||value;
 if(['oopbuy.com','www.oopbuy.com'].includes(u.hostname))return u.pathname.match(/^\/product\/weidian\/(\d+)/)?.[1]||(u.pathname==='/goods/details'&&/^\d+$/.test(u.searchParams.get('id')||'')?u.searchParams.get('id'):value);}catch{}
 return value;
}
function title(n,l,path){return localProductName(n,l,path)}
function money(v,l){
 if(v==null || v==='' || !Number.isFinite(Number(v))) return '';
 return '<span data-usd="'+e(v)+'">'+new Intl.NumberFormat(l,{style:'currency',currency:'USD'}).format(Number(v))+'</span>';
}
const faqLabels = ['FAQ','Häufige Fragen','Questions fréquentes','Preguntas frecuentes','Domande frequenti','Veelgestelde vragen','Perguntas frequentes','Pytania i odpowiedzi','Întrebări frecvente','Vanliga frågor','常见问题','Ofte stillede spørgsmål','Usein kysytyt kysymykset','Συχνές ερωτήσεις','Časté dotazy','Gyakori kérdések','Често задавани въпроси','Časté otázky','Česta pitanja','よくある質問','자주 묻는 질문','Câu hỏi thường gặp','คำถามที่พบบ่อย','Pertanyaan umum'];
const faqLabel = l => faqLabels[Object.keys(locales).indexOf(l)] || 'FAQ';
function alternate(u,l,k){
 const path=u.pathname.replace('/'+l+'/', '/'+k+'/');
 return path+u.search;
}
const panelCSS = `
#finder{box-sizing:border-box;width:min(665px,calc(100vw - 24px));max-height:88dvh;margin:clamp(12px,8vh,80px) auto auto;padding:12px;border:1px solid #50434a;background:#181418;color:#fff;border-radius:18px;overflow:auto;box-shadow:0 30px 100px #0007}
#finder::backdrop{background:#160d15a8}body:has(#finder[open]){overflow:hidden}
#finder form,#finder .row,#finder .keys{display:flex;align-items:center;gap:8px}#finder form{position:sticky;top:0;z-index:1;background:white;color:#241923;padding:6px 8px;border-radius:12px;border:2px solid #b92264}#finder input[type=search]{flex:1;min-width:0;background:white;color:#231922;border:0;padding:9px;font:inherit}
#finder button,#finder a{cursor:pointer;font:inherit;color:inherit;border:0;border-radius:9px;text-decoration:none}
#finder form button{background:#f1edf0;color:#231922;padding:9px}#finder .row,#finder .links a,#finder .suggest a{background:#2b242a;padding:12px}#finder .row{margin-top:12px;width:100%;text-align:left;color:white;border-radius:10px}#finder .row small{display:block;color:#d1c2cb;margin-top:3px}#finder .row b{margin-left:auto;background:#463740;border-radius:8px;padding:8px;font-size:.82rem}#finder .row i{font-style:normal;color:#ff88b6}
#finder h2{font-size:.92rem;color:white;margin:16px 0 8px}#finder .links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}#finder .links a,#finder .suggest a{font-size:.85rem;font-weight:600}#finder .suggest{display:flex;flex-wrap:wrap;gap:6px}#finder .suggest a{padding:7px 10px}#finder a:hover,#finder button:hover{filter:brightness(1.17)}#finder :focus-visible{outline:2px solid #ff91bd;outline-offset:2px}#finder .keys{margin:14px 0 0;border-top:1px solid #483740;padding:8px 0 0;color:#dcced6;font-size:.76rem}
#finder .vis{padding:12px;background:white;color:#20151d;margin-top:10px;border-radius:10px}#finder .vis h1,#finder .vis>p:first-of-type,#finder .vis .drop{display:none}
.find-trigger{font:inherit;border:0;background:transparent;cursor:pointer;color:inherit;padding:6px}.find-trigger svg{display:block}
@media(max-width:530px){#finder{margin:8px auto auto;max-height:92dvh}#finder .links{grid-template-columns:repeat(2,minmax(0,1fr))}#finder .keys{display:none}}
`;
const finderIcon='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>';
function searchPanel(l,alreadyVisual){
 const t=messages[l],words=visualLabels[l]||visualLabels.en,base='/'+l+'/',sheet=base+'spreadsheet/',labels=t[13].split('|');
 const suggestions=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'];
 const links=entries=>entries.map(([href,label])=>'<a href="'+e(href)+'">'+e(label)+'</a>').join('');
 const shortcuts=[[sheet,t[1]],[base+'guide/',t[3]],[base+'articles/',guidesUI[l][0]]];
 const section=alreadyVisual?'':'<template id="finder-visual">'+imageSearchPage(l).replace(/<script type="module"[^>]*><\/script>/,'')+'</template>';
 return '<style>'+panelCSS+'</style><dialog id="finder" aria-label="'+e(t[9])+'"><form action="'+sheet+'"><button aria-label="'+e(t[9])+'">'+finderIcon+'</button><input type="search" name="q" autofocus required aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><button type="button" data-photo aria-label="'+e(words[0])+'">📷</button><button type="button" data-dismiss>Esc</button></form><button class="row" data-photo><i aria-hidden="true">▧</i><span><strong>'+e(words[0])+'</strong><small>'+e(words[3])+'</small></span><b>'+e(words[2])+'</b></button><button class="row" data-link><i aria-hidden="true">↗</i>'+e(t[8])+'</button><input hidden type="file" id="finder-file" accept="image/jpeg,image/png,image/webp,image/gif"><div id="finder-results"></div>'+section+'<h2>'+e(t[15])+'</h2><div class="suggest">'+links(suggestions.map(s=>[sheet+'?q='+encodeURIComponent(s),s]))+'</div><h2>'+e(t[2])+'</h2><div class="links">'+links([1,3,2,4,5,6,7,9].map(i=>[sheet+'?category='+cats[i],labels[i]]))+'</div><h2>'+e(t[37])+'</h2><div class="links">'+links(shortcuts)+'</div><div class="keys">↑ ↓ · Enter · Esc <span>Ctrl / ⌘ + V</span></div></dialog><script>'+panelClient+'</script>';
}
const panelClient=String.raw`(()=>{
 const d=document.getElementById('finder'), q=d.querySelector('[name=q]'), file=d.querySelector('#finder-file');
 if(!d.showModal)return;
 function open(trigger){
   if(d.open)return;
   const input=trigger.closest('.find')?.querySelector('[name=q]');
   q.value=input?.value||'';d.showModal();q.focus();
 }
 document.addEventListener('click',ev=>{
   const trigger=ev.target.closest('.find,.find-trigger');
   if(trigger){ev.preventDefault();open(trigger);if(ev.target.closest('.camera'))file.click()}
 });
 document.addEventListener('keydown',ev=>{
   if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();open(document.body)}
   if(!d.open&&ev.key==='Enter'&&document.activeElement.closest('.find')){ev.preventDefault();open(document.activeElement);return}
   if(!d.open||!['ArrowUp','ArrowDown'].includes(ev.key))return;
   const links=[...d.querySelectorAll('.suggest a,.links a')],idx=links.indexOf(document.activeElement);
   ev.preventDefault();links[(idx<0?(ev.key==='ArrowDown'?0:links.length-1):(idx+(ev.key==='ArrowDown'?1:-1)+links.length)%links.length)].focus();
 });
 d.querySelector('[data-dismiss]').onclick=()=>d.close();
 d.addEventListener('click',ev=>{if(ev.target===d){const r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)d.close()}});
 d.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>file.click());
 d.querySelector('[data-link]').onclick=async()=>{q.focus();try{const value=await navigator.clipboard.readText();if(value.trim())q.value=value.trim()}catch{}};
 function searchFile(photo,sourceURL){
   if(!photo)return;
   const template=d.querySelector('template'),results=d.querySelector('#finder-results');
   if(template&&!results.firstChild)results.append(template.content.cloneNode(true));
   const input=document.getElementById('visual-file');if(!input)return;
   const transfer=new DataTransfer();transfer.items.add(photo);input.files=transfer.files;input.dataset.sourceUrl=sourceURL||'';
   if(!template)d.close();
   input.dispatchEvent(new Event('change',{bubbles:true}));
   if(template&&!results.dataset.started){results.dataset.started='1';const module=document.createElement('script');module.type='module';module.src='/_visual/search.mjs?v=3';results.append(module)}
   (template?results:input).scrollIntoView({block:'nearest'});
 }
 file.onchange=()=>{searchFile(file.files[0]);file.value=''};
 d.ondragover=ev=>ev.preventDefault();
 d.ondrop=ev=>{ev.preventDefault();searchFile(ev.dataTransfer.files[0],ev.dataTransfer.getData('text/uri-list').split(/\r?\n/)[0])};
 document.addEventListener('paste',ev=>{if(!d.open)return;const item=[...ev.clipboardData.items].find(v=>v.type.startsWith('image/'));if(item){ev.preventDefault();ev.stopImmediatePropagation();searchFile(item.getAsFile(),ev.clipboardData.getData('text/uri-list'))}},true);
})();`;

function layout(u,l,heading,body,status=200){
 const t=messages[l],base='/'+l+'/';
 const langs=Object.entries(locales).map(([k,v])=>'<a lang="'+k+'" href="'+e(alternate(u,l,k))+'"'+(l===k?' aria-current="true"':'')+'>'+e(v)+'</a>').join('');
 const nav=[[t[1],'spreadsheet/'],[t[2],'categories/'],[imageSearchLabel(l),'image-search/'],[t[3],'guide/'],[faqLabel(l),'faq/'],[guidesUI[l][0],'articles/']].map(([label,path])=>'<a '+(u.pathname.startsWith(base+path)?'aria-current="page" ':'')+'href="'+base+path+'">'+e(label)+'</a>').join('');
 const langnav='<details class="lang"><summary aria-label="'+e(locales[l])+'">◎ '+e(locales[l])+'</summary><div>'+langs+'</div></details>';
 const settings='<button type="button" class="find-trigger" aria-haspopup="dialog" aria-label="'+e(t[9])+'">'+finderIcon+'</button>'+langnav+'<select id="currency" aria-label="ISO 4217">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>';
 const meta=Object.keys(locales).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+e(u.origin+alternate(u,l,k))+'">').join('');
 const summary=text(body.match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/)?.[1]||t[7]).replace(/\s+/g,' ').slice(0,180);
 const analytics = u.hostname === 'oopbuysheetgrid.com' ? '<script async src="https://www.googletagmanager.com/gtag/js?id=G-Q6XZ25FT40"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-Q6XZ25FT40");</script>' : '';
 const head=analytics+'<meta name="description" content="'+e(summary)+'"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>'+e(heading)+' | Oopbuy</title><link rel=icon href="/favicon.png"><link rel=stylesheet href="/style.css"><link rel=canonical href="'+e(u.href)+'">'+meta+'<link rel=alternate hreflang=x-default href="'+e(u.origin+alternate(u,l,'en'))+'">';
 return new Response('<!doctype html><html lang="'+l+'"><head>'+head+'</head><body><header><a class=brand aria-label="Oopbuy" href="'+base+'"><img src="/logo.png" width=134 height=48 alt="Oopbuy"></a><nav>'+nav+'</nav><div class=right>'+settings+'<a class=btn href="'+register+'">'+e(t[4])+'</a></div></header><main>'+body+'</main><footer><span>'+e(t[32])+'</span><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer>'+searchPanel(l,u.pathname===base+'image-search/'||u.pathname===base+'image-search')+'<script type=application/json id=rate-seed>'+JSON.stringify(seed)+'</script><script src="/currency.js" defer></script></body></html>',{status,headers:{'content-type':'text/html;charset=utf-8'}});
}
function search(l,q=''){const t=messages[l];return '<form class=find action="/'+l+'/spreadsheet/"><input type=search name=q value="'+e(q)+'" aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><a class=camera href="/'+l+'/image-search/" aria-label="'+e(imageSearchLabel(l))+'" title="'+e(imageSearchLabel(l))+'"><svg aria-hidden=true width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx=12 cy=13 r="3.6"/></svg></a><button class=go>'+e(t[9])+'</button></form>'}
function chipList(l,cat){const labels=messages[l][13].split('|');return '<div class=chips>'+cats.map((c,i)=>'<a class="chip '+(cat===c?'active':'')+'" href="/'+l+'/spreadsheet/?category='+c+'">'+e(labels[i])+'</a>').join('')+'</div>'}
function tile(p,l){return '<a class=tile href="/'+l+'/product'+p.path+'"><img loading=lazy src="'+e(p.img)+'" alt="'+e(title(p.name,l,p.path))+'"><h3>'+e(title(p.name,l,p.path))+'</h3><span class=price>'+money(p.price,l)+'</span></a>'}
function pages(u,p,max,t){const link=n=>{let v=new URLSearchParams(u.search);v.set('page',n);return '?'+e(v)};return '<div class=pages>'+(p>1?'<a href="'+link(p-1)+'">'+e(t[25])+'</a>':'')+'<form>'+[...u.searchParams].filter(([k])=>['q','category'].includes(k)).map(([k,v])=>'<input type=hidden name="'+k+'" value="'+e(v)+'">').join('')+'<input aria-label="'+e(t[1])+'" type=number min=1 max="'+max+'" name=page value="'+p+'"> / '+max+' <button>'+e(t[37])+'</button></form>'+(p<max?'<a href="'+link(p+1)+'">'+e(t[26])+'</a>':'')+'</div>'}
export default {async fetch(request){const u=new URL(request.url),[l,route,...rest]=u.pathname.split('/').filter(Boolean);
if(u.protocol!=='https:' || u.hostname==='www.oopbuysheetgrid.com')return Response.redirect('https://oopbuysheetgrid.com'+u.pathname+u.search,308);
if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html; charset=utf-8'}});
if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nSitemap: https://oopbuysheetgrid.com/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
if(u.pathname==='/sitemap.xml'||/^\/sitemap-[a-z-]+\.xml$/.test(u.pathname))return sitemapResponse(u.pathname);
if(u.pathname==='/exchange-rates.json')return ratesResponse();
if(u.pathname==='/currency.js')return new Response(currencyClient,{headers:{'content-type':'application/javascript; charset=utf-8'}});
if(['/favicon.ico','/favicon.png','/logo.png'].includes(u.pathname))return new Response(Uint8Array.from(atob(u.pathname==='/logo.png'?logo:favicon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'public,max-age=86400'}});
if(u.pathname.startsWith('/_visual/'))return visualResponse(request);
if(!l)return Response.redirect(u.origin+'/en/'+u.search,308);
if(u.pathname==='/style.css')return new Response(css,{headers:{'content-type':'text/css;charset=utf-8'}});
if(!Object.hasOwn(locales,l)||!messages[l])return new Response('404',{status:404});const t=messages[l],base='/'+l+'/';try{
if(route==='faq')return layout(u,l,faqLabel(l),await faqPage(l));
if(route==='image-search')return layout(u,l,imageSearchLabel(l),imageSearchPage(l));
if(route==='articles'&&!rest.length)return layout(u,l,guidesUI[l][0],await editorialIndex(l));
if(route==='articles'&&rest.length===1&&Object.hasOwn(stories,rest[0])){
 const id=rest[0],content=await articlePage(l,id);
 return layout(u,l,(await articleWords([stories[id][0]],l))[0],content);
}
if(!route){
 const h=await read('/AllProducts/'),items=cards(h).slice(0,8);
 if(!items.length)throw Error('source');
 const total=h.match(/class="results-summary">([\d,]+)/)?.[1]?.replace(/,/g,'');
 await prepareProductNames(items.map(p=>p.name),l);
 const count=total?' · '+Number(total).toLocaleString(l):'';
 const hero='<section class="catalog-hero"><h1>Oopbuy <span>'+e(t[1])+'</span></h1><p>'+e(t[7])+'</p>'+search(l)+'<div class=hero-links><a href="'+base+'spreadsheet/">'+e(t[10])+count+'</a> · <a href="'+base+'guide/">'+e(t[3])+'</a></div></section>';
 const latest='<section class=arrivals><div class=sect><h2>'+e(t[11])+'</h2><a href="'+base+'spreadsheet/">'+e(t[12])+'</a></div>'+chipList(l,'AllProducts')+'<div class=grid>'+items.map(x=>tile(x,l)).join('')+'</div></section>';
 return layout(u,l,'Oopbuy '+t[1],hero+latest+await readingCards(l));
}
if(route==='categories'){return layout(u,l,t[2],'<section class=listing><h1>'+e(t[2])+'</h1>'+chipList(l,'')+'</section>')}
if(route==='spreadsheet'){const cat=cats.includes(u.searchParams.get('category'))?u.searchParams.get('category'):'AllProducts',p=Math.min(10000,Math.max(1,parseInt(u.searchParams.get('page'))||1)),q=(u.searchParams.get('q')||'').slice(0,180);const h=await read('/'+cat+'/?'+new URLSearchParams({page:String(Math.ceil(p/3)),q:localSourceQuery(searchTerm(q),l)})),all=cards(h),offset=((p-1)%3)*20,ps=all.slice(offset,offset+20);await prepareProductNames(ps.map(x=>x.name),l);const total=Number(h.match(/class="results-summary">([\d,]+)/i)?.[1]?.replace(/,/g,'')||all.length),max=Math.max(1,Math.ceil(total/20));if(p>max){u.searchParams.set('page',max);return Response.redirect(u.href,302)}return layout(u,l,t[1],'<section class=listing><h1>'+e(t[1])+'</h1>'+search(l,q)+chipList(l,cat)+'<div class=sect><h2>'+e(t[13].split('|')[cats.indexOf(cat)])+'</h2><span class=meta>'+total.toLocaleString(l)+' '+e(t[13].split('|')[cats.indexOf(cat)])+' · '+((p-1)*20+Number(ps.length>0)).toLocaleString(l)+'–'+((p-1)*20+ps.length).toLocaleString(l)+'</span></div>'+pages(u,p,max,t)+'<div class=grid>'+ps.map(x=>tile(x,l)).join('')+'</div>'+(!ps.length?e(t[27]):'')+pages(u,p,max,t)+'</section>')}
if(route==='product'&&productPath.test('/'+rest.join('/'))){
 const path='/'+rest.join('/'), html=await read(path), p=detail(html);
 if(!p.id)return layout(u,l,'404','404',404);
 p.path=path;p.match=u.searchParams.get('match');
 p.buy=decode(html.match(/href="(https:\/\/oopbuy\.com\/product\/[^"]+)"/)?.[1]||'');
 await prepareProductNames([p.name],l);
 const productName=title(p.name,l,path);
 const trail=[{name:t[0],url:base},{name:t[1],url:base+'spreadsheet/'},{name:productName,url:u.pathname}];
 const bread=structuredBlock({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:trail.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,item:u.origin+item.url}))});
 const productSchema=structuredBlock({'@context':'https://schema.org','@type':'Product',name:productName,image:p.imgs,productID:p.id,url:u.origin+u.pathname});
 return layout(u,l,productName,await upgradedProduct(html,p,l)+productSchema+bread);
}
if(route==='guide'){return layout(u,l,t[3],'<section class=listing><h1>'+e(t[3])+'</h1>'+[[t[10],t[31]],[t[18],t[41]],[t[23],t[39]],[t[19],t[24]]].flat(0).map(a=>'<details open><summary>'+e(a[0])+'</summary><p>'+e(a[1])+'</p></details>').join('')+'</section>')}
return layout(u,l,'404','404',404)
}catch(err){return layout(u,l,t[34],'<section class=listing><h2>'+e(t[34])+'</h2><a href="'+e(u.pathname+u.search)+'">'+e(t[35])+'</a></section>',err.message==='404'?404:503)}}}
