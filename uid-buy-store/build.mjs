import fs from 'node:fs'
const read=x=>fs.readFileSync(x,'utf8'),lines=f=>read(f).trim().split('\n').filter(Boolean)
const dict=['words','locale-east','locale-west','lang','match'].map(x=>read(x+'.mjs').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n')
const GUIDES=lines('topics.txt').map((row,i)=>{
 const f='articles/'+String(i+1).padStart(2,'0'),a=fs.existsSync(f)?lines(f):[]
 return [...row.split('|'),a.map(x=>x.replace(/^## /,'')),a.flatMap((x,i)=>x.startsWith('## ')?[i]:[])]
})
const resources=Object.fromEntries(fs.readdirSync('home').map(f=>['/home/'+f,fs.readFileSync('home/'+f).toString('base64')]))
const APP='const landingText='+read('home-text.json')+';\n'+dict+'\n'+read('visual-labels.js')+'\n'+read('app.js')
const defs={PATHS:JSON.parse(read('paths.json')),resources,APP,PHRASES:lines("phrases.txt"),GUIDES,FAQ:lines('faq.txt').map(x=>x.split('|')),LABELS:lines('labels.txt'),LOCALES:JSON.parse(read('locales.json')),LOGO:fs.readFileSync('logo.webp').toString('base64'),FAV:fs.readFileSync('favicon.png').toString('base64'),RATES:JSON.parse(read('rates.json')),MANIFEST:JSON.parse(read('visual.json')),PAGE:read('index.html').replace('</style>',()=>read('landing.css')+'</style>')}
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',['server.mjs','localize.js','options.js','api.js','seo.js'].map(read).join('\n;\n')+'\n'+Object.entries(defs).map(([k,v])=>'const '+k+'='+JSON.stringify(v)).join('\n'))
new Function(APP)
