const origin='https://cnbuycha.com'
const categories='AllProducts shoes hoodies-sweaters t-shirts jackets pants-shorts headwear accessories short-sets electronics other-stuff jersey'.split(' ')
const clean=s=>s.replace(/&amp;/g,'&').replace(/&#0?39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&nbsp;/g,' ')
function parse(html,detail){
 if(detail){
 const part=html.split('class="product-actions"')[0]
 const photos=[...new Set([...part.matchAll(/src="((?:\/(?:media\/products|uploads\/allimg)\/|https:\/\/(?:[\w.-]+\.geilicdn\.com|qcfinder\.eu|r2\.qcitems\.com)\/)[^"]+)"/g)].map(m=>clean(m[1])))]
 const id=html.match(/weidian\.com\/item\.html\?itemID=(\d+)/i)?.[1]
 return {photos:[...new Set(photos)],id,title:clean(part.match(/<h1[^>]*>([^<]+)/)?.[1]||''),price:part.match(/itemprop="price" content="([\d.]+)"/)?.[1]}
 }
 const items=[]
 for(const m of html.matchAll(/href="(\/[\w-]+\/\d+\.html)" class="product-image"><img src="((?:\/(?:media\/products|uploads\/allimg)\/|https:\/\/(?:[\w.-]+\.geilicdn\.com|qcfinder\.eu|r2\.qcitems\.com)\/)[^"]+)" alt="([^"]*)"[\s\S]*?class="product-price"[^>]*>([.\d]+)/g))items.push({path:m[1],photo:clean(m[2]),title:clean(m[3]),price:m[4]})
 let total=Number(html.match(/results-summary">([\d,]+)/)?.[1].replaceAll(',','')??items.length)
 return {items,total}
}
export default {async fetch(req){
 const u=new URL(req.url),q=u.searchParams,path=u.pathname,headers={'Content-Type':'text/html; charset=utf-8'}
 try{
 const specialResponse=special(u);if(specialResponse)return specialResponse
 const result=await extras(path,q)
 if(result)return result
 if(/^\/(?:media\/products|uploads\/allimg)\/\d+\/[a-z0-9_.-]+$/i.test(path)){
 const r=await fetch(origin+path+(u.search==='?v=2'?'?v=2':''),{cf:{cacheTtl:86400}})
 if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))return new Response('',{status:404})
 return new Response(r.body,{headers:{'Content-Type':r.headers.get('content-type'),'Cache-Control':'public,max-age=86400'}})
 }
 if(!/^\/(?:spreadsheet|image-search|categories|faq|guides(?:\/[\w-]+)?|product\/[\w-]+\/\d+\.html)?$/.test(path))return new Response('Not found',{status:404})
 return await pageResponse(u,headers)
 }catch(e){return Response.json({error:'Unavailable'},{status:503})}
}}
