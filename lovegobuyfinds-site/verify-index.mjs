import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import site from './field-entry.mjs'
import {pack} from './pack.mjs'
const {manifest:m,titles}=pack()
const request=async path=>{
 const r=await site.fetch(new Request('https://lovegobuyfinds.site/'+path))
 assert.equal(r.status,200,path)
 return r
}
const get=async path=>(await request(path)).json()
const realNow=Date.now
let stamp=realNow(),feed={},assets=new Map()
Date.now=()=>stamp
globalThis.fetch=async u=>String(u).endsWith('catalog-image-index.json')?Response.json(feed):new Response(assets.get(new URL(u).pathname.split('/published')[1])||'',{status:assets.has(new URL(u).pathname.split('/published')[1])?200:404})
const status=await get('visual-api/status')
assert.equal(status.products,Object.keys(titles).length)
assert.equal(status.searchable,m.galleryImageCount+m.styleImageCount)
function file(bytes,name){
 const sha256=createHash('sha256').update(bytes).digest('hex'),url='/assets/visual-index/'+sha256.slice(0,16)+'/'+name
 assets.set(url,bytes)
 return {url,sha256}
}
const p='/shoes/99999999.html',img='https://cnbuycha.com/media/products/99999999/test.jpg'
const nextTitles=file(Buffer.from(JSON.stringify({...titles,[p]:'Sync fixture'})),'titles.json')
const shard=file(gzipSync(JSON.stringify([[p,[[img,'0'.repeat(16),Buffer.alloc(48).toString('base64'),'source']]]])),'0.bin')
feed={...m,updatedAt:new Date(Date.parse(m.updatedAt)+3600000).toISOString(),titles:nextTitles,catalogCount:m.catalogCount+1,indexedProductCount:m.catalogCount+1,shards:[...m.shards,{...shard,count:1}],indexedImageCount:m.indexedImageCount+1,galleryImageCount:m.galleryImageCount+1}
stamp+=100000
assert.equal((await get('visual-api/status')).products,status.products+1)
assert.equal((await get('visual-api/search?url='+encodeURIComponent(img)))[0].id,'shoes~99999999')
const maps=await (await request('sitemap.xml')).text()
const last=[...maps.matchAll(/sitemap-products-\d+\.xml/g)].at(-1)[0]
assert.equal((await (await request(last)).text()).split('shoes~99999999').length,25)
stamp+=100000
feed.updatedAt=new Date(Date.parse(feed.updatedAt)+1000).toISOString()
feed.titles={...nextTitles,sha256:'0'.repeat(64)}
assert.equal((await get('visual-api/status')).updated,new Date(Date.parse(m.updatedAt)+3600000).toISOString())
console.log('Validated offline release, new item, 24 sitemap languages, corrupt update rollback',status)
