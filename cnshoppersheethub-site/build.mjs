import fs from 'node:fs'
const read=f=>fs.readFileSync('worker/'+f,'utf8')
const js=f=>read(f).replace(/^import .*$/gm,'').replace(/^export (?!default)/gm,'')
const constants={pathGroups:JSON.parse(read("paths.json")),brand:{name:'CNShopper',domain:'cnshopper'},remoteTranslation:true,extraLocales:{},manifestData:JSON.parse(read('index.json')),pdClientSource:read('pdClient.txt'),visualClient:read('visual-client.txt'),theme:read('product.css')+read('theme.css'),CLIENT:read('client.js'),articles:JSON.parse(read('articles.json')),faq:JSON.parse(read('faq.json'))}
const code=Object.entries(constants).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').join('\n')+'\n'+['locales.js','translation.mjs','locales.mjs','catalog.mjs','product.mjs','visual.mjs','index.js','reader.js','production.js','main.js'].map(js).join('\n')
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',code)
