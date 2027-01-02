let sitemapCache
async function currentProducts(){
 if(sitemapCache?.expires>Date.now())return sitemapCache.products
 try{
  const response=await fetch('https://cnbuycha.com/sitemap.xml',{signal:AbortSignal.timeout(10000),cf:{cacheEverything:true,cacheTtl:300}})
  const xml=await response.text()
  const products=new Map()
  for(const [entry] of xml.matchAll(/<url>[\s\S]*?<\/url>/g)){
   const path=entry.match(/<loc>https:\/\/cnbuycha\.com\/([a-z-]+\/\d+)\.html<\/loc>/)?.[1]
   if(path)products.set(path,entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1]||'')
  }
  if(response.ok&&xml.includes('</urlset>')&&products.size){
   sitemapCache={products,expires:Date.now()+300000}
   return products
  }
 }catch{}
 return sitemapCache?.products||new Map(productPaths.map(path=>[path,'']))
}
async function sitemapResponse(url,origin){
 const index=url.pathname==='/sitemap.xml',lang=url.pathname.match(/^\/sitemaps\/([a-zA-Z-]+)\.xml$/)?.[1]
 if(!index&&!Object.hasOwn(languages,lang))return new Response('Not found',{status:404})
 const ns=' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
 let xml
 if(index){
  const urls=[...Object.keys(languages).map(l=>'/sitemaps/'+l+'.xml'),'/sitemap-field-notes.xml']
  xml='<sitemapindex'+ns+'>'+urls.map(path=>'<sitemap><loc>'+origin+path+'</loc></sitemap>').join('')+'</sitemapindex>'
 }else{
  const entry=(path,date='')=>'<url><loc>'+origin+'/'+lang+'/'+path+'</loc>'+(date?'<lastmod>'+date+'</lastmod>':'')+'</url>'
  const pages=['','spreadsheet/','categories/','image-search/','faq/','articles/',...[...guideA,...guideB].map(g=>'articles/'+g.slug+'/')]
  xml='<urlset'+ns+'>'+pages.map(p=>entry(p)).join('')+Array.from(await currentProducts(),([p,date])=>entry('product/'+p.replace('/','~')+'/',date)).join('')+'</urlset>'
 }
 return new Response('<?xml version="1.0" encoding="UTF-8"?>'+xml,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=300'}})
}
