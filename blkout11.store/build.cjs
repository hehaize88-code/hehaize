const es=require('esbuild'),fs=require('fs'),z=require('zlib'),React=require('react'),render=require('react-dom/server').renderToString
const config={bundle:true,jsx:'automatic',minify:true,define:{'process.env.NODE_ENV':'"production"'}}
es.buildSync({...config,entryPoints:['client.tsx'],outfile:'public/site.js'})
es.buildSync({...config,entryPoints:['app/journal.tsx'],outfile:'.ssr.cjs',platform:'node',packages:'external'})
const Journal=require('./.ssr.cjs').default,items=require('./app/data.json'),langs=Object.keys(require('./app/langs.json')),base='https://blkout11.store',url=(l,s='')=>base+(l==='en'?'/':'/'+l+'/')+(s?'review/'+s:'')
const esc=v=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),json=v=>JSON.stringify(v).replaceAll('<','\\u003c')
fs.mkdirSync('pages',{recursive:true});fs.copyFileSync('app/globals.css','public/site.css')
for(const locale of langs){
const tr=locale==='en'?{ui:require('./app/en.json'),articles:{}}:require('./public/languages/'+locale+'.json'),more=require('./public/languages/'+locale+'-notes.json'),u=tr.ui,pages={}
for(const [i,a] of [...items,null].entries()){
const slug=a?.slug||'',canonical=url(locale,slug),title=(a?u[42+i*3]:u[1]+' · '+u[9]+' · '+u[11])+' | BLKOUT11',desc=a?u[43+i*3]:[u[7],u[42],u[57],u[60]].join(' · '),props={locale,slug,dict:{ui:u,articles:a&&locale!=='en'?{[a.i]:tr.articles[a.i]}:{}},more}
if(a&&locale!=='en'&&!tr.articles[a.i]?.length)throw Error(canonical)
const markup=render(React.createElement(Journal,props)),pic=base+'/'+(a?a.i+(a.topic==='Player stories'?'match.jpg':'-0.jpg'):'cover.webp')
if(!markup.includes('BLKOUT')||!markup.includes('h1'))throw Error(canonical)
const schema={'@context':'https://schema.org','@type':a?'Article':'WebSite',url:canonical,inLanguage:locale,name:title,description:desc,image:pic,...a?{headline:u[42+i*3],author:{'@type':'Organization',name:'BLKOUT11'},datePublished:'2026-12-28'}:{}}
pages[slug]='<!doctype html><html lang="'+locale+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+canonical+'">'+[...langs,'x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+url(l==='x-default'?'en':l,slug)+'">').join('')+'<meta property="og:image" content="'+pic+'"><meta property="og:title" content="'+esc(title)+'"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/site.css?v=discussion2"><script type="application/ld+json">'+json(schema)+'</script><!--tags--></head><body><div id="root">'+markup+'</div><script type="application/json" id="props">'+json(props)+'</script><script defer src="/site.js?v=discussion3"></script></body></html>'
}
fs.writeFileSync('pages/'+locale+'.bin',z.gzipSync(JSON.stringify(pages),{level:9}))
}
fs.writeFileSync('routes.json',JSON.stringify({langs,slugs:items.map(a=>a.slug),assets:fs.readdirSync('public').filter(a=>a!=='languages')}))
console.log(langs.length*(items.length+1),'pages built')
