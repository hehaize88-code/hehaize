import fs from 'node:fs';
import vm from 'node:vm';
import {gzipSync} from 'node:zlib';
const read = name => fs.readFileSync('src/' + name, 'utf8');
const define = (name, value) => 'const ' + name + ' = ' + JSON.stringify(value) + ';';
const json = path => JSON.parse(fs.readFileSync(path,'utf8'));
const articles = Object.fromEntries(['spreadsheet','links','images','sizing','shoes','qc','prices','shipping','consolidation','returns'].map(id => {
  const lines=fs.readFileSync('content/'+id+'.md','utf8').trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  lines[0]=lines[0].replace(/^# /,'');
  return [id,lines];
}));
const currency = read('currency.js');
const detail = read('detail-upgrade.js');
const bind = detail.slice(detail.indexOf('function pdBind(){'),detail.indexOf('async function upgradedProduct(')).trim();
const detailClient = vm.runInNewContext(bind+'; pdBind.toString()');
const worker=[
  define('detailClient',detailClient),
  define('currencyClient',vm.runInNewContext(currency+'; "(" + moneyScript.toString() + ")()"')),
  define('questions',json('content/faq.json')),define('zhQuestions',json('content/zh-faq.json')),
  define('stories',articles),define('css',['style.css','detail-upgrade.css','theme.css'].map(read).join('\n')),
  define('seed',json('src/rates.json')),read('data.js'),currency,read('localization.js'),detail.replace('pdBind.toString()', 'detailClient'),define('compressedEditorial',Object.fromEntries(fs.readdirSync('src/editorial-locales').map(file=>[file.split('.')[0],gzipSync(fs.readFileSync('src/editorial-locales/'+file)).toString('base64')]))),read('editorial.js'),define('visualClient',read('visual-client.js')),define('visualLibrary',read('visual-library.mjs')),read('visual.js'),define('sitemapSeed',json('src/sitemap-paths.json')),read('sitemap.js'),read('worker.js')
];
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js',worker.join('\n'));