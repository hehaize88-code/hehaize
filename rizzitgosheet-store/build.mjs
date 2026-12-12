import {build} from 'esbuild'
await build({entryPoints:['src/app.mjs'],bundle:true,format:'esm',platform:'browser',target:'es2022',outfile:'dist/server/index.js',minify:true,charset:'utf8',loader:{'.css':'text','.txt':'text','.png':'binary','.bin':'binary'}})
