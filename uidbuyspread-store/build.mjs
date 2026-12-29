import './prepare.mjs'
import fs from 'node:fs'
const read=x=>fs.readFileSync(x,'utf8'),base=x=>fs.readFileSync(x).toString('base64')
const guides=read('guides.txt').trim().split(/^#(?!#)/m).slice(1).map(s=>{const [head,...body]=s.trim().split('\n'),[slug,title]=head.split('|');return {slug,title,body}})
const lang=['words','locale-east','locale-west','lang'].map(x=>read(x+'.mjs').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n')
const vals={paths:JSON.parse(read("paths.json")),art:Array.from({length:11},(_,n)=>base("art/"+n+".webp")),guides,translated:JSON.parse(read("articles.json")),trans:JSON.parse(read('texts.json')),rates:JSON.parse(read('rates.json')),logo:base('logo.webp'),favicon:base('favicon.png'),PAGE:read('index.html').replace('</style>',()=>read('landing.css')+read('finder.css')+'</style>'),client:'const L=(()=>{'+lang+'\nreturn {copy,languages,localName,localOption,sourceQuery}})();\nconst slugs='+JSON.stringify(guides.map(g=>g.slug))+';\n'+ 'const finderCopy='+read('finder.json')+';\n'+read('finder.js')+'\n'+read('app.js').replace('const h=z[116].map(esc)',()=> 'const h=('+JSON.stringify(Object.fromEntries(Object.entries(JSON.parse(read('texts.json'))).map(([l,v])=>[l,v[116]])))+')[code].map(esc)')}
fs.mkdirSync('dist/server',{recursive:true})
fs.mkdirSync('dist/assets',{recursive:true});fs.writeFileSync('dist/assets/visual',Buffer.concat([fs.readFileSync('visual.bin'),fs.readFileSync('extra49.bin')]))
fs.writeFileSync('dist/server/index.js',read('server.mjs')+Object.entries(vals).map(([k,v])=>'\nconst '+k+'='+JSON.stringify(v)+';').join(''))
fs.writeFileSync('dist/client-check.js',vals.client)
