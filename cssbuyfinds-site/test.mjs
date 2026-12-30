import assert from 'node:assert/strict'
import app from './dist/server/index.js'
import {langs} from './locales.mjs'
const articles=[...'abc'].flatMap(c=>JSON.parse(readFileSync('editorial-'+c+'.json','utf8')))
import {readFileSync} from 'node:fs'
const faq=JSON.parse(readFileSync('faq-data.json','utf8'))
assert.equal(Object.keys(langs).length,24)
assert(faq.length>20)
assert.equal(articles.length,10)
const page=async path=>{const r=await app.fetch(new Request('https://preview.local/'+path),{});assert.equal(r.status,200,path);return r.text()}
global.fetch=async u=>{
 const url=new URL(u)
 if(url.hostname!=='cnbuycha.com')return new Response('',{status:503})
 if(url.pathname==='/shoes/3475.html')return new Response('<h1>Timberland x Louis Vuitton</h1><div class="product-id">ID: 7880141682</div><meta itemprop="price" content="66.67"><img itemprop="image" src="/images/item.jpg"><a href="https://weidian.com/item.html?itemID=7880141682"></a>')
 const offset=(Number(url.searchParams.get('page')||1)-1)*60
 return new Response('<div class="results-summary">6,364 products</div>'+Array.from({length:Math.min(60,6364-offset)},(_,i)=>'<article class="product-card"><a href="/shoes/'+(offset+i+1)+'.html"><img src="/item.png"><h3>Test</h3><div class="product-price">1</div></a></article>').join(''))
}
for(const lang of Object.keys(langs)){
 const html=await page(lang+'/product/shoes/3475.html')
 assert(html.includes('type=micro&amp;id=7880141682'))
 assert(!html.includes('undefined'))
}
for(const size of [12,20,60]){
 const seen=new Set()
 for(let p=1;p<=Math.ceil(6364/size);p++){
 const html=await page('en/spreadsheet/?size='+size+'&page='+p)
 for(const [,i] of html.matchAll(/class="card" href="[^"]*?shoes\/(\d+).html/g))seen.add(i)
 }
 assert.equal(seen.size,6364)
}
for(const a of articles){
 const body=await page('en/articles/'+a.slug+'/')
 assert(body.includes('application/ld+json'))
 assert(a.sections.flatMap(x=>x.paragraphs).join(' ').split(/\s+/).length>=900)
}
console.log('24 locales, 957 pagination cases, 10 articles, '+faq.length+' FAQ')
const xml=await page('sitemap.xml')
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(urls).size,6724)
assert.equal(urls.length,6724)
assert(urls.every(u=>u.startsWith('https://cssbuyfinds.site/')))
assert(urls.includes('https://cssbuyfinds.site/en/product/shoes/3475.html'))
for(const p of ['http://cssbuyfinds.site/','https://www.cssbuyfinds.site/en/'])assert.equal((await app.fetch(new Request(p))).status,308)
const mobile=async path=>(await app.fetch(new Request('https://cssbuyfinds.site/en/'+path,{headers:{'user-agent':'iPhone Mobile'}}),{})).text()
for(const [path,count] of [['spreadsheet/',20],['spreadsheet/?page=319',4]]){
 const html=await mobile(path)
 assert.match(html,/max="319"/)
 assert.equal([...html.matchAll(/class="card" href=/g)].length,count)
 assert(html.includes('G-YY8Q4KG3DZ'))
}
assert.match(await page('en/spreadsheet/'),/max="107"/)
assert.match(await mobile('spreadsheet/?size=60&page=4'),/set\("page","10"\)/)
for(const p of ['','saved/','faq/','image-search/','product/shoes/3475.html','spreadsheet/','articles/']){
 const html=await mobile(p)
 for(const [,s] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(s)
}
for(const lang of Object.keys(langs)){
 const html=await page(lang+'/saved/')
 const finder=html.split('<dialog id="finder"')[1]?.split('</dialog>')[0]
 assert(finder&&!finder.includes('undefined'),lang)
 assert.equal((finder.match(/class="finder-cats"[^>]*>(.*?)<\/div>/)?.[1].match(/<a href=/g)||[]).length,8)
 for(const [,s] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(s)
}
const homepage=await mobile('')
assert(homepage.indexOf('data-field-notes="home"')>homepage.indexOf('class="portal-hero"'))
assert(homepage.includes('CSSBuy Finds | Spreadsheet, QC Photos &amp; Image Search'))
const l=JSON.parse(homepage.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
assert.equal(l['@graph'][1].itemListElement.length,11)
assert((await page('_visual/search.mjs?v=41')).includes('export function launchVisualSearch'))
global.fetch=async u=>new Response('<h1>Hoodie</h1><div class="product-id">ID: 7947318262</div><div class="gallery-track"><img itemprop="image" src="https://qcfinder.eu/p/7550168642.webp"><img itemprop="image" src="https://qcfinder.eu/qc/7550168642_1.webp"><img itemprop="image" src="https://other.invalid/p/7550168642.webp"></div>')
const hoodie=await mobile('product/hoodies-sweaters/7086.html')
assert(hoodie.includes('https://qcfinder.eu/p/7550168642.webp'))
assert(hoodie.includes('QC photos <small>1</small>'))
assert(!hoodie.includes('other.invalid'))
console.log('Finder, catalog images, QC and editorial tests passed')
