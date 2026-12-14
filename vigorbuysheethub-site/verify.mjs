import worker from './worker.mjs';
import assert from 'node:assert/strict';
const origin='https://vigorbuysheethub.site';
const load=path=>worker.fetch(new Request(origin+path));
const xml=async path=>{
 const res=await load(path);assert.equal(res.status,200);assert.match(res.headers.get('Content-Type'),/^application\/xml/);
 const body=await res.text();assert.ok(body.startsWith('<?xml'));const links=[...body.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 assert.equal(links.length,new Set(links).size);assert(links.every(u=>u.startsWith(origin+'/')&&!u.includes('?')));return links
};
const maps=await xml('/sitemap.xml');assert.equal(maps.length,25);
let count=0;
for(const map of maps){const urls=await xml(new URL(map).pathname);assert.equal(urls.length,map.endsWith('pages.xml')?384:6364);count+=urls.length}
assert.equal((await load('/')).status,308);assert.equal((await load('/en/missing/')).status,404);
const page=await (await load('/zh/faq/')).text();assert(!page.includes('noindex'));assert(page.includes('rel="canonical" href="'+origin+'/zh/faq/"'));assert.equal(page.match(/hreflang=/g).length,25);console.log(maps.length,count);

