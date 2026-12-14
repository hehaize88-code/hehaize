const apex='bbdbuysheethub.site',site='https://'+apex
const gaId='G-PD3QK9R1LM',bingToken='5C3F81E3632C3A1AB9E5CF1F80D171BD'
const contentPaths=['','spreadsheet/','categories/','image-search/','faq/','articles/',...stories.map(x=>'articles/'+x.slug+'/')]
let sitemapXML
function serveMap(){
 if(!sitemapXML){
 const pages=[]
 for(const lang of Object.keys(locales)){
  for(const part of contentPaths)pages.push('/'+lang+'/'+part)
  for(const c of categories.slice(1))pages.push('/'+lang+'/spreadsheet/?cat='+c)
 }
 for(const [category,ids] of Object.entries(pathsByCategory))for(const id of ids)pages.push('/en/product/'+category+'/'+id+'.html')
 for(let n=2;n<=Math.ceil(manifestData.catalogCount/60);n++)pages.push('/en/spreadsheet/?page='+n)
 sitemapXML='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>'<url><loc>'+site+p+'</loc></url>').join('\n')+'\n</urlset>'
 }
 return new Response(sitemapXML,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=900'}})
}
function primary(u){
 const p=u.pathname
 if(u.hostname!==apex||u.protocol!=='https:'||p==='/')return Response.redirect(site+(p==='/'?'/en/':p)+u.search,308)
 if(p==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'Content-Type':'text/html; charset=utf-8'}})
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n')
 if(p==='/sitemap.xml')return serveMap()
 if(p==='/BingSiteAuth.xml'&&bingToken)return new Response('<?xml version="1.0" encoding="utf-8"?><users><user>'+bingToken+'</user></users>',{headers:{'Content-Type':'application/xml'}})
 if(/^\/[a-z]{2}\/guide\/?$/.test(p))return Response.redirect(site+p.slice(0,3)+'/faq/',308)
 if(/^\/[a-z]{2}(?:\/(?:spreadsheet|categories|image-search|faq|articles|articles\/[a-z0-9-]+))?$/.test(p))return Response.redirect(site+p+'/'+u.search,308)
 if(/^\/[a-z]{2}\//.test(p)&&!/^\/[a-z]{2}\/(?:(?:spreadsheet|categories|image-search|faq|articles|articles\/[a-z0-9-]+)\/|product\/[a-z0-9-]+\/\d+\.html)?$/.test(p))return new Response('Not found',{status:404})
}
function seoHead(u,l,title,status,data){
 const qs=new URLSearchParams(),cat=u.searchParams.get('cat'),n=Number(u.searchParams.get('page'))
 if(u.pathname.endsWith('/spreadsheet/')){
 if(categories.slice(1).includes(cat))qs.set('cat',cat)
 if(n>1&&Number.isSafeInteger(n))qs.set('page',n)
 }
 const path=u.pathname.slice(3)+(qs.size?'?'+qs:'')
 const canonical=site+'/'+l+path,langs=Object.keys(locales)
 const tag=gaId?' <script async src="https://www.googletagmanager.com/gtag/js?id='+gaId+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+gaId+'",{cookie_domain:"'+apex+'"})</script>':''
 const verify='<meta name="msvalidate.01" content="'+bingToken+'">'
 if(status!==200||u.searchParams.has('q')||u.searchParams.has('sort'))return tag+verify+'<meta name="robots" content="noindex,follow">'
 const plainTitle=plain(title)
 const info=[{'@type':'WebSite',name:'BBDBuy Sheet Hub',url:site+'/en/',potentialAction:{'@type':'SearchAction',target:site+'/'+l+'/spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}}]
 if(path!=='/')info.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'BBDBuy',item:site+'/'+l+'/'},{'@type':'ListItem',position:2,name:plainTitle,item:canonical}]})
 if(path==='/faq/')info.push({'@type':'FAQPage',mainEntity:faqData.map(([q,a])=>({'@type':'Question',name:memo.get(l)?.get(q)||q,acceptedAnswer:{'@type':'Answer',text:memo.get(l)?.get(a)||a}}))})
 if(path.startsWith('/articles/')&&path!=='/articles/')info.push({'@type':'Article',headline:plainTitle,inLanguage:l,mainEntityOfPage:canonical,author:{'@type':'Organization',name:'BBDBuy Sheet Hub'}})
 if(data)info.push({'@type':'Product',name:plainTitle.split(' | ')[0],image:data.images,sku:data.id,url:canonical})
 return verify+tag+'<meta name="description" content="'+esc(plainTitle+' — '+dict[l].intro)+'"><link rel="canonical" href="'+esc(canonical)+'">'+[...langs,'x-default'].map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+esc(site+'/'+(x==='x-default'?'en':x)+path)+'">').join('')+'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':info}).replace(/</g,'\\u003c')+'</script>'
}
