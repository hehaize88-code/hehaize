import w from './dist/server/index.js'
import assert from 'node:assert/strict'
const base='https://uid-buy.store',get=p=>w.fetch(new Request(p.startsWith('http')?p:base+p))
for(const p of ['http://uid-buy.store','https://www.uid-buy.store']){let r=await get(p+'/guides?x=9');assert.equal(r.status,308);assert.equal(r.headers.get('location'),base+'/guides?x=9')}
let sm=await get('/sitemap.xml')
assert.match(sm.headers.get('content-type'),/application\/xml/)
const urls=Array.from((await sm.text()).matchAll(/<loc>([^<]+)<\/loc>/g),a=>a[1])
assert.equal(urls.length,6380)
assert.equal(new Set(urls).size,6380)
assert(urls.every(u=>u.startsWith(base+'/')))
for(let u of urls.slice(0,16)){let r=await get(u),h=await r.text();assert.equal(r.status,200);assert(!h.includes('noindex'));assert(h.includes('href="'+u+'"'));JSON.parse(h.split('application/ld+json">')[1].split('</script>')[0])}
assert.equal((await get('/guides/does-not-exist')).status,404)
assert.equal((await get('/fake')).status,404)
assert.equal((await get('/googledec2538cb510c9a8.html')).status,200)
console.log('Sitemap, metadata, ownership, status and redirects passed')
