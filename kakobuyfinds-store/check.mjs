import worker from './dist/server/index.js'
import {locales} from './dictionary.js'
import assert from 'node:assert/strict'
const card=c=>'<article class="product-card"><a href="/'+c+'/42.html"><img src="/x.jpg"><h3>Example</h3></a><span class="product-price">12</span></article>'
global.fetch=async u=>String(u).startsWith("https://cnbuycha.com")?new Response('<div class="results-summary">7,061 products</div>'+card(new URL(u).pathname.split('/')[1]==='AllProducts'?'shoes':new URL(u).pathname.split('/')[1])):new Response('',{status:503})
for(const l of Object.keys(locales))for(const sub of ['','spreadsheet/','image-search/']){
const url='https://kakobuyfinds.store/'+(l==='en'&&!sub?'':l+'/' +sub)
let r=await worker.fetch(new Request(url)),html=await r.text()
assert.equal(r.status,200,url)
assert(html.includes('id="kf"')&&html.includes('G-J96YK54YNE')&&!html.includes('>undefined<'),url)
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1])
if(!sub){assert(html.includes('klaunch')&&html.includes('data-field-notes'));if(l==='en')console.log(html.match(/<title>.*?<\/title>/)[0],html.indexOf('class=klaunch'),html.indexOf('data-field-notes'))}
}
console.log('72 OK')
