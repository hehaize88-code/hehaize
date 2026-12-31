import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import app from './dist/server/index.js'
const json=f=>JSON.parse(fs.readFileSync(f))
const texts=json('translations.json'),posts=json('stories.json'),questions=json('faq.json')
const locales=['en',...Object.keys(texts)]
assert.equal(locales.length,24)
assert.equal(posts.length,10)
assert.equal(questions.length,26)
assert.equal(new Set(questions.map(x=>x[0])).size,questions.length)
assert.equal(new Set(posts.map(x=>x.slug)).size,posts.length)
for(const x of posts)assert(x.body.join(' ').split(/\s+/).length>=900)
const expected=questions.length*2+posts.length*2+posts.flatMap(x=>x.body).length
for(let [lang,s] of Object.entries(texts)){
 const a=JSON.parse(gunzipSync(Buffer.from(s,'base64')))
 assert.equal(a.length,expected)
 assert(a.every(x=>x.trim().length),lang+' missing translation')
}
globalThis.fetch=()=>{throw Error('unexpected network call')}
for(let l of locales){
 for(let path of ['articles/','faq/','categories/','image-search/',...posts.map(x=>'articles/'+x.slug+'/')]){
 const r=await app.fetch(new Request('https://bbdbuysheethub.site/'+l+'/'+path))
 const html=await r.text()
 assert.equal(r.status,200,l+path)
 assert(!/undefined|cnshopper|cssbuy spreadsheet/i.test(html),l+path)
 if(path==='faq/')assert.equal(html.split('<summary>').length-1,26)
 if(path==='articles/')assert.equal(html.split('<h3>').length-1,10)
 if(path.startsWith('articles/')&&path.length>9)assert(html.includes('class="story"')&&html.length>18000)
 }
}
console.log('24 locales, all 336 editorial, category and image-search routes passed')
const url='https://bbdbuysheethub.site'
const xml=await (await app.fetch(new Request(url+'/sitemap.xml'))).text()
const links=[...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map(m=>m[1])
assert.equal(links.length,new Set(links).size)
assert.equal(links.filter(x=>x.includes('/product/')).length,json("index.json").catalogCount)
assert(links.every(x=>x.startsWith(url+'/')))
assert.equal((await app.fetch(new Request('http://www.bbdbuysheethub.site/'))).headers.get('location'),url+'/en/')
console.log(links.length,'URLs verified')
