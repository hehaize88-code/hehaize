const apex='cnshoppersheethub.site',canonicalRoot='https://'+apex
const gaId='G-7QJCXTYQRD', googleToken='s9drGLnEeHvlyM8X0iPjdPgtXyKRpeH0IAAHXxll0BQ', bingToken='5C3F81E3632C3A1AB9E5CF1F80D171BD'
function headExtras(){
 return (googleToken?'<meta name="google-site-verification" content="'+googleToken+'">':'')+(bingToken?'<meta name="msvalidate.01" content="'+bingToken+'">':'')+(gaId?'<script async src="https://www.googletagmanager.com/gtag/js?id='+gaId+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+gaId+'")</script>':'')
}
const catalogPaths=pathGroups.flatMap((ids,i)=>ids.map(n=>'/'+cats[i+1]+'/'+n+'.html'))
async function mapResponse(){
 const release=await catalogRelease()
 const paths=[]
 for(const lang of Object.keys(locales)){
 const prefix='/'+lang+'/'
 for(const route of ['','spreadsheet/','categories/','image-search/','articles/','faq/',...articles.map(a=>'articles/'+a.slug+'/'),...cats.slice(1).map(c=>'spreadsheet/?category='+c)])paths.push(prefix+route)
 }
 for(const p of release.paths)paths.push('/en/product'+p)
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(p=>'<url><loc>'+canonicalRoot+p+'</loc></url>').join('\n')+'\n</urlset>'
 return new Response(xml,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=120','x-content-type-options':'nosniff'}})
}
function productionRoutes(u){
 const p=u.pathname
 if(u.hostname!==apex||u.protocol!=='https:')return Response.redirect(canonicalRoot+(p==='/'?'/en/':p)+u.search,308)
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nDisallow: /api/\nDisallow: /compare?\nSitemap: '+canonicalRoot+'/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}})
 if(p==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html;charset=utf-8'}})
 if(p==='/BingSiteAuth.xml')return new Response('<?xml version="1.0" encoding="utf-8"?><users><user>'+bingToken+'</user></users>',{headers:{'content-type':'application/xml;charset=utf-8'}})
 if(p==='/sitemap.xml')return mapResponse()
 if(/^\/[a-z]{2}(?:\/(?:spreadsheet|categories|image-search|faq|articles|articles\/[a-z0-9-]+))?$/.test(p))return Response.redirect(canonicalRoot+p+'/'+u.search,308)
 if(/^\/[a-z]{2}\/guide\/$/.test(p))return Response.redirect(canonicalRoot+p.replace('/guide/','/faq/'),308)
 if(/^\/[a-z]{2}\//.test(p)&&!/^\/[a-z]{2}\/(?:(?:faq|spreadsheet|categories|image-search|articles|articles\/[a-z0-9-]+)\/|product\/[a-z0-9-]+\/\d+\.html)?$/.test(p))return new Response('Not Found',{status:404})
}
function normalizedSearch(u){
 const qs=new URLSearchParams()
 if(u.pathname.endsWith('/spreadsheet/')){
 const c=u.searchParams.get('category')
 if(cats.slice(1).includes(c))qs.set('category',c)
 const pg=Number(u.searchParams.get('page'));if(pg>1&&Number.isInteger(pg))qs.set('page',pg)
 }
 return qs.size?'?'+qs:''
}
