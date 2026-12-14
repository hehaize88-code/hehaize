import assert from 'node:assert/strict'
import worker from './dist/server/index.js'
const site='https://eastmallbuysheet.store'
const hit=async p=>worker.fetch(new Request(site+p))
for(const url of ['http://www.eastmallbuysheet.store/','http://eastmallbuysheet.store/','https://www.eastmallbuysheet.store/']){const r=await worker.fetch(new Request(url));assert.equal(r.status,308);assert.equal(r.headers.get('location'),site+'/en/')}
assert.match(await(await hit('/robots.txt')).text(),/Allow: \/\nSitemap:/)
const parse=async path=>{const r=await hit(path);assert.match(r.headers.get('Content-Type'),/xml/);const list=[...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);assert.equal(new Set(list).size,list.length);return list}
const pages=await parse('/sitemap.xml')
assert.equal(pages.length,24)
let total=0
for(const page of pages){
 const urls=await parse(new URL(page).pathname);assert.equal(urls.length,6394);assert.equal(urls.filter(s=>s.includes('/product/')).length,6364);total+=urls.length
 const article=urls.find(s=>s.includes('/articles/'))
 const r=await hit(new URL(article).pathname),s=await r.text();assert.equal(r.status,200);assert(!s.includes('noindex'));assert(s.includes('rel="canonical" href="'+article+'"'));assert.equal(s.match(/rel="alternate"/g).length,25)
}
console.log(pages.length,total)
