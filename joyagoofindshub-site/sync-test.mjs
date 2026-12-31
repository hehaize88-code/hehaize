import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import site from './dist/index.js'
const sha=b=>createHash('sha256').update(b).digest('hex')
const m=JSON.parse(read('baseline.json')),files=new Map()
const get=path=>site.fetch(new Request('https://joyagoofindshub.site/'+path),{})
const raw=read('worker.js','utf8')
const pack=new Function(raw.slice(raw.indexOf('function packUpdate('),raw.indexOf('function scan('))+';return packUpdate')()
const rows=m.shards.flatMap((_,i)=>JSON.parse(gunzipSync(read('search-data/'+i+'.bin'))))
const chunks=Array.from({length:16},(_,i)=>gunzipSync(read('public/visual/'+i+'.bin')))
const paths=m.shards.map((_,i)=>i+'.bin').sort().flatMap(n=>JSON.parse(gunzipSync(read('search-data/'+n))).map(row=>row[0]))
const byPath=new Map(paths.map((p,i)=>[p,i]))
const calculated=pack(rows.sort((a,b)=>byPath.get(a[0])-byPath.get(b[0])),byPath)
assert.deepEqual(Buffer.from(calculated.b),Buffer.concat(chunks.map(b=>b.subarray(4,4+b.readUInt32LE()))))
assert.deepEqual(calculated.urls,chunks.flatMap(b=>JSON.parse(b.subarray(4+b.readUInt32LE()))))
function register(bytes,name,count){
 const sha256=sha(bytes),url='/assets/visual-index/'+sha256.slice(0,16)+'/'+name
 files.set(url,bytes)
 return {url,sha256,count}
}
const fresh='/shoes/99999999.html'
const sample=rows[0][1][0],added=gzipSync(JSON.stringify([[fresh,[sample]]]))
m.shards.push(register(added,'0.bin',1))
const changed=JSON.parse(gunzipSync(read('search-data/0.bin')))
changed[0][1].push(sample)
m.shards[0]=register(gzipSync(JSON.stringify(changed)),'0.bin',m.shards[0].count+1)
m.titles=register(Buffer.from(JSON.stringify(Object.fromEntries([...paths,fresh].map(p=>[p,'test'])))),'titles.json')
m.catalogCount++;m.indexedProductCount++;m.indexedImageCount+=2;m.galleryImageCount+=2
globalThis.fetch=async url=>url.endsWith('catalog-image-index.json')?Response.json(m):new Response(files.get(url.slice(url.indexOf('/assets/'))))
const live=await (await get('image-release')).json()
assert.equal(live.products,paths.length+1)
assert.equal(live.extra.length,2)
assert.equal(live.skip.length,1)
assert.equal(live.paths.at(-1),fresh)
assert((await (await get('sitemap.xml')).text()).includes(encodeURIComponent(fresh)))
for(const x of live.extra)assert.equal(sha(Buffer.from(await (await get('image-update/'+x.sha256)).arrayBuffer())),x.sha256)
console.log('Image encoding, addition, replacement, sitemap and digest OK')
const old=await get(fresh.slice(1))
assert.equal(old.status,308)
assert.equal(old.headers.get('location'),'https://joyagoofindshub.site/?lang=en&item='+encodeURIComponent(fresh))
assert.equal((await get('shoes/999999999999.html')).status,404)
