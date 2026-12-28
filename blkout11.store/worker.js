const domain="blkout11.store",base="https://"+domain,revision="__REV__",routes=__ROUTES__,ga="__GA__",google="__GOOGLE__",bing="__BING__"
const sql=__SQL__
const send=(body,type='text/plain',status=200,cache='public,max-age=300')=>new Response(body,{status,headers:{'content-type':type+'; charset=utf-8','cache-control':cache,'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin'}})
const err=(n=404)=>send(n===404?'Page not found':'Request failed','text/plain',n,'no-store')
const random=()=>crypto.randomUUID()+crypto.randomUUID(),bytes=s=>new TextEncoder().encode(s)
const hash=async s=>btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(s)))))
const derive=async(p,s)=>new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes(s),hash:'SHA-256',iterations:100000},await crypto.subtle.importKey('raw',bytes(p),'PBKDF2',false,['deriveBits']),256))
let ready
async function forum(req,db,url){
 if(!db)return err(503)
 if(!ready)ready=db.batch(sql.map(s=>db.prepare(s))).catch(e=>{ready=null;throw e})
 await ready
 const query=(s,...a)=>a.length?db.prepare(s).bind(...a):db.prepare(s),one=(...a)=>query(...a).first(),run=(...a)=>query(...a).run(),all=async(...a)=>(await query(...a).all()).results
 const answer=(data={},status=200,cookie)=>Response.json(data,{status,headers:{'cache-control':'private,no-store',...(cookie?{'set-cookie':'__Host-session='+cookie+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+(cookie==='expired'?0:2592000)}:{})}})
 const now=Date.now(),token=req.headers.get('cookie')?.match(/(?:^|; *)__Host-session=([a-f0-9-]{72})(?:;|$)/)?.[1],key=token?await hash(token):'',member=key?await one('SELECT handle FROM members m JOIN sessions s ON m.id=s.member WHERE token=? AND expires>?',key,now):null
 if(req.method==='GET'){
 const slug=url.searchParams.get('slug')
 if(slug&&!routes.slugs.includes(slug))return err()
 const [stats,views,posts]=await Promise.all([all('SELECT slug,count(*) total,max(stamp) latest FROM posts GROUP BY slug'),all('SELECT * FROM reads'),slug?all('SELECT * FROM posts WHERE slug=? ORDER BY id DESC LIMIT 500',slug):[]])
 return answer({signed:!!member,handle:member?.handle||'',stats,views,posts})
 }
 if(req.method!=='POST'||req.headers.get('Origin')!==base||!req.headers.get('content-type')?.startsWith('application/json'))return err(403)
 const raw=await req.text();if(raw.length>5000)return err(413)
 let input;try{input=JSON.parse(raw)}catch{return err(400)}
 const {action,name,password,slug,parent,body}=input||{}
 if(action==='logout'){if(key)await run('DELETE FROM sessions WHERE token=?',key);return answer({},200,'expired')}
 const ip=req.headers.get('CF-Connecting-IP')||'local'
 if(action==='login'||action==='register'){
 if(typeof name!=='string'||!/^[\p{L}\p{N}_]{3,24}$/u.test(name)||typeof password!=='string'||password.length<10||password.length>128)return err(400)
 const k=await hash(ip+Math.floor(now/600000)),rate=await one('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET hits=hits+1 RETURNING hits',k,now+600000)
 if(rate.hits>18)return err(429)
 const username=name.normalize('NFKC').toLowerCase()
 let user=await one('SELECT * FROM members WHERE username=?',username)
 const salt=user?.salt||random(),check=await derive(password,salt)
 if(action==='register'){
 if(user)return err(409)
 user=await one('INSERT OR IGNORE INTO members(handle,username,salt,verifier) VALUES(?,?,?,?) RETURNING id',name,username,salt,btoa(String.fromCharCode(...check)))
 if(!user)return err(409)
 }else if(!user||!crypto.subtle.timingSafeEqual(check,Uint8Array.from(atob(user.verifier),c=>c.charCodeAt(0))))return err(401)
 const session=random()
 await db.batch([query('DELETE FROM limits WHERE expires<?',now),query('DELETE FROM sessions WHERE expires<?',now),query('INSERT INTO sessions VALUES(?,?,?)',await hash(session),user.id,now+2592000000)])
 return answer({ok:true},200,session)
 }
 if(!routes.slugs.includes(slug))return err(400)
 if(action==='view')return answer(await one('INSERT INTO reads VALUES(?,1) ON CONFLICT(slug) DO UPDATE SET views=views+1 RETURNING views',slug))
 if(!member)return err(401)
 if(typeof body!=='string'||!body.trim()||body.length>1600||/https?:\/\/|www\./i.test(body))return err(400)
 if(parent&&(!Number.isSafeInteger(parent)||!(await one('SELECT id FROM posts WHERE id=? AND slug=?',parent,slug))))return err(400)
 const r=await run('INSERT INTO posts(slug,author,body,parent,stamp) SELECT ?,?,?,?,? WHERE NOT EXISTS(SELECT id FROM posts WHERE author=? AND stamp>?)',slug,member.handle,body.trim(),parent||null,now,member.handle,now-2500)
 return answer({},r.meta.changes?201:429)
}
const langs=routes.langs,link=(l,s)=>base+(l==='en'?'/':'/'+l+'/')+(s?'review/'+s:''),map=l=>base+'/sitemap-'+l+'.xml'
function xml(l){
 const node=l?'urlset':'sitemapindex',inner=l?['',...routes.slugs].map(s=>'<url><loc>'+link(l,s)+'</loc></url>'):langs.map(x=>'<sitemap><loc>'+map(x)+'</loc></sitemap>')
 return send('<?xml version="1.0" encoding="UTF-8"?>\n<'+node+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+inner.join('\n')+'</'+node+'>','application/xml')
}
const memo=new Map()
async function asset(file,env){
 if(env.ASSETS)return env.ASSETS.fetch(base+'/'+file)
 const cacheKey=new Request(base+"/__static/"+revision+"/"+file),cache=typeof caches==="undefined"?null:caches.default
 const cached=await cache?.match(cacheKey)
 if(cached)return cached
 const src='https://raw.githubusercontent.com/hehaize88-code/hehaize/'+revision+'/blkout11.store/'+file
 let r=await fetch(src,{cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':86400,'400-599':0}}})
 if(!r.ok)r=await fetch('https://cdn.jsdelivr.net/gh/hehaize88-code/hehaize@'+revision+'/blkout11.store/'+file)
 if(!r.ok)r=await fetch('https://api.github.com/repos/hehaize88-code/hehaize/contents/blkout11.store/'+file+'?ref='+revision,{headers:{'Accept':'application/vnd.github.raw+json','User-Agent':'BLKOUT11-website'}})
 if(r.ok&&cache){
 const copy=new Response(r.body,{headers:{'cache-control':'public,max-age=2592000'}})
 try{await cache.put(cacheKey,copy.clone())}catch{}
 return copy
 }
 return r
}
async function main(req,env){
 const url=new URL(req.url),p=url.pathname
 if(url.hostname!==domain||url.protocol!=='https:')return Response.redirect(base+p+url.search,308)
 if(p==='/api/forum')return forum(req,env.DB,url)
 if(!['GET','HEAD'].includes(req.method))return err(405)
 if(p==='/robots.txt')return send('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+base+'/sitemap.xml\n')
 if(p==='/sitemap.xml')return xml()
 const m=p.match(/^\/sitemap-([a-z]{2})\.xml$/)
 if(m&&langs.includes(m[1]))return xml(m[1])
 if(routes.assets.includes(p.slice(1))){
 const r=await asset(p.slice(1),env)
 if(!r.ok)return err(503)
 const type={jpg:'image/jpeg',svg:'image/svg+xml',webp:'image/webp',ttf:'font/ttf',js:'application/javascript',css:'text/css'}[p.split('.').pop()]
 return new Response(r.body,{headers:{'Content-Type':type,'Cache-Control':'public,max-age=3600','X-Content-Type-Options':'nosniff'}})
 }
 const match=p.match(/^\/(?:([a-z]{2})(?:\/|$))?(?:review\/([a-z0-9-]+)\/?)?$/)
 if(!match)return err()
 const l=match[1]||'en',s=match[2]||''
 if(!langs.includes(l)||s&&!routes.slugs.includes(s))return err()
 if(base+p!==link(l,s))return Response.redirect(link(l,s)+url.search,308)
 if(!memo.has(l)){
 const r=await asset('pages/'+l+'.bin',env)
 if(!r.ok)return err(503)
 const pages=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()
 if(memo.size>5)memo.delete(memo.keys().next().value)
 memo.set(l,pages)
 }
 let tags=''
 if(google&&!google.startsWith('_'))tags+='<meta name="google-site-verification" content="'+google+'">'
 if(bing&&!bing.startsWith('_'))tags+='<meta name="msvalidate.01" content="'+bing+'">'
 if(/^G-[A-Z0-9]+$/.test(ga))tags+='<script async src="https://www.googletagmanager.com/gtag/js?id='+ga+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+ga+'");</script>'
 return send(memo.get(l)[s].replace('<!--tags-->',tags),'text/html')
}
export default {async fetch(req,env){try{return await main(req,env)}catch(e){console.error(e.message);return err(503)}}}
