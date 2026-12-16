import {build} from 'esbuild'
await build({entryPoints:['production.js'],format:'esm',platform:'browser',target:'es2022',bundle:true,outfile:'dist/server/index.js',minify:false,legalComments:'none'})
