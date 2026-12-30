import app from './dist/server/index.js'
import assert from 'node:assert/strict'
const base='https://lolobuysheethub.store'
const get=path=>app.fetch(new Request(base+path))
const originalFetch=globalThis.fetch
globalThis.fetch=async()=>new Response('',{status:503})
const r=await get('/sitemap.xml'),xml=await r.text()
assert.match(r.headers.get('Content-Type'),/^application\/xml/)
const urls=Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1])
assert.equal(urls.length,new Set(urls).size)
assert.equal(urls.filter(u=>u.includes('/product/')).length,7061)
globalThis.fetch=originalFetch
for(const url of urls){
 assert(url.startsWith(base+'/'))
 const p=new URL(url).pathname
 if(p.includes('/product/')||p.endsWith('/spreadsheet/')||p.length===4)continue
 const res=await get(p);assert.equal(res.status,200,p)
 const h=await res.text()
 assert(h.includes('rel="canonical" href="'+url+'"'),url)
 assert(!h.includes('noindex'),url)
}
assert.equal((await get('/en/invalid/')).status,404)
assert((await (await get('/robots.txt')).text()).includes(base+'/sitemap.xml'))
for(const u of ['http://lolobuysheethub.store','https://www.lolobuysheethub.store']){
 const res=await app.fetch(new Request(u+'/en/?q=test'))
 assert.equal(res.status,308);assert.equal(res.headers.get('Location'),base+'/en/?q=test')
}
console.log('Sitemap URLs:',urls.length)
for(const url of urls.filter(u=>u.endsWith('/image-search/'))){
 const html=await (await app.fetch(new Request(url))).text()
 assert.equal(html.split('id="visual-file"').length,2,url)
 assert.equal(html.split('id="finder"').length,2,url)
 assert(!html.includes('>undefined<'),url)
 const script=html.match(/<script>(\(function finderClient[\s\S]*?)<\/script>/)
 assert(script,url)
 new Function(script[1])
}
console.log('Localized search panels OK')
// The public index may be newer than the bundled outage fallback.
const paths=urls.filter(u=>u.includes('/product/')).map(u=>u.split('/en/product')[1])
paths.push('/shoes/999999999.html')
try {
 globalThis.fetch=async url=>Response.json(url.endsWith('index.json')
   ?{version:3,source:'https://cnbuycha.com',titles:{url:'/assets/visual-index/0000000000000000/titles.json'},indexedProductCount:paths.length}
   :Object.fromEntries(paths.map(path=>[path,'test'])))
 const synced=await (await get('/sitemap.xml')).text()
 assert(synced.includes('/en/product/shoes/999999999.html'))
}finally{globalThis.fetch=originalFetch}
// CDN links supplied by the catalogue must survive both list rendering and visual search.
const cdns=['qcfinder.eu','qc-checker.com','r2.qcitems.com','si.geilicdn.com','cnbuycha.com']
try{
 globalThis.fetch=async()=>new Response(cdns.map((host,i)=>'<article class="product-card"><a href="/shoes/'+(i+1)+'.html"><img src="https://'+host+'/p/1.webp"><h3>Shoes</h3><span class="product-price">12</span></a></article>').join(''))
 const home=await (await get('/en/')).text()
 const code=await (await get('/_visual/search.mjs')).text()
 for(const host of cdns){
   assert(home.includes('src="https://'+host+'/p/1.webp"'),host)
   assert(code.includes(host.replace(/^si\./,'')),host)
 }
 assert(!home.includes('src=""'))
}finally{globalThis.fetch=originalFetch}
