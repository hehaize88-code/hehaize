import assert from 'node:assert/strict'
import site from './dist/server/index.js'
import fs from 'node:fs'
const url='https://fansbuysheethub.store',get=p=>site.fetch(new Request(p.startsWith('http')?p:url+p))
const sm=await get('/sitemap.xml')
assert(sm.headers.get('content-type').startsWith('application/xml'))
const xml=await sm.text(),links=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const items=JSON.parse(fs.readFileSync('paths.json'))
assert.equal(links.length,items.length+24*16)
assert.equal(new Set(links).size,links.length)
assert(links.every(l=>l.startsWith(url+'/')&&l!==url+'/en/'))
assert((await (await get('/robots.txt')).text()).includes('Sitemap: '+url+'/sitemap.xml'))
for(let p of ['http://www.fansbuysheethub.store/en/','https://www.fansbuysheethub.store/','http://fansbuysheethub.store/','/en/'])assert.equal((await get(p)).headers.get('location'),url+'/')
for(let p of ['/en/guide/','/zh/articles/first-order/','/en/image-search/']){
 let r=await get(p);assert.equal(r.status,200);let h=await r.text();assert(h.includes('rel="canonical" href="'+url+p+'"'));assert(!h.includes('noindex'));assert.equal(h.match(/hreflang=/g).length,25)
}
console.log(links.length,'unique URLs')
