import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import worker from './dist/server/dashboard.mjs'
const baseline=JSON.parse(fs.readFileSync('worker/index.json'))
const host='https://cnshoppersheethub.site'
const get=async path=>worker.fetch(new Request(host+path))
let feed=baseline,extra
globalThis.fetch=async url=>{
 const path=new URL(url).pathname.split('/main/')[1]
 if(path.endsWith('catalog-image-index.json'))return Response.json(feed)
 if(path.endsWith('/titles.json')&&extra)return new Response(extra)
 if(!fs.existsSync('../'+path))return new Response('',{status:404})
 return new Response(fs.readFileSync('../'+path))
}
const now=Date.now()
const xml=await (await get('/sitemap.xml')).text()
const manifest=await (await get('/_visual/catalog-image-index.json')).json()
const visual=await (await get('/_visual/search.mjs')).text()
const {compactSearch}=await import('data:text/javascript;base64,'+Buffer.from(visual).toString('base64'))
const assets=path=>get('/_visual'+path)
const names=await (await assets(manifest.titles.url)).json()
assert.equal(Object.keys(names).length,manifest.catalogCount)
for(const path of Object.keys(names))assert(xml.includes('/en/product'+path+'</loc>'))
const latest=manifest.shards.at(-1)
const rows=JSON.parse(gunzipSync(await (await assets(latest.url)).arrayBuffer()))
const kinds=['source','source','style']
for(const [i,kind] of kinds.entries()){
 const [p,images]=rows.find(([p,imgs])=>imgs.filter(x=>x[3]==='source').length>=2&&imgs.some(x=>x[3]==='style'))
 const [url,h,c]=images.filter(x=>x[3]===kind)[i===1?1:0]
 const bits=h.slice(-16).split('').map(n=>parseInt(n,16).toString(2).padStart(4,'0')).join('')
 const color=[...Buffer.from(c,'base64')]
 const result=await compactSearch(manifest,{hash:bits,cells:color.map(v=>v<<3),resize:{hash:bits,color}},assets,()=>{},24,true)
 assert.equal(result.productCount,manifest.catalogCount)
 assert.equal(result.imageCount,manifest.galleryImageCount+manifest.styleImageCount)
 assert.ok(result.items.some(x=>x.p.path===p&&x.score===0))
 console.log(kind,p,url.slice(0,45),result.productCount,result.imageCount)
}
names['/shoes/999999.html']='New product'
extra=JSON.stringify(names)
const sha=createHash('sha256').update(extra).digest('hex')
feed={...baseline,catalogCount:baseline.catalogCount+1,indexedProductCount:baseline.catalogCount+1,updatedAt:new Date(Date.parse(baseline.updatedAt)+3600000).toISOString(),titles:{url:'/assets/visual-index/'+sha.slice(0,16)+'/titles.json',sha256:sha}}
Date.now=()=>now+100000
assert((await (await get('/sitemap.xml')).text()).includes('/en/product/shoes/999999.html'))
feed={...baseline,catalogCount:5}
Date.now=()=>now+200000
assert((await (await get('/sitemap.xml')).text()).includes('/en/product/shoes/999999.html'))
console.log('Incremental publication and outage fallback passed')
