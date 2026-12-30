import fallback from '../published/catalog-image-index.json' with {type:'json'}
import paths from './paths.json' with {type:'json'}
import {cats} from '../dictionary.js'
const remote='https://raw.githubusercontent.com/hehaize88-code/hehaize/main/kakobuyfinds-store/published'
const alt='https://cdn.jsdelivr.net/gh/hehaize88-code/hehaize@main/kakobuyfinds-store/published'
const asset=/^\/assets\/visual-index\/[a-f0-9]{16}\/(?:titles\.json|\d+\.bin)$/
let latest,until=0,cache
export async function manifest(){
 if(latest&&Date.now()<until)return latest
 try{
 const r=await fetch(remote+'/catalog-image-index.json',{cf:{cacheEverything:true,cacheTtl:180},signal:AbortSignal.timeout(5000)})
 if(!r.ok)throw Error()
 const m=await r.json()
 if(m.version!==3||m.source!==fallback.source||m.catalogCount!==m.indexedProductCount||!m.catalogCount||!m.shards.length||m.shards.reduce((a,s)=>a+s.count,0)!==m.indexedImageCount||![...m.shards,m.titles].every(s=>asset.test(s.url)&&/^[a-f0-9]{64}$/.test(s.sha256)))throw Error()
 latest=m;until=Date.now()+120000;return m
 }catch{return latest||fallback}
}
export async function shard(path){
 if(!asset.test(path))return new Response('Not found',{status:404})
 for(const base of [remote,alt])try{
 const r=await fetch(base+path,{cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':2592000,'400-599':0}},signal:AbortSignal.timeout(12000)})
 if(!r.ok)continue
 const bytes=new Uint8Array(await r.arrayBuffer())
 if(path.endsWith('.bin')?bytes[0]!==31||bytes[1]!==139:bytes[0]!==123)continue
 return new Response(bytes,{headers:{'Content-Type':path.endsWith('.bin')?'application/octet-stream':'application/json','Cache-Control':'public,max-age=2592000,immutable'}})
 }catch{}
 return new Response('Retry',{status:503,headers:{'Retry-After':'20'}})
}
export async function catalogPaths(){
 const m=await manifest()
 if(cache?.id===m.titles.sha256)return cache.rows
 if(m.titles.sha256===fallback.titles.sha256)return paths
 try{
 const titles=await (await shard(m.titles.url)).json(),rows=Object.keys(titles)
 if(rows.length!==m.catalogCount||!rows.every(p=>/^\/[a-z-]+\/\d+\.html$/.test(p)&&cats.includes(p.split('/')[1])))throw Error()
 cache={id:m.titles.sha256,rows};return rows
 }catch{return cache?.rows||paths}
}
export function allowedPhoto(s){
 try {
 const u=new URL(s)
 return u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&(
 (u.hostname==='cnbuycha.com'&&/^\/(media\/products|uploads\/allimg)\//.test(u.pathname))||
 (u.hostname==='qcfinder.eu'&&/^\/(p|qc|v)\/[\w.-]+$/.test(u.pathname))||
 (u.hostname==='r2.qcitems.com'&&/\.(jpg|jpeg|png|webp|avif)$/i.test(u.pathname))||
 /^(si|img|images|pic)\.geilicdn\.com$/.test(u.hostname))
 }catch{return false}
}
