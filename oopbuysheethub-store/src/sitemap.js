const canonicalRoot='https://oopbuysheethub.store';
const xmlHead='<?xml version="1.0" encoding="UTF-8"?>\n';
const ns47=' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
function siteMap47(path){
 const index=path==='/sitemap.xml';
 const lang=path.slice(9,-4);
 if(!index&&!Object.hasOwn(locales,lang))return new Response('Not found',{status:404});
 const tag=index?'sitemap':'url',container=index?'sitemapindex':'urlset';
 const links=index?Object.keys(locales).map(l=>'/sitemap-'+l+'.xml'):
 ['','spreadsheet/','categories/','image-search/','guide/','faq/','articles/',...Object.keys(stories).map(id=>'articles/'+id+'/'),...catalogPaths.map(p=>'product'+p)].map(p=>!p&&lang==='en'?'/':'/'+lang+'/'+p);
 return new Response(xmlHead+'<'+container+ns47+'>\n'+links.map(path=>'<'+tag+'><loc>'+canonicalRoot+path+'</loc></'+tag+'>').join('\n')+'\n</'+container+'>',{headers:{'Content-Type':'application/xml; charset=UTF-8','Cache-Control':'public,max-age=600','X-Content-Type-Options':'nosniff'}});
}
