import {build} from 'esbuild'
await build({entryPoints:['field-entry.mjs'],format:'esm',platform:'browser',target:'es2022',bundle:true,outfile:'dist/server/index.js',minify:false,legalComments:'none'})
