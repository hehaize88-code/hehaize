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
const index = new URL('https://pikobuyfindshub.com/sitemap.xml');
async function writeMap(url) {
  const response = await app.fetch(new Request(url));
  if (response.status !== 200 || !response.headers.get('content-type')?.includes('xml')) {
    throw new Error('Invalid sitemap response for ' + url.pathname);
  }
  const xml = await response.text();
  fs.writeFileSync(output + url.pathname, xml);
  return xml;
}
for (const match of (await writeMap(index)).matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const url = new URL(match[1]);
  if (url.origin !== index.origin || !/^\/sitemap-[a-z]+\.xml$/.test(url.pathname)) {
    throw new Error('Unexpected sitemap URL ' + url.href);
  }
  await writeMap(url);
}
fs.writeFileSync(output+'/_headers', '/sitemap*.xml\n  Content-Type: application/xml; charset=utf-8\n  Cache-Control: public, max-age=900\n');
