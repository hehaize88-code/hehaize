import fs from 'node:fs'
const read=x=>fs.readFileSync(x,'utf8')
const constants={pathsByCategory:JSON.parse(read("paths.json")),fixed:JSON.parse(read('translations.json')),brand:{name:'BBDBuy',domain:'bbdbuyeu'},extraLocales:{},remoteTranslation:true,manifestData:JSON.parse(read('index.json')),pdClientSource:read('pdClient.txt'),visualClient:read('visual-client.txt'),stories:JSON.parse(read('stories.json')),faqData:JSON.parse(read('faq.json')),clientCode:read('client.js')}
const code=Object.entries(constants).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').join('\n')+'\n'+['catalog.mjs','translation.mjs','lang.js','locales.mjs','product.mjs','visual.mjs','module.js','production.js','app.js'].map(x=>read(x).replace(/^import .*$/gm,'').replace(/^export (?!default)/gm,'')).join('\n').replace('/*CSS*/',()=>['style.css','product.css','extra.css'].map(read).join('\n'))
fs.mkdirSync('dist/server',{recursive:true});fs.writeFileSync('dist/server/index.js',code)
