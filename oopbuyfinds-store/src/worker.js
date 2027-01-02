const origin='https://cnbuycha.com';
messages.zh[1]='电子表格';messages.zh[8]='搜索商品名称、商品 ID 或链接';messages.zh[3]='购买指南';messages.zh[11]='最新商品';messages.en[3]='Buying guide';
const register='https://oopbuy.com/register?inviteCode=U68CWQBN5';
const decode=s=>String(s??'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=s=>decode(String(s??'').replace(/<[^>]+>/g,'')).trim();
function media(s){if(!s)return '';
 try{
  const u=new URL(decode(s),origin);
  const allowed=['cnbuycha.com','www.cnbuycha.com','qcfinder.eu','r2.qcitems.com'].includes(u.hostname)||u.hostname.endsWith('.geilicdn.com');
  return allowed&&u.protocol==='https:'&&!u.username&&!u.password&&!u.port?u.href:'';
 }catch{return ''}}
const productPath=/^\/[a-z-]+\/\d+\.html$/;
async function read(path){const res=await fetch(origin+path,{cf:{cacheTtl:180,cacheEverything:true},signal:AbortSignal.timeout(18000)});if(!res.ok)throw new Error(String(res.status));return res.text()}
function cards(h){return [...h.matchAll(/<article\b[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(([,s])=>({path:s.match(/href="([^"]+)"/)?.[1],name:text(s.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]),img:media(s.match(/<img[^>]*src="([^"]+)"/)?.[1]),price:s.match(/class="product-price"[^>]*>([\d.]+)/)?.[1]})).filter(p=>productPath.test(p.path)&&p.name)}
function detail(h){const g=h.match(/data-gallery-track>([\s\S]*?)<button/)?.[1]||'';return {name:text(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]),id:h.match(/class="product-id">ID:\s*(\d+)/)?.[1],price:h.match(/itemprop="price" content="([^"]+)"/)?.[1],imgs:[...new Set([...g.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m=>media(m[1])).filter(Boolean))],original:decode(h.match(/href="(https:\/\/weidian\.com\/item\.html\?[^"]+)"/)?.[1])}}
function searchTerm(value){
 if(!/^https?:\/\//i.test(value))return value;
 try{const u=new URL(value);if(['weidian.com','www.weidian.com'].includes(u.hostname))return u.searchParams.get('itemID')||value;
 if(['oopbuy.com','www.oopbuy.com'].includes(u.hostname))return u.pathname.match(/^\/product\/weidian\/(\d+)/)?.[1]||value;}catch{}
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
function layout(u,l,heading,body,status=200){
 const t=messages[l],base='/'+l+'/';
 const langs=Object.entries(locales).map(([k,v])=>'<a lang="'+k+'" href="'+e(alternate(u,l,k))+'"'+(l===k?' aria-current="true"':'')+'>'+e(v)+'</a>').join('');
 const nav=[[t[1],'spreadsheet/'],[t[2],'categories/'],[imageSearchLabel(l),'image-search/'],[t[3],'guide/'],[faqLabel(l),'faq/'],[guidesUI[l][0],'articles/']].map(([label,path])=>'<a '+(u.pathname.startsWith(base+path)?'aria-current="page" ':'')+'href="'+base+path+'">'+e(label)+'</a>').join('');
 const langnav='<details class="lang"><summary aria-label="'+e(locales[l])+'">◎ '+e(locales[l])+'</summary><div>'+langs+'</div></details>';
 const settings=langnav+'<select id="currency" aria-label="ISO 4217">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>';
 const meta=Object.keys(locales).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+e(u.origin+alternate(u,l,k))+'">').join('');
 const summary=text(body.match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/)?.[1]||t[7]).replace(/\s+/g,' ').slice(0,180);
 const tracking=u.hostname==='oopbuyfinds.store'&&status===200?'<script async src="https://www.googletagmanager.com/gtag/js?id=G-CTWCGGTCP2"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-CTWCGGTCP2");</script>':'';
 const head=tracking+'<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="description" content="'+e(summary)+'"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>'+e(heading)+' | Oopbuy</title><link rel=icon href="/favicon.png"><link rel=stylesheet href="/style.css"><link rel=canonical href="'+e(u.href)+'">'+meta+'<link rel=alternate hreflang=x-default href="'+e(u.origin+alternate(u,l,'en'))+'">';
 return new Response('<!doctype html><html lang="'+l+'"><head>'+head+'</head><body><header><a class=brand aria-label="Oopbuy" href="'+base+'"><img src="/logo.png" width=134 height=48 alt="Oopbuy"></a><nav>'+nav+'</nav><div class=right>'+settings+'<a class=btn href="'+register+'">'+e(t[4])+'</a></div></header><main>'+body+'</main><footer><span>'+e(t[32])+'</span><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type=application/json id=rate-seed>'+JSON.stringify(seed)+'</script><script src="/currency.js" defer></script></body></html>',{status,headers:{'content-type':'text/html;charset=utf-8'}});
}
function search(l,q=''){const t=messages[l];return '<form class=find action="/'+l+'/spreadsheet/"><input type=search name=q value="'+e(q)+'" aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><a class=camera href="/'+l+'/image-search/" aria-label="'+e(imageSearchLabel(l))+'" title="'+e(imageSearchLabel(l))+'"><svg aria-hidden=true width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx=12 cy=13 r="3.6"/></svg></a><button class=go>'+e(t[9])+'</button></form>'}
function chipList(l,cat){const labels=messages[l][13].split('|');return '<div class=chips>'+cats.map((c,i)=>'<a class="chip '+(cat===c?'active':'')+'" href="/'+l+'/spreadsheet/?category='+c+'">'+e(labels[i])+'</a>').join('')+'</div>'}
function tile(p,l){return '<a class=tile href="/'+l+'/product'+p.path+'"><img loading=lazy referrerpolicy=no-referrer src="'+e(p.img)+'" alt="'+e(title(p.name,l,p.path))+'"><h3>'+e(title(p.name,l,p.path))+'</h3><span class=price>'+money(p.price,l)+'</span></a>'}
function pages(u,p,max,t){const link=n=>{let v=new URLSearchParams(u.search);v.set('page',n);return '?'+e(v)};return '<div class=pages>'+(p>1?'<a href="'+link(p-1)+'">'+e(t[25])+'</a>':'')+'<form>'+[...u.searchParams].filter(([k])=>['q','category'].includes(k)).map(([k,v])=>'<input type=hidden name="'+k+'" value="'+e(v)+'">').join('')+'<input aria-label="'+e(t[1])+'" type=number min=1 max="'+max+'" name=page value="'+p+'"> / '+max+' <button>'+e(t[37])+'</button></form>'+(p<max?'<a href="'+link(p+1)+'">'+e(t[26])+'</a>':'')+'</div>'}
export default {async fetch(request){const u=new URL(request.url),[l,route,...rest]=u.pathname.split('/').filter(Boolean);
if(u.protocol!=='https:'){u.protocol='https:';return Response.redirect(u.href,308);}
if(u.hostname==='www.oopbuyfinds.store'){
 if(!l && u.pathname==='/')return Response.redirect(u.origin+'/en/'+u.search,302);
 u.hostname='oopbuyfinds.store';
}
if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html'}});
if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nSitemap: '+siteRoot+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
if(u.pathname==='/sitemap.xml'||/^\/sitemap-[a-z]+\.xml$/.test(u.pathname))return sitemapResponse(u.pathname);
if(u.pathname==='/exchange-rates.json')return ratesResponse();
if(u.pathname==='/currency.js')return new Response(currencyClient,{headers:{'content-type':'application/javascript; charset=utf-8'}});
if(['/favicon.ico','/favicon.png','/logo.png'].includes(u.pathname))return new Response(Uint8Array.from(atob(u.pathname==='/logo.png'?logo:favicon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'public,max-age=86400'}});

if(u.pathname.startsWith('/_visual/'))return visualResponse(request);
if(!l)return Response.redirect(u.origin+'/en/'+u.search,308);
if(u.pathname==='/style.css')return new Response(css,{headers:{'content-type':'text/css;charset=utf-8'}});
if(!Object.hasOwn(locales,l)||!messages[l])return new Response('404',{status:404});const t=messages[l],base='/'+l+'/';try{
if(route==='image-search')return layout(u,l,imageSearchLabel(l),imageSearchPage(l));
if(route==='faq')return layout(u,l,faqLabel(l),await faqPage(l));

if(route==='articles'&&!rest.length)return layout(u,l,guidesUI[l][0],await editorialIndex(l));
if(route==='articles'&&rest.length===1&&Object.hasOwn(stories,rest[0])){
 const id=rest[0],content=await articlePage(l,id);
 return layout(u,l,(await articleWords([stories[id][0]],l))[0],content);
}
if(!route){
 const h=await read('/AllProducts/'),items=cards(h).slice(0,11);
 if(!items.length)throw Error('source');
 await prepareProductNames(items.map(p=>p.name),l);
 const total=h.match(/class="results-summary">([\d,]+)/)?.[1];
 const feature='<div class="featured-finds"><div class=sect><h2>'+e(t[11])+'</h2><a href="'+base+'spreadsheet/">'+e(t[12])+'</a></div><div class="feature-products">'+items.slice(0,3).map(x=>tile(x,l)).join('')+'</div></div>';
 const hero='<section class="catalog-hero"><div class="hero-copy"><h1>Oopbuy <span>'+e(t[1])+'</span></h1><p>'+e(t[7])+'</p>'+search(l)+'<div class=hero-links><a href="'+base+'spreadsheet/">'+e(t[10])+(total?' · '+e(total):'')+'</a></div></div>'+feature+'</section>';
 const latest='<section class=arrivals>'+chipList(l,'AllProducts')+'<div class=sect><h2>'+e(t[5])+'</h2></div><div class=grid>'+items.slice(3).map(x=>tile(x,l)).join('')+'</div></section>';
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
