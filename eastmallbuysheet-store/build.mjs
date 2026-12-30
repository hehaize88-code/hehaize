import {build} from 'esbuild'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
const hash=b=>createHash('sha256').update(b).digest('hex')
const meta=JSON.parse(readFileSync('fingerprints/manifest.json'))
const read=f=>{
 const data=readFileSync('fingerprints/'+f.url.split('/').pop())
 if(hash(data)!==f.sha256)throw Error('Bad index '+f.url)
 return data
}
const seen=new Set(),titles=JSON.parse(read(meta.titles))
const extra=JSON.parse(readFileSync('extension.json'))
for(const part of extra.shards){
 if(!/^3[2-7]\.bin$/.test(part.file)) throw Error('Invalid additional shard')
 meta.shards.push({...part,url:'/assets/visual-index/'+part.sha256.slice(0,16)+'/'+part.file})
}
Object.assign(titles,extra.titles)
const state=JSON.parse(readFileSync('sync-data/index.json'))
Object.assign(titles,state.names)
const removed=new Set(state.removed)
for(const p of removed)delete titles[p]
const allPaths=Object.keys(titles)
if(allPaths.length!==state.count||!allPaths.every(p=>/^\/[a-z0-9-]+\/\d+\.html$/.test(p)))throw Error('Invalid source inventory')
meta.catalogCount=state.count
meta.updatedAt=state.updatedAt
meta.galleryImageCount=meta.styleImageCount=0
let count=0
const baseShards=meta.shards
meta.shards=[]
function emit(rows,name){
 if(!rows.length)return
 for(const [p,images] of rows){
  if(seen.has(p)||!titles[p]||!images.length)throw Error('Invalid index entry '+p)
  seen.add(p)
  for(const [url,hash,color,kind] of images){
   if(!/^https:\/\//.test(url)||!/^a?[0-9a-f]{16}$/.test(hash)||!/^([A-Za-z0-9+/]{64})$/.test(color))throw Error('Malformed descriptor '+p)
   if(kind==='style')meta.styleImageCount++
   else if(kind==='source')meta.galleryImageCount++
   else throw Error('Invalid source type')
  }
 }
 const raw=Buffer.from(JSON.stringify(rows)),z=gzipSync(raw)
 const f={count:rows.reduce((n,v)=>n+v[1].length,0),sha256:hash(z),jsonSha256:hash(raw)}
 count+=f.count
 f.url='/assets/visual-index/'+f.sha256.slice(0,16)+'/'+name
 const dest='dist/public/_visual'+f.url
 mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true})
 writeFileSync(dest,z)
 meta.shards.push(f)
}
for(const f of baseShards){
 const rows=JSON.parse(gunzipSync(read(f))).filter(([p])=>!removed.has(p))
 emit(rows.map(([p,v])=>[p,state.updates[p]||v.filter(x=>x[3]==='source'||x[3]==='style')]),f.url.split('/').pop())
}
const added=Object.entries(state.updates).filter(([p])=>!seen.has(p))
for(let i=0;i<added.length;i+=125)emit(added.slice(i,i+125),'new.bin')
const pending=Object.values(state.missing).flatMap(v=>Object.keys(v))
for(const p of allPaths)if(!seen.has(p)){
 if(!state.retry.includes(p))throw Error('Incomplete coverage '+p)
 delete titles[p]
}
if(count!==meta.galleryImageCount+meta.styleImageCount||seen.size!==Object.keys(titles).length)throw Error('Incomplete coverage')
meta.indexedCount=meta.indexedProductCount=seen.size
meta.indexedImageCount=count;meta.sellerImageCount=0
meta.failedImageCount=meta.pendingImageCount=pending.length
meta.failedDetailCount=state.retry.length
meta.discoveredImageCount=count+pending.length
meta.pendingProducts=new Set([...Object.keys(state.missing),...state.retry]).size
meta.pendingStyleImages=Object.values(state.missing).reduce((n,v)=>n+Object.values(v).filter(k=>k==='style').length,0)
meta.pendingSourceImages=pending.length-meta.pendingStyleImages
meta.refreshIntervalHours=1
mkdirSync('dist',{recursive:true})
writeFileSync('dist/unavailable.json',JSON.stringify([...new Set(pending)]))
const allTitles=Buffer.from(JSON.stringify(titles))
const key=hash(allTitles)
meta.titles={url:'/assets/visual-index/'+key.slice(0,16)+'/titles.json',sha256:key}
const path='dist/public/_visual'+meta.titles.url
mkdirSync(path.slice(0,path.lastIndexOf('/')),{recursive:true})
writeFileSync(path,allTitles)
writeFileSync('dist/search-titles.json',allTitles)
writeFileSync('dist/public/_visual/catalog-image-index.json',JSON.stringify(meta))
writeFileSync('dist/public/_headers','/_visual/assets/*\n  Cache-Control: public,max-age=604800,immutable\n/_visual/catalog-image-index.json\n  Cache-Control: no-cache, must-revalidate\n')
writeFileSync('dist/paths.json',JSON.stringify(allPaths))
await build({entryPoints:['field-entry.mjs'],bundle:true,charset:'utf8',format:'esm',platform:'browser',target:'es2022',loader:{'.css':'text','.txt':'text'},outfile:'dist/server/index.js'})
