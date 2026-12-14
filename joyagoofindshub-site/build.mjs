import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.js',['analytics.js','articles.js','titles.js','worker.js'].map(f=>readFileSync(f,'utf8')).join('\n'))
