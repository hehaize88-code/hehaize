import {langs} from './locales.mjs'
import {keys} from './editorial.mjs'
import {ga,google,bing} from './site.mjs'
export const origin='https://rizzitgosheet.store'
const languages=Object.keys(langs)
const common=['','spreadsheet/','image-search/','faq/','articles/',...keys.map(x=>'articles/'+x+'/')]
const ns=' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
const xml=(name,body)=>new Response('<?xml version="1.0" encoding="UTF-8"?>\n<'+name+ns+'>\n'+body+'</'+name+'>',{headers:{'Content-Type':'application/xml; charset=UTF-8','Cache-Control':'public,max-age=600'}})
const tag=(name,path,date)=>'<'+name+'><loc>'+origin+path+'</loc>'+(date?'<lastmod>'+date+'</lastmod>':'')+'</'+name+'>\n'
export async function machine(path){
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
 if(google&&path==='/'+google)return new Response('google-site-verification: '+google,{headers:{'Content-Type':'text/html'}})
 if(path==='/BingSiteAuth.xml'&&bing)return new Response('<?xml version="1.0"?><users><user>'+bing+'</user></users>',{headers:{'Content-Type':'application/xml'}})
 if(path==='/sitemap.xml')return xml('sitemapindex',languages.map(l=>tag('sitemap','/sitemap-'+l+'.xml')).join('')+tag('sitemap','/sitemap-field-notes.xml'))
 const m=path.match(/^\/sitemap-([a-z]{2})\.xml$/)
 if(!m||!languages.includes(m[1]))return null
 try{
  const r=await fetch('https://cnbuycha.com/sitemap.xml',{cf:{cacheEverything:true,cacheTtl:600}})
  if(!r.ok)throw Error()
  const paths=new Map()
  for(const [,p,extra] of (await r.text()).matchAll(/<loc>https:\/\/(?:www\.)?cnbuycha\.com(\/[a-z0-9-]+\/\d+\.html)<\/loc>([^]*?)<\/url>/gi)){
    const date=extra.match(/<lastmod>(\d{4}-\d\d-\d\d)<\/lastmod>/)?.[1]
    paths.set(p,date&&Number.isFinite(Date.parse(date))&&Date.parse(date)<=Date.now()+86400000?date:null)
  }
  if(!paths.size||paths.size+common.length>50000)throw Error()
  const prefix='/'+m[1]+'/'
  return xml('urlset',common.map(p=>tag('url',prefix+p)).join('')+Array.from(paths,([p,date])=>tag('url',prefix+'item'+p,date)).join(''))
 }catch{return new Response('Catalogue sitemap temporarily unavailable',{status:503,headers:{'Retry-After':'120'}})}
}
export function seo(lang,url,status){
 if(status!==200)return '<meta name="robots" content="noindex">'
 const path=url.pathname.slice(4),href=l=>origin+'/'+l+'/'+path
 return (url.search?'<meta name="robots" content="noindex,follow">':'')+'<link rel="canonical" href="'+href(lang)+'">'+[...languages,'x-default'].map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+href(c==='x-default'?'en':c)+'">').join('')+
 (bing?'<meta name="msvalidate.01" content="'+bing+'">':'')+
 (ga?'<script async src="https://www.googletagmanager.com/gtag/js?id='+ga+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+ga+'");</script>':'')
}
