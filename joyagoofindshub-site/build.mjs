import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.js',['analytics.js','articles.js','titles.js','worker.js'].map(f=>readFileSync(f,'utf8')).join('\n'))
import {gzipSync,gunzipSync} from 'node:zlib'
const {ids,siteMap}=await import('./dist/index.js')
writeFileSync('dist/index.js',readFileSync('dist/index.js','utf8').replace('export {ids}', '').replace('export function siteMap','function siteMap'))
const xml=siteMap()
if(new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])).size!==6759)throw Error('Incomplete sitemap')
writeFileSync('public/sitemap.xml',xml)
mkdirSync('public/visual',{recursive:true})
let pid=0
for(let i=0;i<16;i++){
 const data=gunzipSync(readFileSync('public/fingerprints/'+i+'.gz')),urls=[]
 for(let j=4*i;j<4*i+4;j++){
  for(const [path,photos] of JSON.parse(gunzipSync(readFileSync('index-data/'+j+'.gz')))){
   if(ids[pid]!==path)throw Error(path)
   for(const [url] of photos){
    const o=urls.length*32
    let key=0
    for(let c of url)key=(Math.imul(key,31)+c.charCodeAt(0))>>>0
    if((data.readUInt16LE(o)&32767)!==pid||data.readUInt32LE(o+2)!==key)throw Error(url)
    urls.push(url)
   }
   pid++
  }
 }
 if(data.length!==32*urls.length)throw Error('Mismatch')
 const header=Buffer.alloc(4)
 header.writeUInt32LE(data.length)
 writeFileSync('public/visual/'+i+'.bin',gzipSync(Buffer.concat([header,data,Buffer.from(JSON.stringify(urls))])))
}
if(pid!==ids.length)throw Error('Missing images')
