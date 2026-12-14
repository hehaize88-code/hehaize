import worker from './dist/server/index.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const host='https://cnshoppersheethub.site'
const get=p=>worker.fetch(new Request(p.startsWith('http')?p:host+p))
const res=await get('/sitemap.xml'),xml=await res.text()
assert.match(res.headers.get('content-type'),/^application\/xml/)
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(urls).size,urls.length)
assert(urls.every(u=>u.startsWith(host+'/')&&!u.includes('workers.dev')))
const ids=JSON.parse(fs.readFileSync('worker/index.json'))
assert.equal(urls.filter(x=>x.includes('/product/')).length,ids.indexedProductCount)
assert(urls.includes(host+'/en/product/shoes/3475.html'))
assert.equal(urls.length,ids.indexedProductCount+24*27)
assert((await (await get('/robots.txt')).text()).includes('Sitemap: '+host+'/sitemap.xml'))
for(const path of ['http://cnshoppersheethub.site/en/','https://www.cnshoppersheethub.site/en/','https://www.cnshoppersheethub.site/','/']){
const r=await get(path);assert.equal(r.status,308);assert.equal(r.headers.get('Location'),host+'/en/')
}
for(const path of ['/en/faq/','/en/articles/','/en/articles/shipping-calculator/','/en/image-search/']){
const r=await get(path),h=await r.text()
assert.equal(r.status,200);assert(!h.includes('noindex'));assert(h.includes('rel="canonical" href="'+host+path+'"'));assert.equal(h.split("<\/head>")[0].match(/hreflang=/g).length,25)
}
assert.equal((await get('/en/faq/x')).status,404)
console.log('OK',urls.length,xml.length)
