const publicOrigin='https://pikobuyfindshub.com';
function seoHead(u,l,status){
 if(status!==200||u.searchParams.has('q'))return '<meta name="robots" content="noindex,follow">';
 const url=new URL(publicOrigin+u.pathname);
 for(const k of ['category','page'])if(u.searchParams.has(k))url.searchParams.set(k,u.searchParams.get(k));
 const alt=k=>url.href.replace(publicOrigin+'/'+l+'/',publicOrigin+'/'+k+'/');
 const isCatalog=url.pathname==='/'+l+'/'||url.pathname==='/'+l+'/spreadsheet/';
 const meta=isCatalog?'<meta name="description" content="'+e(messages[l][31])+'">':'';
 return meta+'<link rel="canonical" href="'+e(url.href)+'">'+[...Object.keys(locales),'x-default'].map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+e(alt(k==='x-default'?'en':k))+'">').join('');
}
function seoRoute(u){
 if(u.pathname==='/BingSiteAuth.xml')return new Response('<?xml version="1.0"?><users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});

 if(u.pathname==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html; charset=utf-8'}});
 if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nSitemap: '+publicOrigin+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
 const index=u.pathname==='/sitemap.xml',lang=u.pathname.match(/^\/sitemap-([a-z]+)\.xml$/)?.[1];
 if(!index&&(!lang||!Object.hasOwn(locales,lang)))return null;
 const type=index?'sitemapindex':'urlset',entry=index?'sitemap':'url';
 const paths=index?Object.keys(locales).map(k=>'/sitemap-'+k+'.xml'):['','spreadsheet/','categories/','guide/','articles/',...Object.keys(articles).map(s=>'articles/'+s+'/'),'image-search/',...productPaths.map(p=>'product'+p)].map(p=>'/'+lang+'/'+p);
 return new Response('<?xml version="1.0" encoding="UTF-8"?><'+type+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<'+entry+'><loc>'+publicOrigin+p+'</loc></'+entry+'>').join('')+'</'+type+'>',{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=900'}});
}
