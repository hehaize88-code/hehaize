function polished(value,lc,source,lang,path){
 let s=value.replace(/(\d+)\s*style(?:s)?\s*top\b/gi,(_,n)=>n+' '+phrase(lang,1)).replace(/rain jackets?/gi,phrase(lang,2)).replace(/T-shirt TEE/gi,'T-shirt').replace(/collection priority delivery|priority delivery|收藏优先发货/gi,phrase(lang,0))
 if(s!==value)return localProductName(s,lc,path).replace(/(\d+) 款可选/g,'$1 款可选')
 return source
}
const phrase=(lang,i)=>LOCALES[lang]?.[PHRASES[i]]||PHRASES[i]
const decode=pdDecode,text=v=>decode((v||'').replace(/<[^>]*>/g,'').trim())
function media(v){
 const u=pdURL(v,origin)
 if(!u)return ''
 if(u.origin===origin&&/^\/(?:media\/products|uploads\/allimg)\//.test(u.pathname))return u.pathname+u.search
 if(u.hostname.endsWith('.geilicdn.com')||['qcfinder.eu','r2.qcitems.com'].includes(u.hostname))return u.href
 return ''
}
const cached=(data,age=300)=>Response.json(data,{headers:{'Cache-Control':'public,max-age='+age}})
const file=(b,mime,age=86400)=>new Response(b,{headers:{'Content-Type':mime,'Cache-Control':'public,max-age='+age}})
const binary=(base64,mime)=>file(Uint8Array.from(atob(base64),c=>c.charCodeAt(0)),mime)
async function extras(path,q){
 const lang=Object.hasOwn(LOCALES,q.get('lang'))?q.get('lang'):'en'
 const lc=lang==='zh-CN'?'zh':lang
 if(Object.hasOwn(resources,path))return binary(resources[path],'image/webp')
 if(path==='/logo.webp')return binary(LOGO,'image/webp')
 if(path==='/favicon.png'||path==='/favicon.ico')return binary(FAV,'image/png')
 if(path==='/app.js')return file(APP,'text/javascript; charset=utf-8',0)
 if(path==='/fx'){
 try{
 const r=await fetch('https://open.er-api.com/v6/latest/USD',{signal:AbortSignal.timeout(4000),cf:{cacheEverything:true,cacheTtl:3600}})
 const j=await r.json()
 if(j.base_code==='USD'&&j.rates?.USD===1&&Date.parse(j.time_last_update_utc)>=Date.parse(RATES.date))return cached({rates:j.rates,date:j.time_last_update_utc},1800)
 }catch{}
 return cached(RATES,180)
 }
 if(path==='/editorial'){
 const row=GUIDES.find(g=>g[0]===q.get('slug'))
 if(!row)return cached({ui:LABELS.map(v=>LOCALES[lang]?.[v]||v),topics:GUIDES.map(([s,n,d])=>[s,LOCALES[lang]?.[n]||n,LOCALES[lang]?.[d]||d]),faq:FAQ.map(a=>a.map(x=>LOCALES[lang]?.[x]||x))})
 const body=row[3].map(x=>LOCALES[lang]?.[x]||x)
 return cached(body,240)
 }
 if(path==='/titles.json')return file(TITLES,'application/json; charset=utf-8',600)
 if(path===MANIFEST.titles.url)return file(TITLES,'application/json; charset=utf-8',604800)
 if(path===MANIFEST.shards[0].url)return file(NEWIMAGES,'application/octet-stream',604800)
 if(path==='/index.json')return cached(MANIFEST,180)
 if(path.startsWith('/assets/visual-index/')){
 const part=[MANIFEST.titles,...MANIFEST.shards].find(v=>v.url===path)
 if(!part)return new Response('',{status:404})
 for(const repo of ['cssbuychina-net','joyagoochina-org/public']){
 try{
 let r=await fetch('https://raw.githubusercontent.com/hehaize88-code/hehaize/main/'+repo+path,{cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':86400,'400-599':0}},signal:AbortSignal.timeout(12000)})
 if(!r.ok)continue
 let bytes=await r.arrayBuffer(),d=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('')
 if([part.sha256,part.jsonSha256].includes(d))return file(bytes,'application/octet-stream',604800)
 }catch{}
 }
 return new Response('',{status:503})
 }
 if(path==='/api'||path==='/options'){
 const detail=q.get('item'),cat=categories[+q.get('c')]||categories[0]
 if((path==='/options'&&!detail)||detail&&!/^\/[a-z0-9-]+\/\d+\.html$/.test(detail))return new Response('',{status:400})
 let url=new URL(detail||'/'+cat+'/',origin)
 if(!detail){
 if(+q.get('page')>1)url.searchParams.set('page',Math.min(9999,Math.floor(+q.get('page'))))
 if(q.get('q'))url.searchParams.set('q',q.get('q').trim().slice(0,100))
 }
 const r=await fetch(url,{cf:{cacheEverything:true,cacheTtl:180}})
 const h=await r.text()
 if(!r.ok||!h.includes(detail?'gallery-track':'results-summary'))return Response.json({error:r.status},{status:502})
 const d=parse(h,detail)
 if(!detail){
 if(lc!=='en')await prepareProductNames(d.items.map(x=>x.title),lc)
 for(let x of d.items)x.local=polished(x.title,lc,localProductName(x.title,lc,x.path),lang,x.path)
 return cached(d,120)
 }
 const original=d.id?pdOriginal('https://weidian.com/item.html?itemID='+d.id,d.id):null
 if(path==='/options'){
 const o=await readSellerOptions(original,d.id)
 const names=o.groups.flatMap(g=>[g.name,...g.values.map(v=>v.name)])
 await prepareProductNames(names.slice(0,110),lc)
 o.groups.forEach(g=>{g.local=localProductOption(g.name,lc);g.values.forEach(v=>v.local=polished(v.name,lc,localProductOption(v.name,lc),lang))})
 return cached(o,o.groups.length?100:15)
 }
 const m=pdMedia(h,{imgs:d.photos,id:d.id,original:original?.href})
 await prepareProductNames([d.title],lc)
 return cached({...d,...m,photos:m.gallery,local:polished(d.title,lc,localProductName(d.title,lc,detail),lang,detail),agents:d.id?pdAgents(h,d.id):[],original:original?.href})
 }
}
