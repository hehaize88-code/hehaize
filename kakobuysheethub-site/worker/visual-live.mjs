function catalogSearchClient(){
// area-v2: deterministic cell-area RGB means shared with the Python indexer.
// No uploads, remote inference, new database or paid service.
const MAX_BYTES = 20 * 1024 * 1024;
function acceptsImage(file) {
  if (!file || file.size <= 0 || file.size > MAX_BYTES) return false;
  if (/^image\/(jpeg|png|webp|gif)$/.test(file.type)) return true;
  return (!file.type || file.type === 'application/octet-stream') && /\.(jpe?g|png|webp|gif)$/i.test(file.name || '');
}
function cropArea(width, height, mode) {
  return mode === 'center' ? [width * .15, height * .15, width * .7, height * .7] : [0, 0, width, height];
}
function meanRGB(pixels) {
  let r=0,g=0,b=0;for(let i=0;i<pixels.length;i+=4){r+=pixels[i];g+=pixels[i+1];b+=pixels[i+2];}
  const n=pixels.length/4;if(!n)throw Error('Empty image cell');
  return [Math.floor(r/n+.5),Math.floor(g/n+.5),Math.floor(b/n+.5)];
}
function fingerprint(image, mode = 'full', canvas = document.createElement('canvas')) {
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

function resizeFingerprint(image) {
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

async function compactSearch(manifest, query, get, onProgress, limit, includeStyles = true) {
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
          if (!['source', 'style', 'gallery'].includes(kind)) continue;
          searched++;
          const distance = scorePhoto(hash, color, features);
          const filename = image.split('/').pop().split('?')[0];
          const sameFile = filename === query.filename && distance < .12;
          const score = sameFile ? distance - 1 : distance;
          if (!best || score < best.score || (score === best.score && kind === 'source' && best.p.kind !== 'source')) {
            best = {score, p: {path,title:titles[path],price:'',image,kind,matchedImage:image}};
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
  matches.sort((a,b) => a.score-b.score || Number(b.p.kind==='source')-Number(a.p.kind==='source') || a.p.path.localeCompare(b.p.path));
  const weak = !matches.length || matches[0].score > .24;
  const items = weak ? matches.slice(0,6) : matches.filter(x => x.score <= Math.min(.24, matches[0].score + .075)).slice(0,limit);
  return {items,weak,imageCount:searched,productCount:paths.size,updatedAt:manifest.updatedAt,failedImageCount:manifest.failedImageCount||0,failedStylePageCount:manifest.failedStylePageCount||0,failedDetailCount:manifest.failedDetailCount||0,pendingImageCount:manifest.pendingImageCount||0};
}

  const cfg=JSON.parse(document.querySelector('#page-config').textContent), labels=cfg.labels;
  const el=id=>document.getElementById('visual-'+id);
  const drop=el('drop'),input=el('file'),preview=el('query'),status=el('status'),retry=el('retry'),results=el('results');
  const base='/api/catalog-visual',coverage=drop.nextElementSibling;
  let controller,selected,previewURL;
  async function manifest(){
    const r=await fetch(base+'/manifest.json');if(!r.ok)throw Error('Index unavailable');
    return r.json();
  }
  function showCounts(m){coverage.textContent=labels.coverage+' · '+m.indexedProductCount.toLocaleString(cfg.lang)+'　'+labels.images+' · '+m.indexedImageCount.toLocaleString(cfg.lang)}
  manifest().then(showCounts).catch(()=>{coverage.textContent=''});
  async function run(file){
    if(!file)return;
    controller?.abort();controller=new AbortController();
    const signal=controller.signal;selected=file;results.replaceChildren();retry.hidden=true;preview.hidden=true;
    if(!acceptsImage(file)){status.textContent=labels.failed;return}
    if(previewURL)URL.revokeObjectURL(previewURL);
    try{
      status.textContent=labels.searching;previewURL=URL.createObjectURL(file);preview.src=previewURL;
      await preview.decode();if(signal.aborted)return;preview.hidden=false;
      const q=fingerprint(preview);q.resize=resizeFingerprint(preview);q.filename=file.name;
      const m=await manifest();showCounts(m);
      const get=async path=>{
        let r;
        for(let i=0;i<3;i++){if(signal.aborted)throw signal.reason;r=await fetch(base+path,{signal});if(r.ok||r.status<500)break}
        return r;
      };
      const {items}=await compactSearch(m,q,get,(n,total)=>{if(!signal.aborted)status.textContent=labels.searching+' '+Math.round(100*n/total)+'%'},24);
      if(signal.aborted)return;
      let names={};
      if(cfg.lang!=='en' && items.length){
        const params=new URLSearchParams({lang:cfg.lang});for(const {p} of items)params.append('p',p.path);
        try{const r=await fetch('/api/image-index/titles?'+params,{signal});if(r.ok)names=await r.json()}catch{}
      }
      if(signal.aborted)return;
      for(const {p} of items){
        const a=document.createElement('a'),im=new Image(),name=document.createElement('strong');
        a.className='card';a.href='/'+cfg.lang+'/product'+p.path+'?'+new URLSearchParams({match:p.image});
        im.src=p.image;im.alt=names[p.path]||p.title;im.loading='lazy';im.referrerPolicy='no-referrer';
        name.textContent=im.alt;a.append(im,name);results.append(a);
      }
      status.textContent=items.length?labels.matches+' · '+items.length:labels.empty;
    }catch{if(!signal.aborted){status.textContent=labels.failed;retry.hidden=false}}
  }
  input.onchange=()=>{run(input.files[0]);input.value=''};drop.ondragover=e=>e.preventDefault();
  drop.ondrop=e=>{e.preventDefault();run(e.dataTransfer.files[0])};retry.onclick=()=>run(selected);
  document.addEventListener('paste',e=>{const i=[...e.clipboardData.items].find(i=>i.type.startsWith('image/'));if(i){e.preventDefault();run(i.getAsFile())}});
}

export function withLiveVisual(site){
  const domain='kakobuysheethub.site',base='/api/catalog-visual',shared='https://raw.githubusercontent.com/hehaize88-code/hehaize/main/kakobuysheethub-site/published';
  const json=x=>new Response(JSON.stringify(x),{headers:{'content-type':'application/json','cache-control':'public,max-age=180'}});
  async function get(path){
    const r=await fetch(shared+path,{cf:{cacheTtl:path.includes('/assets/')?86400:180,cacheEverything:true}});
    if(!r.ok)throw Error('Catalogue asset unavailable');
    return r;
  }
  async function catalog(){
    const m=await (await get('/catalog-image-index.json')).json();
    if(m.version!==3||m.source!=='https://cnbuycha.com'||m.indexedProductCount!==m.catalogCount||!m.shards.length)throw Error('Incomplete catalogue');
    return m;
  }
  return {...site,async fetch(req,env,ctx){
    const u=new URL(req.url),p=u.pathname;
    if(u.hostname!==domain||!['GET','HEAD'].includes(req.method))return site.fetch(req,env,ctx);
    try{
      if(p===base+'/client.js')return new Response('('+catalogSearchClient.toString()+')()',{headers:{'content-type':'application/javascript','cache-control':'public,max-age=3600'}});
      if(p===base+'/manifest.json')return json(await catalog());
      if(p==='/api/image-index'){
        const m=await catalog();return json({...m,total:m.indexedProductCount,images:m.indexedImageCount,updated:m.updatedAt,manifest:base+'/manifest.json'});
      }
      if(p.startsWith(base+'/assets/')&&/^\/assets\/visual-index\/[a-f0-9]{16}\/(\d{1,4}\.bin|titles\.json)$/.test(p.slice(base.length))){
        const r=await get(p.slice(base.length));
        return new Response(req.method==='HEAD'?null:r.body,{headers:{'content-type':p.endsWith('.bin')?'application/octet-stream':'application/json','cache-control':'public,max-age=31536000,immutable'}});
      }
      if(/^\/sitemap-[a-z]{2}\.xml$/.test(p)){
        const prior=await site.fetch(req,env,ctx);if(!prior.ok||req.method==='HEAD')return prior;
        const lang=p.slice(9,-4),m=await catalog();
        const titles=await (await get(m.titles.url)).json(),paths=Object.keys(titles);
        if(paths.length!==m.indexedProductCount||!paths.every(k=>/^\/[a-z0-9-]+\/\d+\.html$/.test(k)))throw Error('Incomplete paths');
        const xml=(await prior.text()).replace(/<url>\s*<loc>[^<]+\/product\/[^<]+<\/loc>\s*<\/url>/g,'');
        return new Response(xml.replace('</urlset>',paths.map(path=>'<url><loc>https://'+domain+'/'+lang+'/product'+path+'</loc></url>').join('')+'</urlset>'),{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public,max-age=180'}});
      }
      if(/^\/[a-z]{2}\/image-search\/?$/.test(p)&&req.method==='GET'){
        const r=await site.fetch(req,env,ctx);if(!r.ok)return r;
        const body=(await r.text()).replace(/(<\/section>)<script>\(function [\s\S]*?visual-file[\s\S]*?<\/script>/,'$1<script defer src="'+base+'/client.js"></script>');
        const h=new Headers(r.headers);for(const k of ['content-length','content-encoding','etag'])h.delete(k);
        return new Response(body,{headers:h});
      }
    }catch{return new Response('Catalogue refresh temporarily unavailable',{status:503,headers:{'retry-after':'60','cache-control':'no-store'}})}
    return site.fetch(req,env,ctx);
  }};
}
