import app from './dist/server/index.js'
import {langs} from './locales.mjs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import fs from 'node:fs'
let pages=new Set(),up=[]
const host='https://itaobuyfinds.site'
global.fetch=async raw=>{
let url=new URL(raw)
if(url.hostname!=='cnbuycha.com')return new Response('',{status:404})
if(url.pathname.endsWith('html'))return new Response('<h1>knitted sweater</h1><div class="product-id">ID: 7755101935</div><img src="/a.jpg" itemprop="image"><a href="https://weidian.com/item.html?itemID=7755101935">wd</a><a class="platform-option" href="https://www.cssbuy.com/shop/goodsDetail?type=micro&id=7755101935">agent</a>')
const start=60*(Number(url.searchParams.get('page')||1)-1)
return new Response('<div class="results-summary">6,364</div>'+Array.from({length:Math.min(60,6364-start)},(_,i)=>'<article class="product-card"><a href="/shoes/'+(start+i)+'.html"><h3>shoes</h3><img src="/a.jpg"></a><div class="product-price">12.34</div></article>').join(''))
}
async function get(path){
let res=await app.fetch(new Request(host+path),{}),s=await res.text()
assert.equal(res.status,200,path)
for(let [,script] of s.matchAll(/<script>(.*?)<\/script>/gs))new vm.Script(script)
assert(!s.includes('undefined</'))
return s
}
await get('/_visual/search.mjs'); await get('/currency.js');await get('/exchange-rates.json');await get('/favicon.ico');
for(let lang of Object.keys(langs)){
for(let path of ['','product/shoes/2.html','image-search/','articles/','faq/']){
let html=await get('/'+lang+'/'+path)
if(path.includes('product'))assert(html.includes('www.itaobuy.com/product-detail?url=')&&html.includes('www.cssbuy.com/shop/'))
}}
for(let size of [60,12]){
pages.clear()
for(let i=1;i<=Math.ceil(6364/size);i++){
const s=await get('/en/spreadsheet/?size='+size+'&page='+i)
for(let [,j] of s.matchAll(/class="card" href="\/en\/product\/shoes\/(\d+)\.html"/g))pages.add(j)
}
assert.equal(pages.size,6364);console.log(size,pages.size)
}
for(const row of JSON.parse(fs.readFileSync('editorial-a.json')))await get('/en/articles/'+row.slug+'/')
console.log('OK')
const map=await app.fetch(new Request(host+'/sitemap.xml'),{})
assert.match(map.headers.get('content-type'),/^application\/xml/)
const addresses=[...(await map.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(addresses).size,6724)
for(let x of addresses)assert(x.startsWith(host+'/'))
for(let path of ['/en/','/zh/faq/','/en/product/pants-shorts/6389.html','/en/spreadsheet/']){
const res=await app.fetch(new Request(host+path),{})
assert.match(res.headers.get('x-robots-tag'),/^index,/)
assert((await res.text()).includes('rel="canonical" href="'+host+path+'"'))
}
assert.equal((await app.fetch(new Request('http://www.itaobuyfinds.site/sitemap.xml'),{})).status,308)
console.log('XML, canonical and redirects OK')
