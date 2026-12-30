import paths from './dist/paths.json' with {type:'json'}
import {locales,catIds,esc} from './base.js'
import {editorialContent} from './content.js'
import {tags} from './tags.js'
export const base='https://eastmallbuysheet.store'
const langs=Object.keys(locales),staticRoutes=['','spreadsheet','categories','guide','shipping','qc','faq','articles','image-search',...catIds.map(c=>'categories/'+c)]
const xml=(kind,child,urls)=>new Response('<?xml version="1.0" encoding="UTF-8"?>\n<'+kind+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(x=>'<'+child+'><loc>'+base+x+'</loc></'+child+'>').join('\n')+'\n</'+kind+'>',{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=900','X-Content-Type-Options':'nosniff'}})
// Product URLs follow the public catalogue independently of the image fingerprint build.
let cached,expires=0,pending
async function sitemapPaths(){
 if(Date.now()<expires)return cached
 if(!pending)pending=(async()=>{
  try{
   const r=await fetch('https://cnbuycha.com/sitemap.xml',{signal:AbortSignal.timeout(7000),cf:{cacheTtl:600,cacheEverything:true}})
   if(!r.ok)throw Error('Upstream sitemap')
   const body=await r.text()
   const rows=[...new Set(Array.from(body.matchAll(/<loc>https:\/\/cnbuycha\.com(\/[a-z0-9-]+\/\d+\.html)<\/loc>/g),m=>m[1]))]
   if(!body.includes('</urlset>')||rows.length<paths.length||rows.length>49900)throw Error('Incomplete list')
   cached=rows;expires=Date.now()+600000
  }catch{cached??=paths;expires=Date.now()+60000}
  return cached
 })().finally(()=>{pending=null})
 return pending
}
export async function production(u){
 const p=u.pathname
 if(u.origin!==base||p==='/'||/^\/[a-z]{2}$/.test(p)||(/^\/[a-z]{2}\/.+\/$/.test(p))){
  const path=p==='/'?'/en/':/^\/[a-z]{2}$/.test(p)?p+'/':p.length>4?p.replace(/\/+$/,''):p
  return Response.redirect(base+path+u.search,308)
 }
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}})
 if(p==='/sitemap.xml')return xml('sitemapindex','sitemap',langs.map(l=>'/sitemap-'+l+'.xml'))
 const match=p.match(/^\/sitemap-([a-z]{2})\.xml$/)
 if(match&&langs.includes(match[1])){
  const lang=match[1],urls=[...staticRoutes,...editorialContent[lang].articles.map(a=>'articles/'+a.slug),...(await sitemapPaths()).map(p=>'product'+p)]
  return xml('urlset','url',urls.map(s=>'/'+lang+'/'+s))
 }
}
export function head(u){
 const tail=u.pathname.slice(4),pg=u.searchParams.get('page'),suffix=pg&&/^\d+$/.test(pg)&&Number(pg)>1?'?page='+Number(pg):''
 const canonical=l=>esc(base+'/'+l+'/'+tail+suffix)
 return tags+'<meta name="robots" content="'+(u.searchParams.has('q')?'noindex,follow':'index,follow,max-image-preview:large')+'"><link rel="canonical" href="'+canonical(u.pathname.slice(1,3))+'">'+[...langs,'x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+canonical(l==='x-default'?'en':l)+'">').join('')
}
