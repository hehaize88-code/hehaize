import w from './dist/server/index.js'
import assert from 'node:assert/strict'
const base='https://oopbuysheethub.store'
const get=path=>w.fetch(new Request(base+path))
const locs=s=>Array.from(s.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1])
const maps=locs(await (await get('/sitemap.xml')).text())
assert.equal(maps.length,24)
const urls=new Set()
const savedFetch=global.fetch;global.fetch=async()=>new Response('',{status:503})
for(const map of maps){
 const r=await get(new URL(map).pathname)
 assert.match(r.headers.get('content-type'),/^application\/xml/)
 const links=locs(await r.text())
 assert.equal(links.length,6978)
 for(const url of links){assert(url.startsWith(base+'/')&&!urls.has(url)&&!url.endsWith('/en/'));urls.add(url)}
}
for(const url of ['http://www.oopbuysheethub.store/zh/?page=2','http://oopbuysheethub.store/zh/?page=2','https://www.oopbuysheethub.store/zh/?page=2']){
 const r=await w.fetch(new Request(url));assert.equal(r.status,308);assert.equal(r.headers.get('location'),base+'/zh/?page=2')
}
assert.equal((await get('/bad/')).status,404)
assert.equal((await get('/en/')).status,308)
assert.equal((await get('/sitemap-xx.xml')).status,404)
global.fetch=savedFetch;console.log(maps.length,urls.size,'URLs OK')

const previousFetch=globalThis.fetch;
try {
 globalThis.fetch=async()=>new Response(new Uint8Array([1,2,3]),{headers:{'Content-Type':'application/octet-stream'}});
 const url='/_visual/assets/visual-index/0123456789abcdef/';
 assert.equal((await get(url+'0.bin')).status,200);
 assert.equal((await get(url+'titles.json')).status,200);
 assert.equal((await get(url+'bad.html')).status,404);
 assert.equal((await get('/en/assets/invalid/')).status,404);
} finally {globalThis.fetch=previousFetch}
console.log('Image index routes OK')
