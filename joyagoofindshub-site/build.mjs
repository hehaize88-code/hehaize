import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
const read=f=>readFileSync(f,'utf8')
mkdirSync('dist',{recursive:true})
mkdirSync('public/visual',{recursive:true})
const base=JSON.parse(read('baseline.json'))
const rows=new Map(),ids=[]
for(const name of readdirSync('search-data').filter(n=>n.endsWith('.bin')).sort()){
 const shard=base.shards[parseInt(name)]
 if(shard.sha256!==createHash('sha256').update(readFileSync('search-data/'+name)).digest('hex'))throw Error(name)
 shard.start=ids.length
 for(const [path,images] of JSON.parse(gunzipSync(readFileSync('search-data/'+name)))){
  const included=images.filter(x=>['source','style'].includes(x[3]))
  if(!included.length||rows.has(path)||!/^\/[a-z-]+\/\d+\.html$/.test(path))throw Error(path)
  rows.set(path,included);ids.push(path)
 }
 shard.end=ids.length
}
if(base.catalogCount!==ids.length||base.shards.some(s=>!s.end))throw Error("Missing shard")
const total=[...rows.values()].reduce((s,a)=>s+a.length,0)
let pid=0,n=0
for(let i=0;i<16;i++){
 const urls=[],parts=[]
 while(pid<ids.length&&(n<total*(i+1)/16||i===15)){
  for(const [url,h,c] of rows.get(ids[pid])){
   const b=Buffer.alloc(32),rgb=Buffer.from(c,'base64')
   if(!/^https:\/\/(cnbuycha\.com|qcfinder\.eu|r2\.qcitems\.com|si\.geilicdn\.com)\//.test(url)||rgb.length!==48)throw Error(url)
   let key=0
   for(let k=0;k<url.length;k++)key=(Math.imul(key,31)+url.charCodeAt(k))>>>0
   b.writeUInt16LE(pid+(h.length===17?32768:0))
   b.writeUInt32LE(key,2);Buffer.from(h.slice(-16),'hex').copy(b,6)
   for(let k=0;k<48;k+=8){
    let word=0
    for(let j=0;j<8;j++)word|=(rgb[k+j]>>2)<<(3*j)
    b.writeUIntLE(word,14+k/8*3,3)
   }
   parts.push(b);urls.push(url);n++
  }
  pid++
 }
 const header=Buffer.alloc(4)
 header.writeUInt32LE(parts.length*32)
 writeFileSync('public/visual/'+i+'.bin',gzipSync(Buffer.concat([header,...parts,Buffer.from(JSON.stringify(urls))])))
}
if(n!==total||pid!==ids.length||pid<7161)throw Error('Incomplete image index')
const raw=read('worker.js')
const start=raw.indexOf('function client(){'),end=raw.indexOf('// Existing translated public titles',start)
const client=raw.slice(start,end).replaceAll('150033',String(total))
new Function('('+client+')')
const worker=raw.slice(0,start)+raw.slice(end).replace(/^const ids=.*$/m,()=> 'const ids='+JSON.stringify(ids)+';')
const inline={finderStyle:read('finder.css'),finderScript:read('finder-client.js'),clientScript:client}
const js='const manifestData='+JSON.stringify(base)+';\n'+['sync.js','analytics.js' ,'articles.js','titles.js','finder.js'].map(read).join('\n')+'\n'+Object.entries(inline).map(([k,v])=>'const '+k+'='+JSON.stringify(v)).join('\n')+'\n'+worker
writeFileSync('dist/index.js',js)
const {siteMap}=await import('./dist/index.js')
const xml=siteMap()
if(new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])).size!==ids.length+395)throw Error('Incomplete sitemap')
writeFileSync('public/sitemap.xml',xml)
writeFileSync('dist/index.js',js.replace('export {ids}', '').replace('export function siteMap','function siteMap'))
console.log({products:pid,images:n,urls:ids.length+395})
