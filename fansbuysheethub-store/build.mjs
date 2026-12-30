import fs from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
const get=f=>fs.readFileSync('src/'+f,'utf8'), bin=f=>fs.readFileSync('src/'+f).toString('base64');
const readingBundles={},editorialNav={};
for(let file of fs.readdirSync('src/content')){
 const l=file.split('.')[0],raw=get('content/'+file),data=JSON.parse(file.endsWith('json')?raw:gunzipSync(Buffer.from(raw,'base64')));
 if(data.faq.length!==60||Object.keys(data).length!==12)throw Error(l);
 if(fs.existsSync('src/extra/'+l+'.json')){
  let add=JSON.parse(get('extra/'+l+'.json'));
  for(let [slug,[heading,copy]] of Object.entries(add))data[slug].splice(2,0,heading,copy);
 }
 editorialNav[l]=data.labels.slice(0,2);
 readingBundles[l]=gzipSync(JSON.stringify(data)).toString('base64');
}
if(Object.keys(readingBundles).length!==24)throw Error('locales');
const vars={paths:JSON.parse(fs.readFileSync('paths.json')),readingBundles,editorialNav,css:get('theme.css'),logoPNG:bin('logo.png'),favicon:bin('favicon.png'),seed:JSON.parse(get('rates.json')),visualLibrary:get('visual-library.mjs'),visualClient:get('visual-client.js')};
const code=Object.entries(vars).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').concat(['data.js','currency.js','localization.js','detail.js','visual.js','editorial.js','production.js','panel.js','worker.js'].map(get)).join('\n');
fs.mkdirSync('dist/server',{recursive:true});fs.writeFileSync('dist/server/index.js',code);
