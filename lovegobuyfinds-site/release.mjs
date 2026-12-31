// The two scheduled jobs publish only public CNBuyCha catalog releases.
// Use a complete, locally bundled snapshot until a newer release passes all checks.
const repo='https://raw.githubusercontent.com/hehaize88-code/hehaize/main/'
const feeds=['ootdbuyfinds-site/published','oopbuysheethub-store/published']
const productPath=/^\/[a-z0-9-]+\/\d{1,9}\.html$/
const idFor=path=>path.slice(1,-5).replace('/','~')
const pathFor=id=>'/'+id.replace('~','/')+'.html'
const sourceImage=/^https:\/\/(?:(?:www\.)?cnbuycha\.com|[a-z0-9-]+\.geilicdn\.com|qcfinder\.eu|r2\.qcitems\.com)\//
const hexByte=n=>n.toString(16).padStart(2,'0')
const bytesOf=b=>{const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
const inflate=async b=>new Uint8Array(await new Response(new Response(b).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
async function fetchPart(file,dir){
 if(!/^\/assets\/visual-index\/[a-f0-9]{16}\/(?:titles\.json|\d+\.bin)$/.test(file.url))throw Error('Unexpected path')
 for(const folder of new Set([dir,...feeds,'cssbuychina-net'])){
  try{
   const r=await fetch(repo+folder+file.url,{signal:AbortSignal.timeout(6500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':604800,'400-599':0}}})
   if(!r.ok)continue
   const data=new Uint8Array(await r.arrayBuffer())
   const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),hexByte).join('')
   if(digest!==file.sha256)continue
   return JSON.parse(new TextDecoder().decode(data[0]===31?await inflate(data):data))
  }catch{}
 }
 throw Error('Incomplete release')
}
function block(paths,urls,features){
 const groups=[];let n=0
 for(const [p,size] of paths){groups.push({p,start:n,end:n+size});n+=size}
 if(n!==urls.length||n*57!==features.length)throw Error('Wrong feature count')
 return {groups,urls,features}
}
async function decodePart(file,dir){
 const data=baseline.chunks[file.sha256]
 if(data){
  const bytes=await inflate(bytesOf(data)),split=bytes.indexOf(10)
  const [paths,urls]=JSON.parse(new TextDecoder().decode(bytes.subarray(0,split)))
  return block(paths,urls,bytes.subarray(split+1))
 }
 const rows=await fetchPart(file,dir),paths=[],urls=[]
 if(!Number.isSafeInteger(file.count)||file.count<1||file.count>100000)throw Error('Invalid size')
 const features=new Uint8Array(file.count*57)
 let offset=0,total=0
 for(const [path,photos] of rows){
  let count=0
  if(!photos.some(p=>p[3]==='source'))throw Error('Missing original')
  for(const [url,hash,color,kind] of photos){
   total++
   if(kind!=='source'&&kind!=='style')continue
   if(!sourceImage.test(url)||!/^([a-f0-9]{16}|a[a-f0-9]{16})$/.test(hash))throw Error('Unexpected feature')
   const rgb=bytesOf(color)
   if(rgb.length!==48)throw Error('Wrong color length')
   urls.push(url);count++
   features[offset++]=Number(hash.length===17)+(kind==='style'?2:0)
   for(const b of hash.slice(-16).match(/../g))features[offset++]=parseInt(b,16)
   features.set(rgb,offset);offset+=48
  }
  paths.push([path,count])
 }
 if(total!==file.count)throw Error('Incomplete update')
 return block(paths,urls,features.subarray(0,offset))
}
let current={m:baseline.manifest,titles:baseline.titles,blocks:new Map(),until:0}
async function materialize(state,dir){
 const parts=state.m.shards
 let cursor=0
 async function readNext(){
  while(cursor<parts.length){
   const part=parts[cursor++],key=part.sha256
   if(!state.blocks.has(key))state.blocks.set(key,await decodePart(part,dir))
  }
 }
 await Promise.all([readNext(),readNext(),readNext()])
 const seen=new Set()
 let count=0,styles=0
 for(const b of state.blocks.values()){
  for(const g of b.groups){
   if(!productPath.test(g.p)||!state.titles[g.p]||seen.has(g.p)||g.start===g.end)throw Error('Invalid product')
   seen.add(g.p)
  }
  count+=b.urls.length
  for(let i=0;i<b.features.length;i+=57)styles+=b.features[i]>>1
 }
 if(count!==state.m.galleryImageCount+state.m.styleImageCount||styles!==state.m.styleImageCount||seen.size!==state.m.catalogCount||seen.size!==Object.keys(state.titles).length)throw Error('Incomplete index')
 state.ready=true
}
async function latestRelease(full=false){
 if(Date.now()>=current.until){
  const prior=current
  prior.until=Date.now()+90000
  const versions=await Promise.all(feeds.map(async dir=>{
   try{
    const r=await fetch(repo+dir+'/catalog-image-index.json',{signal:AbortSignal.timeout(4000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':90,'400-599':0}}})
    if(!r.ok)return
    const m=await r.json()
    if(m.source!=='https://cnbuycha.com'||m.version!==3||!m.includesStyles||m.descriptorAlgorithm!=='compact-rgb-dhash'||!Number.isSafeInteger(m.catalogCount)||m.catalogCount<prior.m.catalogCount*.90||m.indexedProductCount!==m.catalogCount||!(Date.parse(m.updatedAt)>Date.parse(prior.m.updatedAt))||!m.shards.length||m.shards.reduce((sum,p)=>sum+p.count,0)!==m.indexedImageCount||m.indexedImageCount!==m.styleImageCount+m.galleryImageCount+m.sellerImageCount)return
    return {m,dir}
   }catch{}
  }))
  for(const {m,dir} of versions.filter(Boolean).sort((a,b)=>Date.parse(b.m.updatedAt)-Date.parse(a.m.updatedAt))){
   try{
    const titles=m.titles.sha256===prior.m.titles.sha256?prior.titles:await fetchPart(m.titles,dir)
    const next={m,titles,blocks:new Map(),until:Date.now()+90000}
    for(const s of m.shards)if(prior.blocks.has(s.sha256))next.blocks.set(s.sha256,prior.blocks.get(s.sha256))
    await materialize(next,dir)
    if(Date.parse(m.updatedAt)>Date.parse(current.m.updatedAt))current=next
    break
   }catch{prior.until=Date.now()+20000}
  }
 }
 const snapshot=current
 if(full&&!snapshot.ready)await materialize(snapshot,feeds[0])
 return snapshot
}
const distanceBits=Uint8Array.from({length:256},(_,i)=>i.toString(2).split('1').length-1)
const cleanPhoto=v=>v.split('?')[0].split('#')[0].replace(/\.(jpg|png)\.webp$/i,'.$1').replace('https://www.cnbuycha.com/','https://cnbuycha.com/')
async function findPhotos(params,lang){
 const raw=params.get('url'),sig=params.get('sig')
 if(!raw&&!/^[\da-f]{224}$/.test(sig||''))return []
 const url=raw?cleanPhoto(raw):null
 const q=raw?null:Uint8Array.from(sig.match(/../g),n=>parseInt(n,16))
 const {m,blocks,titles}=await latestRelease(true)
 const matches=[]
 for(const {groups,urls,features:f} of blocks.values()){
  for(const {p,start,end} of groups){
   let best=Infinity,at=-1
   for(let i=start;i<end;i++){
    const j=i*57
    if(url){
     if(url===cleanPhoto(urls[i])||url===cleanPhoto(m.alternatives?.[urls[i]]||'')){at=i;best=0;break}
     continue
    }
    const off=(f[j]&1)*56
    let bits=0,sq=0
    for(let k=0;k<8;k++)bits+=distanceBits[f[j+1+k]^q[off+k]]
    const delta=bits*.3/64
    if(delta>=best)continue
    for(let k=8;k<56;k++){const v=f[j+1+k]-q[off+k];sq+=v*v}
    const score=delta+.7*Math.sqrt(sq/48)/31
    if(score<best){best=score;at=i}
   }
   if(at>=0)matches.push({p,score:best,id:idFor(p),kind:featuresKind(f[at*57]),image:m.alternatives?.[urls[at]]||urls[at],name:titles[p]})
  }
 }
 matches.sort((a,b)=>a.score-b.score||a.id.localeCompare(b.id))
 const top=matches.filter((a,i)=>i<16&&(i===0||a.score<=Math.min(.26,matches[0].score+.08)))
 const labels=await pageNames(top.map(x=>x.name),lang)
 return top.map(x=>({id:x.id,image:x.image,kind:x.kind,distance:+x.score.toFixed(6),name:displayTitle(x,labels.get(x.name)||x.name,lang)}))
}
function featuresKind(flag){return flag&2?'style':'source'}
