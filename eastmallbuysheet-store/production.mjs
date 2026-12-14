import paths from './dist/paths.json' with {type:'json'}
import {locales,catIds,esc} from './base.js'
import {editorialContent} from './content.js'
import {tags} from './tags.js'
export const base='https://eastmallbuysheet.store'
const langs=Object.keys(locales),staticRoutes=['','spreadsheet','categories','guide','shipping','qc','faq','articles','image-search',...catIds.map(c=>'categories/'+c)]
const xml=(kind,child,urls)=>new Response('<?xml version="1.0" encoding="UTF-8"?>\n<'+kind+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(x=>'<'+child+'><loc>'+base+x+'</loc></'+child+'>').join('\n')+'\n</'+kind+'>',{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=900','X-Content-Type-Options':'nosniff'}})
export function production(u){
 const p=u.pathname
 if(u.origin!==base||p==='/'||/^\/[a-z]{2}$/.test(p)||(/^\/[a-z]{2}\/.+\/$/.test(p))){
  const path=p==='/'?'/en/':/^\/[a-z]{2}$/.test(p)?p+'/':p.length>4?p.replace(/\/+$/,''):p
  return Response.redirect(base+path+u.search,308)
 }
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}})
 if(p==='/sitemap.xml')return xml('sitemapindex','sitemap',langs.map(l=>'/sitemap-'+l+'.xml'))
 const match=p.match(/^\/sitemap-([a-z]{2})\.xml$/)
 if(match&&langs.includes(match[1])){
  const lang=match[1],urls=[...staticRoutes,...editorialContent[lang].articles.map(a=>'articles/'+a.slug),...paths.map(p=>'product'+p)]
  return xml('urlset','url',urls.map(s=>'/'+lang+'/'+s))
 }
}
export function head(u){
 const tail=u.pathname.slice(4),pg=u.searchParams.get('page'),suffix=pg&&/^\d+$/.test(pg)&&Number(pg)>1?'?page='+Number(pg):''
 const canonical=l=>esc(base+'/'+l+'/'+tail+suffix)
 return tags+'<meta name="robots" content="'+(u.searchParams.has('q')?'noindex,follow':'index,follow,max-image-preview:large')+'"><link rel="canonical" href="'+canonical(u.pathname.slice(1,3))+'">'+[...langs,'x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+canonical(l==='x-default'?'en':l)+'">').join('')
}
