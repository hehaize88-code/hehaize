import fs from 'node:fs/promises'
const products=new Set()
let total=0
for(let page=1;page===1||products.size<total;page++){
 const res=await fetch('https://cnbuycha.com/AllProducts/?page='+page)
 if(!res.ok)throw Error('Source '+res.status)
 const html=await res.text()
 const count=Number(html.match(/class="results-summary">([\d,]+)/)?.[1]?.replaceAll(',',''))
 if(!count||total&&total!==count)throw Error('Catalogue count changed during refresh')
 total=count
 const start=products.size
 for(const m of html.matchAll(/<article\b[^>]*class="[^"]*product-card[^"]*"[^>]*>([\s\S]*?)<\/article>/g)){
 const path=m[1].match(/href="([^"]+)"/)?.[1]
 if(!/^\/[a-z-]+\/\d+\.html$/.test(path))throw Error('Bad product URL')
 products.add(path)
 }
 if(products.size===start||products.size>total)throw Error('Incomplete page '+page)
}
await fs.writeFile('paths.json',JSON.stringify([...products]))
