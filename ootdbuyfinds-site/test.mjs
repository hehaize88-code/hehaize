import app from './worker.js'
import assert from 'node:assert/strict'
const base='https://ootdbuyfinds.site'
const run=path=>app.fetch(new Request(path.startsWith('http')?path:base+path))
const map=await run('/sitemap.xml'),xml=await map.text()
assert.match(map.headers.get('Content-Type'),/application\/xml/)
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1])
assert.equal(urls.length,new Set(urls).size)
assert(urls.every(a=>a.startsWith(base+'/')&&!a.includes('#')))
assert.equal(urls.filter(x=>x.includes('/product/')).length,6364)
for(let url of urls.filter(x=>!x.includes('/product/'))){
 let r=await run(url),h=await r.text()
 assert.equal(r.status,200,url)
 assert(h.includes('rel="canonical" href="'+url+'"'),url)
 assert(!h.includes('noindex'),url)
 assert(h.includes('G-')||!process.env.REQUIRE_GA)
}
assert.equal((await run('/not-found/')).status,404)
assert.equal((await run('/product/shoes/999999999/')).status,404)
assert.equal((await run('http://www.ootdbuyfinds.site/sitemap.xml')).headers.get('location'),base+'/sitemap.xml')
assert.equal((await run('https://www.ootdbuyfinds.site/')).status,308)
assert((await (await run('/robots.txt')).text()).includes('Sitemap: '+base+'/sitemap.xml'))
console.log('Sitemap',urls.length, 'unique URLs')
