import fs from 'node:fs'
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8')
const inject=(name,value)=>'const '+name+'='+JSON.stringify(value)+';\n'
const moduleSource=file=>read(file).replace(/^import .*\n/gm,'').replace(/\bexport (?=const |let |async function |function )/g,'')
function wrap(files,bindings){
 const list=bindings.join(',')
 return 'const {'+list+'}=(()=>{\n'+files.map(moduleSource).join('\n')+'\nreturn {'+list+'};})();\n'
}
const worker=[
 inject('css',['theme.css','product.css'].map(read).join('\n')),
 inject('brandIcon',fs.readFileSync('brand/favicon.png').toString('base64')),
 inject('brandLogo',fs.readFileSync('brand/logo.webp').toString('base64')),
 inject('seed',JSON.parse(read('rates-seed.json'))),
 wrap(['money.mjs'],['currencies','ratesResponse','priceTag','moneyScript']),
 wrap(['locale-west.mjs'],['westCopy']),
 wrap(['locale-east.mjs'],['eastCopy']),
 wrap(['catalog-locales.mjs','i18n.mjs'],['languages','copy','pageNames','localName','localOption','sourceQuery']),
 wrap(['source.mjs'],['catalog','detail']),
 wrap(['product.mjs'],['productView']),
 inject('photoSignatures',JSON.parse(read('photo-signatures.json'))),
 moduleSource('visual.mjs'),
 inject('faqEntries',JSON.parse(read('faq.json'))),
 inject('guideA',JSON.parse(read('guides-a.json'))),
 inject('guideB',JSON.parse(read('guides-b.json'))),
 wrap(['editorial-offline.mjs','editorial-translation.mjs'],['editorialTexts']),
 moduleSource('editorial.mjs'),
 inject('productPaths',JSON.parse(read('product-paths.json'))),
 moduleSource('sitemap.mjs'),
 inject('finderClient',read('finder-client.js')),
 inject('finderCSS',read('finder.css')),
 moduleSource('finder.mjs'),
 moduleSource('app.mjs')
]
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',worker.join('\n'))
