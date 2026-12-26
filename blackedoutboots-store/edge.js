const origin='https://cdn.jsdelivr.net/gh/hehaize88-code/hehaize@df5a30e13b201b5e5592180043be5f6d642613fb/blackedoutboots-store/public';
const types={html:'text/html; charset=utf-8',xml:'application/xml; charset=utf-8',css:'text/css',js:'application/javascript',json:'application/json',txt:'text/plain; charset=utf-8',png:'image/png',jpg:'image/jpeg',webp:'image/webp',woff:'font/woff',woff2:'font/woff2',ttf:'font/ttf'};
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
const ext=file.split('.').pop();
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*[\w-]+\.[a-z0-9]+$/.test(file)||!Object.hasOwn(types,ext))return new Response('Not found',{status:404});
const build=ext==='html'?'16da064e8429203b517692ea4b8a232c091c9cb5':'df5a30e13b201b5e5592180043be5f6d642613fb';
const cache=caches.default,key=new Request(url.origin+path+(ext==='html'?'?rev='+build:''));
let res=await cache.match(key);
if(!res){
let up=await fetch(origin.replace(/@[0-9a-f]{40}/,"@"+build)+file,{cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':900,'400-599':0}}});
if(!up.ok)up=await fetch('https://raw.githubusercontent.com/hehaize88-code/hehaize/'+build+'/blackedoutboots-store/public'+file);
if(up.status>=500)up=await fetch('https://raw.githubusercontent.com/hehaize88-code/hehaize/'+build+'/blackedoutboots-store/public'+file+'?retry=1');
if(!up.ok)return new Response(up.status===404?'Not found':'Temporarily unavailable',{status:up.status===404?404:503});
const headers={'Content-Type':types[ext],'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Cache-Control':'public, max-age=300, s-maxage=3600'};
if(url.hostname!=='blackedoutboots.store')headers['X-Robots-Tag']='noindex';
res=new Response(up.body,{headers});
ctx.waitUntil(cache.put(key,res.clone()));
}
return req.method==='HEAD'?new Response(null,{headers:res.headers}):res;
}
};
