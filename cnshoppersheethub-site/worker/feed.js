// Consume the repository's hourly cnbuycha publication. Keep the bundled release
// for cold starts during outages. Only use content-addressed assets.
const feedBase='https://raw.githubusercontent.com/hehaize88-code/hehaize/main/'
const feedMirror='https://cdn.jsdelivr.net/gh/hehaize88-code/hehaize@main/'
const primaryDir='ootdbuyfinds-site/published'
const sharedDir='oopbuysheethub-store/published'
const oldPrefixes=new Set(['6f85bbc4bb5767d3','f617436f246a1d34','aaab99b435cb57e7','44562e6e3a8e8218','877b934692c5afdf','f5a7a33b9ed3405b','a0afca42b97f319d','10980218c20e4d57'])
const assetPattern=/^\/assets\/visual-index\/([a-f0-9]{16})\/(?:titles\.json|\d{1,4}\.bin)$/
async function feedRead(url,ttl){
 const r=await fetch(url,{signal:AbortSignal.timeout(8500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':ttl,'400-599':0}}})
 if(!r.ok||/html/i.test(r.headers.get('content-type')||''))throw Error('Catalog unavailable')
 return r
}
async function indexAsset(path){
 const key=assetPattern.exec(path)?.[1]
 if(!key)throw Error('Invalid asset')
 const dirs=key==='7996f0e6fed508e9'?['cssbuychina-net']:oldPrefixes.has(key)?[sharedDir,primaryDir]:[primaryDir,sharedDir]
 for(const root of [feedBase,feedMirror])for(const dir of dirs)try{return await feedRead(root+dir+path,604800)}catch{}
 throw Error('Missing asset')
}
let feedCache
async function catalogRelease(){
 const now=Date.now()
 if(feedCache?.until>now)return feedCache
 const prior=feedCache||{manifest:manifestData,paths:catalogPaths}
 try{
 const data=await (await feedRead(feedBase+primaryDir+'/catalog-image-index.json',90)).json()
 const {unavailable,alternatives,...m}=data
 if(m.source!==ORIGIN||m.version!==3||m.descriptorAlgorithm!==manifestData.descriptorAlgorithm||
 !Number.isFinite(Date.parse(m.updatedAt))||Date.parse(m.updatedAt)<Date.parse(prior.manifest.updatedAt)||
 !m.includesStyles||!Number.isSafeInteger(m.catalogCount)||m.indexedProductCount!==m.catalogCount||m.catalogCount<prior.manifest.catalogCount*.9||
 !m.shards?.length||new Set(m.shards.map(s=>s.url)).size!==m.shards.length||
 m.shards.reduce((n,x)=>n+x.count,0)!==m.indexedImageCount||m.indexedImageCount!==m.galleryImageCount+m.sellerImageCount+m.styleImageCount||
 ![m.titles,...m.shards].every(x=>assetPattern.test(x.url)&&/^[a-f0-9]{64}$/.test(x.sha256)))throw Error('Incomplete release')
 if(m.titles.sha256===prior.manifest.titles.sha256&&m.catalogCount===prior.paths.length)
   return feedCache={...prior,manifest:m,until:now+90000}
 const bytes=await (await indexAsset(m.titles.url)).arrayBuffer()
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
 if(hash!==m.titles.sha256)throw Error('Invalid title file')
 const titles=JSON.parse(new TextDecoder().decode(bytes)),paths=Object.keys(titles)
 if(paths.length!==m.catalogCount||!paths.every(p=>productPath.test(p)&&typeof titles[p]==='string'&&titles[p]))throw Error('Incomplete paths')
 return feedCache={manifest:m,titles,paths,until:now+90000}
 }catch{return feedCache={...prior,until:now+20000}}
}
