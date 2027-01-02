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

// Match the catalog builder's RGB Lanczos resize and byte rounding in both passes.
function sampleWeights(input, output) {
  const scale = input / output, radius = Math.max(1, scale);
  const sinc = x => x === 0 ? 1 : Math.sin(Math.PI*x)/(Math.PI*x);
  return Array.from({length:output}, (_,i) => {
    const center = (i+.5)*scale, start = Math.max(0, Math.floor(center-3*radius+.5));
    const end = Math.min(input, Math.floor(center+3*radius+.5));
    const weights = Float64Array.from({length:end-start}, (_,j) => {
      const x = (start+j+.5-center)/radius;
      return Math.abs(x)<3 ? sinc(x)*sinc(x/3) : 0;
    });
    const sum=weights.reduce((a,b)=>a+b,0);
    return {start,weights:weights.map(w=>w/sum)};
  });
}
export function resizeFingerprint(image) {
  const canvas=document.createElement('canvas');
  // Bound memory for unusually large uploads.
  const scale=Math.min(1,Math.sqrt(24000000/(image.naturalWidth*image.naturalHeight)));
  const w=canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
  const h=canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.drawImage(image,0,0,w,h);
  const data=ctx.getImageData(0,0,w,h).data;
  canvas.width=canvas.height=1;
  function resize(width,height) {
    const horizontal=sampleWeights(w,width),vertical=sampleWeights(h,height);
    const tmp=new Uint8ClampedArray(h*width*3),out=new Uint8ClampedArray(height*width*3);
    for(let y=0;y<h;y++)for(let x=0;x<width;x++){
      const {weights,start}=horizontal[x];
      let r=0,g=0,b=0,offset=(y*w+start)*4;
      for(let k=0;k<weights.length;k++,offset+=4){
        r+=data[offset]*weights[k];g+=data[offset+1]*weights[k];b+=data[offset+2]*weights[k];
      }
      const i=(y*width+x)*3;tmp[i]=Math.round(r);tmp[i+1]=Math.round(g);tmp[i+2]=Math.round(b);
    }
    for(let y=0;y<height;y++)for(let i=0;i<width*3;i++){
      const {start,weights}=vertical[y];let value=0;
      for(let j=0;j<weights.length;j++)value+=tmp[(start+j)*width*3+i]*weights[j];
      out[y*width*3+i]=Math.round(value);
    }
    return out;
  }
  const thumb=resize(9,8);
  const lum=i=>Math.round((19595*thumb[3*i]+38470*thumb[3*i+1]+7471*thumb[3*i+2])/65536);
  let hash='';
  for(let y=0;y<8;y++)for(let x=0;x<8;x++)hash+=lum(y*9+x+1)>lum(y*9+x)?'1':'0';
  return {hash,color:Array.from(resize(4,4),v=>v>>3)};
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

function samePhoto(candidate,source){
  if(candidate===source)return true;
  if(candidate.split('?')[0]!==source.split('?')[0])return false;
  try{
    const a=new URL(candidate),b=new URL(source);
    for(const url of [a,b])for(const key of ['w','h','cp'])url.searchParams.delete(key);
    return a.href===b.href;
  }catch{return false}
}
export async function compactSearch(manifest, query, get, onProgress, limit, includeStyles = true) {
  const features = {
    areaHash: nibbles(query.hash), areaColor: query.cells.map(v => v >> 3),
    hash: nibbles(query.resize.hash), color: query.resize.color,
  };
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
          if (kind !== 'source' && kind !== 'gallery' && !(includeStyles && kind === 'style')) continue;
          searched++;
          const score = scorePhoto(hash, color, features);
          const ownPhoto=query.sourceURL && score<.15 && samePhoto(image,query.sourceURL);
          if (!best || (ownPhoto&&!best.ownPhoto) || (Boolean(ownPhoto)===Boolean(best.ownPhoto)&&score<best.score)) {
            best = {score, ownPhoto, p: {path,title:titles[path],price:'',image,kind,matchedImage:image}};
          }
        }
        if(best)matches.push(best);
        count += images.length;
      }
      if (count !== shard.count) throw Error('Incomplete image shard');
      loaded += count;
      onProgress(loaded, manifest.indexedImageCount);
    }
  }
  await Promise.all(Array.from({length:4},lane));
  if (loaded !== manifest.indexedImageCount || paths.size !== manifest.indexedProductCount) throw Error('Incomplete image catalogue');
  matches.sort((a,b) => Number(Boolean(b.ownPhoto))-Number(Boolean(a.ownPhoto)) || a.score-b.score || a.p.path.localeCompare(b.p.path));
  const weak = !matches.length || matches[0].score > .24;
  const items = weak ? matches.slice(0,6) : matches.filter(x => x.score <= Math.min(.24, matches[0].score + .075)).slice(0,limit);
  return {items,weak,imageCount:searched,productCount:paths.size,updatedAt:manifest.updatedAt,failedImageCount:manifest.failedImageCount||0,failedStylePageCount:manifest.failedStylePageCount||0,failedDetailCount:manifest.failedDetailCount||0,pendingImageCount:manifest.pendingImageCount||0};
}
