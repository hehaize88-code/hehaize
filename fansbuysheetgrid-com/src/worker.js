const origin='https://cnbuycha.com';
const register='https://www.fansbuy.com/register';
const decode=s=>String(s??'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=s=>decode(String(s??'').replace(/<[^>]+>/g,'')).trim();
function media(s){try{const u=new URL(decode(s),origin);return u.protocol==='https:'&&!u.username&&!u.password&&(/(^|\.)(cnbuycha\.com|geilicdn\.com|qcfinder\.eu)$/.test(u.hostname))?u.href:''}catch{return ''}}
const productPath=/^\/[a-z-]+\/\d+\.html$/;
async function read(path){const res=await fetch(origin+path,{cf:{cacheTtl:180,cacheEverything:true},signal:AbortSignal.timeout(18000)});if(!res.ok)throw new Error(String(res.status));return res.text()}
function cards(h){return [...h.matchAll(/<article\b[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)].map(([,s])=>({path:s.match(/href="([^"]+)"/)?.[1],name:text(s.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]),img:media(s.match(/<img[^>]*src="([^"]+)"/)?.[1]),price:s.match(/class="product-price"[^>]*>([\d.]+)/)?.[1]})).filter(p=>productPath.test(p.path)&&p.name)}
function detail(h){const g=h.match(/data-gallery-track>([\s\S]*?)<button/)?.[1]||'';return {name:text(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]),id:h.match(/class="product-id">ID:\s*(\d+)/)?.[1],price:h.match(/itemprop="price" content="([^"]+)"/)?.[1],imgs:[...new Set([...g.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m=>media(m[1])).filter(Boolean))],buy:decode(h.match(/href="(https:\/\/www\.superbuy\.com\/en\/page\/buy\/[^"]+)"/)?.[1]),original:decode(h.match(/href="(https:\/\/weidian\.com\/item\.html\?[^"]+)"/)?.[1])}}
function title(n,l,path){return localProductName(n,l,path)}
function money(v,l){
 if(v==null || v==='' || !Number.isFinite(Number(v))) return '';
 return '<span data-usd="'+e(v)+'">'+new Intl.NumberFormat(l,{style:'currency',currency:'USD'}).format(Number(v))+'</span>';
}
function layout(u,l,heading,body,status=200,description=''){const t=messages[l],base='/'+l+'/';return new Response('<!doctype html><html lang="'+l+'"><head><meta charset=utf-8><script async src="https://www.googletagmanager.com/gtag/js?id=G-ZWQJQMEDMT"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-ZWQJQMEDMT");</script><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name=viewport content="width=device-width,initial-scale=1">'+seoHead(u,l,status)+(description?'<meta name=description content="'+e(description)+'">':'')+'<title>'+e(heading)+' · FansBuy Sheet Grid</title><link rel=icon href="/favicon.png"><link rel=stylesheet href="/style.css"></head><body><header><a href="'+base+'"><img src="/logo.svg?v=official" alt="FansBuy"></a><nav>'+[[1,'spreadsheet/'],[2,'categories/'],[3,'guide/']].map(([i,p])=>'<a href="'+base+p+'">'+e(i===3?editorialNav[l][1]:t[i])+'</a>').join('')+'<a href="'+base+'articles/">'+e(editorialNav[l][0])+'</a>'+ '<a href="'+base+'image-search/">'+e(imageSearchLabel(l))+'</a></nav><div class=right><select aria-label="Language" onchange="location.href=this.value">'+Object.entries(locales).filter(([k])=>messages[k]).map(([k,v])=>'<option '+(k===l?'selected':'')+' value="'+e(u.pathname.replace(/^\/[^/]+/,'/'+k)+u.search)+'">'+e(v)+'</option>').join('')+'</select><select id="currency" aria-label="ISO 4217">'+currencies.map(c=>'<option>'+c+'</option>').join('')+'</select><a class=btn href="'+register+'">'+e(t[4])+'</a></div></header><main>'+body+'</main><footer>'+e(t[32])+'</footer><script type=application/json id=rate-seed>'+JSON.stringify(seed)+'</script><script src=/currency.js defer></script></html>',{status,headers:{'content-type':'text/html;charset=utf-8'}})}
function search(l,q=''){const t=messages[l];return '<form class=find action="/'+l+'/spreadsheet/"><input type=search name=q value="'+e(q)+'" aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><a class=camera href="/'+l+'/image-search/" aria-label="'+e(imageSearchLabel(l))+'"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></svg></a><button class=go>'+e(t[9])+'</button></form>'+searchPanel(l)}
function chipList(l,cat){const labels=messages[l][13].split('|');return '<div class=chips>'+cats.map((c,i)=>'<a class="chip '+(cat===c?'active':'')+'" href="/'+l+'/spreadsheet/?category='+c+'">'+e(labels[i])+'</a>').join('')+'</div>'}
function tile(p,l){return '<a class=tile href="/'+l+'/product'+p.path+'"><img loading=lazy src="'+e(p.img)+'" alt="'+e(title(p.name,l,p.path))+'"><h3>'+e(title(p.name,l,p.path))+'</h3><span class=price>'+money(p.price,l)+'</span></a>'}
function pages(u,p,max,t){const link=n=>{let v=new URLSearchParams(u.search);v.set('page',n);return '?'+e(v)};return '<div class=pages>'+(p>1?'<a href="'+link(p-1)+'">'+e(t[25])+'</a>':'')+'<form>'+[...u.searchParams].filter(([k])=>['q','category'].includes(k)).map(([k,v])=>'<input type=hidden name="'+k+'" value="'+e(v)+'">').join('')+'<input aria-label="'+e(t[1])+'" type=number min=1 max="'+max+'" name=page value="'+p+'"> / '+max+' <button>'+e(t[37])+'</button></form>'+(p<max?'<a href="'+link(p+1)+'">'+e(t[26])+'</a>':'')+'</div>'}
export default {async fetch(request){const incoming=new URL(request.url);if(incoming.hostname==='www.fansbuysheetgrid.com'||incoming.protocol==='http:'){incoming.host='fansbuysheetgrid.com';incoming.protocol='https:';return Response.redirect(incoming.href,308)}
const seo=seoRoute(incoming);if(seo)return seo;const u=new URL(request.url),[l,route,...rest]=u.pathname.split('/').filter(Boolean);
if(u.pathname==='/exchange-rates.json')return ratesResponse();
if(u.pathname==='/finder-agents.json')return finderAgents(u);
if(u.pathname==='/finder.js')return new Response('('+mountFinder.toString()+')()', {headers:{'Content-Type':'application/javascript;charset=utf-8'}});
if(u.pathname==='/currency.js')return new Response('('+moneyScript.toString()+')()',{headers:{'content-type':'application/javascript;charset=utf-8'}});
if(u.pathname==='/favicon.png')return new Response(Uint8Array.from(atob(favicon),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png'}});
if(u.pathname.startsWith('/_visual/'))return visualResponse(request);
if(!l)return Response.redirect(u.origin+'/en/',308);
if(['style.css','logo.svg','robots.txt'].includes(l)){return new Response(l==='style.css'?css:l==='logo.svg'?logo:'User-agent: *\nDisallow: /',{headers:{'Content-Type':l==='style.css'?'text/css':l.endsWith('svg')?'image/svg+xml':'text/plain'}})}
if(!Object.hasOwn(locales,l)||!messages[l])return new Response('404',{status:404});const t=messages[l],base='/'+l+'/';try{
if(route==='image-search'){return layout(u,l,imageSearchLabel(l),imageSearchPage(l))}
if(!route){
 const listing=await read('/AllProducts/'), products=cards(listing).slice(0,8);
 if(!products.length)throw Error('source');
 await prepareProductNames(products.map(item=>item.name),l);
 const total=Number(listing.match(/class="results-summary">([\d,]+)/i)?.[1]?.replace(/,/g,''));
 const catalogTitle='FansBuy '+t[1];
 const reading=await readingData(l);
 const guideLinks=['clothing-size-guide','sneaker-qc-photos','shipping-calculator'].map(slug=>'<a href="'+base+'articles/'+slug+'/">'+e(reading[slug][0])+'</a>').join('');
 const hero='<section class="home-search"><div class="home-panel"><h1>FansBuy <span>'+e(t[1])+'</span></h1><p>'+e(panelText(l)[4])+'</p>'+search(l)+chipList(l,'AllProducts')+'</div></section>';
 const count=total?' <small>'+total.toLocaleString(l)+'</small>':'';
 return layout(u,l,catalogTitle,hero+'<section class="home-products"><div class="sect"><h2>'+e(t[11])+'</h2><a href="'+base+'spreadsheet/">'+e(t[12])+count+'</a></div><div class="grid">'+products.map(p=>tile(p,l)).join('')+'</div></section>'+'<section class="reading-section"><h2>'+e(editorialNav[l][0])+'</h2><div class="guide-paths">'+guideLinks+'</div></section>'+recentReading(reading,l),200,panelText(l)[4]);
}
if(route==='categories'){return layout(u,l,t[2],'<section class=listing><h1>'+e(t[2])+'</h1>'+chipList(l,'')+'</section>')}
if(route==='spreadsheet'){const cat=cats.includes(u.searchParams.get('category'))?u.searchParams.get('category'):'AllProducts',p=Math.min(10000,Math.max(1,parseInt(u.searchParams.get('page'))||1)),q=(u.searchParams.get('q')||'').slice(0,180);const h=await read('/'+cat+'/?'+new URLSearchParams({page:String(Math.ceil(p/3)),q:localSourceQuery(panelProductQuery(q),l)})),all=cards(h),offset=((p-1)%3)*20,ps=all.slice(offset,offset+20);await prepareProductNames(ps.map(x=>x.name),l);const total=Number(h.match(/class="results-summary">([\d,]+)/i)?.[1]?.replace(/,/g,'')||all.length),max=Math.max(1,Math.ceil(total/20));if(p>max){u.searchParams.set('page',max);return Response.redirect(u.href,302)}return layout(u,l,t[1],'<section class=listing><h1>'+e(t[1])+'</h1>'+search(l,q)+chipList(l,cat)+'<div class=sect><h2>'+e(t[13].split('|')[cats.indexOf(cat)])+'</h2><span class=meta>'+total.toLocaleString(l)+' '+e(t[13].split('|')[cats.indexOf(cat)])+' · '+p.toLocaleString(l)+' / '+max.toLocaleString(l)+'</span></div><div class=grid>'+ps.map(x=>tile(x,l)).join('')+'</div>'+(!ps.length?e(t[27]):'')+pages(u,p,max,t)+'</section>')}
if(route==='product'&&productPath.test('/'+rest.join('/'))){
 const path='/'+rest.join('/'), html=await read(path), p=detail(html);
 if(!p.id)return layout(u,l,'404','404',404);
 p.buy=p.original && new URL(p.original).searchParams.get('itemID')===p.id ? 'https://fansbuy.com/item-micro-'+p.id+'.html' : '';p.path=path;p.match=u.searchParams.get('match');
 await prepareProductNames([p.name],l);
 return layout(u,l,title(p.name,l,path),await upgradedProduct(html,p,l));
}
if(route==='guide'||route==='articles')return readingPage(u,l,route,rest,await readingData(l));
return layout(u,l,'404','404',404)
}catch(err){return layout(u,l,t[34],'<section class=listing><h2>'+e(t[34])+'</h2><a href="'+e(u.pathname+u.search)+'">'+e(t[35])+'</a></section>',err.message==='404'?404:503)}}}
