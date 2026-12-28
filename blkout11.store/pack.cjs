const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8')
let code=read('worker.js').replace('__ROUTES__',read('routes.json')).replace('__SQL__',JSON.stringify(read('schema.sql').trim().split(';').filter(s=>s.trim())));for(let k of ['REV','GA','GOOGLE','BING'])if(process.env[k])code=code.replace('__'+k+'__',process.env[k]);fs.writeFileSync('index.mjs',code)
