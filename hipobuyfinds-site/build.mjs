import fs from 'node:fs';
const read = name => fs.readFileSync('src/' + name, 'utf8');
const define = (name, value) => 'const ' + name + ' = ' + JSON.stringify(value) + ';';
const modules = ['data.js', 'currency.js', 'localization.js', 'detail-upgrade.js', 'visual.js', 'editorial.js', 'production.js', 'search-panel.js', 'worker.js'];
const styles = ['style.css', 'detail-upgrade.css','piko.css','search-panel.css'];
const translated = Object.fromEntries(fs.readdirSync('src/article-locales').filter(f=>f.endsWith('.json')).map(file=>[file.slice(0,-5),JSON.parse(read('article-locales/'+file))]));
const keys = [...new Set(Object.values(translated).flatMap(dict=>Object.keys(dict)))];
const rows = Object.fromEntries(Object.entries(translated).map(([lang,dict])=>[lang,keys.map(key=>dict[key]||null)]));
const worker = [
  define('sitemapPaths',JSON.parse(fs.readFileSync('content/product-paths.json','utf8'))),
  define('articleKeys',keys),
  define('articleRows',rows),
  define('zhQuestions',JSON.parse(fs.readFileSync('content/zh-faq.json','utf8'))),
  define('questions',JSON.parse(fs.readFileSync('content/faq.json','utf8'))),
  define('stories',Object.fromEntries(['spreadsheet','links','images','sizing','shoes','qc','prices','shipping','consolidation','returns'].map(id=>{
    const lines=fs.readFileSync('content/'+id+'.md','utf8').trim().split(/\r?\n/).filter(Boolean);
    lines[0]=lines[0].replace(/^# /,'');
    return [id,lines];
  }))),
  define('css', styles.map(read).join('\n')),
  define('favicon',fs.readFileSync('src/brand/favicon.png').toString('base64')),
  define('visualLibrary',read('visual-library.mjs')),
  define('searchPanelClient',read('search-panel-client.js')),
  define('currencyClient',read('currency-client.js')),
  define('productClient',read('product-client.js')),
  define('visualClient',read('visual-client.js')),
  define('logo',fs.readFileSync('src/brand/logo.png').toString('base64')),
  define('seed', JSON.parse(read('rates.json'))),
  ...modules.map(read)
];
fs.mkdirSync('dist/server', {recursive:true});
fs.writeFileSync('dist/server/index.js', worker.join('\n'));

