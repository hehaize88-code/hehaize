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

function nibbles(bits) {
  return bits.match(/.{4}/g).map(n => parseInt(n, 2));
}

function scorePhoto(signature, colors, query) {
  const area = signature.length === 17;
  const hash = area ? query.areaHash : query.hash;
  const cell = area ? query.areaColor : query.color;
  const rgb = atob(colors);
  let squared = 0, hamming = 0;
  for (let i = 0; i < 48; i++) squared += (rgb.charCodeAt(i) - cell[i]) ** 2;
  for (let i = 0; i < 16; i++) hamming += population[parseInt(signature[i + Number(area)], 16) ^ hash[i]];
  return .7 * Math.sqrt(squared / 48) / 31 + .3 * hamming / 64;
}

async function verifiedJSON(file,get) {
  const r = await get(file.url);
  if (!r.ok) throw Error('Index '+r.status+' · '+file.url.split('/').pop());
  const bytes = new Uint8Array(await r.arrayBuffer());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hash = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2,'0')).join('');
  const zipped = bytes[0] === 31 && bytes[1] === 139;
  if (hash !== (file.jsonSha256 && !zipped ? file.jsonSha256 : file.sha256)) throw Error('Index integrity · '+file.url.split('/').pop());
  const body = zipped ? new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')) : bytes;
  return new Response(body).json();
}

export async function compactSearch(manifest, query, get, onProgress, limit) {
  const features = {
    areaHash: nibbles(query.hash), areaColor: query.cells.map(v => v >> 3),
    hash: nibbles(query.resize.hash), color: query.resize.color,
  };
  const alt=query.trimmed;const second=alt?{areaHash:nibbles(alt.hash),areaColor:alt.cells.map(v=>v>>3),hash:nibbles(alt.resize.hash),color:alt.resize.color}:null;
  const titles = await verifiedJSON(manifest.titles, get);
  const paths = new Set(), matches = [];
  let cursor = 0, loaded = 0, searched = 0;
  async function lane() {
    while (cursor < manifest.shards.length) {
      const shard = manifest.shards[cursor++];
      const rows = await verifiedJSON(shard, get);
      let count = 0;
      for (const [path, images] of rows) {
        if (paths.has(path) || !titles[path] || !images.length) throw Error('Invalid image index product');
        paths.add(path);
        let best = null;
        for (const [image,hash,color,kind] of images) {
          if (kind !== 'source' && kind !== 'style') continue;
          searched++;
          const score = Math.min(scorePhoto(hash,color,features),second?scorePhoto(hash,color,second):Infinity);
          if (!best || score < best.score) {
            best = {score, p: {path,title:titles[path],price:'',image,kind,matchedImage:image}};
          }
        }
        if(best)matches.push(best);
        count += images.length;
      }
      if (count !== shard.count) throw Error('Incomplete image shard');
      loaded += count;
      onProgress(searched, manifest.galleryImageCount + manifest.styleImageCount);
    }
  }
  await Promise.all(Array.from({length:4},lane));
  if (loaded !== manifest.indexedImageCount || paths.size !== manifest.indexedProductCount) throw Error('Incomplete image catalogue');
  matches.sort((a,b) => a.score-b.score || a.p.path.localeCompare(b.p.path));
  const weak = !matches.length || matches[0].score > .24;
  const items = weak ? matches.slice(0,6) : matches.filter(x => x.score <= Math.min(.24, matches[0].score + .075)).slice(0,limit);
  return {items,weak,imageCount:searched,productCount:paths.size,updatedAt:manifest.updatedAt,failedImageCount:manifest.failedImageCount||0,failedStylePageCount:manifest.failedStylePageCount||0,failedDetailCount:manifest.failedDetailCount||0,pendingImageCount:manifest.pendingImageCount||0};
}
// A product screenshot can include white margins from object-fit:contain.
function unpaddedPhoto(img){
 const c=document.createElement('canvas'),n=128
 c.width=c.height=n
 const ctx=c.getContext('2d',{willReadFrequently:true})
 ctx.drawImage(img,0,0,n,n)
 const rgba=ctx.getImageData(0,0,n,n).data
 function blank(x,y){
  const i=(y*n+x)*4
  return rgba[i+3]<8||Math.min(rgba[i],rgba[i+1],rgba[i+2])>247||Math.max(rgba[i],rgba[i+1],rgba[i+2])<8
 }
 function edge(reverse,vertical){
  for(let j=0;j<36;j++){
   const k=reverse?n-1-j:j
   let filled=0
   for(let i=1;i<n-1;i++)if(!(vertical?blank(k,i):blank(i,k))&&++filled>3)return j
  }
  return 0
 }
 const x=Math.min(edge(false,true),edge(true,true)),y=Math.min(edge(false,false),edge(true,false))
 if(Math.max(x,y)<3)return
 const w=img.naturalWidth,h=img.naturalHeight
 const scale=Math.min(1,1000/Math.max(w,h))
 c.width=Math.round(w*(1-2*x/n)*scale);c.height=Math.round(h*(1-2*y/n)*scale)
 ctx.drawImage(img,x*w/n,y*h/n,w*(1-2*x/n),h*(1-2*y/n),0,0,c.width,c.height)
 const q=fingerprint(c);q.resize=resizeFingerprint(c);return q
}
