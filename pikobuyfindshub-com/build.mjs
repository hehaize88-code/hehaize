import {createHash} from 'node:crypto';
import {dirname} from 'node:path';
import fs from 'node:fs';
const read = name => fs.readFileSync('src/' + name, 'utf8');
const define = (name, value) => 'const ' + name + ' = ' + JSON.stringify(value) + ';';
const modules = ['data.js', 'currency.js', 'localization.js', 'detail-upgrade.js', 'visual.js','seo.js','reading.js','finder.js', 'worker.js'];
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
const script = worker.join('\n');
fs.writeFileSync('dist/server/index.js', script);

// Render the same canonical routes as the application, once per deployment.
const {default: app} = await import('data:text/javascript;base64,' + Buffer.from(script).toString('base64'));
const output = 'dist/sitemaps';
fs.mkdirSync(output, {recursive:true});
// Ship an immutable, checksum-verified image index alongside the sitemap release.
const imageOutput = output + '/_visual';
const manifest = JSON.parse(fs.readFileSync('published/catalog-image-index.json', 'utf8'));
const imageFiles = [manifest.titles, ...manifest.shards];
for (const file of imageFiles) {
  if (!/^\/assets\/visual-index\/[0-9a-f]{16}\/(titles\.json|[0-9]+\.bin)$/.test(file.url)) throw Error('Unexpected visual asset path');
  const bytes=fs.readFileSync('published'+file.url);
  if (createHash('sha256').update(bytes).digest('hex') !== file.sha256) throw Error('Bad image index checksum');
  const target=imageOutput+file.url;
  fs.mkdirSync(dirname(target),{recursive:true});
  fs.writeFileSync(target,bytes);
}
fs.copyFileSync('published/catalog-image-index.json',imageOutput+'/catalog-image-index.json');
const index = new URL('https://pikobuyfindshub.com/sitemap.xml');
async function writeMap(url) {
  const response = await app.fetch(new Request(url));
  if (response.status !== 200 || !response.headers.get('content-type')?.includes('xml')) {
    throw new Error('Invalid sitemap response for ' + url.pathname);
  }
  let xml = await response.text();
  if(url.pathname==='/sitemap.xml')xml=xml.replace('</sitemapindex>', '<sitemap><loc>'+url.origin+'/sitemap-field-notes.xml</loc></sitemap></sitemapindex>');
  fs.writeFileSync(output + url.pathname, xml);
  return xml;
}
for (const match of (await writeMap(index)).matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const url = new URL(match[1]);
  if(url.href===index.origin+'/sitemap-field-notes.xml')continue;
  if (url.origin !== index.origin || !/^\/sitemap-[a-z]+\.xml$/.test(url.pathname)) {
    throw new Error('Unexpected sitemap URL ' + url.href);
  }
  await writeMap(url);
}
fs.writeFileSync(output+'/_headers', '/sitemap*.xml\n  Content-Type: application/xml; charset=utf-8\n  Cache-Control: public, max-age=900\n/_visual/catalog-image-index.json\n  Cache-Control: public, max-age=120\n/_visual/assets/*\n  Cache-Control: public, max-age=604800, immutable\n');
