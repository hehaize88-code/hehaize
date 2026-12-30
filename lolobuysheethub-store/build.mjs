import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
const read = name => fs.readFileSync('src/' + name, 'utf8');
const define = (name, value) => 'const ' + name + ' = ' + JSON.stringify(value) + ';';
const modules = ['data.js', 'currency.js', 'localization.js', 'detail-upgrade.js', 'visual.js', 'production.js', 'editorial.js', 'panel.js','worker.js'];
const styles = ['style.css', 'detail-upgrade.css','piko.css','panel.css'];
const articleSlugs = 'spreadsheet image-search weidian-links warehouse-qc shipping-estimate parcel-consolidation size-guide price-and-currency first-order after-sales'.split(' ');
const editionLabels = JSON.parse(fs.readFileSync('content/labels.json', 'utf8'));
const lines = name => fs.readFileSync('content/'+name,'utf8').trim().split(/\r?\n/);
const posts = Object.fromEntries(articleSlugs.map(slug => {
  const [title,...body]=lines(slug+'.md');
  return [slug,[title.replace(/^# /,''),...body]];
}));
const questions=lines('faq.txt');
const faq=questions.filter((_,i)=>i%2===0).map((q,i)=>[q,questions[i*2+1]]);
const packedEditions={en:gzipSync(JSON.stringify({posts,faq,labels:editionLabels.en})).toString('base64')};
for(const lang of Object.keys(editionLabels).filter(l=>l!=='en')){
  packedEditions[lang]=fs.readFileSync('content/locales/'+lang+'.json.gz').toString('base64');
}
const worker = [
  define('routes',JSON.parse(fs.readFileSync('routes.json','utf8'))),
  define("articleSlugs",articleSlugs),define("editionLabels",editionLabels),define("packedEditions",packedEditions),
  define('css', styles.map(read).join('\n')),
  define('favicon',fs.readFileSync('src/brand/favicon.png').toString('base64')),
  define('visualLibrary',read('visual-library.mjs')),
  define('visualClient',read('visual-client.js')),
  define('logo',fs.readFileSync('src/brand/logo.png').toString('base64')),
  define('seed', JSON.parse(read('rates.json'))),
  ...modules.map(read)
];
fs.mkdirSync('dist/server', {recursive:true});
fs.writeFileSync('dist/server/index.js', worker.join('\n'));
