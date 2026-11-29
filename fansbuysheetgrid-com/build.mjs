import fs from 'node:fs';
const read = name => fs.readFileSync('src/' + name, 'utf8');
const define = (name, value) => 'const ' + name + ' = ' + JSON.stringify(value) + ';';
const modules = ['data.js', 'currency.js', 'localization.js', 'detail-upgrade.js', 'visual.js', 'seo.js', 'worker.js'];
const styles = ['style.css', 'detail-upgrade.css'];
const worker = [
  define('productPaths', JSON.parse(fs.readFileSync('paths.json','utf8'))),
  define('css', styles.map(read).join('\n')),
  define('seed', JSON.parse(read('rates.json'))),
  define('logo', read('brand/logo.svg')),

  define('favicon',fs.readFileSync('src/brand/favicon.png').toString('base64')),
  define('visualLibrary',read('visual-library.mjs')),
  define('visualClient',read('visual-client.js')),
  ...modules.map(read)
];
fs.mkdirSync('dist/server', {recursive:true});
fs.writeFileSync('dist/server/index.js', worker.join('\n'));
