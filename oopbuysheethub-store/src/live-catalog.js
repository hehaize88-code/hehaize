
// Read a single atomically published generation for both search and sitemaps.
;{
 const repo='https://raw.githubusercontent.com/hehaize88-code/hehaize/main/oopbuysheethub-store/published';
 const baseline='7996f0e6fed508e9';
 const before=visualResponse,staticMap=siteMap47;
 const manifestName='/catalog-image-index.json';
 const assetPath=/^\/assets\/visual-index\/([a-f0-9]{16})\/(?:titles\.json|\d{1,4}\.bin)$/;
 let snapshot,inflight;
 const headers={'Content-Type':'application/json;charset=utf-8','Cache-Control':'public,max-age=120'};
 async function fromGit(path){
  const r=await fetch(repo+path,{signal:AbortSignal.timeout(8500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':path===manifestName?120:604800,'400-599':0}}});
  if(!r.ok||r.headers.get('content-type')?.includes('text/html'))throw Error('Index asset unavailable');
  return r;
 }
 async function activeCatalog(){
  if(snapshot&&Date.now()<snapshot.expire)return snapshot;
  if(!inflight)inflight=(async()=>{
   try{
    const m=await (await fromGit(manifestName)).json();
    if(m.version!==3||m.source!==origin||!/^\/assets\/visual-index\/[a-f0-9]{16}\/titles\.json$/.test(m.titles.url)||!m.shards.every(f=>assetPath.test(f.url))||m.shards.reduce((n,f)=>n+f.count,0)!==m.indexedImageCount)throw Error('Invalid manifest');
    let names=snapshot?.names;
    if(!names||snapshot.m.titles.sha256!==m.titles.sha256){
     const bytes=await (await fromGit(m.titles.url)).arrayBuffer();
     const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
     if(digest!==m.titles.sha256)throw Error('Title file mismatch');
     names=JSON.parse(new TextDecoder().decode(bytes));
    }
    const paths=Object.keys(names);
    if(paths.length!==m.indexedProductCount||paths.length!==m.catalogCount||paths.length<5700||!paths.every(p=>productPath.test(p)))throw Error('Catalog mismatch');
    snapshot={m,names,paths,expire:Date.now()+120000};
    visualNamesCache={time:Date.now(),titles:names};
   }catch(error){console.warn('Using previous catalog',error.message);if(snapshot)snapshot.expire=Date.now()+30000}
   return snapshot;
  })().finally(()=>{inflight=null});
  return inflight;
 }
 visualResponse=async function(request){
  const path=new URL(request.url).pathname.slice(visualPrefix.length);
  if(path==='/search.mjs'){
   const client=visualClient.replace("u.hostname==='cnbuycha.com'",String.raw`/^https:\/\/(?:qcfinder\.eu\/p\/\d+|r2\.qcitems\.com\/finds\/\d+\/[a-z0-9_-]+)\.webp$/i.test(u.href)||u.hostname==='cnbuycha.com'`);
   return new Response(visualLibrary+'\n'+client,{headers:{'Content-Type':'text/javascript;charset=utf-8','Cache-Control':'public,max-age=120'}});
  }
  if(path===manifestName){
   const current=await activeCatalog();
   if(current)return Response.json(current.m,{headers});
  }
  const match=assetPath.exec(path);
  if(match&&match[1]!==baseline){
   try{
    const r=await fromGit(path);
    return new Response(r.body,{headers:{'Content-Type':path.endsWith('json')?'application/json':'application/octet-stream','Cache-Control':'public,max-age=604800,immutable'}});
   }catch{return new Response('Index is updating',{status:503,headers:{'Retry-After':'5','Cache-Control':'no-store'}})}
  }
  return before(request);
 };
 siteMap47=async function(path){
  const lang=path.slice(9,-4);
  if(path==='/sitemap.xml'||!Object.hasOwn(locales,lang))return staticMap(path);
  const current=await activeCatalog();
  if(!current)return staticMap(path);
  const routes=['','spreadsheet/','categories/','image-search/','guide/','faq/','articles/',...Object.keys(stories).map(id=>'articles/'+id+'/')];
  const prefix=canonicalRoot+'/'+lang+'/';
  const locs=routes.map(p=>p===''&&lang==='en'?canonicalRoot+'/':prefix+p);
  for(const p of current.paths)locs.push(prefix+'product'+p);
  return new Response(xmlHead+'<urlset'+ns47+'>\n'+locs.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>',{headers:{'Content-Type':'application/xml; charset=UTF-8','Cache-Control':'public,max-age=300','X-Content-Type-Options':'nosniff'}});
 };
}
