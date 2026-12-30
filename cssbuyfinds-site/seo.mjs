import {latest} from './feed.mjs'
import paths from './paths.json'
import {langs} from './locales.mjs'
import {articles} from './editorial.mjs'
const origin='https://cssbuyfinds.site',languages=Object.keys(langs),pages=['','spreadsheet/','image-search/','faq/','articles/',...articles.map(x=>'articles/'+x.slug+'/')]
const config={google:'OLRZFkeu2d6bCxDU0hgcnOmkzxZ0C1CktrWni4RJm5k',bing:'5C3F81E3632C3A1AB9E5CF1F80D171BD',ga:'G-YY8Q4KG3DZ'}
const xmlHeaders={'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=300,stale-if-error=3600'}
export function sitemap(titles){
 const urls=languages.flatMap(l=>pages.map(p=>'/'+l+'/'+p))
 if(titles)for(const path of Object.keys(titles))urls.push('/en/product'+path)
 else for(const [cat,ids] of Object.entries(paths))for(const id of ids)urls.push('/en/product/'+cat+'/'+id+'.html')
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(p=>'<url><loc>'+origin+p+'</loc></url>').join('\n')+'\n</urlset>'
}
export async function siteRoute(url){
 const p=url.pathname
 if(url.hostname==='www.cssbuyfinds.site'||url.protocol==='http:')return Response.redirect(origin+(p==='/'?'/en/':p)+url.search,308)
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /_visual/\nSitemap: '+origin+'/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}})
 if(p==='/sitemap.xml')return new Response(sitemap((await latest()).titles),{headers:xmlHeaders})
 if(p==='/')return Response.redirect(origin+'/en/'+url.search,308)
 if(p.startsWith('/_visual/')||['/exchange-rates.json','/currency.js','/favicon.ico'].includes(p))return
 const lang=p.split('/')[1],sub=p.slice(2+lang.length)
 if(languages.includes(lang)){
 if(p==='/'+lang||!p.endsWith('/')&&pages.includes(sub+'/'))return Response.redirect(origin+p+'/'+url.search,308)
 if(pages.includes(sub)||['saved/','guide/','categories/'].includes(sub)||/^product\/[a-z0-9-]+\/\d+\.html$/.test(sub))return
 }
 return new Response('Not found',{status:404,headers:{'X-Robots-Tag':'noindex'}})
}
export function seoMetadata(url,lang,title,status){
 const p=url.pathname, item=url.searchParams.get('item')
 const suffix=item&&/^\/[a-z0-9-]+\/\d+\.html$/.test(item)?'/product'+item:p.slice(lang.length+1)
 const robots=status!==200||p.includes('/saved/')||url.search&&!item?'noindex, follow':'index, follow'
 let head='<meta name="referrer" content="no-referrer"><link rel="canonical" href="'+origin+'/'+lang+suffix+'">'
 if(status===200&&!suffix.includes('saved'))for(const l of [...languages,'x-default'])head+='<link rel="alternate" hreflang="'+l+'" href="'+origin+'/'+(l==='x-default'?'en':l)+suffix+'">'
 if(config.google)head+='<meta name="google-site-verification" content="'+config.google+'">'
 if(config.bing)head+='<meta name="msvalidate.01" content="'+config.bing+'">'
 if(config.ga&&url.hostname==='cssbuyfinds.site')head+='<script async src="https://www.googletagmanager.com/gtag/js?id='+config.ga+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+config.ga+'")</script>'
 return {head,robots}
}
