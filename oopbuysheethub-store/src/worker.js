const origin='https://cnbuycha.com';
messages.zh[1]='电子表格';messages.zh[8]='搜索商品名称、商品 ID 或链接';messages.zh[3]='购买指南';messages.zh[11]='最新商品';messages.en[3]='Buying guide';
messages.en[11]='Latest finds';messages.en[4]='Sign up ↗';messages.zh[4]='注册 ↗';messages.en[7]='Browse product photos, compare prices and open your picks on OopBuy.';messages.zh[7]='查看商品实拍、对比价格，在 OopBuy 打开喜欢的商品。';
const latestNames='Latest finds|Neu im Katalog|Nouveautés|Novedades|Novità|Nieuw binnen|Novidades|Nowości|Noutăți|Nyheter|最新商品|Nyheder|Uutuudet|Νέες αφίξεις|Novinky|Újdonságok|Нови продукти|Novinky|Noviteti|新着商品|신상품|Sản phẩm mới|สินค้าใหม่|Produk terbaru'.split('|');
const allNames='View all|Alle ansehen|Tout voir|Ver todo|Vedi tutto|Alles bekijken|Ver tudo|Zobacz wszystkie|Vezi tot|Visa alla|查看全部|Vis alle|Näytä kaikki|Προβολή όλων|Zobrazit vše|Összes|Виж всички|Zobraziť všetko|Prikaži sve|すべて見る|전체 보기|Xem tất cả|ดูทั้งหมด|Lihat semua'.split('|');
Object.keys(locales).forEach((l,i)=>{messages[l][11]=latestNames[i];messages[l][12]=allNames[i]});
messages.en[37]='Go';messages.en[7]='Search by name, item ID or photo. Compare prices and styles before opening a listing on Oopbuy.';messages.zh[7]='输入名称、商品编号或上传图片，比较价格和款式后前往 Oopbuy。';
const register='https://oopbuy.com/register?inviteCode=U68CWQBN5';
const decode=s=>String(s??'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=s=>decode(String(s??'').replace(/<[^>]+>/g,'')).trim();
function media(s){if(!s||/placeholder/i.test(s))return '';try{const u=new URL(decode(s),origin);return u.protocol==='https:' && !u.username && !u.password && (u.origin===origin || u.hostname==='si.geilicdn.com') ? u.href:''}catch{return ''}}
const productPath=/^\/[a-z-]+\/\d+\.html$/;
async function read(path){const res=await fetch(origin+path,{cf:{cacheTtl:180,cacheEverything:true},signal:AbortSignal.timeout(18000)});if(!res.ok)throw new Error(String(res.status));return res.text()}
function cards(h){return [...h.matchAll(/<article\b[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(([,s])=>({path:s.match(/href="([^"]+)"/)?.[1],name:text(s.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]),img:media(s.match(/<img[^>]*src="([^"]+)"/)?.[1]),price:s.match(/class="product-price"[^>]*>([\d.]+)/)?.[1]})).filter(p=>productPath.test(p.path)&&p.name)}
function detail(h){const g=h.match(/data-gallery-track>([\s\S]*?)<button/)?.[1]||'';return {name:text(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]),id:h.match(/class="product-id">ID:\s*(\d+)/)?.[1],price:h.match(/itemprop="price" content="([^"]+)"/)?.[1],imgs:[...new Set([...g.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m=>media(m[1])).filter(Boolean))],original:decode(h.match(/href="(https:\/\/weidian\.com\/item\.html\?[^"]+)"/)?.[1])}}
function searchTerm(value){
 if(!/^https?:\/\//i.test(value))return value;
 try{const u=new URL(value);if(['weidian.com','www.weidian.com'].includes(u.hostname))return u.searchParams.get('itemID')||value;
 if(['oopbuy.com','www.oopbuy.com'].includes(u.hostname))return u.searchParams.get('id')||u.pathname.match(/^\/product\/weidian\/(\d+)/)?.[1]||value;}catch{}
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
const shipName=Object.fromEntries(Object.keys(locales).map((k,i)=>[k,'Shipping|Versand|Livraison|Envíos|Spedizione|Verzending|Envio|Wysyłka|Livrare|Frakt|运费|Fragt|Toimitus|Αποστολή|Doprava|Szállítás|Доставка|Doprava|Dostava|配送|배송|Vận chuyển|การจัดส่ง|Pengiriman'.split('|')[i]]));
const routeList=u=>u.pathname.endsWith('/spreadsheet/');
function layout(u,l,heading,body,status=200){
 const t=messages[l],base='/'+l+'/';
 const langs=Object.entries(locales).map(([k,v])=>'<a lang="'+k+'" href="'+e(alternate(u,l,k))+'"'+(l===k?' aria-current="true"':'')+'>'+e(v)+'</a>').join('');
 const nav=[[t[0],''],[t[1],'spreadsheet/'],[t[2],'categories/'],[imageSearchLabel(l),'image-search/'],['QC','articles/qc/'],[shipName[l],'articles/shipping/'],[t[3],'guide/'],[faqLabel(l),'faq/'],[guidesUI[l][0],'articles/']].map(([label,path])=>'<a '+((path?u.pathname.startsWith(base+path):u.pathname===base)?'aria-current="page" ':'')+'href="'+base+path+'">'+e(label)+'</a>').join('');
 const langnav='<details class="lang"><summary aria-label="'+e(locales[l])+'">◎ '+e(locales[l])+'</summary><div>'+langs+'</div></details>';
 const settings=langnav+'<select id="currency" aria-label="ISO 4217">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select>';
 const clean=new URL(u);
 for(const key of [...clean.searchParams.keys()])if(!(routeList(clean)&&['page','category'].includes(key)))clean.searchParams.delete(key);
 if(clean.searchParams.get('category')==='AllProducts')clean.searchParams.delete('category');
 if(clean.searchParams.get('page')==='1')clean.searchParams.delete('page');
 const canonicalFor=k=>canonicalRoot+alternate(clean,l,k).replace(/^\/en\/$/,'/');
 const meta=Object.keys(locales).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+e(canonicalFor(k))+'">').join('');
 const summary=text(body.match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/)?.[1]||t[7]).replace(/\s+/g,' ').slice(0,180);
 const analytics=(status!==200||u.searchParams.has('q')&&u.searchParams.get('q')?'<meta name="robots" content="noindex,follow">':'')+'<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id=G-E10NJENZF7"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-E10NJENZF7");</script>';
 const head=analytics+'<meta name="description" content="'+e(summary)+'"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>'+e(heading)+' | Oopbuy</title><link rel=icon href="/favicon.png"><link rel=stylesheet href="/style.css"><link rel=canonical href="'+e(canonicalFor(l))+'">'+meta+'<link rel=alternate hreflang=x-default href="'+e(canonicalFor('en'))+'">';
 return new Response(('<!doctype html><html lang="'+l+'"><head>'+head+'</head><body><header><a class=brand aria-label="Oopbuy" href="'+base+'"><img src="/logo.png" width=134 height=48 alt="Oopbuy"></a><nav>'+nav+'</nav><div class=right>'+settings+'<a class=btn href="'+register+'">'+e(t[4])+'</a></div></header><main>'+body+'</main><footer><span>'+e(t[32])+'</span><a href="https://www.exchangerate-api.com/">ExchangeRate-API · <span data-rate-date></span></a></footer><script type=application/json id=rate-seed>'+JSON.stringify(seed)+'</script><script src="/currency.js" defer></script></body></html>').replaceAll('href="/en/"','href="/"'),{status,headers:{'content-type':'text/html;charset=utf-8'}});
}
function search(l,q=''){const t=messages[l];return '<form class=find action="/'+l+'/spreadsheet/"><input type=search name=q value="'+e(q)+'" aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><a class=camera href="/'+l+'/image-search/" aria-label="'+e(imageSearchLabel(l))+'" title="'+e(imageSearchLabel(l))+'"><svg aria-hidden=true width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width="1.6"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx=12 cy=13 r="3.6"/></svg></a><button class=go>'+e(t[9])+'</button></form>'}
function chipList(l,cat){const labels=messages[l][13].split('|');return '<div class=chips>'+cats.map((c,i)=>'<a class="chip '+(cat===c?'active':'')+'" href="/'+l+'/spreadsheet/?category='+c+'">'+e(labels[i])+'</a>').join('')+'</div>'}
function tile(p,l){if(!p.img)return '<a class=tile href=/'+l+'/product'+p.path+'><h3>'+e(title(p.name,l,p.path))+'</h3>'+money(p.price,l)+'</a>';return '<a class=tile href="/'+l+'/product'+p.path+'"><img loading=lazy src="'+e(p.img)+'" alt="'+e(title(p.name,l,p.path))+'"><h3>'+e(title(p.name,l,p.path))+'</h3><span class=price>'+money(p.price,l)+'</span></a>'}
function pages(u,p,max,t){const link=n=>{let v=new URLSearchParams(u.search);v.set('page',n);return '?'+e(v)};return '<div class=pages>'+(p>1?'<a href="'+link(p-1)+'">'+e(t[25])+'</a>':'')+'<form>'+[...u.searchParams].filter(([k])=>['q','category'].includes(k)).map(([k,v])=>'<input type=hidden name="'+k+'" value="'+e(v)+'">').join('')+'<input aria-label="'+e(t[1])+'" type=number min=1 max="'+max+'" name=page value="'+p+'"> / '+max+' <button>'+e(t[37])+'</button></form>'+(p<max?'<a href="'+link(p+1)+'">'+e(t[26])+'</a>':'')+'</div>'}
export default {async fetch(request){
const u=new URL(request.url);
if(u.origin!==canonicalRoot)return Response.redirect(canonicalRoot+(u.pathname==='/en/'?'/':u.pathname)+u.search,308);
if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nSitemap: '+canonicalRoot+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
if(/^\/sitemap(?:-[a-z]+)?\.xml$/.test(u.pathname))return siteMap47(u.pathname);
if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html; charset=utf-8'}});
if(/^\/en\/?$/.test(u.pathname))return Response.redirect(canonicalRoot+'/'+u.search,308);
if(u.pathname==='/')u.pathname='/en/';
const [l,route,...rest]=u.pathname.split('/').filter(Boolean);
if(Object.hasOwn(locales,l)&&!u.pathname.endsWith('/')&&!u.pathname.endsWith('.html'))return Response.redirect(canonicalRoot+u.pathname+'/'+u.search,308);
if(l!=='_visual'&&rest.length&&!['product','articles'].includes(route))return new Response('Not found',{status:404});
if(['/favicon.ico','/favicon.png','/logo.png'].includes(u.pathname)){
 const isLogo=u.pathname==='/logo.png';
 try{
 const resp=await fetch('https://oopbuy.com/static/png/'+(isLogo?'qZLRHVBH.logo.1797389983331.png':'CHMBeihn.favicon.1797389983331.png'),{cf:{cacheEverything:true,cacheTtl:86400},signal:AbortSignal.timeout(2800)});
 if(resp.ok && resp.headers.get('content-type')?.startsWith('image/'))return new Response(resp.body,{headers:{'content-type':resp.headers.get('content-type'),'cache-control':'public,max-age=86400'}});
 }catch{}
 return new Response(Uint8Array.from(atob(isLogo?logo:favicon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'public,max-age=300'}});
}
if(u.pathname==='/exchange-rates.json')return ratesResponse();
if(u.pathname==='/currency.js')return new Response(currencyClient,{headers:{'content-type':'application/javascript; charset=utf-8'}});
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
if(!route)return await home47(u,l);
if(route==='categories'){return layout(u,l,t[2],'<section class=listing><h1>'+e(t[2])+'</h1>'+chipList(l,'')+'</section>')}
if(route==='spreadsheet'){const cat=cats.includes(u.searchParams.get('category'))?u.searchParams.get('category'):'AllProducts',p=Math.min(10000,Math.max(1,parseInt(u.searchParams.get('page'))||1)),q=(u.searchParams.get('q')||'').slice(0,180);const h=await read('/'+cat+'/?'+new URLSearchParams({page:String(Math.ceil(p/3)),q:localSourceQuery(searchTerm(q),l)})),all=cards(h),offset=((p-1)%3)*20,ps=all.slice(offset,offset+20);if(!all.length&&!q&&cat==='AllProducts'&&p===1)throw Error("source");await prepareProductNames(ps.map(x=>x.name),l);const total=Number(h.match(/class="results-summary">([\d,]+)/i)?.[1]?.replace(/,/g,'')||all.length),max=Math.max(1,Math.ceil(total/20));if(p>max){u.searchParams.set('page',max);return Response.redirect(u.href,302)}return layout(u,l,t[1],'<section class=listing><h1>'+e(t[1])+'</h1>'+search(l,q)+chipList(l,cat)+'<div class=sect><h2>'+e(t[13].split('|')[cats.indexOf(cat)])+'</h2><span class=meta>'+total.toLocaleString(l)+' '+e(t[13].split('|')[cats.indexOf(cat)])+' · '+((p-1)*20+Number(ps.length>0)).toLocaleString(l)+'–'+((p-1)*20+ps.length).toLocaleString(l)+'</span></div>'+pages(u,p,max,t)+'<div class=grid>'+ps.map(x=>tile(x,l)).join('')+'</div>'+(!ps.length?e(t[27]):'')+pages(u,p,max,t)+'</section>')}
if(route==='product'&&productPath.test('/'+rest.join('/'))){
 const path='/'+rest.join('/'), html=await read(path), p=detail(html);
 if(!p.id)p.id=String(p.original||'').match(/[?&]itemID=(\d+)/)?.[1];
 if(!p.id)return layout(u,l,'404','404',404);
 p.path=path;p.match=u.searchParams.get('match');
 p.buy=decode(html.match(/href="(https:\/\/oopbuy\.com\/product\/[^"]+)"/)?.[1]||'');
 if(!p.buy && p.original && pdOriginal(p.original,p.id))p.buy='https://oopbuy.com/product/weidian/'+p.id+'?inviteCode=U68CWQBN5';
 await prepareProductNames([p.name],l);
 const productName=title(p.name,l,path);
 const trail=[{name:t[0],url:base},{name:t[1],url:base+'spreadsheet/'},{name:productName,url:u.pathname}];
 const bread=structuredBlock({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:trail.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,item:u.origin+item.url}))});
 const productSchema=structuredBlock({'@context':'https://schema.org','@type':'Product',name:productName,image:p.imgs,productID:p.id,url:u.origin+u.pathname});
 return layout(u,l,productName,await upgradedProduct(html,p,l)+productSchema+bread);
}
if(route==='guide'){return layout(u,l,t[3],'<section class=listing><h1>'+e(t[3])+'</h1>'+[[t[10],t[31]],[t[18],t[41]],[t[23],t[39]],[t[19],t[24]]].flat(0).map(a=>'<details open><summary>'+e(a[0])+'</summary><p>'+e(a[1])+'</p></details>').join('')+'</section>')}
return layout(u,l,'404','404',404)
}catch(err){console.error("catalog",err.message);return layout(u,l,t[34],'<section class=listing><h2>'+e(t[34])+'</h2><a href="'+e(u.pathname+u.search)+'">'+e(t[35])+'</a></section>',err.message==='404'?404:503)}}}
