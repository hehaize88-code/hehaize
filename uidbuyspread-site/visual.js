// area-v2: deterministic cell-area RGB means shared with the Python indexer.
// No uploads, remote inference, new database or paid service.
export const MAX_BYTES = 20 * 1024 * 1024;
export function acceptsImage(file) {
  if (!file || file.size <= 0 || file.size > MAX_BYTES) return false;
  if (/^image\/(jpeg|png|webp|gif)$/.test(file.type)) return true;
  return (!file.type || file.type === 'application/octet-stream') && /\.(jpe?g|png|webp|gif)$/i.test(file.name || '');
}
export function cropArea(width, height, mode) {
  return mode === 'center' ? [width * .15, height * .15, width * .7, height * .7] : [0, 0, width, height];
}
export function meanRGB(pixels) {
  let r=0,g=0,b=0;for(let i=0;i<pixels.length;i+=4){r+=pixels[i];g+=pixels[i+1];b+=pixels[i+2];}
  const n=pixels.length/4;if(!n)throw Error('Empty image cell');
  return [Math.floor(r/n+.5),Math.floor(g/n+.5),Math.floor(b/n+.5)];
}
export function fingerprint(image, mode = 'full', canvas = document.createElement('canvas')) {
  const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)throw Error('canvas');
  const width=image.naturalWidth||image.width,height=image.naturalHeight||image.height;
  const area=cropArea(width,height,mode),left=Math.floor(area[0]),top=Math.floor(area[1]);
  const w=Math.max(1,Math.floor(area[0]+area[2])-left),h=Math.max(1,Math.floor(area[1]+area[3])-top);
  // Read each cell at native resolution, without engine-dependent downsampling.
  // This bounds canvas memory while matching the build-time area means.
  function grid(cols,rows){const result=[];
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const sx=left+Math.floor(x*w/cols),sy=top+Math.floor(y*h/rows);
      const sw=Math.max(1,Math.floor((x+1)*w/cols)-Math.floor(x*w/cols)),sh=Math.max(1,Math.floor((y+1)*h/rows)-Math.floor(y*h/rows));
      canvas.width=sw;canvas.height=sh;ctx.fillStyle='#fff';ctx.fillRect(0,0,sw,sh);
      ctx.drawImage(image,sx,sy,sw,sh,0,0,sw,sh);result.push(meanRGB(ctx.getImageData(0,0,sw,sh).data));
    }return result;
  }
  const gray=grid(9,8).map(([r,g,b])=>.299*r+.587*g+.114*b);let hash='';
  for(let y=0;y<8;y++)for(let x=0;x<8;x++)hash+=gray[y*9+x]>gray[y*9+x+1]?'1':'0';
  const cells=grid(4,4).flat(),mean=gray.reduce((sum,n)=>sum+n,0)/gray.length;
  const variation=Math.sqrt(gray.reduce((sum,n)=>sum+(n-mean)**2,0)/gray.length);
  canvas.width=canvas.height=1;return {hash,cells,variation};
}

// Each image has a 64-bit horizontal difference hash and a 4×4 RGB signature.
// Earlier signatures use native cell means, newer ones use resize filtering.
const population = [0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4];

export function resizeFingerprint(image) {
  function pixels(width) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = 8;
    const context = canvas.getContext('2d', {willReadFrequently: true});
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, 8);
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, 0, 0, width, 8);
    return context.getImageData(0, 0, width, 8).data;
  }
  const samples = pixels(8);
  const color = [];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    for (let c = 0; c < 3; c++) {
      const i = ((y * 2) * 8 + x * 2) * 4 + c;
      const sum = [0, 4, 32, 36].reduce((n, offset) => n + (samples[i+offset] >> 3), 0);
      color.push(Math.round(sum / 4));
    }
  }
  const gray = pixels(9);
  const lum = i => .299*gray[i] + .587*gray[i+1] + .114*gray[i+2];
  let hash = '';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const i = (y*9+x)*4;
    hash += lum(i+4) > lum(i) ? '1' : '0';
  }
  return {hash,color};
}


function rank(data,q){
 const [keys,encoded]=data
 const b=Uint8Array.from(atob(encoded),x=>x.charCodeAt(0)),best=new Map()
 const queries=[q.resize,{hash:q.hash,color:q.cells.map(x=>x>>3)}].map(x=>({hash:x.hash.match(/.{8}/g).map(c=>parseInt(c,2)),rgb:x.color.map(c=>c>>1)}))
 for(let i=0;i<b.length;i+=36){
  const idx=b[i]+256*b[i+1],p=idx&16383,query=queries[idx>>15]
  let h=0,col=0
  for(let j=0;j<8;j++){const n=b[i+4+j]^query.hash[j];h+=population[n&15]+population[n>>4]}
  for(let j=0;j<24;j++){const c=b[i+12+j];col+=((c>>4)-query.rgb[2*j])**2+((c&15)-query.rgb[2*j+1])**2}
  const score=.3*h/64+.7*Math.sqrt(col/48)/15
  if(!best.has(p)||best.get(p).score>score)best.set(p,{path:keys[p],code:b[i+2]+256*b[i+3],style:!!(idx&16384),score})
 }
 return [...best.values()].sort((a,b)=>a.score-b.score)
}
const $=id=>document.getElementById(id),drop=$('drop'),photo=$('photo'),box=$('hits'),msg=$('status'),preview=$('preview'),prog=document.querySelector('progress')
let dataset,turn=0
export async function run(file){
 const n=++turn;box.replaceChildren();prog.hidden=true
 if(!acceptsImage(file)){msg.textContent=msg.dataset.invalid;return}
 if(preview.src)URL.revokeObjectURL(preview.src)
 preview.src=URL.createObjectURL(file);preview.hidden=false
 msg.textContent=msg.dataset.find
 try{
 await preview.decode()
 if(n!==turn)return
 const q=fingerprint(preview);q.resize=resizeFingerprint(preview)
 prog.hidden=false;prog.removeAttribute('value')
 dataset??=fetch('/vectors').then(r=>r.json())
 const data=await dataset
 if(n!==turn)return
 const sorted=rank(data,q),matches=sorted.slice(0,9)
 prog.max=matches.length;prog.value=0
 let pointer=0,done=0,ok=0
 const cards=matches.map(()=>{const card=document.createElement('a');card.className='card';box.append(card);return card})
 async function worker(){
 while(pointer<matches.length&&n===turn){
 const i=pointer++,hit=matches[i],card=cards[i]
 const params=new URLSearchParams({lang:document.documentElement.lang,item:hit.path,match:hit.code})
 if(hit.style)params.set('style','1')
 try{
 const r=await fetch('/hit?'+params,{signal:AbortSignal.timeout(17000)})
 const x=await r.json()
 if(n!==turn)return
 const image=new Image(),name=document.createElement('strong'),price=document.createElement('span')
 image.src=x.img;image.alt=name.textContent=x.name;image.referrerPolicy='no-referrer'
 price.dataset.usd=x.price;price.textContent='$'+x.price
 card.href='/?'+params;card.append(image,name,price);ok++
 if(window.updatePrices)window.updatePrices()
 }catch{card.remove()}
 if(n===turn)prog.value=++done
 }
 }
 await Promise.all([worker(),worker(),worker()])
 if(n===turn)msg.textContent=ok?msg.dataset.matches+' · '+(data[2].source+data[2].style).toLocaleString(document.documentElement.lang)+' / '+data[0].length.toLocaleString(document.documentElement.lang):msg.dataset.fail
 }catch(e){dataset=null;if(n===turn)msg.textContent=msg.dataset.fail}
 finally{if(n===turn)prog.hidden=true}
}
window.stopPhoto=()=>{turn++;if(preview.src)URL.revokeObjectURL(preview.src)}
if(!photo.closest('dialog')){
photo.onchange=()=>{run(photo.files[0]);photo.value=''}
drop.ondragover=e=>e.preventDefault()
drop.ondrop=e=>{e.preventDefault();run(e.dataTransfer.files[0])}
document.addEventListener('paste',e=>{if(e.clipboardData.files.length)run(e.clipboardData.files[0])})


const sample=new URLSearchParams(location.search)
if(sample.get('src')){
 const current=turn
 msg.textContent=msg.dataset.find
 fetch('/sample?'+new URLSearchParams({item:sample.get('src'),pic:sample.get('pic')})).then(async r=>{
 if(!r.ok)throw Error()
 const blob=await r.blob()
 if(turn===current)run(new File([blob],'sample',{type:blob.type.split(';')[0]}))
 }).catch(()=>{if(turn===current)msg.textContent=msg.dataset.fail})
}


}
