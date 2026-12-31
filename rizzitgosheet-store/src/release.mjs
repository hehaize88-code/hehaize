// The shared cnbuycha publisher runs hourly. Index files are immutable by digest.
// Never move to a partial release or use an item from another catalog.
import bundled from './index.json'
const repo='hehaize88-code/hehaize'
const folder='hipobuysheethub-site/published'
const roots=['https://raw.githubusercontent.com/'+repo+'/main/'+folder,
 'https://cdn.jsdelivr.net/gh/'+repo+'@main/'+folder]
const asset=/^\/assets\/visual-index\/([a-f0-9]{16})\/(titles\.json|\d{1,4}\.bin)$/
const cache=new Map()
let latest={manifest:bundled,until:0},loading
const digest=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('')
async function request(url,ttl){
 const r=await fetch(url,{signal:AbortSignal.timeout(10000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':ttl,'400-599':0}}})
 if(!r.ok||/html/i.test(r.headers.get('content-type')||''))throw Error('Image index unavailable')
 return r
}
export async function indexFile(path,expected){
 const parts=asset.exec(path)
 if(!parts)throw Error('Unknown index file')
 const locations=[...roots]
 if(parts[1]==='7996f0e6fed508e9')locations.push('https://raw.githubusercontent.com/'+repo+'/main/cssbuychina-net')
 for(const root of locations){
  try{
   const result=await request(root+path,604800)
   const bytes=await result.arrayBuffer()
   const sum=await digest(bytes)
   if(expected?sum!==expected.sha256&&sum!==expected.jsonSha256:!sum.startsWith(parts[1]))continue
   return bytes
  }catch{}
 }
 throw Error('Invalid index file')
}
function safe(m){
 if(m.source!=='https://cnbuycha.com'||m.version!==3||m.descriptorAlgorithm!==bundled.descriptorAlgorithm||
    !m.includesStyles||!Number.isSafeInteger(m.catalogCount)||m.catalogCount<bundled.catalogCount*.9||
    m.catalogCount!==m.indexedProductCount||!m.shards?.length||m.failedDetailCount||m.failedStylePageCount||
    m.galleryImageCount<m.catalogCount||!m.styleImageCount||
    m.shards.reduce((n,s)=>n+s.count,0)!==m.indexedImageCount||
    m.galleryImageCount+m.styleImageCount+m.sellerImageCount!==m.indexedImageCount||
    new Set(m.shards.map(f=>f.url)).size!==m.shards.length)return false
 return [m.titles,...m.shards].every(f=>asset.test(f.url)&&/^[a-f0-9]{64}$/.test(f.sha256)&&
   (f.url.includes('/7996f0e6fed508e9/')||f.url.includes('/'+f.sha256.slice(0,16)+'/')))
}
export async function names(m){
 const k=m.titles.sha256
 if(cache.has(k))return cache.get(k)
 const data=JSON.parse(new TextDecoder().decode(await indexFile(m.titles.url,m.titles)))
 if(Object.keys(data).length!==m.catalogCount||!Object.entries(data).every(([p,t])=>/^\/[a-z0-9-]+\/\d+\.html$/.test(p)&&typeof t==='string'&&t.trim()))throw Error('Invalid image titles')
 if(cache.size>=2)cache.delete(cache.keys().next().value)
 cache.set(k,data)
 return data
}
async function refresh(){
 try{
  const m=await (await request(roots[0]+'/catalog-image-index.json',90)).json()
  if(Date.parse(m.updatedAt)>Date.parse(latest.manifest.updatedAt)&&safe(m)){
   const [data,xml]=await Promise.all([names(m),request('https://cnbuycha.com/sitemap.xml',90).then(r=>r.text())])
   const live=new Set(Array.from(xml.matchAll(/<loc>https:\/\/(?:www\.)?cnbuycha\.com(\/[a-z0-9-]+\/\d+\.html)<\/loc>/gi),r=>r[1]))
   if(live.size!==m.catalogCount||!Object.keys(data).every(p=>live.has(p)))throw Error('Catalog still changing')
   const existing=new Set(latest.manifest.shards.map(f=>f.sha256))
   const changed=m.shards.filter(f=>!existing.has(f.sha256))
   for(let i=0;i<changed.length;i+=4)await Promise.all(changed.slice(i,i+4).map(f=>indexFile(f.url,f)))
   delete m.missingByPath
   delete m.alternatives
   delete m.unavailable
   latest.manifest=m
  }
  latest.until=Date.now()+90000
 }catch{latest.until=Date.now()+30000}
 return latest.manifest
}
export function release(){
 if(Date.now()<latest.until)return latest.manifest
 return loading??=refresh().finally(()=>{loading=null})
}
export async function serve(path){
 if(!asset.test(path))return new Response('',{status:404})
 const f=[latest.manifest.titles,...latest.manifest.shards,...bundled.shards,bundled.titles].find(s=>s.url===path)
 try{
  const bytes=await indexFile(path,f)
  return new Response(bytes,{headers:{'Content-Type':path.endsWith('.bin')?'application/octet-stream':'application/json','Cache-Control':'public,max-age=604800,immutable'}})
 }catch{return new Response('',{status:503,headers:{'Retry-After':'5','Cache-Control':'no-store'}})}
}
