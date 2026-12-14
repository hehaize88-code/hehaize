import './build.mjs'
import app from './dist/server/index.js'
import http from 'node:http'
http.createServer(async(req,res)=>{try{const r=await app.fetch(new Request('http://localhost'+req.url));res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}catch(e){console.error(e);res.end('error')}}).listen(Number(process.env.PORT||3000),'0.0.0.0')
