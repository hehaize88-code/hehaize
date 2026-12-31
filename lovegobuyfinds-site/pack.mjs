import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
const dirs=['ootdbuyfinds-site/published','oopbuysheethub-store/published','cssbuychina-net']
const get=part=>{
 if(!/^\/assets\/visual-index\/[0-9a-f]{16}\/(?:titles\.json|\d+\.bin)$/.test(part.url))throw Error('Unexpected index path')
 for(const dir of dirs){
  const f=new URL('../'+dir+part.url,import.meta.url)
  if(!fs.existsSync(f))continue
  const data=fs.readFileSync(f)
  if(createHash('sha256').update(data).digest('hex')!==part.sha256)continue
  return JSON.parse(data[0]===31?gunzipSync(data):data)
 }
 throw Error('Missing catalog shard '+part.url)
}
export function pack(){
 const manifest=JSON.parse(fs.readFileSync(new URL('../'+dirs[0]+'/catalog-image-index.json',import.meta.url)))
 const titles=get(manifest.titles),seen=new Set()
 if(manifest.source!=='https://cnbuycha.com'||manifest.version!==3||!manifest.includesStyles||manifest.descriptorAlgorithm!=='compact-rgb-dhash'||manifest.catalogCount!==manifest.indexedProductCount||manifest.catalogCount!==Object.keys(titles).length)throw Error('Bad catalog')
 let style=0,source=0
 const chunks={}
 for(const entry of manifest.shards){
  const rows=get(entry),paths=[],urls=[],features=[]
  let count=0
  for(const [path,images] of rows){
   if(!titles[path]||seen.has(path)||!/^\/[a-z0-9-]+\/\d+\.html$/.test(path)||!images.some(i=>i[3]==='source'))throw Error('Bad product '+path)
   seen.add(path)
   let size=0
   for(const [url,h,c,k] of images){
    count++
    if(k!=='source'&&k!=='style')continue
    const color=Buffer.from(c,'base64')
    if(!/^[a-f\d]{16,17}$/.test(h)||color.length!==48||!/^https:\/\/(?:(?:www\.)?cnbuycha\.com|[a-z0-9-]+\.geilicdn\.com|qcfinder\.eu|r2\.qcitems\.com)\//.test(url))throw Error('Invalid image')
    features.push(Buffer.from([(h.length===17?1:0)+(k==='style'?2:0)]),Buffer.from(h.slice(-16),'hex'),color)
    urls.push(url);size++;if(k==='style')style++;else source++
   }
   paths.push([path,size])
  }
  if(count!==entry.count)throw Error('Invalid image count')
  chunks[entry.sha256]=gzipSync(Buffer.concat([Buffer.from(JSON.stringify([paths,urls])+'\n'),...features]),{level:6,mtime:0}).toString('base64')
 }
 if(style!==manifest.styleImageCount||source!==manifest.galleryImageCount||seen.size!==manifest.catalogCount)throw Error('Partial release')
 return {manifest,titles,chunks}
}
