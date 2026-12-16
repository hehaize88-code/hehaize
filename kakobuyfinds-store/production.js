import app from './app.js'
import {locales,source,parseCards,cats,esc} from './dictionary.js'
import guides from './src/articles.js'
const host='kakobuyfinds.store',root='https://'+host
const analytics=`<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><script async src="https://www.googletagmanager.com/gtag/js?id=G-J96YK54YNE"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-J96YK54YNE');</script>`
function xml(paths,index=false){
 const [wrap,item]=index?['sitemapindex','sitemap']:['urlset','url']
 const body=[...new Set(paths)].map(p=>'<'+item+'><loc>'+esc(root+p)+'</loc></'+item+'>').join('')
 return new Response('<?xml version="1.0" encoding="UTF-8"?><'+wrap+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+body+'</'+wrap+'>',{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=900'}})
}
const block=8
async function sitemap(path){
 if(path==='/sitemap-pages.xml')return xml(['/',...Object.keys(locales).flatMap(l=>['','spreadsheet/','image-search/','categories/','articles/','faq/',...guides.map(g=>'articles/'+g.slug+'/'),...cats.slice(1).map(c=>'spreadsheet/?category='+c)].filter(s=>l!=='en'||s).map(s=>'/'+l+'/'+s))])
 const m=path.match(/^\/sitemap-products-([1-9]\d*)\.xml$/)
 if(!m&&path!=='/sitemap.xml')return new Response('Not found',{status:404})
 const first=await source('/AllProducts/?page=1')
 const total=Number((first.match(/class="results-summary"[^>]*>\s*([\d,]+)/i)?.[1]||first.match(/Browse ([\d,]+) China shopping/i)?.[1]||'').replaceAll(',',''))
 if(!total)throw Error('Missing count')
 const pages=Math.ceil(total/60),parts=Math.ceil(pages/block)
 if(!m)return xml(['/sitemap-pages.xml',...Array.from({length:parts},(_,i)=>'/sitemap-products-'+(i+1)+'.xml')],true)
 if(+m[1]>parts)return new Response('Not found',{status:404})
 const start=(+m[1]-1)*block
 const groups=await Promise.all(Array.from({length:Math.min(block,pages-start)},async(_,i)=>{
 const n=start+i+1,rows=parseCards(n===1?first:await source('/AllProducts/?page='+n))
 if(rows.length<Math.min(60,total-60*(n-1)))throw Error('Incomplete page')
 return rows.map(x=>'/en/product'+x.path)
 }))
 return xml(groups.flat())
}
export default {async fetch(req){
 const u=new URL(req.url),p=u.pathname
 if(u.hostname==='www.'+host||u.protocol==='http:')return Response.redirect(root+p+u.search,308)
 if(p==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html'}})
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /visual/\nDisallow: /api/\nSitemap: '+root+'/sitemap.xml\n')
 if(p.startsWith('/sitemap'))try{return await sitemap(p)}catch{return new Response('Retry later',{status:503,headers:{'Retry-After':'120'}})}
 if(p==='/en/'||p==='/en')return Response.redirect(root+'/'+u.search,308)
 const r=await app.fetch(req)
 if(!r.headers.get('content-type')?.includes('text/html')||!r.ok)return r
 const lang=p.split('/')[1]||'en',tail=p.split('/').slice(2).join('/')
 const params=new URLSearchParams()
 if(tail==='spreadsheet/'){
 const c=u.searchParams.get('category'),page=parseInt(u.searchParams.get('page'))
 if(cats.slice(1).includes(c))params.set('category',c)
 if(page>1)params.set('page',page)
 }
 const href=l=>esc(root+(l==='en'&&!tail?'/':'/'+l+'/'+tail)+(params.size?'?'+params:''))
 const index=u.hostname===host&&!u.searchParams.get('q')&&!u.searchParams.get('sort')&&!p.includes('/catalog-check')
 const seo='<meta name="robots" content="'+(index?'index,follow,max-image-preview:large':'noindex,follow')+'"><link rel="canonical" href="'+href(lang)+'">'+Object.keys(locales).concat('x-default').map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+href(l==='x-default'?'en':l)+'">').join('')
 const html=(await r.text()).replace('<meta name=robots content="noindex,nofollow">',seo+(u.hostname===host?analytics:'')).replaceAll('href="/en/"','href="/"')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})
}}
