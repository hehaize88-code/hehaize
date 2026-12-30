const publicOrigin='https://fansbuysheethub.store'
const measurement='G-2QKZJG5H1B'
const googleCode='oxIDQLVGgMP_Iv2tLZ8C0HPDt2dUkI-g_vzw7b2Ht3o'
const bingCode='5C3F81E3632C3A1AB9E5CF1F80D171BD'
const langs=Object.keys(locales)
const staticPaths=['','spreadsheet/','categories/','image-search/','guide/','articles/',...readingOrder.map(k=>'articles/'+k+'/')]
const homePath=l=>l==='en'?'/':'/'+l+'/'
const relative=(l,p)=>p?'/'+l+'/'+p:homePath(l)
async function siteFiles(u){
 if(u.origin!==publicOrigin)return Response.redirect(publicOrigin+(u.pathname==='/en/'?'/':u.pathname)+u.search,308)
 if(u.pathname==='/en/'||u.pathname==='/en')return Response.redirect(publicOrigin+'/'+u.search,308)
 if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nDisallow: /_reading/\nSitemap: '+publicOrigin+'/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}})
 if(u.pathname==='/sitemap.xml'){
  let products=paths,feed='bundled'
  try{products=Object.keys(await catalogNames());feed=visualNamesCache.sha.slice(0,16)}catch{}
  const urls=[...langs.flatMap(l=>staticPaths.map(p=>relative(l,p))),...products.map(p=>'/en/product'+p)]
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(p=>'<url><loc>'+publicOrigin+p+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'content-type':'application/xml; charset=utf-8','X-Catalog-Version':feed,'cache-control':'public,max-age=300','X-Content-Type-Options':'nosniff'}})
 }
 if(u.pathname==='/BingSiteAuth.xml'&&bingCode)return new Response('<?xml version="1.0"?><users><user>'+bingCode+'</user></users>',{headers:{'content-type':'application/xml'}})
 if(u.pathname.startsWith('/_reading/'))return new Response('404',{status:404})
}
function productionHead(u,l,status){
 if(status!==200)return '<meta name="robots" content="noindex">'
 const p=u.pathname.replace(/^\/[a-z]{2}\//,'').replace(/^\//,'')
 const query=new URLSearchParams()
 if(p==='spreadsheet/'){
  const category=u.searchParams.get('category')
  if(cats.slice(1).includes(category))query.set('category',category)
  if(Number(u.searchParams.get('page'))>1)query.set('page',Math.floor(Number(u.searchParams.get('page'))))
 }
 const link=k=>e(publicOrigin+relative(k,p)+(query.size?'?'+query:''))
 const meta='<meta name="google-site-verification" content="'+e(googleCode)+'"><meta name="msvalidate.01" content="'+e(bingCode)+'">'
 const analytics=measurement?'<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurement+'");</script>':''
 return meta+analytics+(u.searchParams.has('q')?'<meta name="robots" content="noindex,follow">':'')+'<link rel="canonical" href="'+link(l)+'">'+[...langs,'x-default'].map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+link(k==='x-default'?'en':k)+'">').join('')+(!p?readingSchema({'@type':'WebSite',url:publicOrigin+'/',name:'FansBuy Finds',potentialAction:{'@type':'SearchAction',target:publicOrigin+'/en/spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}):'')
}
