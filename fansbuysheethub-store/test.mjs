import assert from 'node:assert/strict'
import site from './dist/server/index.js'
import fs from 'node:fs'
const url='https://fansbuysheethub.store',get=p=>site.fetch(new Request(p.startsWith('http')?p:url+p))
const realFetch=globalThis.fetch
globalThis.fetch=async()=>new Response('',{status:503})
const sm=await get('/sitemap.xml')
assert.equal(sm.headers.get('x-catalog-version'),'bundled')
globalThis.fetch=realFetch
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
for (const l of 'en zh de fr es it nl pt pl ro sv da fi el cs hu bg sk hr ja ko vi th id'.split(' ')) {
 const html=await (await get('/'+l+'/image-search/')).text()
 const panel=html.split('<dialog id="finder"')[1]?.split('</dialog>')[0]
 assert(panel && !panel.includes('undefined'),l)
 assert.equal(panel.split('class="fCats">')[1].split('</div>')[0].match(/<a href/g).length,8)
 assert(html.includes('id="visual-file"')&&html.includes('id="panel-file"'))
 new Function(html.split('</dialog><script>')[1].split('</script>')[0])
}

// Confirm a newly published path is picked up without a Worker deployment.
const next='/shoes/999999999.html'
const body=JSON.stringify(Object.fromEntries([...items,next].map(k=>[k,k])))
const sha=Buffer.from(await crypto.subtle.digest('SHA-256',Buffer.from(body))).toString('hex')
const manifest={version:3,source:'https://cnbuycha.com',descriptorAlgorithm:'compact-rgb-dhash',
 catalogCount:items.length+1,indexedProductCount:items.length+1,indexedImageCount:items.length+1,
 titles:{url:'/assets/visual-index/'+sha.slice(0,16)+'/titles.json',sha256:sha},shards:[{count:items.length+1}]}
const now=Date.now
try {
 globalThis.fetch=async url=>url.endsWith('titles.json')?new Response(body):Response.json(manifest)
 const fresh=await get('/sitemap.xml')
 assert.equal(fresh.headers.get('x-catalog-version'),sha.slice(0,16))
 assert((await fresh.text()).includes('/en/product'+next))
 Date.now=()=>now()+360000
 globalThis.fetch=async()=>new Response('offline',{status:503})
 assert((await (await get('/sitemap.xml')).text()).includes('/en/product'+next))
} finally {globalThis.fetch=realFetch;Date.now=now}
