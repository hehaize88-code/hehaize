const siteRoot='https://oopbuysheetgrid.com';
let productDates=new Map();
let activePaths=sitemapSeed,refreshAfter=0,refreshInFlight;
async function productPaths(){
  if(Date.now()<refreshAfter)return activePaths;
  if(!refreshInFlight)refreshInFlight=(async()=>{
    try{
      const response=await fetch('https://cnbuycha.com/sitemap.xml',{signal:AbortSignal.timeout(4000),cf:{cacheEverything:true,cacheTtl:3600}});
      if(!response.ok)throw Error('Catalogue unavailable');
      const xml=await response.text();
      const paths=[...xml.matchAll(/<loc>https:\/\/cnbuycha\.com(\/[a-z-]+\/\d+\.html)<\/loc>/g)].map(match=>match[1]);
      if(paths.length&&xml.trim().endsWith('</urlset>')){
        const dates=new Map();
        for(const block of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)){
          const path=block[1].match(/<loc>https:\/\/cnbuycha\.com(\/[a-z-]+\/\d+\.html)<\/loc>/)?.[1];
          const date=block[1].match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
          if(path&&date)dates.set(path,date);
        }
        activePaths=[...new Set(paths)].sort();productDates=dates;
      }
      refreshAfter=Date.now()+3600000;
    }catch{refreshAfter=Date.now()+60000}
    finally{refreshInFlight=null}
  })();
  await refreshInFlight;
  return activePaths;
}
async function sitemapResponse(path){
 const ns=' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',prefix='<?xml version="1.0" encoding="UTF-8"?>';
 let xml;
 if(path==='/sitemap.xml'){
   xml='<sitemapindex'+ns+'>'+Object.keys(locales).map(l=>'<sitemap><loc>'+siteRoot+'/sitemap-'+l+'.xml</loc></sitemap>').join('')+'</sitemapindex>';
 }else{
   const l=path.slice(9,-4);
   if(!Object.hasOwn(locales,l))return new Response('Not found',{status:404});
   const pages=['','spreadsheet/','categories/','image-search/','guide/','faq/','articles/',...Object.keys(stories).map(k=>'articles/'+k+'/'),...(await productPaths()).map(p=>'product'+p)];
   xml='<urlset'+ns+'>'+pages.map(p=>'<url><loc>'+siteRoot+'/'+l+'/'+p+'</loc>'+(p.startsWith('product/')&&productDates.has(p.slice(7))?'<lastmod>'+productDates.get(p.slice(7))+'</lastmod>':'')+'</url>').join('')+'</urlset>';
 }
 return new Response(prefix+xml,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=600'}});
}
