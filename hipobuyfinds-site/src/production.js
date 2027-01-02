const publicOrigin='https://hipobuyfinds.site';
let activePaths=sitemapPaths,refreshAfter=0,refreshInFlight;
async function productPaths(){
  if(Date.now()<refreshAfter)return activePaths;
  if(!refreshInFlight)refreshInFlight=(async()=>{
    try{
      const response=await fetch('https://cnbuycha.com/sitemap.xml',{signal:AbortSignal.timeout(4000),cf:{cacheEverything:true,cacheTtl:3600}});
      if(!response.ok)throw Error('Catalogue unavailable');
      const xml=await response.text();
      const paths=[...xml.matchAll(/<loc>https:\/\/cnbuycha\.com(\/[a-z-]+\/\d+\.html)<\/loc>/g)].map(match=>match[1]);
      if(paths.length&&xml.trim().endsWith('</urlset>'))activePaths=[...new Set(paths)].sort();
      refreshAfter=Date.now()+3600000;
    }catch{refreshAfter=Date.now()+60000}
    finally{refreshInFlight=null}
  })();
  await refreshInFlight;
  return activePaths;
}
async function sitemap(path){
 const ns=' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',prefix='<?xml version="1.0" encoding="UTF-8"?>';
 let xml;
 if(path==='/sitemap.xml'){
   xml='<sitemapindex'+ns+'>'+Object.keys(locales).map(l=>'<sitemap><loc>'+publicOrigin+'/sitemap-'+l+'.xml</loc></sitemap>').join('')+'<sitemap><loc>'+publicOrigin+'/sitemap-field-notes.xml</loc></sitemap></sitemapindex>';
 }else{
   const l=path.slice(9,-4);
   if(!Object.hasOwn(locales,l))return new Response('Not found',{status:404});
   const pages=['','spreadsheet/','categories/','image-search/','guide/','faq/','articles/',...Object.keys(stories).map(k=>'articles/'+k+'/'),...(await productPaths()).map(p=>'product'+p)];
   xml='<urlset'+ns+'>'+pages.map(p=>'<url><loc>'+publicOrigin+'/'+l+'/'+p+'</loc></url>').join('')+'</urlset>';
 }
 return new Response(prefix+xml,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=600'}});
}

function htmlMetadata(u,l,status){
 const index=status===200&&!u.searchParams.has('q');
 const url=new URL(u.pathname,publicOrigin);
 for(const k of ['page','category','q'])if(u.searchParams.has(k))url.searchParams.set(k,u.searchParams.get(k));
 return '<script async src="https://www.googletagmanager.com/gtag/js?id=G-KR120EB4MK"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-KR120EB4MK")</script><meta name="robots" content="'+(index?'index,follow':'noindex,follow')+'"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><link rel="canonical" href="'+e(url.href)+'">'+Object.keys(locales).map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+e(publicOrigin+url.pathname.replace('/'+l+'/','/'+k+'/')+url.search)+'">').join('');
}
