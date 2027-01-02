const origin='https://cnbuycha.com';
const publicSellerStyles=false;
messages.zh[1]='商品表';messages.zh[8]='搜索商品名称、商品 ID 或链接';messages.zh[3]='购买指南';messages.zh[11]='最新商品';messages.en[3]='Buying guide';
const register='https://hipobuy.com/register';
const decode=s=>String(s??'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=s=>decode(String(s??'').replace(/<[^>]+>/g,'')).trim();
function media(s){try{const u=new URL(decode(s),origin);return u.protocol==='https:' && !u.username && !u.password && !u.port && (u.origin===origin || u.hostname.endsWith('.geilicdn.com') || ['qcfinder.eu','r2.qcitems.com','qc-checker.com'].includes(u.hostname)) ? u.href:''}catch{return ''}}
const productPath=/^\/[a-z-]+\/\d+\.html$/;
async function read(path){const res=await fetch(origin+path,{cf:{cacheTtl:180,cacheEverything:true},signal:AbortSignal.timeout(18000)});if(!res.ok)throw new Error(String(res.status));return res.text()}
function cards(h){return [...h.matchAll(/<article\b[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(([,s])=>({path:s.match(/href="([^"]+)"/)?.[1],name:text(s.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]),img:media(s.match(/<img[^>]*src="([^"]+)"/)?.[1]),price:s.match(/class="product-price"[^>]*>([\d.]+)/)?.[1]})).filter(p=>productPath.test(p.path)&&p.name)}
function detail(h){const g=h.match(/data-gallery-track>([\s\S]*?)<button/)?.[1]||'';return {name:text(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]),id:h.match(/class="product-id">ID:\s*(\d+)/)?.[1],price:h.match(/itemprop="price" content="([^"]+)"/)?.[1],imgs:[...new Set([...g.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m=>media(m[1])).filter(Boolean))],buy:decode(h.match(/href="(https:\/\/www\.superbuy\.com\/en\/page\/buy\/[^"]+)"/)?.[1]),original:decode(h.match(/href="(https:\/\/weidian\.com\/item\.html\?[^"]+)"/)?.[1])}}
function searchTerm(value){
 if(!/^https?:\/\//i.test(value))return value;
 try{const u=new URL(value);if(['weidian.com','www.weidian.com'].includes(u.hostname))return u.searchParams.get('itemID')||value;
 if(['hipobuy.com','www.hipobuy.com'].includes(u.hostname))return u.pathname.match(/^\/product\/weidian\/(\d+)/)?.[1]||value;}catch{}
 return value;
}
function title(n,l,path){return localProductName(n,l,path)}
function money(v,l){
 if(v==null || v==='' || !Number.isFinite(Number(v))) return '';
 return '<span data-usd="'+e(v)+'">'+new Intl.NumberFormat(l,{style:'currency',currency:'USD'}).format(Number(v))+'</span>';
}
function layout(u,l,heading,body,status=200){const t=messages[l],base='/'+l+'/';return new Response('<!doctype html><html lang="'+l+'"><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">'+htmlMetadata(u,l,status)+(u.pathname==='/en/'?'<meta name=description content="Browse the HipoBuy spreadsheet by category, search product photos and compare item details before opening a purchase link."><title>HipoBuy Spreadsheet &amp; Finds | Product Search and QC Photos</title>':'<title>'+e(heading)+' · HipoBuy</title>')+'<link rel=icon href="/favicon.png"><link rel=stylesheet href="/style.css"></head><body><header><a href="'+base+'"><img src="/logo.png" alt="HipoBuy"></a><nav>'+[[1,'spreadsheet/'],[2,'categories/'],[3,'guide/']].map(([i,p])=>'<a href="'+base+p+'">'+e(t[i])+'</a>').join('')+ '<a href="'+base+'articles/">'+e(guidesUI[l][0])+'</a><a href="'+base+'faq/">FAQ</a><a href="'+base+'image-search/">'+e(imageSearchLabel(l))+'</a></nav><div class=right><button class=findopen type=button data-find aria-haspopup=dialog aria-label="'+e(t[9])+'">'+ico44('search')+'</button><details class="locale-menu"><summary aria-label="'+e(locales[l])+'"><span aria-hidden="true">◎</span> '+e(locales[l])+'</summary><div>'+Object.entries(locales).filter(([k])=>messages[k]).map(([k,v])=>'<a lang="'+k+'" hreflang="'+k+'" '+(k===l?'aria-current="true"':'')+' href="'+e(u.pathname.replace(/^\/[^/]+/,'/'+k)+u.search)+'">'+e(v)+'</a>').join('')+'</div></details><select id="currency" aria-label="ISO 4217">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select><a class=btn href="'+register+'">'+e(t[4])+'</a></div></header><main>'+body+'</main>'+searchPanel(l,u.searchParams.get('q')||'')+'<footer>'+e(t[32])+'</footer><script type=application/json id=rate-seed>'+JSON.stringify(seed)+'</script><script src=/currency.js defer></script></body></html>',{status,headers:{'content-type':'text/html;charset=utf-8'}})}
function search(l,q=''){const t=messages[l];return '<form class=find action="/'+l+'/spreadsheet/"><input type=search name=q value="'+e(q)+'" aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><a class=camera href="/'+l+'/image-search/" aria-label="'+e(imageSearchLabel(l))+'"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a><button class=go>'+e(t[9])+'</button></form>'}
function chipList(l,cat){const labels=messages[l][13].split('|');return '<div class=chips>'+cats.map((c,i)=>'<a class="chip '+(cat===c?'active':'')+'" href="/'+l+'/spreadsheet/?category='+c+'">'+e(labels[i])+'</a>').join('')+'</div>'}
function tile(p,l){return '<a class=tile href="/'+l+'/product'+p.path+'"><img loading=lazy src="'+e(p.img)+'" alt="'+e(title(p.name,l,p.path))+'"><h3>'+e(title(p.name,l,p.path))+'</h3><span class=price>'+money(p.price,l)+'</span></a>'}
function pages(u,p,max,t){const link=n=>{let v=new URLSearchParams(u.search);v.set('page',n);return '?'+e(v)};return '<div class=pages>'+(p>1?'<a href="'+link(p-1)+'">'+e(t[25])+'</a>':'')+'<form>'+[...u.searchParams].filter(([k])=>['q','category'].includes(k)).map(([k,v])=>'<input type=hidden name="'+k+'" value="'+e(v)+'">').join('')+'<input aria-label="'+e(t[1])+'" type=number min=1 max="'+max+'" name=page value="'+p+'"> / '+max+' <button>'+e(t[37])+'</button></form>'+(p<max?'<a href="'+link(p+1)+'">'+e(t[26])+'</a>':'')+'</div>'}
export default {async fetch(request,env={}){const u=new URL(request.url),[l,route,...rest]=u.pathname.split('/').filter(Boolean);
if(u.hostname==='www.hipobuyfinds.site'||u.protocol==='http:')return Response.redirect(publicOrigin+u.pathname+u.search,308);
if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html');
if(u.pathname==='/BingSiteAuth.xml')return new Response('<?xml version="1.0"?><users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>',{headers:{'content-type':'application/xml'}});
if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nSitemap: '+publicOrigin+'/sitemap.xml\n');
if(u.pathname==='/sitemap.xml'||/^\/sitemap-[a-z]+\.xml$/.test(u.pathname))return sitemap(u.pathname);
if(u.pathname==='/exchange-rates.json')return ratesResponse();
if(['/logo.png','/favicon.ico','/favicon.png'].includes(u.pathname))return new Response(Uint8Array.from(atob(u.pathname==='/logo.png'?logo:favicon),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/png','Cache-Control':'public,max-age=86400'}});
if(u.pathname==='/currency.js')return new Response('('+moneyScript.toString()+')()',{headers:{'content-type':'application/javascript;charset=utf-8'}});
 if(/^\/_agents\/\d{6,11}$/.test(u.pathname)){
 const id=u.pathname.split('/')[2]
 try{
 const found=cards(await read('/AllProducts/?q='+id))
 for(const item of found.slice(0,3)){
 const html=await read(item.path)
 if(detail(html).id===id)return Response.json(pdAgents(html,id))
 }
 return Response.json([])
 }catch{return Response.json([],{status:502})}
}
if(u.pathname.startsWith('/_visual/'))return visualResponse(request);
if(!l)return Response.redirect(u.origin+'/en/',308);
if(['style.css','robots.txt'].includes(l)){return new Response(l==='style.css'?css:'User-agent: *\nDisallow: /',{headers:{'Content-Type':l==='style.css'?'text/css':l.endsWith('svg')?'image/svg+xml':'text/plain'}})}
if(!Object.hasOwn(locales,l)||!messages[l])return new Response('404',{status:404});const t=messages[l],base='/'+l+'/';try{
if(route==='faq')return layout(u,l,'FAQ',await faqPage(l));
if(route==='articles'&&!rest.length)return layout(u,l,guidesUI[l][0],await editorialIndex(l));
if(route==='articles'&&rest.length===1&&Object.hasOwn(stories,rest[0])){const id=rest[0],body=await articlePage(l,id);return layout(u,l,(await articleWords([stories[id][0]],l))[0],body)}
if(route==='image-search'){return layout(u,l,imageSearchLabel(l),imageSearchPage(l))}
if(!route){const h=await read('/AllProducts/'),ps=cards(h),total=Number(h.match(/class="results-summary">([\d,]+)/i)?.[1]?.replace(/,/g,''));if(!ps.length)throw Error('source');await prepareProductNames(ps.slice(0,11).map(p=>p.name),l);return layout(u,l,'HipoBuy '+t[1],'<section class=hero><div class=intro><h1>HipoBuy<br><span>'+e(t[1])+'</span></h1><p>'+e(t[8])+'</p>'+search(l)+'<div class=links><a href="'+base+'spreadsheet/">'+e(t[10])+(total?' · '+total.toLocaleString(l):'')+'</a></div></div><div class="latest-grid">'+ps.slice(0,3).map(x=>tile(x,l)).join('')+'</div></section><div class=sect><h2>'+e(t[11])+'</h2><a href="'+base+'spreadsheet/">'+e(t[12])+'</a></div>'+chipList(l,'AllProducts')+'<div class=grid>'+ps.slice(3,11).map(p=>tile(p,l)).join('')+'</div>'+await readingCards(l))}
if(route==='categories'){return layout(u,l,t[2],'<section class=listing><h1>'+e(t[2])+'</h1>'+chipList(l,'')+'</section>')}
if(route==='spreadsheet'){const cat=cats.includes(u.searchParams.get('category'))?u.searchParams.get('category'):'AllProducts',p=Math.min(10000,Math.max(1,parseInt(u.searchParams.get('page'))||1)),q=(u.searchParams.get('q')||'').slice(0,180);const h=await read('/'+cat+'/?'+new URLSearchParams({page:String(Math.ceil(p/3)),q:localSourceQuery(searchTerm(q),l)})),all=cards(h),offset=((p-1)%3)*20,ps=all.slice(offset,offset+20);await prepareProductNames(ps.map(x=>x.name),l);const total=Number(h.match(/class="results-summary">([\d,]+)/i)?.[1]?.replace(/,/g,'')||all.length),max=Math.max(1,Math.ceil(total/20));if(p>max){u.searchParams.set('page',max);return Response.redirect(u.href,302)}return layout(u,l,t[1],'<section class=listing><h1>'+e(t[1])+'</h1>'+search(l,q)+chipList(l,cat)+'<div class=sect><h2>'+e(t[13].split('|')[cats.indexOf(cat)])+'</h2><span class=meta>'+total.toLocaleString(l)+' '+e(t[1])+' · '+new Intl.NumberFormat(l).format((p-1)*20+Number(ps.length>0))+'–'+new Intl.NumberFormat(l).format((p-1)*20+ps.length)+'</span></div>'+pages(u,p,max,t)+'<div class=grid>'+ps.map(x=>tile(x,l)).join('')+'</div>'+(!ps.length?e(t[27]):'')+pages(u,p,max,t)+'</section>')}
if(route==='product'&&productPath.test('/'+rest.join('/'))){
 const path='/'+rest.join('/'), html=await read(path), p=detail(html);
 if(!p.id)return layout(u,l,'404','404',404);
 p.buy=p.original && new URL(p.original).searchParams.get('itemID')===p.id ? 'https://hipobuy.com/product/weidian/'+p.id : '';p.path=path;p.match=u.searchParams.get('match');
 await prepareProductNames([p.name],l);
 return layout(u,l,title(p.name,l,path),await upgradedProduct(html,p,l));
}
if(route==='guide'){return layout(u,l,t[3],'<section class=listing><h1>'+e(t[3])+'</h1>'+[[t[10],t[31]],[t[18],t[41]],[t[23],t[39]],[t[19],t[24]]].flat(0).map(a=>'<details open><summary>'+e(a[0])+'</summary><p>'+e(a[1])+'</p></details>').join('')+'</section>')}
return layout(u,l,'404','404',404)
}catch(err){return layout(u,l,t[34],'<section class=listing><h2>'+e(t[34])+'</h2><a href="'+e(u.pathname+u.search)+'">'+e(t[35])+'</a></section>',err.message==='404'?404:503)}}}

