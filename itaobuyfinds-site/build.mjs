import {build} from 'esbuild'
await build({entryPoints:['field-entry.mjs'],bundle:true,platform:'browser',format:'esm',target:'es2022',outfile:'dist/server/index.js',loader:{'.css':'text','.txt':'text'},minifyWhitespace:true,minifyIdentifiers:false,minifySyntax:false,charset:'utf8'})
