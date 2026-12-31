import {pageNames,localName,languages} from './i18n.mjs'
import {detail,catalog} from './source.mjs'


function allPhotos(p){
 return [...new Set([...(p.media.all||[]),p.image,...p.media.gallery,...p.media.details,...p.media.qc,...p.media.styles.map(s=>s.image),...p.seller.groups.flatMap(g=>g.values.map(v=>v.image)),...p.seller.skus.map(s=>s.image)].filter(Boolean))]
}

export async function visualApi(request) {
  const u=new URL(request.url)
  if(request.method!=='GET')return new Response(null,{status:405})
  const lang=Object.hasOwn(languages,u.searchParams.get('lang'))?u.searchParams.get('lang'):'en'
  const json=value=>Response.json(value,{headers:{'cache-control':'public,max-age=120'}})
  if(u.pathname==='/visual-api/status'){
    const {m}=await latestRelease(true)
    return json({updated:m.updatedAt,products:m.indexedProductCount,sourceImages:m.galleryImageCount,styles:m.styleImageCount,searchable:m.galleryImageCount+m.styleImageCount,pending:m.pendingImageCount,failedDetails:m.failedDetailCount,failedStylePages:m.failedStylePageCount})
  }
  if(u.pathname==='/visual-api/list'){
    const p=Number(u.searchParams.get('p'))
    if(!Number.isInteger(p)||p<1||p>25000)return new Response(null,{status:400})
    const d=await catalog({page:p,count:p===1})
    const labels=await pageNames(d.items.map(x=>x.name),lang)
    return json({items:d.items.map(x=>({...x,label:displayTitle(x,labels.get(x.name),lang),coverPending:!Object.hasOwn(current.titles,pathFor(x.id))})),pages:p===1?d.pages:undefined,total:p===1?d.total:undefined})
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
  try{return json(await findPhotos(u.searchParams,lang))}
  catch{return new Response('Image index unavailable',{status:503})}
}
export function visualView({lang,t,escape,base}){
  const words=Object.fromEntries(['matches','searching','imageError','empty'].map(k=>[k,t[k]]));words.base=base;words.all=t.all;words.failed=t.error;words.retry=t.retry
  return '<section class="visual"><h1>'+escape(t.imgSearch)+'</h1><p>'+escape(t.imageHint)+'</p><div id="visual-drop" class="visual-drop"><label class="btn" for="visual-file">'+escape(t.uploadImage)+'</label><input type="file" accept="image/*" id="visual-file"><small>JPG · PNG · WebP</small><img id="visual-preview" alt="" hidden></div><form id="visual-form" class="search"><input type="url" id="visual-url" required placeholder="'+escape(t.imageUrl)+'" aria-label="'+escape(t.imageUrl)+'"><button>'+escape(t.search)+'</button></form><p id="visual-status" role="status" aria-live="polite"></p><button type="button" id="scan-toggle" hidden></button><p id="scan-progress" role="status"></p><div id="visual-results" class="cards"></div></section><script type="application/json" id="visual-words">'+JSON.stringify(words).replace(/</g,'\\u003c')+'</script><script>('+visualClientSource+')()</script>'
}
