import w from './dist/server/index.js'
import assert from 'node:assert/strict'
const base='https://uid-buy.store',get=p=>w.fetch(new Request(p.startsWith('http')?p:base+p))
for(const p of ['http://uid-buy.store','https://www.uid-buy.store']){let r=await get(p+'/guides?x=9');assert.equal(r.status,308);assert.equal(r.headers.get('location'),base+'/guides?x=9')}
let sm=await get('/sitemap.xml')
assert.match(sm.headers.get('content-type'),/application\/xml/)
const urls=Array.from((await sm.text()).matchAll(/<loc>([^<]+)<\/loc>/g),a=>a[1])
assert.equal(urls.length,6877)
assert.equal(new Set(urls).size,6877)
assert(urls.every(u=>u.startsWith(base+'/')))
for(let u of urls.slice(0,16)){let r=await get(u),h=await r.text();assert.equal(r.status,200);assert(!h.includes('noindex'));assert(h.includes('href="'+u+'"'));JSON.parse(h.split('application/ld+json">')[1].split('</script>')[0])}
assert.equal((await get('/guides/does-not-exist')).status,404)
assert.equal((await get('/fake')).status,404)
assert.equal((await get('/googledec2538cb510c9a8.html')).status,200)
console.log('Sitemap, metadata, ownership, status and redirects passed')
const release=(await import('./dist/worker.mjs')).default
const route=p=>release.fetch(new Request(base+p))
const html=await (await route('/')).text()
assert(html.includes('G-DV9903KCHG')&&html.includes('data-field-notes')&&html.includes('Corteiz Windbreaker'))
assert((await (await route('/sitemap-field-notes.xml')).text()).includes('<urlset'))
const manifest=await (await route('/index.json')).json()
assert.equal(manifest.indexedProductCount,6861)
assert.equal(Object.keys(await (await route(manifest.titles.url)).json()).length,6861)
const app=await (await route('/app.js')).text()
new Function(app)
assert(app.includes('installFinder()'))
console.log('Search, field notes, analytics and coverage passed')
