import {pageNames,localName,languages} from './i18n.mjs'
import {detail,catalog} from './source.mjs'

const matchesForUrl=()=>[]
function allPhotos(p){
 return [...new Set([...(p.media.all||[]),p.image,...p.media.gallery,...p.media.details,...p.media.qc,...p.media.styles.map(s=>s.image),...p.seller.groups.flatMap(g=>g.values.map(v=>v.image)),...p.seller.skus.map(s=>s.image)].filter(Boolean))]
}

export async function visualApi(request) {
  const u=new URL(request.url)
  if(request.method!=='GET')return new Response(null,{status:405})
  const lang=Object.hasOwn(languages,u.searchParams.get('lang'))?u.searchParams.get('lang'):'en'
  const json=value=>Response.json(value,{headers:{'cache-control':'public,max-age=120'}})
  if(u.pathname==='/visual-api/list'){
    const p=Number(u.searchParams.get('p'))
    if(!Number.isInteger(p)||p<1||p>25000)return new Response(null,{status:400})
    const d=await catalog({page:p,count:p===1})
    const labels=await pageNames(d.items.map(x=>x.name),lang)
    return json({items:d.items.map(x=>({...x,label:displayTitle(x,labels.get(x.name),lang),coverPending:x.image&&!matchesForUrl(x.image).some(m=>String(m.id)===String(x.id))})),pages:p===1?d.pages:undefined,total:p===1?d.total:undefined})
  }
  if(u.pathname==='/visual-api/photos'){
    const id=u.searchParams.get('id')
    if(!/^[a-zA-Z0-9-]+~\d{1,9}$/.test(id))return new Response(null,{status:400})
    const p=await detail(id)
    if(!p)return new Response(null,{status:404})
    const urls=allPhotos(p)
    return json({name:displayTitle(p,localName(p.name,lang),lang),photos:urls,sellerMissing:Boolean(p.marketplaceId&&!p.seller.available&&!p.media.styles.length)})
  }
  if(u.pathname==='/visual-api/thumb'){
    let src
    try{src=new URL(u.searchParams.get('url'))}catch{return new Response(null,{status:400})}
    const source=['cnbuycha.com','www.cnbuycha.com'].includes(src.hostname)&&/^\/(uploads|media)\//.test(src.pathname)
    const seller=src.hostname.endsWith('.geilicdn.com')
    if(src.protocol!=='https:'||src.port||src.username||src.password||(!source&&!seller))return new Response(null,{status:400})
    if(seller){src.searchParams.set('w','180');src.searchParams.set('h','180')}
    const r=await fetch(src,{redirect:'manual',signal:AbortSignal.timeout(9000),cf:{cacheEverything:true,cacheTtl:3600}})
    const type=r.headers.get('content-type')||''
    if(!r.ok||!/^image\/(jpeg|png|webp|gif|avif|bmp)/i.test(type))return new Response(null,{status:404})
    return new Response(r.body,{headers:{'content-type':type,'cache-control':'public,max-age=86400','x-content-type-options':'nosniff'}})
  }
  if(u.pathname!=='/visual-api/search')return new Response(null,{status:404})
  return json(await quick(u,lang))
}
export function visualView({lang,t,escape,base}){
  const words=Object.fromEntries(['matches','searching','imageError','empty'].map(k=>[k,t[k]]));words.base=base;words.all=t.all;words.failed=t.error;words.retry=t.retry
  return '<section class="visual"><h1>'+escape(t.imgSearch)+'</h1><p>'+escape(t.imageHint)+'</p><div id="visual-drop" class="visual-drop"><label class="btn" for="visual-file">'+escape(t.uploadImage)+'</label><input type="file" accept="image/*" id="visual-file"><small>JPG · PNG · WebP</small><img id="visual-preview" alt="" hidden></div><form id="visual-form" class="search"><input type="url" id="visual-url" required placeholder="'+escape(t.imageUrl)+'" aria-label="'+escape(t.imageUrl)+'"><button>'+escape(t.search)+'</button></form><p id="visual-status" role="status" aria-live="polite"></p><button type="button" id="scan-toggle" hidden></button><p id="scan-progress" role="status"></p><div id="visual-results" class="cards"></div></section><script type="application/json" id="visual-words">'+JSON.stringify(words).replace(/</g,'\\u003c')+'</script><script>('+visualClientSource+')()</script>'
}
let signatureData
async function quick(u,lang){
 const input=u.searchParams.get('url'),sig=u.searchParams.get('sig')
 if(!input&&!/^[a-f0-9]{58}$/.test(sig||''))return []
 const pathKey=v=>v.replace(/^https:\/\/(?:www\.)?cnbuycha\.com/,'').split('?')[0].replace(/\.(jpg|png)\.webp$/,'.$1')
 const target=input?pathKey(input):''
 if(target.startsWith('/media/products/')){
   const result=await matchMedia(target,lang).catch(()=>[])
   if(result.length)return result
 }
 const q=sig?sig.match(/../g).map(x=>parseInt(x,16)):[]
 const table=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length)
 if(!signatureData)signatureData=new Response(new Response(Uint8Array.from(atob(fingerprints),c=>c.charCodeAt(0))).body.pipeThrough(new DecompressionStream('gzip'))).json()
 const best=new Map()
 for(const [id,url,hash,vec] of await signatureData){
   let distance=0
   if(input){if(pathKey(url)!==target)continue}
   else{
     for(let i=0;i<8;i++)distance+=table[q[i+8]^parseInt(hash.slice(i*2,i*2+2),16)]*.55
     if(distance>18)continue
     const v=atob(vec)
     for(let y=0;y<2;y++)for(let x=0;x<2;x++)for(let c=0;c<3;c++){
       const j=(y*8+x*2)*3+c
       const avg=(v.charCodeAt(j)+v.charCodeAt(j+3)+v.charCodeAt(j+12)+v.charCodeAt(j+15))*2
       distance+=Math.abs(q[16+y*6+x*3+c]-avg)/95
     }
     if(distance>20)continue
   }
   if(!best.has(id)||best.get(id).distance>distance)best.set(id,{id,url,distance})
 }
 const top=[...best.values()].sort((a,b)=>a.distance-b.distance).slice(0,6)
 const hits=(await Promise.allSettled(top.map(async m=>{
   const p=await detail(m.id,!m.url.startsWith('/'))
   if(!p)return null
   const image=allPhotos(p).find(v=>pathKey(v)===pathKey(m.url))
   if(!image)return null
   return {id:m.id,distance:m.distance,name:p.name,image}
 }))).map(r=>r.value).filter(Boolean)
 const labels=await pageNames(hits.map(m=>m.name),lang)
 return hits.map(m=>({...m,name:displayTitle(m,labels.get(m.name),lang)}))
}
// The current catalog generally descends by source ID. Confirm every hit on
// the live product page, then fall back to the full scan if ordering differs.
async function matchMedia(target,lang){
 const m=target.match(/^\/media\/products\/(\d{1,9})\//)
 if(!m)return []
 const n=Number(m[1])
 const first=await catalog()
 let lo=1,hi=first.pages
 const key=item=>Number(item.id.split('~').pop())
 let page=Math.max(lo,Math.min(hi,1+Math.floor((key(first.items[0])-n)/20)))
 for(let pass=0;pass<11&&lo<=hi;pass++){
  const rows=page===1?first.items:(await catalog({page})).items
  const item=rows.find(r=>key(r)===n)
  if(item){
   const data=await detail(item.id,false)
   if(!data)return []
   const image=allPhotos(data).find(src=>new URL(src).pathname.replace(/\.(jpg|png)\.webp$/,'.$1')===target)
   if(!image)return []
   return [{image,distance:0,id:item.id,name:displayTitle(data,(await pageNames([data.name],lang)).get(data.name),lang)}]
  }
  if(!rows.length)break
  if(n<Math.min(...rows.map(key)))lo=page+1
  else if(n>Math.max(...rows.map(key)))hi=page-1
  else break
  page=Math.floor((lo+hi)/2)
 }
 return []
}
