import worker from './dist/index.js'
import {readFileSync,writeFileSync} from 'node:fs'
const root="https://joyagoofindshub.site/"
for(let path of ['sitemap.xml','robots.txt','?lang=en&v=faq','?lang=en&article=spreadsheet-shortlist','fingerprints/15','index','https://www.joyagoofindshub.site/foo?abc=1']){
 let r=await worker.fetch(new Request(new URL(path,root)),{ASSETS:{fetch:u=>new Response(readFileSync('public'+u.pathname))}})
 let b=Buffer.from(await r.arrayBuffer())
 console.log(path,r.status,r.headers.get('Location'),b.length,b.toString().match(/<title>(.*?)<\/title>/)?.[1])
 if(['sitemap.xml','index'].includes(path))writeFileSync('/tmp/j'+path,b)
}
