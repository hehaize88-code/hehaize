// Confirm that a future catalog version updates the sitemap without rebuilding.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import app from './dist/server/index.js'
const initial=JSON.parse(fs.readFileSync('visual-release.json'))
const paths=JSON.parse(fs.readFileSync('paths.json'))
const names=Object.fromEntries(Object.entries(paths).flatMap(([cat,ids])=>ids.map(id=>['/'+cat+'/'+id+'.html','Test'])))
names['/shoes/999999.html']='New item'
const bytes=JSON.stringify(names)
const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(bytes))),x=>x.toString(16).padStart(2,'0')).join('')
const newer={...initial, updatedAt:new Date(Date.parse(initial.updatedAt)+3600000).toISOString(),catalogCount:7062,indexedProductCount:7062,indexedCount:7062,titles:{url:'/assets/visual-index/'+sha.slice(0,16)+'/titles.json',sha256:sha}}
global.fetch=async url=>{
 if(url.endsWith('/titles.json'))return new Response(bytes)
 return Response.json(url.includes('ootdbuyfinds-site')?newer:{...newer,updatedAt:'2099-12-31',indexedProductCount:6})
}
const read=async path=>app.fetch(new Request('https://cssbuyfinds.site/'+path),{})
assert.equal((await (await read('_visual/catalog-image-index.json')).json()).catalogCount,7062)
assert((await (await read('sitemap.xml')).text()).includes('/en/product/shoes/999999.html'))
console.log('Automatic refresh and invalid release rejection OK')
