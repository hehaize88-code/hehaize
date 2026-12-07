import http from 'node:http';
import {Readable} from 'node:stream';
import worker from './dist/server/index.js';
const portArg=process.argv.indexOf('--port');
const port=Number(portArg<0?process.env.PORT:process.argv[portArg+1])||3000;
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://'+req.headers.host);
  const response=await worker.fetch(new Request(url,{method:req.method,headers:req.headers}));
  res.writeHead(response.status,Object.fromEntries(response.headers));
  if(response.body)Readable.fromWeb(response.body).pipe(res);
  else res.end();
 }catch(error){console.error(error.message);res.writeHead(500);res.end();}
}).listen(port,'0.0.0.0');
