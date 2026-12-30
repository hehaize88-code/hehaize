import worker from './dist/server/index.js'
import {allowedPhoto} from './src/catalog.js'
import {gunzipSync} from 'node:zlib'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=p=>fs.readFileSync('published'+p)
const m=JSON.parse(read('/catalog-image-index.json'))
const paths=new Set()
for(const meta of m.shards){
 const bytes=read(meta.url)
 for(const [path,rows] of JSON.parse(gunzipSync(bytes))){
  assert(!paths.has(path)&&rows.length)
  paths.add(path)
  for(const [src] of rows)assert(allowedPhoto(src),src)
 }
}
global.fetch=async()=>new Response('',{status:503})
const get=async p=>(await worker.fetch(new Request('https://kakobuyfinds.store'+p))).text()
const links=s=>Array.from(s.matchAll(/<loc>https:\/\/kakobuyfinds.store([^<]+)<\/loc>/g),x=>x[1])
const maps=links(await get('/sitemap.xml')),urls=[]
for(const p of maps){const data=await get(p);assert(data.includes('<urlset '));urls.push(...links(data))}
assert.equal(new Set(urls).size,urls.length)
const products=urls.filter(x=>x.startsWith('/en/product/')).map(x=>x.slice(11))
assert.deepEqual(new Set(products),paths)
console.log(maps.length,urls.length,products.length,m.indexedImageCount)

assert.deepEqual(new Set(links(await get('/sitemap-all.xml'))),new Set(urls))
