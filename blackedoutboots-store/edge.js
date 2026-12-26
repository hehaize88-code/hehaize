const origin='https://cdn.jsdelivr.net/gh/hehaize88-code/hehaize@8b87784f21526e4abcac7db07c6ae91a2fa90a61/blackedoutboots-store/public';
const types={svg:'image/svg+xml',html:'text/html; charset=utf-8',xml:'application/xml; charset=utf-8',css:'text/css',js:'application/javascript',json:'application/json',txt:'text/plain; charset=utf-8',png:'image/png',jpg:'image/jpeg',webp:'image/webp',woff:'font/woff',woff2:'font/woff2',ttf:'font/ttf'};
export default {
async fetch(req,env,ctx){
const url=new URL(req.url);
const path=url.pathname;
if(url.protocol!=='https:'||url.hostname==='www.blackedoutboots.store'||path==='/index.html'){
url.protocol='https:';
url.hostname='blackedoutboots.store';
if(path==='/index.html')url.pathname='/';
return Response.redirect(url.href,308);
}
if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405});
const file=path==='/'?'/index.html':path;
if(path==='/articles.html')return Response.redirect(url.origin+'/'+url.search,308);
if(path==='/saved.html')return Response.redirect(url.origin+'/?saved=1',308);
if(path==='/search.html')return Response.redirect(url.origin+'/#search',308);
if(["/about.html","/accessories.html","/all-boots.html","/articles.html","/best-sellers.html","/bundles.html","/contact.html","/crazyfast.html","/f50.html","/faq.html","/hypervenom.html","/kits.html","/mercurial.html","/new-drops.html","/phantom-gx-2.html","/phantom.html","/predator.html","/privacy.html","/return-policy.html","/saved.html","/search.html","/shipping.html","/shop.html","/sizing-guide.html","/stud-guide.html","/terms.html","/tiempo.html","/track-order.html"].includes(path)||path.startsWith('/products/'))return new Response('Gone',{status:410});
const current=["/players.js","/index.html","/sitemap.xml","/img/126-0.jpg","/img/9-0.jpg","/img/13-0.jpg","/img/93-0.jpg","/img/88-0.jpg","/img/119-0.jpg","/img/130-0.jpg","/img/73-0.jpg","/img/62-0.jpg","/img/35-0.jpg","/vinicius-junior-pink-nike-mercurial-vapor-16-wingers.html","/adidas-f50-vs-nike-mercurial-vs-predator.html","/cristiano-ronaldo-cr7-safari-mercurial-vapor-13-fg.html","/nike-hypervenom-phantom-rgn-neymar.html","/kylian-mbappe-nike-mercurial-vapor-16-elite-fg-fit.html","/fg-vs-ag-vs-sg-football-boots-3g.html","/adidas-f50-elite-laceless-vs-laced.html","/mohamed-salah-adidas-f50-elite-fg-top-scorer.html","/best-football-boots-wide-feet-sizing.html","/nike-mercurial-vapor-17-vs-superfly-11.html","/son-heung-min-adidas-x-crazyfast-korean-nights-laceless.html","/lamine-yamal-f50-ly304-vs-heartbreaker.html","/marcus-rashford-nike-mercurial-superfly-9-elite-fg.html","/adidas-predator-27-vs-26-icons-reborn.html","/world-cup-2026-football-boots-colourways.html","/pedri-adidas-predator-elite-fg-midfield-first-touch.html","/nike-phantom-6-vs-gx-2-elite.html","/lionel-messi-adidas-f50-elite-sg-soft-ground-boots.html","/erling-haaland-nike-phantom-6-elite-fg-striker-boots.html","/lamine-yamal-adidas-f50-heartbreaker-elite-fg-white-red.html","/stars/el.json","/stars/de.json","/stars/ro.json","/stars/hr.json","/stars/it.json","/stars/mt.json","/stars/hu.json","/stars/lv.json","/stars/et.json","/stars/bg.json","/stars/nl.json","/stars/sv.json","/stars/es.json","/stars/ga.json","/stars/pl.json","/stars/lt.json","/stars/fi.json","/stars/sk.json","/stars/fr.json","/stars/cs.json","/stars/pt.json","/stars/sl.json","/stars/da.json"].includes(file);
if(!current&&!["/journal.js","/journal.svg","/journal.css","/editions/el.json","/editions/de.json","/editions/ro.json","/editions/hr.json","/editions/it.json","/editions/mt.json","/editions/hu.json","/editions/lv.json","/editions/et.json","/editions/bg.json","/editions/nl.json","/editions/sv.json","/editions/es.json","/editions/ga.json","/editions/pl.json","/editions/lt.json","/editions/fi.json","/editions/sk.json","/editions/fr.json","/editions/cs.json","/editions/pt.json","/editions/sl.json","/editions/da.json","/img/157-0.jpg","/img/49-0.jpg","/reviews.css","/favicon.png","/reviews.js","/fonts/poppins-400.woff2","/img/58-0.jpg","/img/10-0.jpg","/img/164-0.jpg","/img/47-0.jpg","/img/40-0.jpg","/img/0-0.jpg","/img/24-0.jpg","/img/161-0.jpg","/img/159-0.jpg","/forum.css","/adidas-f50-vs-nike-mercurial-vs-predator.html","/robots.txt","/nike-hypervenom-phantom-rgn-neymar.html","/fg-vs-ag-vs-sg-football-boots-3g.html","/index.html","/adidas-f50-elite-laceless-vs-laced.html","/crest.svg","/forum.js","/pitch.svg","/best-football-boots-wide-feet-sizing.html","/nike-mercurial-vapor-17-vs-superfly-11.html","/googledec2538cb510c9a8.html","/OFL.txt","/lamine-yamal-f50-ly304-vs-heartbreaker.html","/adidas-predator-27-vs-26-icons-reborn.html","/world-cup-2026-football-boots-colourways.html","/nike-phantom-6-vs-gx-2-elite.html","/sitemap.xml","/lang/el.json","/lang/de.json","/lang/ro.json","/lang/hr.json","/lang/it.json","/lang/mt.json","/lang/hu.json","/lang/lv.json","/lang/et.json","/lang/bg.json","/lang/nl.json","/lang/sv.json","/lang/es.json","/lang/ga.json","/lang/pl.json","/lang/lt.json","/lang/fi.json","/lang/sk.json","/lang/fr.json","/lang/cs.json","/lang/pt.json","/lang/sl.json","/lang/da.json","/fonts/inter-latin-600.woff2","/fonts/inter-latin-400.woff2","/fonts/inter-latin-700.woff2","/fonts/poppins-latin-800.woff2"].includes(file))return new Response('Not found',{status:404});
const ext=file.split('.').pop();
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*[\w-]+\.[a-z0-9]+$/.test(file)||!Object.hasOwn(types,ext))return new Response('Not found',{status:404});
const build=current?'9009fc683d9769252f072e65837c61a120d1e051':(ext==='html'||file.startsWith('/journal.')||file.startsWith('/editions/')||file==='/img/49-0.jpg'||file==='/img/157-0.jpg')?'b89babdabb0763f6783aebddd9f84d9d6893615f':(file.startsWith('/img/')||file.startsWith('/reviews.')||file==='/favicon.png'||file==='/sitemap.xml'||file==='/fonts/poppins-400.woff2')?'952e3a393d3a4a8a95dec7208a81374a2358e451':'8b87784f21526e4abcac7db07c6ae91a2fa90a61';
const cache=caches.default,key=new Request(url.origin+path+'?rev='+build);
let res=await cache.match(key);
if(!res){
let up=await fetch(origin.replace(/@[0-9a-f]{40}/,'@'+build)+file,{cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':900,'400-599':0}}});
if(!up.ok)up=await fetch('https://raw.githubusercontent.com/hehaize88-code/hehaize/'+build+'/blackedoutboots-store/public'+file);
if(up.status>=500)up=await fetch('https://raw.githubusercontent.com/hehaize88-code/hehaize/'+build+'/blackedoutboots-store/public'+file+'?retry=1');
if(!up.ok)return new Response(up.status===404?'Not found':'Temporarily unavailable',{status:up.status===404?404:503});
const headers={'Content-Type':types[ext],'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Cache-Control':'public, max-age=300, s-maxage=3600'};
if(url.hostname!=='blackedoutboots.store')headers['X-Robots-Tag']='noindex';
res=new Response(up.body,{headers});
ctx.waitUntil(cache.put(key,res.clone()));
}
// Keep the versioned edge cache separate from browser cache policy.
if(ext==='html'||ext==='xml'){
 const outgoing=new Response(req.method==='HEAD'?null:res.body,{headers:res.headers});
 outgoing.headers.set('Cache-Control','private, no-store, no-cache, max-age=0, must-revalidate');
 outgoing.headers.delete('last-modified');
 outgoing.headers.delete('etag');
 if(ext==='html'&&!file.startsWith('/google')&&req.method==='GET'){
  // Move visitors past previously cached shop pages without changing canonicals.
  return new HTMLRewriter().on('a[href]',{element(el){
   const href=el.getAttribute('href');
   const [target,fragment]=href.split('#');if(target==='/'||/^\/[\w-]+\.html$/.test(target))el.setAttribute('href',target+'?v=players5'+(fragment?'#'+fragment:''));
  }}).on('head',{element(el){
   el.prepend('<script>if(location.search==="?v=players5")history.replaceState(null,"",location.pathname+location.hash)</script>',{html:true});
  }}).transform(outgoing);
 }
 return outgoing;
}
return req.method==='HEAD'?new Response(null,{headers:res.headers}):res;
}
};
