// node check-visual.mjs [https://itaobuyfinds.site]
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
const url=(process.argv[2]||'https://itaobuyfinds.site')+'/_visual'
const get=async path=>{
 const r=await fetch(url+path)
 assert(r.ok,path)
 return r
}
const manifest=await (await get('/catalog-image-index.json')).json()
assert.equal(manifest.source,'https://cnbuycha.com')
assert.equal(manifest.catalogCount,manifest.indexedProductCount)
const code=JSON.parse((await (await import('node:fs/promises')).readFile(new URL('visual.mjs',import.meta.url),'utf8')).split('const visualLibrary = ')[1].split(';\n')[0])
const {compactSearch}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
const cache=new Map()
const cached=async path=>{
 if(!cache.has(path))cache.set(path,Buffer.from(await (await get(path)).arrayBuffer()))
 return new Response(cache.get(path))
}
const samples=new Map()
for(const part of manifest.shards){
 await cached(part.url)
 const raw=cache.get(part.url)
 for(const [path,images] of JSON.parse(raw[0]===31?gunzipSync(raw):raw)){
   for(const [i,[src,hash,color,kind]] of images.entries()){
     if(kind==='gallery')continue
     const label=kind==='style'?'style':src.includes('/qc/')?'qc':i?'detail':'cover'
     if(!samples.has(label))samples.set(label,{path,hash,color})
   }
 }
}
assert.equal(samples.size,4)
for(const [label,{path,hash,color}] of samples){
 const bits=hash.slice(-16).split('').map(x=>parseInt(x,16).toString(2).padStart(4,'0')).join('')
 const rgb=[...Buffer.from(color,'base64')]
 const r=await compactSearch(manifest,{hash:bits,cells:rgb.map(x=>x*8),resize:{hash:bits,color:rgb}},cached,()=>{},24)
 assert(r.items.some(row=>row.p.path===path && row.score===0),label)
 console.log(label,path,r.items[0].p.path,r.imageCount)
}
console.log(manifest.updatedAt,manifest.indexedProductCount,'pending',manifest.pendingImageCount)
