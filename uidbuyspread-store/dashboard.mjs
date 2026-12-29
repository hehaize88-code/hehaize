import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
import './build.mjs'
let s=fs.readFileSync('dist/server/index.js','utf8'),source=fs.readFileSync('server.mjs','utf8')
const values=Object.fromEntries(s.slice(source.length).trim().split('\n').map(line=>{let i=line.indexOf('=');return [line.slice(6,i),JSON.parse(line.slice(i+1,-1))]}))
let {guides,paths,trans,PAGE,rates,client}=values
fs.writeFileSync('client-release.js',client)
let pack=gzipSync(JSON.stringify({guides,paths,trans:{en:trans.en},PAGE,rates})).toString('base64')
let head=`const repo="https://raw.githubusercontent.com/hehaize88-code/hehaize/${process.argv[2]}/uidbuyspread-store/"
const asset=async p=>{let r=await fetch(repo+p,{cf:{cacheEverything:true,cacheTtl:86400}});if(!r.ok)throw Error('missing file');return r}
let bundle
async function core(){if(!bundle)bundle=await new Response(new Response(decodeIndex('${pack}')).body.pipeThrough(new DecompressionStream('gzip'))).json();return bundle}
`
source=source.replace("const base='https://uidbuyspread.store'",`
if(path==='/visual'){
 let parts=await Promise.all(Array.from({length:7},async(_,i)=>new Uint8Array(await (await asset('parts/visual-0'+i)).arrayBuffer())))
 return reply(new Blob([...parts,decodeIndex('${fs.readFileSync('extra49.bin').toString('base64')}')]),'application/octet-stream',86400)
}
if(path==='/uid49-search.js'||path==='/uid49-v6.js'||path==='/app.js')return reply((await asset('client-release.js')).body,'text/javascript; charset=utf-8',300)
if(/^\\/art\\/(10|[0-9])\\.webp$/.test(path)||path==='/favicon.png'||path==='/logo.webp')return reply((await asset(path.slice(1))).body,path.endsWith('.png')?'image/png':'image/webp',86400)
let {guides,paths,trans,PAGE,rates}=await core()
const base='https://uidbuyspread.store'`).replace("if(path==='/visual')", "if(path==='/visual' && u.hostname!=='www.uidbuyspread.store' && u.protocol==='https:')").replace("if(path==='/texts'", "if(['/article','/texts','/labels49'].includes(path)&&q.get('lang')!=='en')trans=await (await asset('texts.json')).json()\n if(path==='/texts'").replace('const i=guides.indexOf(g)',`const i=guides.indexOf(g)
 const translated=lang==='en'?{}:await new Response(new Blob(await Promise.all([0,1,2].map(async i=>(await asset('parts/article-0'+i)).arrayBuffer())))).json()`)
source=source.replace(/ if\(path==='\/app.js'.*\n/,'').replace(/ const artId=[\s\S]+?\n let g=guides.find\(v=>path/,' let g=guides.find(v=>path')
source=source.replace("if(u.hostname==='www.uidbuyspread.store'||u.protocol==='http:')return Response.redirect(base+path+u.search,308)","").replace('if(path===\'/visual\'', "if(u.hostname==='www.uidbuyspread.store'||u.protocol==='http:')return Response.redirect('https://uidbuyspread.store'+path+u.search,308)\nif(path==='/visual'")
const notes=fs.readFileSync('field-entry.mjs','utf8').split('// English articles')[1]
fs.writeFileSync('dist/dashboard.mjs',head+source.replace('export default {','const site={')+'\n// English articles'+notes)
