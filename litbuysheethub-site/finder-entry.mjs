import site from './field-entry.mjs'
import {finderView} from './finder.mjs'
import finderCSS from './finder.css.txt'
import finderJS from './finder-client.js.txt'
export default {...site,async fetch(request,env,ctx){
 const url=new URL(request.url)
 if(url.protocol!=='https:'||!['litbuysheethub.site','www.litbuysheethub.site'].includes(url.hostname)||!['GET','HEAD'].includes(request.method))return site.fetch(request,env,ctx)
 const asset={'/finder.css':[finderCSS,'text/css'],'/finder-client.js':[finderJS,'application/javascript']}[url.pathname]
 if(asset)return new Response(request.method==='HEAD'?null:asset[0],{headers:{'content-type':asset[1]+'; charset=utf-8','cache-control':'public,max-age=300'}})
 const response=await site.fetch(request,env,ctx)
 if(request.method!=='GET'||response.status!==200||!response.headers.get('content-type')?.includes('text/html'))return response
 let html=await response.text()
 const lang=html.match(/<html lang=["']?([a-z]{2})\b/)?.[1]||'en'
 const base='/'+lang+'/'
 const categories=html.match(/<a [^>]*href="\/[^/]+\/categories\/">([^<]+)<\/a>/)?.[1]||'Categories'
 if(url.pathname===base||url.pathname==='/'){
  const chips=[...html.matchAll(/<a class="chip " href="([^"]+)">([^<]+)<\/a>/g)].filter(([,href])=>!href.endsWith('=AllProducts')).slice(0,4)
  const links=chips.map(([,href,label])=>'<a href="'+href+'">'+label+'</a>').join('')
  html=html.replace('<div class=links>', '<div class="finder-cats">'+links+'</div><div class=links>')
  if(lang==='en'){
   const summary='Search LitBuy finds by name, photo or Weidian link. Browse shoes and clothing, compare listed prices and inspect available QC photos.'
   html=html.replace(/<title>[^<]*<\/title>/,'<title>LitBuy Spreadsheet | Product Finds, Prices &amp; QC Photos</title>')
   html=html.replace('Explore the Litbuy spreadsheet. Browse product photos, compare listed prices and find your next pick.',summary)
   html=html.replace(/<meta name=["']?description["']?[^>]*>/gi,'').replace('</head>','<meta name="description" content="'+summary+'"></head>')
  }
 }
 if(url.pathname===base+'image-search/'&&url.searchParams.get('panel')==='1'){
  const embedded=html.replace('</head>','<base target="_top"><meta name="robots" content="noindex,follow"><style>header,footer,.vis>h1,.vis>p:first-of-type,.vis .drop{display:none}body,main,.vis{margin:0;padding:6px}.vis .grid{grid-template-columns:repeat(3,minmax(0,1fr))}</style></head>')
  return new Response(embedded,{headers:{'content-type':'text/html; charset=utf-8'}})
 }
 const withDialog=html.replace('</head>','<link rel="stylesheet" href="/finder.css"></head>').replace('<div class=right>','<div class=right><button type="button" class="finder-launch" data-finder aria-haspopup="dialog" aria-label="'+(html.match(/<input type=search[^>]+aria-label="([^"]+)"/)?.[1]||finderView(lang,categories,base).match(/aria-label="([^"]+)"/)[1])+'">⌕</button>').replace('</body>',finderView(lang,categories,base)+'</body>')
 const headers=new Headers(response.headers)
 for(const key of ['Content-Length','Content-Encoding','ETag','Last-Modified'])headers.delete(key)
 return new Response(withDialog,{status:response.status,headers})
}}
