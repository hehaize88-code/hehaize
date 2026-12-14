import {detail} from './catalog.mjs'
const source='https://cnbuycha.com'
const photoPath=/^\/media\/(?:[a-zA-Z0-9_-]+\/){1,6}[a-zA-Z0-9_~.-]+\.(?:jpe?g|png|gif|avif|webp)$/i

export function localPhoto(value) {
  try {
    const url=new URL(value)
    if(url.origin===source && photoPath.test(url.pathname)) return '/_photo'+url.pathname+url.search
  }catch{}
  return value
}

async function fetchImage(url) {
  try{
    const r=await fetch(url,{redirect:'follow',headers:{Accept:'image/webp,image/jpeg,image/png,image/*',Referer:source+'/'},signal:AbortSignal.timeout(8000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':1800,'400-599':0}}})
    if(r.status!==200||Number(r.headers.get('content-length'))>16777216)return
    const data=await r.arrayBuffer(),b=new Uint8Array(data,0,Math.min(16,data.byteLength))
    const signature=String.fromCharCode(...b)
    const type=b[0]===255&&b[1]===216&&b[2]===255?'jpeg':signature.startsWith('\x89PNG')?'png':signature.startsWith('GIF8')?'gif':signature.slice(8,12)==='WEBP'?'webp':signature.slice(4,12)==='ftypavif'?'avif':''
    if(!type||data.byteLength<32)return
    return new Response(data,{headers:{'Content-Type':'image/'+type,'X-Content-Type-Options':'nosniff','Cache-Control':'public,max-age=86400,stale-while-revalidate=604800','X-Robots-Tag':'noindex'}})
  }catch{}
}

export async function servePhoto(url) {
  const path=url.pathname.slice('/_photo'.length)
  const failed=()=>new Response(null,{status:502,headers:{'Cache-Control':'no-store'}})
  if(!photoPath.test(path)||!/^([?]v=[\w.-]{1,30})?$/.test(url.search))return new Response(null,{status:404})
  const first=await fetchImage(source+path+url.search)
  if(first)return first
  if(url.search)return await fetchImage(source+path)||failed()
  return failed()
}

export async function cover(url) {
 const path=url.searchParams.get('from')
 if(!/^\/[a-z0-9-]+\/\d+\.html$/.test(path||''))return new Response(null,{status:404})
 try{
  const d=await detail(path)
  for(const img of d.images.slice(0,4)){
   if(new URL(img).pathname===url.searchParams.get('skip'))continue
   const res=await fetchImage(img)
   if(res)return res
  }
 }catch{}
 return new Response(null,{status:404,headers:{'Cache-Control':'no-store'}})
}

export function recoverPhotos(){
 const attempts=new WeakMap()
 document.addEventListener('error',ev=>{
  const img=ev.target
  if(!(img instanceof HTMLImageElement)||!img.closest('main'))return
  const u=new URL(img.src)
  const local=u.origin===location.origin&&u.pathname.startsWith('/_photo/media/')
  const direct=u.origin==='https://cnbuycha.com'&&u.pathname.startsWith('/media/')
  if(!local&&!direct)return
  const state=attempts.get(img)
  let step=state?.next===img.src?state.step:0
  const path=u.pathname.replace(/^\/_photo/,'')
  const node=img.closest('a')
  const dest=node&&new URL(node.href)
  const product=dest?.pathname.split('/product/')[1]
  let next
  if(!step)next=local?'https://cnbuycha.com'+path+u.search:'/_photo'+path+u.search
  else if(step===1&&product)next='/_cover?'+new URLSearchParams({from:'/'+product,skip:path})
  if(!next)return
  attempts.set(img,{next:new URL(next,location.href).href,step:step+1})
  img.referrerPolicy='no-referrer'
  img.src=next
 },true)
}
