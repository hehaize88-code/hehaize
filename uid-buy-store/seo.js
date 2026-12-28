const canonicalOrigin='https://uid-buy.store'
const pages={'/':'UIDBuy Spreadsheet | Search Finds, Photos & Weidian Links','/spreadsheet':'UIDBuy Spreadsheet – Search Products and Prices','/categories':'UIDBuy Product Categories','/image-search':'UIDBuy Image Search','/guides':'UIDBuy Buying Guides','/faq':'UIDBuy Frequently Asked Questions'}
const htmlEscape=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const notFound=()=>new Response('Not found',{status:404,headers:{'X-Robots-Tag':'noindex'}})
function special(u){
 if(u.hostname!==new URL(canonicalOrigin).hostname||u.protocol!=='https:')return Response.redirect(canonicalOrigin+u.pathname+u.search,308)
 if(u.pathname==='/robots.txt')return file('User-agent: *\nAllow: /\nSitemap: '+canonicalOrigin+'/sitemap.xml\nSitemap: '+canonicalOrigin+'/sitemap-new-products.xml\n','text/plain; charset=utf-8',300)
 if(u.pathname==='/googledec2538cb510c9a8.html')return file('google-site-verification: googledec2538cb510c9a8.html','text/html; charset=utf-8',300)
 if(u.pathname==='/sitemap.xml'||u.pathname==='/sitemap-new-products.xml'){
 const paths=u.pathname==='/sitemap-new-products.xml'?JSON.parse(NEWIMAGES).map(([p])=>'/product'+p):[...Object.keys(pages),...GUIDES.map(x=>'/guides/'+x[0]),...PATHS.map(x=>'/product'+x)]
 return file('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(p=>'<url><loc>'+canonicalOrigin+p+'</loc></url>').join('\n')+'\n</urlset>','application/xml; charset=utf-8',900)
 }
}
async function pageResponse(u,headers){
 const path=u.pathname,g=GUIDES.find(x=>path==='/guides/'+x[0]),item=path.startsWith('/product/')?path.slice(8):null,canonical=canonicalOrigin+path
 if(!g&&!Object.hasOwn(pages,path)&&!item)return notFound()
 let title=g?g[1]+' | UIDBuy':pages[path],desc=g?g[2]:'Browse UIDBuy spreadsheet finds, compare product photos and prices, and read independent buying, QC and delivery guides.',body='',schema=[]
 const anchor=(href,s)=>'<a href="'+htmlEscape(href)+'">'+htmlEscape(s)+'</a>'
 const list=GUIDES.map(([slug,name])=>'<p>'+anchor('/guides/'+slug,name)+'</p>').join('')
 if(g){
 body='<article class="story"><h1>'+g[1]+'</h1>'+g[3].map((x,i)=>g[4].includes(i)?'<h2>'+htmlEscape(x)+'</h2>':'<p>'+htmlEscape(x)+'</p>').join('')+'</article>'
 schema.push({'@type':'Article',headline:g[1],description:desc,mainEntityOfPage:canonical})
 }else if(item){
 if(!/^\/[\w-]+\/\d+\.html$/.test(item))return notFound()
 const r=await fetch(origin+item,{cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':300,'400-599':0}},signal:AbortSignal.timeout(12000)})
 if(r.status===404||r.status===410)return notFound()
 const source=await r.text()
 if(!r.ok||!source.includes('gallery-track'))return new Response('Catalog temporarily unavailable',{status:503,headers:{'Retry-After':'60'}})
 const d=parse(source,true)
 if(!d.title||!d.photos.length)return notFound()
 title=d.title+' | UIDBuy Spreadsheet'
 desc='Compare '+d.title+' photos and available styles. Check the selected item on UIDBuy before ordering.'
 const images=d.photos.map(x=>new URL(x,canonicalOrigin).href)
 body='<article class="narrow"><h1>'+htmlEscape(d.title)+'</h1><p>'+htmlEscape(desc)+'</p><img style="max-width:410px" src="'+htmlEscape(images[0])+'" alt="'+htmlEscape(d.title)+'">'+(d.price?'<p>USD '+htmlEscape(d.price)+'</p>':'')+(d.id?anchor('https://www.uidbuy.com/product/3/'+d.id,'Open on UIDBuy'):'')+'</article>'
 schema.push({'@type':'Product',name:d.title,image:images,description:desc,...d.id&&{productID:d.id},...Number(d.price)>0&&d.id&&{offers:{'@type':'Offer',priceCurrency:'USD',price:d.price,url:'https://www.uidbuy.com/product/3/'+d.id}}})
 }else if(path==='/faq'){
 body='<h1>'+title+'</h1>'+FAQ.map(([q,a])=>'<details><summary>'+htmlEscape(q)+'</summary>'+htmlEscape(a)+'</details>').join('')
 schema.push({'@type':'FAQPage',mainEntity:FAQ.map(([name,a])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text:a}}))})
 }else{
 body='<h1>'+title+'</h1><p>'+desc+'</p>'+Object.entries(pages).map(([url,name])=>anchor(url,name)).join(' · ')+(path==='/'||path==='/guides'?list:'')
 if(path==='/'){
  desc='Search the UIDBuy spreadsheet by product name, image or Weidian link. Browse new finds, compare styles and prices, and check available QC photos.'
  const newest=Object.entries(JSON.parse(TITLES)).slice(0,10)
  body='<h1>UIDBuy Spreadsheet</h1><p>'+desc+'</p><form class="search" action="/spreadsheet"><input name="q" type="search" aria-label="Search" placeholder="Search items, brands, categories…"><button class="btn primary">Search</button></form>'+anchor('/spreadsheet','All products')+' · '+anchor('/image-search','Image search')+' · '+anchor('/categories','Categories')+'<h2>Latest products</h2>'+newest.map(([p,n])=>anchor('/product'+p,n)).join(' · ')+'<h2>Buying guides</h2>'+list+anchor('/faq','FAQ')
  schema.push({'@type':'ItemList',name:'Latest products',itemListElement:newest.map(([p,n],i)=>({'@type':'ListItem',position:i+1,url:canonicalOrigin+'/product'+p,name:n}))})
 }
 if(path==='/')schema.push({'@type':'WebSite',url:canonical,name:'UIDBuy Spreadsheet',potentialAction:{'@type':'SearchAction',target:canonicalOrigin+'/spreadsheet?q={search_term_string}','query-input':'required name=search_term_string'}})
 if(path==='/spreadsheet')body+=PATHS.slice(0,60).map(p=>'<p>'+anchor('/product'+p,p.slice(1,-5))+'</p>').join('')
 }
 if(path!=='/')schema.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:canonicalOrigin+'/'},{'@type':'ListItem',position:2,name:title,item:canonical}]})
 const tags='<title>'+htmlEscape(title)+'</title><meta name="description" content="'+htmlEscape(desc)+'"><link rel="canonical" href="'+canonical+'">'+(u.searchParams.has('q')?'<meta name="robots" content="noindex,follow">':'')+'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':schema}).replaceAll('<','\\u003c')+'</script>'
 return new Response(PAGE.replace('<!--story-->',()=>body).replace('<title>UIDBuy Spreadsheet</title>',()=>tags),{headers})
}
