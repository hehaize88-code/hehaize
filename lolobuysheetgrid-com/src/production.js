const publicOrigin='https://lolobuysheetgrid.com';
const langs=Object.keys(locales).filter(l=>messages[l]);
const xmlHeader='<?xml version="1.0" encoding="UTF-8"?>';
const ns='http://www.sitemaps.org/schemas/sitemap/0.9';
function xml(body){return new Response(xmlHeader+body,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=1800'}})}
async function sitemap(path){
 if(path==='/sitemap.xml')return xml('<sitemapindex xmlns="'+ns+'">'+[...langs,'field-notes'].map(l=>'<sitemap><loc>'+publicOrigin+'/sitemap-'+l+'.xml</loc></sitemap>').join('')+'</sitemapindex>');
 const lang=langs.find(l=>path==='/sitemap-'+l+'.xml');
 if(!lang)return new Response('Not found',{status:404});
 const get=async path=>{const res=await visualResponse(new Request(publicOrigin+'/_visual'+path));if(!res.ok)throw Error();return res.json()};
 try{
 let paths;
 try{
 const source=await read('/sitemap.xml');
 if(!source.trimEnd().endsWith('</urlset>'))throw Error('Incomplete source sitemap');
 paths=[...new Set(Array.from(source.matchAll(/<loc>https:\/\/cnbuycha\.com(\/[a-z-]+\/\d+\.html)<\/loc>/g),m=>m[1]))];
 if(!paths.length)throw Error('Empty source sitemap');
 }catch{
 const manifest=await get('/catalog-image-index.json');
 if(!/^\/assets\/visual-index\/[a-f0-9]{16}\/titles\.json$/.test(manifest.titles.url))throw Error();
 paths=Object.keys(await get(manifest.titles.url)).filter(p=>productPath.test(p));
 if(!paths.length||paths.length!==manifest.indexedProductCount)throw Error();
 }
 return xml('<urlset xmlns="'+ns+'">'+['','spreadsheet/','categories/','guide/','image-search/','faq/','articles/',...articleSlugs.map(s=>'articles/'+s+'/'),...paths.map(p=>'product'+p)].map(p=>'<url><loc>'+publicOrigin+'/'+lang+'/'+p+'</loc></url>').join('')+'</urlset>');
 }catch{return new Response('Catalogue temporarily unavailable',{status:503,headers:{'Retry-After':'60'}})}
}
function htmlMetadata(u,l,status){
 const canon=new URL(u.pathname,publicOrigin);
 for(const key of ['page','category','q'])if(u.searchParams.has(key))canon.searchParams.set(key,u.searchParams.get(key));
 const links=langs.map(lang=>'<link rel="alternate" hreflang="'+lang+'" href="'+e(canon.href.replace('/'+l+'/','/'+lang+'/'))+'">').join('');
 return '<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="robots" content="'+(status===200&&!u.searchParams.has('q')?'index,follow':'noindex,follow')+'"><link rel="canonical" href="'+e(canon.href)+'">'+links+'<link rel="alternate" hreflang="x-default" href="'+e(canon.href.replace('/'+l+'/','/en/'))+'"><script async src="https://www.googletagmanager.com/gtag/js?id=G-9FTMHCCXTB"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-9FTMHCCXTB")</script>';
}
