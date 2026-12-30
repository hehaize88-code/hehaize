function imageFeatures(image) {
  function pixels(width) {
    const canvas=document.createElement('canvas');
    canvas.width=width; canvas.height=8;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#fff'; ctx.fillRect(0,0,width,8);
    ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,0,0,width,8);
    return ctx.getImageData(0,0,width,8).data;
  }
  const tile=pixels(8), color=[];
  for(let y=0;y<4;y++) for(let x=0;x<4;x++) for(let c=0;c<3;c++) {
    let total=0;
    for(let dy=0;dy<2;dy++) for(let dx=0;dx<2;dx++) total+=tile[((y*2+dy)*8+x*2+dx)*4+c]>>3;
    color.push(Math.round(total/4));
  }
  const gray=pixels(9),lum=i=>.299*gray[i]+.587*gray[i+1]+.114*gray[i+2];
  let bits='';
  for(let y=0;y<8;y++) for(let x=0;x<8;x++) {
    const pos=(y*9+x)*4;
    bits+=lum(pos+4)>lum(pos)?'1':'0';
  }
  const width=image.naturalWidth||image.width,height=image.naturalHeight||image.height;
  const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
  function area(cols,rows) {
    const cells=[];
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const sx=Math.floor(x*width/cols),sy=Math.floor(y*height/rows);
      const sw=Math.max(1,Math.floor((x+1)*width/cols)-sx),sh=Math.max(1,Math.floor((y+1)*height/rows)-sy);
      // Bound memory for very large camera originals; ordinary catalog photos use native cell means.
      const scale=Math.min(1,384/Math.max(sw,sh));c.width=Math.max(1,Math.round(sw*scale));c.height=Math.max(1,Math.round(sh*scale));
      ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
      ctx.drawImage(image,sx,sy,sw,sh,0,0,c.width,c.height);
      const a=ctx.getImageData(0,0,c.width,c.height).data,rgb=[0,0,0];
      for(let i=0;i<a.length;i+=4){rgb[0]+=a[i];rgb[1]+=a[i+1];rgb[2]+=a[i+2]}
      cells.push(rgb.map(v=>Math.round(v/(a.length/4))));
    }
    return cells;
  }
  const grayArea=area(9,8).map(rgb=>.299*rgb[0]+.587*rgb[1]+.114*rgb[2]);
  let areaBits='';
  for(let y=0;y<8;y++)for(let x=0;x<8;x++)areaBits+=grayArea[y*9+x]>grayArea[y*9+x+1]?'1':'0';
  const areaHash=Array.from({length:16},(_,i)=>parseInt(areaBits.slice(i*4,i*4+4),2));
  return {areaHash,areaColor:area(4,4).flat().map(v=>v>>3),color,hash:Array.from({length:16},(_,i)=>parseInt(bits.slice(i*4,i*4+4),2))};
}
import {manifest,allowedPhoto as good} from './catalog.js'
import {source,parseCards,parseDetail,cats,ORIGIN,esc} from '../dictionary.js'
import {sourceSeller,extraProductImages} from './product.mjs'
import {translate} from './language.js'
const valid=p=>/^\/[a-z-]+\/\d{1,9}\.html$/.test(p)&&cats.includes(p.split('/')[1])
export async function serveSearch(u,l){
 const a=u.searchParams,p=a.get('path'),n=Number(a.get('page')),json=(data,ttl=300)=>Response.json(data,{headers:{'Cache-Control':'public,max-age='+ttl}})
 if(u.pathname==='/visual/quick')return json(await manifest(),120)
 if(u.pathname==='/visual/photo'&&good(a.get('src'))){
  const src=new URL(a.get('src'))
  const r=await fetch(src,{redirect:'manual',cf:{cacheEverything:true,cacheTtl:3600},signal:AbortSignal.timeout(9000)})
  const mime=r.headers.get('content-type')||''
  if(r.ok&&/^image\/(jpeg|png|webp|avif|gif)/.test(mime))return new Response(r.body,{headers:{'Content-Type':mime,'Cache-Control':'public,max-age=86400','X-Content-Type-Options':'nosniff'}})
 }
 if(u.pathname==='/visual/list'&&Number.isInteger(n)&&n>0&&n<2000){
  const html=await source('/AllProducts/?page='+n),list=parseCards(html)
  return json({total:Number((html.match(/class="results-summary"[^>]*>\s*([\d,]+)/i)?.[1]||'0').replaceAll(',','')),list})
 }
 if(u.pathname==='/visual/item'&&valid(p)){
  const html=await source(p),item=parseDetail(html),extra=extraProductImages(html,[]),seller=await sourceSeller(item.original.match(/itemID=(\d+)/i)?.[1]||item.id)
  const styles=seller?.groups.flatMap(g=>g.values.map(v=>v.image))||[]
  return json({images:[...new Set([...item.images,...extra.qc,...extra.details,...styles].filter(good))],missing:!seller})
 }
 if(u.pathname==='/visual/cards'){
  const rows=await Promise.all(a.getAll('p').filter(valid).slice(0,8).map(async path=>{try{
  const x=parseDetail(await source(path));if(x.name)return {path,name:x.name,image:x.images.find(good),price:x.price}
  }catch{}}))
  const data=rows.filter(Boolean),names=await translate(l,data.map(x=>x.name),'name')
  return json(data.map((x,i)=>({...x,name:names[i]})))
 }
 return new Response('Not found',{status:404})
}
function imageClient(features,cfg){
 const el=id=>document.getElementById(id),file=el('inputPhoto'),out=el('matches'),msg=el('notice'),scan=el('scan'),progress=el('progress')
 let epoch=0,paused=false,query,hits,scanned,errors,complete,total,version,sourceName
 const data=async path=>{let r=await fetch('/visual/'+path);if(!r.ok)throw Error();return r.json()}
 const img=async src=>{let i=new Image();i.src=src;await i.decode();return i}
 const compress=(hash,col)=>{
  const h=Array.from({length:8},(_,i)=>hash[2*i]*16+hash[2*i+1])
  for(let j=0;j<4;j++){let v=0;for(let p of [0,1,4,5]){let k=3*(p+2*(j%2)+8*(j>>1));v+=col[k]+2*col[k+1]+col[k+2]}h.push(Math.round(v/2))}
  return h
 }
 const pop=Array.from({length:256},(_,i)=>i.toString(2).split('1').length-1)
 function dist(a,b,offset=0){let score=0;for(let i=0;i<8;i++)score+=pop[a[i]^b[offset+i]];for(let i=8;i<12;i++)score+=Math.abs(a[i]-b[offset+i])/26;return score}
 function record(path,score,src){if(score<26&&(!hits.has(path)||hits.get(path).score>score))hits.set(path,{path,score,src})}
 async function show(id){if(id!==epoch)return;
  const token=++version,arr=[...hits.values()].sort((a,b)=>a.score-b.score).slice(0,8)
  if(!arr.length){out.textContent=cfg.empty;return}
  const q=new URLSearchParams({lang:cfg.l});arr.forEach(x=>q.append('p',x.path))
  const info=await data('cards?'+q).catch(()=>[]);const cards=arr.map(x=>info.find(c=>c.path===x.path)||{path:x.path,name:x.path.split('/')[1],image:x.src})
  if(id!==epoch||token!==version)return
  out.replaceChildren()
  for(let c of cards){
   const a=document.createElement('a'),photo=new Image(),h=document.createElement('h3'),price=document.createElement('b'),match=hits.get(c.path)
   a.href='/'+cfg.l+'/product'+c.path+(match.src?'?match='+encodeURIComponent(match.src):'')
   photo.referrerPolicy='no-referrer';photo.src=match.src||c.image;photo.alt=c.name;photo.onerror=()=>{photo.onerror=null;photo.src=proxy(match.src||c.image)}
   h.textContent=c.name;if(c.price){price.dataset.usd=c.price;price.textContent='$'+c.price}
   a.append(photo,h,price);out.append(a)
  }
  if(!cards.length)out.textContent=cfg.empty
 }
 function seenImages(){
  try{return JSON.parse(sessionStorage.getItem('kako.seen.v2')||'{}')}catch{return {}}
 }
 const proxy=s=>'/visual/photo?src='+encodeURIComponent(s)
 async function run(src,name){
  let id=++epoch;version=0;hits=new Map();paused=false;scanned=errors=complete=total=0;sourceName=name;scan.hidden=true;scan.dataset.running='';scan.textContent=cfg.start;out.replaceChildren();msg.textContent=cfg.searching;progress.textContent=''
  try{
   const input=await img(src);el('chosen').src=src;el('chosen').hidden=false
   const q=features(input)
   if(id!==epoch)return
   query=[compress(q.hash,q.color),compress(q.areaHash,q.areaColor)]
   const m=await data('quick?v=3');if(!m.shards?.length)throw Error("manifest")
   if(id!==epoch)return
   let cursor=0,checked=0,failed=0
   const products=new Set()
   const originalFile=(name||'').replace(/ \(\d+\)(?=\.[^.]+$)/,'').toLowerCase()
   async function readPart(meta){
    for(let attempt=0;attempt<3;attempt++)try{
     const r=await fetch(meta.url+(attempt?'?retry='+attempt:''))
     if(!r.ok)throw Error()
     const bytes=new Uint8Array(await r.arrayBuffer())
     const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('')
     const zipped=bytes[0]===31&&bytes[1]===139
     if(hash!==(zipped?meta.sha256:meta.jsonSha256))throw Error()
     return await new Response(zipped?new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')):bytes).json()
    }catch{if(attempt===2)throw Error('index');await wait(300)}
   }
   async function lane(){
    while(cursor<m.shards.length&&id===epoch){
     const meta=m.shards[cursor++]
     try{
      const rows=await readPart(meta)
      if(id!==epoch)return
      for(const [path,photos] of rows){
       products.add(path)
       let best=27,url
       for(const [src,signature,colors] of photos){
        const wide=signature.length===17,hash=wide?q.areaHash:q.hash,col=wide?q.areaColor:q.color
        const rgb=atob(colors)
        let sq=0,bits=0
        for(let i=0;i<48;i++)sq+=(rgb.charCodeAt(i)-col[i])**2
        for(let i=0;i<16;i++)bits+=pop[parseInt(signature[i+Number(wide)],16)^hash[i]]
        let score=70*Math.sqrt(sq/48)/31+30*bits/64
        if(originalFile.length>12&&score<20&&src.split('?')[0].toLowerCase().endsWith('/'+originalFile))score*=.2
        if(score<best){best=score;url=src}
        checked++
       }
       if(url)record(path,best,url)
      }
      progress.textContent=products.size+' / '+m.indexedProductCount+' · '+checked+' '+cfg.images
     }catch{failed++}
    }
   }
   await Promise.all(Array.from({length:5},lane))
   if(id!==epoch)return
   msg.textContent=cfg.matches+' · '+products.size+' '+cfg.products+' / '+checked+' '+cfg.images
   progress.textContent=(failed||checked!==m.indexedImageCount||products.size!==m.indexedProductCount)?cfg.errors+' · '+failed+' / '+m.shards.length:''
   scan.hidden=false
   await show(id)
  }catch(e){if(id===epoch){msg.textContent=cfg.failed;progress.textContent=cfg.errors+' · '+(e.message==='manifest'?'index':e.name);scan.hidden=false}}
 }
 let lastUrl
 document.addEventListener('paste',e=>{const f=e.clipboardData?.files[0];if(f?.type.startsWith('image/')){if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(f);run(lastUrl,f.name)}})
 document.addEventListener('dragover',e=>e.preventDefault())
 document.addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer?.files[0];if(f?.type.startsWith('image/')){if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(f);run(lastUrl,f.name)}})
 file.onchange=()=>{let f=file.files[0];if(!f)return;if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(f);run(lastUrl,f.name)}
 document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>run(proxy(b.dataset.sample),''))
 if(location.hash==='#photo')try{
 const raw=sessionStorage.getItem('kf.photo')
 sessionStorage.removeItem('kf.photo')
 if(raw){const [src,name]=JSON.parse(raw);queueMicrotask(()=>run(src,name))}
 history.replaceState(null,'',location.pathname+location.search)
 }catch{msg.textContent=cfg.failed}
 const wait=ms=>new Promise(r=>setTimeout(r,ms))
 async function compare(path,src,id){
  if(epoch!==id)return
  while(paused&&id===epoch)await wait(350)
  if(id!==epoch)return
  try{
   const photo=await img(proxy(src));if(id!==epoch)return
   const x=features(photo),score=dist(query[0],compress(x.hash,x.color))
   record(path,score,src);scanned++;if(scan.dataset.running===String(id)){
     progress.textContent=complete+' / '+total+' · '+scanned+' '+cfg.images+' · '+cfg.errors+' '+errors
     if(score===0){paused=true;scan.textContent=cfg.resume;await show(id)}
    }
  }catch{errors++}
 }
 async function full(id){
  for(let n=1;n===1||60*(n-1)<total;n++){
   if(id!==epoch)return
   let next
   try{next=await data('list?page='+n);total=next.total||total;if(!next.list.length)throw Error()}catch{errors++;if(!total)throw Error();continue}
   let queue=next.list.slice()
   if(!total)throw Error()
   if(sourceName.length>15)queue.sort((a,b)=>Number(b.image.includes(sourceName))-Number(a.image.includes(sourceName)))
   async function consume(){
    while(queue.length&&id===epoch){
     while(paused&&id===epoch)await wait(300)
     if(id!==epoch)return
     let x=queue.shift()
     try{
      let item=await data('item?path='+encodeURIComponent(x.path));if(item.missing)errors++
      let urls=[...new Set([x.image,...item.images].filter(Boolean))]
      if(sourceName.length>15)urls.sort((a,b)=>Number(b.includes(sourceName))-Number(a.includes(sourceName)))
      while(urls.length&&id===epoch){await Promise.all(urls.splice(0,2).map(s=>compare(x.path,s,id)));if(hits.get(x.path)?.score===0)break}
     }catch{errors++;await compare(x.path,x.image,id)}
     if(id!==epoch)return
     complete++;progress.textContent=complete+' / '+total+' · '+scanned+' '+cfg.images+' · '+cfg.errors+' '+errors
     if(complete<4||complete%40===0||hits.get(x.path)?.score===0)await show(id).catch(()=>{})
    }
   }
   await Promise.all([consume(),consume(),consume()])
  }
  if(epoch===id){await show(id);scan.textContent=cfg.start;scan.dataset.running=''}
 }
 scan.onclick=()=>{
  if(scan.dataset.running===String(epoch)){paused=!paused;scan.textContent=paused?cfg.resume:cfg.pause;return}
  complete=scanned=errors=0;scan.dataset.running=String(epoch);scan.textContent=cfg.pause
  full(epoch).catch(()=>{progress.textContent=cfg.failed;scan.dataset.running='';scan.textContent=cfg.start})
 }
}
export async function visual(l,t,n,samples){
const note=(await translate(l,['A full scan checks live photos and can use a large amount of data. Keep this tab open on Wi-Fi. You can pause the scan at any time.']))[0]
const cfg={l,samples:samples.map(({image,path})=>({image,path})),start:n[2],pause:n[3],resume:n[4],errors:n[6],products:t.coverage,images:t.images,searching:t.searching,matches:t.matches,failed:t.failed,empty:t.emptyMatches||t.empty}
return `<section class="vision"><h1>${t.imageSearch}</h1><p>${t.uploadHelp}</p><label class="btn">${t.upload}<input type=file accept="image/*" id=inputPhoto></label><img id=chosen hidden><p>${t.searchDisclaimer}</p><div class="samples">${samples.slice(0,4).map(x=>'<button data-sample="'+esc(x.image)+'"><img alt="'+esc(x.name)+'" src="'+esc(x.image)+'"></button>').join('')}</div><p id=notice aria-live=polite></p><button id=scan hidden></button><p id=progress></p><small>${esc(note)}</small></section><div class=grid id=matches></div><script>(${imageClient.toString()})(${imageFeatures.toString()},${JSON.stringify(cfg)})</script>`
}
