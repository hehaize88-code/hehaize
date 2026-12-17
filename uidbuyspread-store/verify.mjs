import fs from 'node:fs'
import assert from 'node:assert/strict'
import site from './dist/server/index.js'
import {copy,languages} from './lang.mjs'
const root='https://preview.example'
let tested=0
for(const l of Object.keys(languages)){
 const response=await site.fetch(new Request(root+'/texts?lang='+l))
 let data=await response.json()
 assert(data.length>=115)
 assert(Object.keys(copy.en).every(k=>copy[l][k]))
 const client=fs.readFileSync('dist/client-check.js','utf8').split('document.addEventListener(\'click\'')[0]
 const setup=client.split("z=await get('/texts")[0]
 let render=new Function('localStorage','location','document','addEventListener','zdata',setup.split("$('upload').onchange")[0]+`
 z=zdata
 if(z[115])phraseRE=new RegExp('(?<![a-zA-Z])(?:'+Object.keys(z[115]).sort((a,b)=>b.length-a.length).join('|')+')(?![a-zA-Z])','ig')
 return [name("Balmain/Purple/Amiri jeans（40 STYLE TOP）"),name("Moncler rain jackets"),opt("1908 (collection priority delivery)"),opt("38 (Custom orders are non-refundable and non-exchangeable)"),name('cellphone case'),faqs(25),guides(10)]
 `)
 const out=render({lang49:l},{href:root},{getElementById(){return {}}},()=>{},data)
 assert.equal(out[5].split('<details>').length,26)
 assert.equal(out[6].split('class="guide"').length,11)
 if(['de','fr','zh-CN','es','ja'].includes(l))console.log(l,out.slice(0,5))
 tested++
}
console.log('Locales tested:',tested)
const bin=fs.readFileSync('visual.bin')
let paths=new Set()
for(let i=0;i<bin.length;i+=32)paths.add(bin.readUInt16LE(i))
assert.equal(paths.size,6364)
console.log('Indexed:',bin.length/32,paths.size)
for(let a of fs.readFileSync('guides.txt','utf8').split(/^#(?!#)/m).slice(1)){
 let [slug]=a.split('|')
 let article=await site.fetch(new Request(root+'/guides/'+slug))
 assert.equal(article.status,200)
 assert(a.trim().split(/\s+/).length>=900)
}
