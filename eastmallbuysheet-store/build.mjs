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
const extra=JSON.parse(readFileSync('extension.json'))
for(const part of extra.shards){
 if(!/^3[2-7]\.bin$/.test(part.file)) throw Error('Invalid additional shard')
 meta.shards.push({...part,url:'/assets/visual-index/'+part.sha256.slice(0,16)+'/'+part.file})
}
Object.assign(titles,extra.titles)
meta.catalogCount=meta.indexedCount=meta.indexedProductCount=Object.keys(titles).length
meta.updatedAt=extra.date
meta.galleryImageCount+=extra.counts.source
meta.styleImageCount+=extra.counts.style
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
 f.url='/assets/visual-index/'+f.sha256.slice(0,16)+'/'+f.url.split('/').pop()
 const dest='dist/public/_visual'+f.url
 mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true})
 writeFileSync(dest,z)
}
if(count!==meta.galleryImageCount+meta.styleImageCount||seen.size!==meta.catalogCount)throw Error('Incomplete coverage')
meta.indexedImageCount=count;meta.sellerImageCount=0
meta.failedImageCount=meta.pendingImageCount=extra.unavailable||0
meta.discoveredImageCount=count+meta.failedImageCount
const allTitles=Buffer.from(JSON.stringify(titles))
const key=hash(allTitles)
meta.titles={url:'/assets/visual-index/'+key.slice(0,16)+'/titles.json',sha256:key}
const path='dist/public/_visual'+meta.titles.url
mkdirSync(path.slice(0,path.lastIndexOf('/')),{recursive:true})
writeFileSync(path,allTitles)
writeFileSync('dist/search-titles.json',allTitles)
writeFileSync('dist/public/_visual/catalog-image-index.json',JSON.stringify(meta))
writeFileSync('dist/public/_headers','/_visual/assets/*\n  Cache-Control: public,max-age=604800,immutable\n/_visual/catalog-image-index.json\n  Cache-Control: public,max-age=300\n')
writeFileSync('dist/paths.json',JSON.stringify(Object.keys(titles)))
await build({entryPoints:['field-entry.mjs'],bundle:true,charset:'utf8',format:'esm',platform:'browser',target:'es2022',loader:{'.css':'text','.txt':'text'},outfile:'dist/server/index.js'})
