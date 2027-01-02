const publicOrigin='https://fansbuysheetgrid.com';
function seoHead(u,l,status){
 if(status!==200||u.searchParams.has('q'))return '<meta name="robots" content="noindex,follow">';
 const url=new URL(publicOrigin+u.pathname);
 for(const k of ['category','page'])if(u.searchParams.has(k))url.searchParams.set(k,u.searchParams.get(k));
 const alt=k=>url.href.replace(publicOrigin+'/'+l+'/',publicOrigin+'/'+k+'/');
 return '<link rel="canonical" href="'+e(url.href)+'">'+[...Object.keys(locales),'x-default'].map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+e(alt(k==='x-default'?'en':k))+'">').join('');
}
let sitemapCatalogue;
async function sitemapProductPaths(){
 if(sitemapCatalogue && Date.now()-sitemapCatalogue.time<300000)return sitemapCatalogue.paths;
 try{
  const xml=await read('/sitemap.xml');
  if(!xml.trimEnd().endsWith('</urlset>'))throw Error('Incomplete source sitemap');
  const paths=[...new Set(Array.from(xml.matchAll(/<loc>https:\/\/cnbuycha\.com(\/[a-z-]+\/\d+\.html)<\/loc>/g),m=>m[1]))];
  if(!paths.length)throw Error('Empty source sitemap');
  sitemapCatalogue={time:Date.now(),paths};return paths;
 }catch(error){
  if(sitemapCatalogue)return sitemapCatalogue.paths;
  throw error;
 }
}
async function seoRoute(u){
 if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html; charset=utf-8'}});
 if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nSitemap: '+publicOrigin+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
 const index=u.pathname==='/sitemap.xml',lang=u.pathname.match(/^\/sitemap-([a-z]+)\.xml$/)?.[1];
 if(!index&&(!lang||!Object.hasOwn(locales,lang)))return null;
 const type=index?'sitemapindex':'urlset',entry=index?'sitemap':'url';
 const paths=index?[...Object.keys(locales),'field-notes'].map(k=>'/sitemap-'+k+'.xml'):['','spreadsheet/','categories/','guide/','image-search/','articles/',...readingOrder.map(s=>'articles/'+s+'/'),...(await sitemapProductPaths()).map(p=>'product'+p)].map(p=>'/'+lang+'/'+p);
 return new Response('<?xml version="1.0" encoding="UTF-8"?><'+type+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<'+entry+'><loc>'+publicOrigin+p+'</loc></'+entry+'>').join('')+'</'+type+'>',{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=900'}});
}
