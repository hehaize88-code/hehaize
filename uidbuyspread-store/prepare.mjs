import fs from 'node:fs'
for(const [prefix,dest] of [['visual-','visual.bin'],['article-','articles.json']]){
 const input=fs.readdirSync('parts').filter(x=>x.startsWith(prefix)).sort().map(x=>fs.readFileSync('parts/'+x))
 fs.writeFileSync(dest,Buffer.concat(input))
}
