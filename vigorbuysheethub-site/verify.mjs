import worker from './field-entry.mjs';
import assert from 'node:assert/strict';
const origin='https://vigorbuysheethub.site';
const load=path=>worker.fetch(new Request(origin+path));
const xml=async path=>{
 const res=await load(path);assert.equal(res.status,200);assert.match(res.headers.get('Content-Type'),/^application\/xml/);
 const body=await res.text();assert.ok(body.startsWith('<?xml')||body.startsWith('<urlset '));const links=[...body.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 assert.equal(links.length,new Set(links).size);assert(links.every(u=>u.startsWith(origin+'/')&&!u.includes('?')));return links
};
const maps=await xml('/sitemap.xml');assert.equal(maps.length,26);
const m=await (await load('/_visual/catalog-image-index.json')).json();
assert.equal(m.source,'https://cnbuycha.com');
assert.equal(m.indexedProductCount,m.catalogCount);
assert(m.catalogCount>=7161);
assert.equal(m.searchableImageCount,m.galleryImageCount+m.styleImageCount);
assert.equal(m.shards.reduce((n,s)=>n+s.count,0),m.indexedImageCount);
let ids;
let count=0;
for(const map of maps){const urls=await xml(new URL(map).pathname);if(map.endsWith('pages.xml'))assert.equal(urls.length,384);
else if(map.endsWith('field-notes.xml'))assert.equal(urls.length,10);
else {
 assert.equal(urls.length,m.catalogCount);
 const paths=urls.map(url=>url.split('/product/')[1]).sort();
 assert(paths.every(p=>/^[a-z0-9-]+\/\d+\.html$/.test(p)));
 if(ids)assert.deepEqual(paths,ids);
 ids=paths;
}
count+=urls.length}
assert.equal((await load('/')).status,308);assert.equal((await load('/en/missing/')).status,404);
const page=await (await load('/zh/faq/')).text();assert(!page.includes('noindex'));assert(page.includes('rel="canonical" href="'+origin+'/zh/faq/"'));assert.equal(page.match(/hreflang=/g).length,25);console.log(maps.length,count);

