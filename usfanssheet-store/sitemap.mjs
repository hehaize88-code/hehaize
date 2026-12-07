let sitemapCache
async function currentProductPaths(){
 if(sitemapCache?.expires>Date.now())return sitemapCache.paths
 try {
  const response=await fetch('https://cnbuycha.com/sitemap.xml',{signal:AbortSignal.timeout(7000)})
  const xml=await response.text()
  const paths=[...new Set([...xml.matchAll(/<loc>https:\/\/cnbuycha\.com\/([a-z-]+\/\d+)\.html<\/loc>/g)].map(m=>m[1]))]
  if(response.ok&&xml.includes('</urlset>')&&paths.length){sitemapCache={paths,expires:Date.now()+3600000};return paths}
 }catch{}
 return sitemapCache?.paths||productPaths
}
async function sitemapResponse(url,origin){
 const langs=Object.keys(languages)
 const index=url.pathname==='/sitemap.xml'
 const lang=url.pathname.match(/^\/sitemaps\/([a-zA-Z-]+)\.xml$/)?.[1]
 if(!index&&!langs.includes(lang))return new Response('Not found',{status:404})
 const urls=index?langs.map(l=>origin+'/sitemaps/'+l+'.xml'):['','spreadsheet/','categories/','image-search/','faq/','articles/',...[...guideA,...guideB].map(g=>'articles/'+g.slug+'/'),...(await currentProductPaths()).map(p=>'product/'+p.replace('/','~')+'/')].map(p=>origin+'/'+lang+'/'+p)
 const tag=index?'sitemap':'url', root=index?'sitemapindex':'urlset'
 const xml='<?xml version="1.0" encoding="UTF-8"?><'+root+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<'+tag+'><loc>'+u+'</loc></'+tag+'>').join('')+'</'+root+'>'
 return new Response(xml,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=1800'}})
}
