import {readFileSync,writeFileSync} from 'node:fs'
const assets=[['finderCSS','finder.css'],['finderJS','finder-client.js']]
writeFileSync('finder-assets.mjs',assets.map(([name,file])=>'export const '+name+'='+JSON.stringify(readFileSync(file,'utf8'))).join('\n'))
