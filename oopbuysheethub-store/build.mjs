import fs from 'node:fs';
import vm from 'node:vm';
const read = name => fs.readFileSync('src/' + name, 'utf8');
const define = (name, value) => 'const ' + name + ' = ' + JSON.stringify(value) + ';';
const json = path => JSON.parse(fs.readFileSync(path,'utf8'));
const articles = Object.fromEntries(['spreadsheet','links','images','sizing','shoes','qc','prices','shipping','consolidation','returns'].map(id => {
  const lines=fs.readFileSync('content/'+id+'.md','utf8').trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  lines[0]=lines[0].replace(/^# /,'');
  return [id,lines];
}));

const currency=read('currency.js');
const detail = read('detail-upgrade.js');
const bind = detail.slice(detail.indexOf('function pdBind(){'),detail.indexOf('async function upgradedProduct(')).trim();
const detailClient = vm.runInNewContext(bind+'; pdBind.toString()');
const worker=[
  define('detailClient',detailClient),

  define('questions',json('content/faq.json')),define('zhQuestions',json('content/zh-faq.json')),
  define('stories',articles),define('css',['style.css','detail-upgrade.css','theme.css'].map(read).join('\n')),
  define('logo',fs.readFileSync('src/brand/logo.png').toString('base64')),
  define('favicon',fs.readFileSync('src/brand/favicon.png').toString('base64')),
  define('currencyClient',vm.runInNewContext(currency+'; "(" + moneyScript.toString() + ")()"')),define('seed',json('src/rates.json')),define('visualClient',read('visual-client.js')),define('visualLibrary',read('visual-library.mjs')),read('visual.js'),currency,read('data.js'),read('localization.js'),detail.replace('pdBind.toString()', 'detailClient'),define('editorialTranslations',Object.fromEntries(fs.readdirSync('src/editorial-locales').map(file=>[file.split('.')[0],json('src/editorial-locales/'+file)]))),read('editorial.js'),read('home.js'),define('catalogPaths',json('src/sitemap-paths.json')),read('sitemap.js'),read('worker.js'),[
    ';{',define('QUICK_LABELS',read('discover-labels.txt').trim()),
    define('QUICK_STYLE',read('discover.css')),
    define('QUICK_CLIENT',read('discover-client.js')+'\nwireDiscovery();'),
    read('discover.js'),'}',read('live-catalog.js')
  ].join('\n')
];
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js',worker.join('\n'));
