const publicOrigin='https://hipobuysheetgrid.com';
async function catalogSitemapPaths(){
 try{
  const response=await fetch('https://cnbuycha.com/sitemap.xml',{cf:{cacheEverything:true,cacheTtl:600},signal:AbortSignal.timeout(4500)});
  if(!response.ok)return sitemapPaths;
  const xml=await response.text();
  if(!xml.trimEnd().endsWith('</urlset>'))return sitemapPaths;
  const paths=[...new Set(Array.from(xml.matchAll(/<loc>https:\/\/cnbuycha\.com(\/[a-z-]+\/\d+\.html)<\/loc>/g),match=>match[1]))];
  return paths.length?paths:sitemapPaths;
 }catch{return sitemapPaths}
}
async function sitemap(path){
 const languages=Object.keys(locales);
 const ns='http://www.sitemaps.org/schemas/sitemap/0.9';
 let document;
 if(path==='/sitemap.xml'){
  document='<sitemapindex xmlns="'+ns+'">'+[...languages,'field-notes'].map(l=>'<sitemap><loc>'+publicOrigin+'/sitemap-'+l+'.xml</loc></sitemap>').join('')+'</sitemapindex>';
 }else{
  const l=languages.find(lang=>path==='/sitemap-'+lang+'.xml');
  if(!l)return new Response('Not found',{status:404});
  const routes=['','spreadsheet/','categories/','guide/','image-search/','faq/','articles/',...Object.keys(stories).map(slug=>'articles/'+slug+'/'),...(await catalogSitemapPaths()).map(path=>'product'+path)];
  document='<urlset xmlns="'+ns+'">'+routes.map(route=>'<url><loc>'+publicOrigin+'/'+l+'/'+route+'</loc></url>').join('')+'</urlset>';
 }
 return new Response('<?xml version="1.0" encoding="UTF-8"?>'+document,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=600'}});
}
function htmlMetadata(u,l,status){
 const canonical=new URL(u.pathname,publicOrigin);
 for(const key of ['page','q','category'])if(u.searchParams.has(key))canonical.searchParams.set(key,u.searchParams.get(key));
 const index=status===200&&!canonical.searchParams.has('q')?'index,follow':'noindex,follow';
 return '<script async src="https://www.googletagmanager.com/gtag/js?id=G-V211LN3E8Y"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-V211LN3E8Y")</script><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="robots" content="'+index+'"><link rel="canonical" href="'+e(canonical.href)+'">'+[...Object.keys(locales),'x-default'].map(lang=>'<link rel="alternate" hreflang="'+lang+'" href="'+e(canonical.href.replace('/'+l+'/', '/'+(lang==='x-default'?'en':lang)+'/'))+'">').join('');
}
