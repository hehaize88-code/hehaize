import site from './dist/dashboard.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const delta=new Uint8Array(32)
delta[0]=77;delta[2]=129
const expected=fs.readFileSync('extra49.bin')
for (const [value,n] of [[new Uint8Array(),0],[delta,1],[delta.slice(1),'unavailable'],[null,'unavailable']]){
 globalThis.fetch=async url=>String(url).endsWith('/auto49.bin')?new Response(value,{status:value?200:503}):new Response(new Uint8Array(32))
 const r=await site.fetch(new Request('https://uidbuyspread.store/visual?v=sync49'))
 const b=Buffer.from(await r.arrayBuffer())
 assert.equal(r.headers.get('x-synced-covers'),String(n))
 assert.equal(b.length,224+expected.length+(n===1?32:0))
 assert.deepEqual(b.subarray(224,224+expected.length),expected)
}
console.log('Increment, empty, invalid and unavailable index checks passed')
