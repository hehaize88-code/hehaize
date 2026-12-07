import * as localization from './locale.mjs';
import {displayTitles} from './translated-titles.mjs';
import { imageMeta, imageNames, imageShards, imageUrlShards } from './image-data.mjs';

const indexPaths=Object.keys(imageNames);
const encodeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function json(data, age = 0) {
  return Response.json(data, {headers: {'Cache-Control':age ? 'public,max-age='+age : 'no-store'}});
}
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
export function rankVisual(query, bytes, start, productCount) {
  const normal=query.hash, area=query.areaHash;
  const hashBytes=nibbles=>Uint8Array.from({length:8},(_,i)=>16*nibbles[i*2]+nibbles[i*2+1]);
  const hashes=[hashBytes(normal),hashBytes(area)], colors=[query.color,query.areaColor];
  const pop=Uint8Array.from({length:256},(_,i)=>i.toString(2).replaceAll('0','').length);
  const matches=[];
  let offset=0;
  for(let row=0;row<productCount;row++){
    const length=bytes[offset]*256+bytes[offset+1];offset+=2;
    let best=Infinity,photo=0;
    for(let i=0;i<length;i++){
      const mode=bytes[offset++] & 1,hash=hashes[mode],color=colors[mode];
      let hamming=0,squared=0;
      for(let c=0;c<8;c++)hamming+=pop[bytes[offset++]^hash[c]];
      for(let c=0;c<48;c++){const d=bytes[offset++]-color[c];squared+=d*d}
      const score=.7*Math.sqrt(squared/48)/31+.3*hamming/64;
      if(score<best){best=score;photo=i}
    }
    if(best<=.24)matches.push({score:best,row:start+row,photo});
  }
  if(offset!==bytes.length)throw Error('Incomplete image index');
  return matches;
}
function bindImageSearch(config,features,rank) {
  const byId=id=>document.getElementById(id),input=byId('visual-file'),result=byId('visual-results'),
    status=byId('visual-status'),preview=byId('visual-query'),zone=byId('visual-drop'),retry=byId('visual-retry');
  let loadPromise,serial=0,objectURL,lastFile;
  async function loadIndex() {
    if(loadPromise)return loadPromise;
    loadPromise=(async()=>{
      const batches=new Array(config.shards);
      let cursor=0;
      async function readLane(){
        while(cursor<config.shards){
          const i=cursor++;
          const url='/api/image-index/shard/'+i+'?v='+config.version;
          let reply;
          for(let attempt=0;attempt<2;attempt++){
            try{reply=await fetch(url);if(reply.ok)break}catch(error){if(attempt)throw error}
          }
          if(!reply?.ok)throw Error('Image index unavailable');
          const raw=new Uint8Array(await reply.arrayBuffer());
          batches[i]=raw[0]===31&&raw[1]===139
            ?new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
            :raw;
        }
      }
      await Promise.all(Array.from({length:4},readLane));return batches;
    })().catch(error=>{loadPromise=null;throw error});
    return loadPromise;
  }
  async function run(file){
    if(!file)return;
    const generation=++serial;
    lastFile=file;retry.hidden=true;result.replaceChildren();
    if(objectURL)URL.revokeObjectURL(objectURL);
    preview.hidden=true;
    if(!file.type.startsWith('image/')||file.size>25*1024*1024){status.textContent=config.failed;return}
    try{
      status.textContent=config.searching;
      objectURL=URL.createObjectURL(file);
      const img=new Image();img.src=objectURL;
      await img.decode();if(serial!==generation)return;
      preview.src=objectURL;preview.hidden=false;
      const query=features(img),batches=await loadIndex();
      if(serial!==generation)return;
      let start=0,ranked=[];
      for(let i=0;i<batches.length;i++){
        if(serial!==generation)return;
        ranked.push(...rank(query,batches[i],start,config.perShard[i]));
        start+=config.perShard[i];
        if(i%4===3)await new Promise(resolve=>setTimeout(resolve,0));
      }
      ranked.sort((a,b)=>a.score-b.score||a.row-b.row);
      const top=ranked.filter(r=>r.score<=ranked[0].score+.075).slice(0,24);
      const q=new URLSearchParams({lang:config.lang,v:config.version});
      for(const match of top)q.append('m',match.row+'.'+match.photo);
      const reply=top.length?await fetch('/api/image-index/matches?'+q):null;
      if(reply&&!reply.ok)throw Error('Image results unavailable');
      const matches=reply?await reply.json():[];
      if(serial!==generation)return;
      const cards=matches.map(({path,url,title,sourceTitle})=>{
        const a=document.createElement('a'),im=document.createElement('img'),name=document.createElement('strong');
        a.className='card';a.href='/'+config.lang+'/product'+path+'?match='+encodeURIComponent(url);
        im.src=url;im.loading='lazy';im.alt=title;
        name.textContent=title;name.dataset.sourceTitle=sourceTitle;a.append(im,name);return a;
      });
      result.replaceChildren(...cards);
      status.textContent=matches.length?config.matches+' · '+matches.length:config.empty;
    }catch{if(serial===generation){status.textContent=config.failed;retry.hidden=false}}
  }
  input.addEventListener('change',()=>run(input.files[0]));
  zone.addEventListener('dragover',e=>{e.preventDefault()});
  zone.addEventListener('drop',e=>{e.preventDefault();run(e.dataTransfer.files[0])});
  document.addEventListener('paste',e=>{const f=[...(e.clipboardData?.items||[])].find(i=>i.type.startsWith('image/'));if(f)run(f.getAsFile())});
  retry.addEventListener('click',()=>run(lastFile));
}
export async function imageRoute(req, lang) {
  const u=new URL(req.url),pathname=u.pathname;
  if(pathname==='/api/image-index')return json(imageMeta,120);
  if(pathname==='/api/image-index/matches'){
    if(u.searchParams.get('v')!==imageMeta.revision)return new Response('Index updated',{status:409});
    const locale=u.searchParams.get('lang');
    if(!locale||!Object.hasOwn(localization.languages,locale))return new Response('Invalid language',{status:400});
    const matches=u.searchParams.getAll('m'),requests=new Map();
    if(matches.length>24)return new Response('Too many matches',{status:400});
    const records=[];
    for(const pair of matches){
      if(!/^\d{1,5}\.\d{1,5}$/.test(pair))return new Response('Invalid match',{status:400});
      const [row,photo]=pair.split('.').map(Number),path=indexPaths[row];
      if(!path)return new Response('Unknown product',{status:404});
      const shard=Math.floor(row/32);
      if(!requests.has(shard)){
        const raw=Uint8Array.from(atob(imageUrlShards[shard]),c=>c.charCodeAt(0));
        requests.set(shard,new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).json());
      }
      const rows=await requests.get(shard),url=rows[row%32]?.[photo];
      if(!url)return new Response('Unknown image',{status:404});
      records.push({path,url,sourceTitle:imageNames[path]});
    }
    const translated=await displayTitles(locale,records.map(r=>r.sourceTitle));
    return json(records.map((r,i)=>({...r,title:translated.get(r.sourceTitle)||r.sourceTitle})),3600);
  }
  if(pathname==='/api/image-index/titles') {
    const requested=u.searchParams.get('lang');
    const locale=Object.hasOwn(localization.languages,requested)?requested:lang;
    const paths=u.searchParams.getAll('p').slice(0,24).filter(path=>Object.hasOwn(imageNames,path));
    const localized=await displayTitles(locale,paths.map(path=>imageNames[path]));
    const names=Object.fromEntries(paths.map((path,i)=>[path,localized.get(imageNames[path])]));
    return json(names,3600);
  }
  if(pathname.startsWith('/api/image-index/')) {
    const shard=/^\/api\/image-index\/shard\/(\d+)$/.exec(pathname);
    if(!shard||!imageShards[Number(shard[1])])return new Response('404',{status:404});
    if(u.searchParams.get('v')!==imageMeta.revision)return new Response('Index updated',{status:409});
    const data=Uint8Array.from(atob(imageShards[Number(shard[1])]),c=>c.charCodeAt(0));
    return new Response(data,{headers:{'Content-Type':'application/octet-stream','Cache-Control':'public,max-age=31536000,immutable'}});
  }
  const t=localization.labels(lang);
  const pending={sl:"Nekatere slike prodajalcev še niso indeksirane",lt:"Kai kurios pardavėjų nuotraukos dar neįtrauktos",lv:"Daži pārdevēju attēli vēl nav indeksēti",et:"Mõni müüja pilt pole veel indekseeritud",ga:"Níl roinnt íomhánna díoltóirí san innéacs fós",mt:"Xi ritratti tal-bejjiegħa għadhom mhux fl-indiċi","en":"Some seller images are not yet indexed","de":"Einige Verkäuferbilder sind noch nicht indexiert","fr":"Certaines photos vendeur ne sont pas encore indexées","es":"Algunas fotos del vendedor aún no están indexadas","it":"Alcune foto del venditore non sono ancora indicizzate","pt":"Algumas fotos do vendedor ainda não estão indexadas","pl":"Niektóre zdjęcia sprzedawcy nie są jeszcze w indeksie","nl":"Sommige verkopersfoto’s zijn nog niet geïndexeerd","ro":"Unele fotografii ale vânzătorului nu sunt încă indexate","sv":"Vissa säljarbilder är ännu inte indexerade","zh":"部分卖家图片尚未纳入索引","da":"Nogle sælgerbilleder er endnu ikke indekseret","fi":"Osa myyjän kuvista ei vielä ole hakemistossa","el":"Ορισμένες εικόνες πωλητή δεν έχουν ακόμη ευρετηριαστεί","cs":"Některé fotografie prodejce ještě nejsou indexovány","hu":"Néhány eladói kép még nincs indexelve","bg":"Някои снимки на продавача още не са индексирани","sk":"Niektoré fotografie predajcu ešte nie sú indexované","hr":"Neke slike prodavatelja još nisu indeksirane","ja":"一部の販売者画像はまだ検索対象に含まれていません","ko":"일부 판매자 이미지는 아직 색인에 포함되지 않았습니다","vi":"Một số ảnh người bán chưa được lập chỉ mục","th":"รูปผู้ขายบางส่วนยังไม่ได้จัดทำดัชนี","id":"Sebagian foto penjual belum diindeks"};
  const filenameLabels={sl:'Ime datoteke',lt:'Failo vardas',lv:'Faila nosaukums',et:'Faili nimi',ga:'Ainm comhaid',mt:'Isem il-fajl',en:'Filename',de:'Dateiname',fr:'Nom du fichier',es:'Nombre del archivo',it:'Nome del file',nl:'Bestandsnaam',pt:'Nome do ficheiro',pl:'Nazwa pliku',ro:'Nume fișier',sv:'Filnamn',zh:'文件名',da:'Filnavn',fi:'Tiedostonimi',el:'Όνομα αρχείου',cs:'Název souboru',hu:'Fájlnév',bg:'Име на файла',sk:'Názov súboru',hr:'Naziv datoteke',ja:'ファイル名',ko:'파일 이름',vi:'Tên tệp',th:'ชื่อไฟล์',id:'Nama berkas'};
  const cfg={lang,filename:filenameLabels[lang]||filenameLabels.en,shards:imageMeta.shards,perShard:imageMeta.perShard,version:imageMeta.revision,failed:t.failed,searching:t.searching,matches:t.matches,empty:t.emptyMatches};
  const toPage=JSON.stringify(cfg).replace(/</g,'\\u003c');
  return '<section class="visual-search"><h1>'+encodeHtml(t.imageSearch)+'</h1><p>'+encodeHtml(t.uploadHelp)+'</p><div id="visual-drop" style="padding:clamp(20px,5vw,50px);border:2px dashed #bbc7bb;border-radius:12px;text-align:center"><label class="btn" for="visual-file" tabindex="0" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click()}">'+encodeHtml(t.upload)+'</label><input type="file" id="visual-file" accept="image/*" style="position:absolute;width:1px;height:1px;opacity:0"><img id="visual-query" hidden alt="" style="margin:16px auto 0;max-width:180px;max-height:180px;vertical-align:middle"><small style="display:block;margin-top:10px">JPG · PNG · WEBP</small></div><p>'+encodeHtml(t.coverage)+' · '+imageMeta.total.toLocaleString(lang)+' &nbsp; '+encodeHtml(t.images)+' · '+imageMeta.images.toLocaleString(lang)+(imageMeta.unavailableImageURLs?' · '+encodeHtml(t.unavailable)+': '+imageMeta.unavailableImageURLs:'')+(imageMeta.partial?' · '+encodeHtml(pending[lang]||pending.en):'')+'</p><p role="status" aria-live="polite" id="visual-status"></p><button id="visual-retry" hidden>'+encodeHtml(t.retry)+'</button><div id="visual-results" class="grid"></div></section><script>('+bindImageSearch.toString()+')('+toPage+','+imageFeatures.toString()+','+rankVisual.toString()+')</script>';
}
