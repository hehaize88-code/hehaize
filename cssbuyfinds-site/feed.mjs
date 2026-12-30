// Two scheduled publications of the same CNBuyCha catalog. Shard URLs are immutable.
import baseline from './visual-release.json'
const repo='https://raw.githubusercontent.com/hehaize88-code/hehaize/main/'
const feeds=['oopbuysheethub-store/published','ootdbuyfinds-site/published'].map(path=>repo+path)
const original=repo+'cssbuychina-net'
const assetPattern=/^\/assets\/visual-index\/[a-f0-9]{16}\/(?:titles\.json|\d{1,4}\.bin)$/
const validPath=/^\/[a-z0-9-]+\/\d+\.html$/
export const validAsset=path=>assetPattern.test(path)
async function read(url,ttl){
 const r=await fetch(url,{signal:AbortSignal.timeout(9000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':ttl,'400-599':0}}})
 if(!r.ok||/html/i.test(r.headers.get('content-type')||''))throw Error('Invalid feed response')
 return r
}
export async function asset(path){
 if(!validAsset(path))throw Error('Invalid asset path')
 const roots=path.includes('/7996f0e6fed508e9/')?[original,...feeds]:feeds
 for(const root of roots)try{return await read(root+path,604800)}catch{}
 throw Error('Asset unavailable')
}
export function validate(m){
 if(!m||!Number.isFinite(Date.parse(m.updatedAt))||m.source!=='https://cnbuycha.com'||m.version!==3||m.descriptorAlgorithm!=='compact-rgb-dhash'||m.catalogCount!==m.indexedProductCount||!Number.isSafeInteger(m.catalogCount)||m.catalogCount<baseline.catalogCount*.9||!m.includesStyles||!m.shards?.length||!m.titles?.url?.endsWith('/titles.json'))throw Error('Partial catalog')
 if(![m.titles,...m.shards].every(x=>validAsset(x.url)&&/^[a-f0-9]{64}$/.test(x.sha256))||new Set(m.shards.map(x=>x.url)).size!==m.shards.length||m.shards.reduce((n,s)=>n+s.count,0)!==m.indexedImageCount||m.indexedImageCount!==m.galleryImageCount+m.styleImageCount+m.sellerImageCount)throw Error('Incomplete manifest')
 const {unavailable,alternatives,...safe}=m
 return safe
}
let cached
async function resolve(){
 const found=await Promise.all(feeds.map(async root=>{
   try{return validate(await (await read(root+'/catalog-image-index.json',90)).json())}catch{return null}
 }))
 const candidates=[...found,cached?.manifest,baseline].filter(Boolean).sort((a,b)=>Date.parse(b.updatedAt)-Date.parse(a.updatedAt)||a.pendingImageCount-b.pendingImageCount)
 for(const manifest of candidates){
  try{
   let titles=cached?.manifest.titles.sha256===manifest.titles.sha256?cached.titles:null
   if(!titles){
    const bytes=await (await asset(manifest.titles.url)).arrayBuffer()
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('')
    if(hash!==manifest.titles.sha256)throw Error('Invalid titles')
    titles=JSON.parse(new TextDecoder().decode(bytes))
    const paths=Object.keys(titles)
    if(paths.length!==manifest.catalogCount||!paths.every(p=>validPath.test(p)&&typeof titles[p]==='string'&&titles[p]))throw Error('Invalid paths')
   }
   return {manifest,titles,expires:Date.now()+90000}
  }catch{}
 }
 return {manifest:baseline,titles:null,expires:Date.now()+20000}
}
export async function latest(){
 if(cached?.expires>Date.now())return cached
 const value=await resolve()
 if(cached?.titles&&Date.parse(cached.manifest.updatedAt)>Date.parse(value.manifest.updatedAt))return cached
 cached=value
 return value
}
