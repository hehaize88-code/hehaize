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
if(path.startsWith('/community/'))return community(req,env.JOURNAL_DB,url).catch(()=>Response.json({error:'Service unavailable. Please retry.'},{status:503,headers:{'Cache-Control':'no-store'}}));
if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405});
const file=path==='/'?'/index.html':path;
if(path==='/articles.html')return Response.redirect(url.origin+'/'+url.search,308);
if(path==='/saved.html')return Response.redirect(url.origin+'/?saved=1',308);
if(path==='/search.html')return Response.redirect(url.origin+'/#search',308);
if(["/about.html","/accessories.html","/all-boots.html","/articles.html","/best-sellers.html","/bundles.html","/contact.html","/crazyfast.html","/f50.html","/faq.html","/hypervenom.html","/kits.html","/mercurial.html","/new-drops.html","/phantom-gx-2.html","/phantom.html","/predator.html","/privacy.html","/return-policy.html","/saved.html","/search.html","/shipping.html","/shop.html","/sizing-guide.html","/stud-guide.html","/terms.html","/tiempo.html","/track-order.html"].includes(path)||path.startsWith('/products/'))return new Response('Gone',{status:410});
const current=["/players.js","/index.html","/sitemap.xml","/img/126-0.jpg","/img/9-0.jpg","/img/13-0.jpg","/img/93-0.jpg","/img/88-0.jpg","/img/119-0.jpg","/img/130-0.jpg","/img/73-0.jpg","/img/62-0.jpg","/img/35-0.jpg","/vinicius-junior-pink-nike-mercurial-vapor-16-wingers.html","/adidas-f50-vs-nike-mercurial-vs-predator.html","/cristiano-ronaldo-cr7-safari-mercurial-vapor-13-fg.html","/nike-hypervenom-phantom-rgn-neymar.html","/kylian-mbappe-nike-mercurial-vapor-16-elite-fg-fit.html","/fg-vs-ag-vs-sg-football-boots-3g.html","/adidas-f50-elite-laceless-vs-laced.html","/mohamed-salah-adidas-f50-elite-fg-top-scorer.html","/best-football-boots-wide-feet-sizing.html","/nike-mercurial-vapor-17-vs-superfly-11.html","/son-heung-min-adidas-x-crazyfast-korean-nights-laceless.html","/lamine-yamal-f50-ly304-vs-heartbreaker.html","/marcus-rashford-nike-mercurial-superfly-9-elite-fg.html","/adidas-predator-27-vs-26-icons-reborn.html","/world-cup-2026-football-boots-colourways.html","/pedri-adidas-predator-elite-fg-midfield-first-touch.html","/nike-phantom-6-vs-gx-2-elite.html","/lionel-messi-adidas-f50-elite-sg-soft-ground-boots.html","/erling-haaland-nike-phantom-6-elite-fg-striker-boots.html","/lamine-yamal-adidas-f50-heartbreaker-elite-fg-white-red.html","/stars/el.json","/stars/de.json","/stars/ro.json","/stars/hr.json","/stars/it.json","/stars/mt.json","/stars/hu.json","/stars/lv.json","/stars/et.json","/stars/bg.json","/stars/nl.json","/stars/sv.json","/stars/es.json","/stars/ga.json","/stars/pl.json","/stars/lt.json","/stars/fi.json","/stars/sk.json","/stars/fr.json","/stars/cs.json","/stars/pt.json","/stars/sl.json","/stars/da.json"].includes(file);
const extra=['/community.js','/community.css'].includes(file);
if(!extra&&!current&&!["/journal.js","/journal.svg","/journal.css","/editions/el.json","/editions/de.json","/editions/ro.json","/editions/hr.json","/editions/it.json","/editions/mt.json","/editions/hu.json","/editions/lv.json","/editions/et.json","/editions/bg.json","/editions/nl.json","/editions/sv.json","/editions/es.json","/editions/ga.json","/editions/pl.json","/editions/lt.json","/editions/fi.json","/editions/sk.json","/editions/fr.json","/editions/cs.json","/editions/pt.json","/editions/sl.json","/editions/da.json","/img/157-0.jpg","/img/49-0.jpg","/reviews.css","/favicon.png","/reviews.js","/fonts/poppins-400.woff2","/img/58-0.jpg","/img/10-0.jpg","/img/164-0.jpg","/img/47-0.jpg","/img/40-0.jpg","/img/0-0.jpg","/img/24-0.jpg","/img/161-0.jpg","/img/159-0.jpg","/forum.css","/adidas-f50-vs-nike-mercurial-vs-predator.html","/robots.txt","/nike-hypervenom-phantom-rgn-neymar.html","/fg-vs-ag-vs-sg-football-boots-3g.html","/index.html","/adidas-f50-elite-laceless-vs-laced.html","/crest.svg","/forum.js","/pitch.svg","/best-football-boots-wide-feet-sizing.html","/nike-mercurial-vapor-17-vs-superfly-11.html","/googledec2538cb510c9a8.html","/OFL.txt","/lamine-yamal-f50-ly304-vs-heartbreaker.html","/adidas-predator-27-vs-26-icons-reborn.html","/world-cup-2026-football-boots-colourways.html","/nike-phantom-6-vs-gx-2-elite.html","/sitemap.xml","/lang/el.json","/lang/de.json","/lang/ro.json","/lang/hr.json","/lang/it.json","/lang/mt.json","/lang/hu.json","/lang/lv.json","/lang/et.json","/lang/bg.json","/lang/nl.json","/lang/sv.json","/lang/es.json","/lang/ga.json","/lang/pl.json","/lang/lt.json","/lang/fi.json","/lang/sk.json","/lang/fr.json","/lang/cs.json","/lang/pt.json","/lang/sl.json","/lang/da.json","/fonts/inter-latin-600.woff2","/fonts/inter-latin-400.woff2","/fonts/inter-latin-700.woff2","/fonts/poppins-latin-800.woff2"].includes(file))return new Response('Not found',{status:404});
const ext=file.split('.').pop();
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*[\w-]+\.[a-z0-9]+$/.test(file)||!Object.hasOwn(types,ext))return new Response('Not found',{status:404});
const build=extra?'b111160b87084dd8c375e387d25e4c9ecaac3c0d':current?'9009fc683d9769252f072e65837c61a120d1e051':(ext==='html'||file.startsWith('/journal.')||file.startsWith('/editions/')||file==='/img/49-0.jpg'||file==='/img/157-0.jpg')?'b89babdabb0763f6783aebddd9f84d9d6893615f':(file.startsWith('/img/')||file.startsWith('/reviews.')||file==='/favicon.png'||file==='/sitemap.xml'||file==='/fonts/poppins-400.woff2')?'952e3a393d3a4a8a95dec7208a81374a2358e451':'8b87784f21526e4abcac7db07c6ae91a2fa90a61';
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
   el.append('<link rel="stylesheet" href="/community.css?v=4"><script defer src="/community.js?v=4"></script>',{html:true});
   el.prepend('<script>if(location.search==="?v=players5")history.replaceState(null,"",location.pathname+location.hash)</script>',{html:true});
  }}).transform(outgoing);
 }
 return outgoing;
}
return req.method==='HEAD'?new Response(null,{headers:res.headers}):res;
}
};


let ready;
const hex=b=>Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,'0')).join('');
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const utf=s=>new TextEncoder().encode(s);
const digest=async s=>hex(await crypto.subtle.digest('SHA-256',utf(s)));
async function derive(password,salt){
 const key=await crypto.subtle.importKey('raw',utf(password),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:100000,salt:utf(salt)},key,256));
}
async function community(req,db,url){
 const reply=(data,status=200,cookie)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex',...(cookie?{'Set-Cookie':'__Host-bj='+cookie+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+(cookie==='-'?0:1209600)}:{})}});
 const fail=(error,status=400)=>reply({error},status);
 if(url.hostname!=='blackedoutboots.store')return fail('Host',403);
 const history={"0": 5, "8": 3, "7": 2, "1": 2, "10": 1, "3": 1, "9": 1};
 const action=url.pathname.slice(11),get=req.method==='GET';
 if(get?action!=='read':req.method!=='POST'||req.headers.get('Origin')!==url.origin||req.headers.get('Content-Type')!=='application/json')return fail('Forbidden',403);
 if(!get&&Number(req.headers.get('Content-Length')??99999)>6500)return fail('Size',413);
 const body=get?{}:await req.json().catch(()=>null);
 if(!body||typeof body!=='object')return fail('Input');
 const q=(s,...v)=>v.length?db.prepare(s).bind(...v):db.prepare(s);
 if(!ready)ready=db.batch([
 'CREATE TABLE IF NOT EXISTS members(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT UNIQUE COLLATE NOCASE,salt TEXT,pw TEXT)',
 'CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid INTEGER REFERENCES members(id) ON DELETE CASCADE,expires INTEGER)',
 'CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY AUTOINCREMENT,post INTEGER,uid INTEGER REFERENCES members(id) ON DELETE CASCADE,body TEXT,ts INTEGER)',
 'CREATE TABLE IF NOT EXISTS targets(mid INTEGER PRIMARY KEY REFERENCES messages(id) ON DELETE CASCADE,ref INTEGER)',
 'CREATE INDEX IF NOT EXISTS thread ON messages(post,id)',
 'CREATE TABLE IF NOT EXISTS limits(k TEXT PRIMARY KEY,n INTEGER,until INTEGER)',
 'CREATE TABLE IF NOT EXISTS totals(post INTEGER PRIMARY KEY,views INTEGER)',
 'CREATE TABLE IF NOT EXISTS reports(mid INTEGER REFERENCES messages(id) ON DELETE CASCADE,uid INTEGER REFERENCES members(id) ON DELETE CASCADE, PRIMARY KEY(mid,uid))'
 ].map(s=>q(s))).catch(e=>{ready=null;throw e});
 await ready;
 const now=Math.floor(Date.now()/1000);
 if(!get&&Math.random()<.06)await db.batch([q('DELETE FROM limits WHERE until<?',now),q('DELETE FROM sessions WHERE expires<?',now)]);
 const token=await digest(req.headers.get('Cookie')?.match(/(?:^|; *)__Host-bj=([a-f0-9]{64})(?:;|$)/)?.[1]||'');
 const user=await q('SELECT id,name FROM members JOIN sessions ON uid=id WHERE token=? AND expires>?',token,now).first();
 const limit=async(key,seconds,max)=>{
  const bucket=Math.floor(now/seconds),k=await digest(key+'/'+seconds+'/'+bucket);
  return (await q('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n',k,(bucket+1)*seconds).first()).n<=max;
 };
 const ip=req.headers.get('CF-Connecting-IP')||'unknown';
 const id=get?Number(url.searchParams.get('post')??-1):body.post;
 const valid=Number.isInteger(id)&&id>=0&&id<20;
 const slow=()=>fail('Slow down and try later.',429);
 if(get){
  const stats=(await q('SELECT post,views,0 AS comments FROM totals UNION ALL SELECT post,0,count(*) FROM messages GROUP BY post').all()).results;
  // Verified GA4 article title matches through 2026-12-27, before D1 reads began.

  for(const [key,value] of Object.entries(history)){
   const total=stats.find(r=>r.post===Number(key)&&r.views>0);
   if(total)total.views+=value;
   else stats.push({post:Number(key),views:value,comments:0});
  }
  const messages=valid?(await q('SELECT m.id,u.name,m.body,m.ts,m.uid=? AS mine,t.ref,p.name AS parentName,substr(prev.body,1,90) AS excerpt FROM messages m JOIN members u ON u.id=m.uid LEFT JOIN targets t ON t.mid=m.id LEFT JOIN messages prev ON prev.id=t.ref AND prev.post=m.post LEFT JOIN members p ON p.id=prev.uid WHERE m.post=? AND m.id<? ORDER BY m.id DESC LIMIT 51',user?.id||0,id,Number(url.searchParams.get('before'))||Number.MAX_SAFE_INTEGER).all()).results:[];
  return reply({name:user?.name||'',stats,messages:messages.slice(0,50),more:messages.length>50});
 }
 if(action==='view'&&valid){
  if(!/^[a-f0-9]{32}$/.test(body.visitor)||/bot|crawler|spider|headless|preview/i.test(req.headers.get('User-Agent')||''))return reply({});
  if(await limit('view'+id+'/'+ip,1800,60)&&await limit('seen'+id+'/'+body.visitor,1800,1)){
   const result=await q('INSERT INTO totals VALUES(?,1) ON CONFLICT(post) DO UPDATE SET views=views+1 RETURNING views',id).first();
   return reply({views:result.views+(history[id]||0)});
  }
  return reply({});
 }
 if(action==='login'||action==='register'){
  const {name,password}=body,signup=action==='register';
  if(typeof name!=='string'||!/^[a-zA-Z0-9_]{3,24}$/.test(name)||typeof password!=='string'||password.length<12||password.length>128)return fail('Check username and password.');
  if(!await limit('auth'+ip,600,16)||!await limit('auth'+name.toLowerCase(),600,12))return slow();
  let member;
  if(signup){
   if(/admin|moderator|boot_?journal|blackedout|official|support/i.test(name))return fail('Choose another username.');
   if(!await limit('new'+ip,3600,5))return slow();
   const salt=random();
   member=await q('INSERT OR IGNORE INTO members(name,salt,pw) VALUES(?,?,?) RETURNING id,name',name,salt,await derive(password,salt)).first();
   if(!member)return fail('Choose another username.',409);
  }else{
   member=await q('SELECT * FROM members WHERE name=?',name).first();
   const check=await derive(password,member?.salt||random());
   if(!member||!crypto.subtle.timingSafeEqual(utf(check),utf(member.pw)))return fail('Check username and password.',401);
  }
  const session=random();
  await db.batch([q('DELETE FROM sessions WHERE token=?',token),q('INSERT INTO sessions VALUES(?,?,?)',await digest(session),member.id,now+1209600)]);
  return reply({name:member.name},200,session);
 }
 if(action==='logout'){await q('DELETE FROM sessions WHERE token=?',token).run();return reply({},200,'-')}
 if(!user)return fail('Sign in again.',401);
 if(action==='close'){
  const m=await q('SELECT * FROM members WHERE id=?',user.id).first();
  if(!await limit('close'+ip,600,8)||typeof body.password!=='string'||!crypto.subtle.timingSafeEqual(utf(await derive(body.password,m.salt)),utf(m.pw)))return fail('Check username and password.');
  await q('DELETE FROM members WHERE id=?',user.id).run();
  return reply({},200,'-');
 }
 if(!valid)return fail('Input');
 if(action==='post'){
  const msg=typeof body.text==='string'?body.text.trim():'';
  if(msg.length<3||msg.length>1000||/https?:|www\.|\w+@\w+\.|[\u0000-\u0008\u202a-\u202e]/i.test(msg))return fail('Use 3–1000 characters without links or email addresses.');
  if(!await limit('post'+user.id,30,1)||!await limit('post'+user.id,86400,20)||!await limit('posts'+ip,600,30))return slow();
  const ref=body.ref??0;
  if(!Number.isSafeInteger(ref)||ref < -4)return fail('Invalid reply');
  if(ref>0&&!await q('SELECT id FROM messages WHERE post=? AND id=?',id,ref).first())return fail('Comment removed.');
  const insert=q('INSERT INTO messages(post,uid,body,ts) VALUES(?,?,?,?)',id,user.id,msg,now);
  if(ref)await db.batch([insert,q('INSERT INTO targets(mid,ref) SELECT id,? FROM messages WHERE uid=? AND post=? ORDER BY id DESC LIMIT 1',ref,user.id,id)]);
  else await insert.run();
 }else if(action==='delete'&&Number.isInteger(body.id)){
  await q('DELETE FROM messages WHERE uid=? AND post=? AND id=?',user.id,id,body.id).run();
 }else if(action==='report'&&Number.isInteger(body.id)){
  if(!await limit('reports'+user.id,3600,15))return slow();
  await q('INSERT OR IGNORE INTO reports SELECT id,? FROM messages WHERE post=? AND id=? AND uid<>?',user.id,id,body.id,user.id).run();
 }else return fail('Input');
 return reply({ok:true});
}
