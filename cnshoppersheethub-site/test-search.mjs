import assert from 'node:assert/strict'
import worker from './dist/server/dashboard.mjs'
const domain='https://cnshoppersheethub.site'
const get=async path=>{let r=await worker.fetch(new Request(domain+path));assert.equal(r.status,200,path);return r.text()}
globalThis.fetch=async url=>String(url).startsWith('https://cnbuycha.com/')?new Response('<div class="results-summary">1</div><article class="product-card"><a href="/shoes/3475.html"><img src="https://si.geilicdn.com/example.jpg"><h3>Jordan 4</h3></a><div class="product-price">$10</div></article>'):new Response('',{status:503})
for(const lang of 'en de fr es it nl pt pl ro sv zh da fi el cs hu bg sk hr ja ko vi th id'.split(' ')){
 const html=await get('/'+lang+'/')
 assert.ok(html.includes('data-field-notes')&&html.includes('class="order-links"')&&html.includes('https://si.geilicdn.com/example.jpg')&&html.includes('G-7QJCXTYQRD'))
 let panel=html.split('<dialog id="finder"')[1].split('</script>')[0]
 assert.ok(!/undefined|cssbuy/i.test(panel),lang)
 assert.equal(panel.split('class="finder-cats">')[1].split('</div>')[0].match(/<a /g).length,8)
 new Function(panel.split('<script>')[1])
 for(const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g))JSON.parse(m[1])
}
const src=await get('/_visual/search.mjs?v=1231')
assert.equal(typeof (await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))).launchVisualSearch,'function')
for(const path of ['/en/spreadsheet/?q=Jordan%204','/zh/categories/','/en/image-search/','/en/articles/first-order/'])assert.ok((await get(path)).includes('id="finder"'))
assert.equal((await get('/sitemap-field-notes.xml')).match(/<loc>/g).length,10)
console.log('24 languages, image module, search, guides and field notes passed')
