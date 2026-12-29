import site from './dist/server/index.js'
import assert from 'node:assert/strict'
globalThis.fetch=async()=>new Response('Not Found',{status:404})
const base='https://uidbuyspread.store'
const get=path=>site.fetch(new Request(base+path))
let r=await get('/sitemap.xml')
assert.match(r.headers.get('content-type'),/application\/xml/)
const urls=[...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(urls).size,6977)
for(const url of urls)assert(url.startsWith(base+'/'))
for(const page of urls.slice(0,16)){
 const res=await site.fetch(new Request(page)),html=await res.text()
 assert.equal(res.status,200)
 assert(!res.headers.has('x-robots-tag')&&!html.includes('noindex'))
 assert(html.includes('rel="canonical" href="'+page+'"'))
 assert(html.includes('google-site-verification')&&html.includes('msvalidate.01'))
 assert.deepEqual([...new Set(html.match(/G-[A-Z0-9]{10}/g))],['G-23LYEPKCQK'])
}
assert.equal((await get('/shoes/99999999.html')).status,404)
assert.equal((await site.fetch(new Request('http://www.uidbuyspread.store/faq'))).headers.get('Location'),base+'/faq')
assert((await (await get('/robots.txt')).text()).includes(base+'/sitemap.xml'))
console.log('Production checks OK',urls.length)
