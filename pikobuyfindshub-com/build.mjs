import fs from 'node:fs';
const read = name => fs.readFileSync('src/' + name, 'utf8');
const define = (name, value) => 'const ' + name + ' = ' + JSON.stringify(value) + ';';
const modules = ['data.js', 'currency.js', 'localization.js', 'detail-upgrade.js', 'visual.js','seo.js','reading.js', 'worker.js'];
const styles = ['style.css', 'detail-upgrade.css','piko.css'];
const worker = [
  define('productPaths',JSON.parse(fs.readFileSync('paths.json','utf8'))),
  define('readingEditions',fs.existsSync('src/editions') ? Object.fromEntries(fs.readdirSync('src/editions').filter(f=>f.endsWith('.json.gz')).map(f=>[f.split('.')[0],fs.readFileSync('src/editions/'+f).toString('base64')])) : {}),
  define('readingLabels',JSON.parse(read('reading-labels.json'))),
  define('questions',read('questions.txt').trim().split(/\n\s*\n/).map(pair=>pair.split('\n'))),
  define('articles',Object.fromEntries(fs.readdirSync('src/reading').map(file=>[file.slice(0,-3),read('reading/'+file).trim().split(/\n+/).filter(Boolean)]))),
  define('css', styles.map(read).join('\n')),
  define('favicon',fs.readFileSync('src/brand/favicon.png').toString('base64')),
  define('seed', JSON.parse(read('rates.json'))),
  define('visualLibrary',read('visual-library.mjs')),
  define('visualClient',read('visual-client.js')),
  ...modules.map(read)
];
fs.mkdirSync('dist/server', {recursive:true});
fs.writeFileSync('dist/server/index.js', worker.join('\n'));
