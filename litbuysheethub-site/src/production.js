const publicOrigin='https://litbuysheethub.site';
const sitemapLanguages=Object.keys(locales);
function htmlMetadata(u,l,status){
 const path=u.pathname, params=u.searchParams, canonical=new URL(path,publicOrigin);
 const noindex=status!==200||params.has('q')||params.has('options')||params.has('match');
 for(const k of ['category','page'])if(params.has(k))canonical.searchParams.set(k,params.get(k));
 const alt=k=>publicOrigin+path.replace(/^\/[^/]+/,'/'+k)+canonical.search;
 const ga=u.hostname==='litbuysheethub.site'&&status===200?`<script async src="https://www.googletagmanager.com/gtag/js?id=G-0B96P4BCGM"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-0B96P4BCGM');</script>`:'';
 return ga+'<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="robots" content="'+(noindex?'noindex,follow':'index,follow')+'"><link rel="canonical" href="'+e(canonical.href)+'">'+sitemapLanguages.map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+e(alt(k))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+e(alt('en'))+'">';
}
async function siteMap(path){
 const wrap=(root,body)=>new Response('<?xml version="1.0" encoding="UTF-8"?><'+root+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+body+'</'+root+'>',{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=900'}});
 if(path==='/sitemap.xml')return wrap('sitemapindex',sitemapLanguages.map(l=>'<sitemap><loc>'+publicOrigin+'/sitemap-'+l+'.xml</loc></sitemap>').join(''));
 const l=path.match(/^\/sitemap-([a-z]+)\.xml$/)?.[1];
 if(!sitemapLanguages.includes(l))return new Response('Not found',{status:404});
 const paths=['','spreadsheet/','categories/','image-search/','guide/','faq/',...articlePaths(l)];
 try{
  const xml=await read('/sitemap.xml');
  const products=new Set(Array.from(xml.matchAll(/<loc>https:\/\/(?:www\.)?cnbuycha\.com(\/[a-z-]+\/\d+\.html)<\/loc>/g),m=>'product'+m[1]));
  if(!products.size)throw Error('Empty upstream sitemap');
  return wrap('urlset',[...paths,...products].map(p=>'<url><loc>'+publicOrigin+'/'+l+'/'+e(p)+'</loc></url>').join(''));
 }catch{return new Response('Sitemap temporarily unavailable',{status:503,headers:{'Retry-After':'120'}})}
}
