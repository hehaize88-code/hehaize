import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8')
const locales=['words','locale-east','locale-west','lang'].map(f=>read(f+'.mjs').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n')
const assets={homeText:JSON.parse(read('home.json')),css:read('theme.css')+read('landing.css'),script:read('ui.js'),searchJS:read('visual.js'),logo:fs.readFileSync('logo.webp').toString('base64'),fav:fs.readFileSync('favicon.png').toString('base64'),seed:JSON.parse(read('rates.json')).rates}
const output=['const {copy,languages,localName,localOption,sourceQuery}=(()=>{'+locales+'\nreturn {copy,languages,localName,localOption,sourceQuery}})();',...Object.entries(assets).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';'),'const library='+read('translations.json')+';','const itemKeys='+JSON.stringify(JSON.parse(read('fingerprints.json'))[0])+';const slugs='+JSON.stringify(Array.from(read('guides.txt').matchAll(/^# (\S+) /gm),m=>m[1]))+';',read('labels.js'),read('seller.js'),read('landing.js'),read('worker.mjs')]
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',output.join('\n'))
