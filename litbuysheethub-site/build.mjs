import fs from 'node:fs';
const read=file=>fs.readFileSync('src/'+file,'utf8');
const define=(key,value)=>'const '+key+'='+JSON.stringify(value)+';';
const script=['data.js','currency.js','localization.js','detail-upgrade.js','visual.js','editorial-data.js','articles.js','editorial-labels.js','faq.js','production.js','worker.js'];
const bundle=[define('css',['style.css','detail-upgrade.css','piko.css'].map(read).join('\n')),define('visualLibrary',read('visual-library.mjs')),define('visualClient',read('visual-client.js')),define('seed',JSON.parse(read('rates.json'))),...['logo','favicon'].map(k=>define(k,fs.readFileSync('src/brand/'+k+'.png').toString('base64'))),define('catalogChinese',JSON.parse(read('zh-product-names.json'))),...script.map(read)].join('\n');
fs.mkdirSync('dist/server',{recursive:true});fs.writeFileSync('dist/server/index.js',bundle);
