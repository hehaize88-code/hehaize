import paths from './paths.json'
import {langs} from './locales.mjs'
import {articles} from './editorial.mjs'
import {tracking,checks} from './production.mjs'
const host='https://itaobuyfinds.site',languages=Object.keys(langs)
const sections=['','spreadsheet/','faq/','image-search/','articles/',...articles.map(a=>'articles/'+a.slug+'/')]
const products=Object.entries(paths).flatMap(([cat,ids])=>ids.map(id=>'product/'+cat+'/'+id+'.html'))
const valid=new Set(products)
let xml
function sitemap(){
 const urls=[...languages.flatMap(l=>sections.map(s=>'/'+l+'/'+s)),...products.map(p=>'/en/'+p)]
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(p=>'<url><loc>'+host+p+'</loc></url>').join('\n')+'\n</urlset>'
}
export function siteRoute(u){
 if(u.origin!==host)return Response.redirect(host+u.pathname+u.search,308)
 const path=u.pathname
 if(path==='/googledec2538cb510c9a8.html')return new Response('google-site-verification: googledec2538cb510c9a8.html',{headers:{'content-type':'text/html'}})
 if(path==='/BingSiteAuth.xml')return new Response('<?xml version="1.0"?><users><user>5C3F81E3632C3A1AB9E5CF1F80D171BD</user></users>',{headers:{'content-type':'application/xml'}})
 if(path==='/')return Response.redirect(host+'/en/'+u.search,308)
 if(path==='/sitemap.xml')return new Response(xml||=sitemap(),{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=900'}})
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+host+'/sitemap.xml\n')
 if(path.startsWith('/_visual/')||['/photo-for-search','/currency.js','/exchange-rates.json','/favicon.ico'].includes(path))return
 const [,lang,...parts]=path.split('/'),part=parts.join('/')
 if(languages.includes(lang)){
 if(path==='/'+lang||sections.includes(part+'/')&&part)return Response.redirect(host+path+'/'+u.search,308)
 if(sections.includes(part)||part==='saved/'||valid.has(part)||/^product\/[a-z0-9-]+\/\d+\.html$/.test(part))return
 }
 return new Response('404',{status:404,headers:{'x-robots-tag':'noindex'}})
}
export function seoMetadata(u,l,title,status){
 const suffix=u.pathname.slice(4),key=u.searchParams.get('item')
 const canon=valid.has('product'+key)?'/'+l+'/product'+key:u.pathname
 const robots=status!==200||suffix==='saved/'||['item','q','sort','cat','page','category','size'].some(k=>u.searchParams.has(k))?'noindex,follow':'index,follow,max-image-preview:large'
 const tags=languages.concat('x-default').map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+host+'/'+(k==='x-default'?'en':k)+'/'+canon.slice(4)+'">').join('')
 return {robots,head:checks+tracking+'<meta name="robots" content="'+robots+'"><link rel="canonical" href="'+host+canon+'">'+tags}
}
