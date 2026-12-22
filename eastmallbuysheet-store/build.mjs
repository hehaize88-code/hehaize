import {build} from 'esbuild'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
const hash=b=>createHash('sha256').update(b).digest('hex')
const meta=JSON.parse(readFileSync('fingerprints/manifest.json'))
const read=f=>{
 const data=readFileSync('fingerprints/'+f.url.split('/').pop())
 if(hash(data)!==f.sha256)throw Error('Bad index '+f.url)
 return data
}
const seen=new Set(),titles=JSON.parse(read(meta.titles))
let count=0
for(const f of meta.shards){
 const rows=JSON.parse(gunzipSync(read(f)))
 for(const row of rows){
  if(seen.has(row[0])||!titles[row[0]])throw Error('Invalid path')
  seen.add(row[0])
  row[1]=row[1].filter(p=>p[3]==='source'||p[3]==='style')
  if(!row[1].length)throw Error(row[0])
 }
 const raw=Buffer.from(JSON.stringify(rows)),z=gzipSync(raw)
 f.count=rows.reduce((s,v)=>s+v[1].length,0);count+=f.count
 f.sha256=hash(z);f.jsonSha256=hash(raw)
 const dest='dist/public/_visual'+f.url
 mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true})
 writeFileSync(dest,z)
}
if(count!==meta.galleryImageCount+meta.styleImageCount||seen.size!==meta.catalogCount)throw Error('Incomplete coverage')
meta.indexedImageCount=meta.discoveredImageCount=count;meta.sellerImageCount=0
const path='dist/public/_visual'+meta.titles.url
writeFileSync(path,read(meta.titles))
writeFileSync('dist/public/_visual/catalog-image-index.json',JSON.stringify(meta))
writeFileSync('dist/public/_headers','/_visual/assets/*\n  Cache-Control: public,max-age=604800,immutable\n/_visual/catalog-image-index.json\n  Cache-Control: public,max-age=300\n')
writeFileSync('dist/paths.json',JSON.stringify(Object.keys(titles)))
await build({entryPoints:['field-entry.mjs'],bundle:true,charset:'utf8',format:'esm',platform:'browser',target:'es2022',loader:{'.css':'text','.txt':'text'},outfile:'dist/server/index.js'})
