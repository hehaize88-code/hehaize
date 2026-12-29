// Search and landing page enhancement. Keep the existing article and product handlers.
;(()=>{
 const words=Object.fromEntries(QUICK_LABELS.split('\n').map(line=>{const [lang,...row]=line.split('|');return [lang,row]}));
 const icons=[
 'M3 9l4-1 3-5 4 7 6 3q3 1 2 6H2v-6z M2 16h20M11 9l-2 2m5 0-2 2',
 'M8 3q4 5 8 0l6 4-3 5-3-2v11H8V10l-3 2-3-5z',
 'M8 8Q5 2 12 2t4 6l4 2 2 10h-4l-2-6v8H8v-8l-2 6H2l2-10z M8 8l4 3 4-3M10 17h4',
 'M8 3h8l1 4 4 3 1 10h-4l-2-7v9H8v-9l-2 7H2l1-10 4-3z M12 9v13M8 3l4 6 4-6',
 'M6 2h12l2 20h-6l-2-12-2 12H4zM6 5h12',
 'M5 5h14l2 14h-7l-2-5-2 5H3zM5 8h14',
 'M4 8h16l2 13H2z M8 10V7a4 4 0 0 1 8 0v3',
 'M8 6l1-5h6l1 5M8 18l1 5h6l1-5M12 9v3l2 2M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
 'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 'M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M7 9v6m3-7v8m4-8v8m3-7v6',
 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l9 5',
 'M12 3v18M6 21h12M4 6h16M6 6l-4 9h8zM18 6l-4 9h8z',
 'M10 14l4-4M9 8l2-2a5 5 0 0 1 7 7l-2 2M15 16l-2 2a5 5 0 0 1-7-7l2-2'
 ];
 const svg=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>';
 function panel(l){
  const t=messages[l],w=words[l],v=visualLabels[l],labels=t[13].split('|'),sheet='/'+l+'/spreadsheet/';
  const placeholder=l==='en'?'Search items, brands, categories…':l==='zh'?'搜索商品、品牌、分类…':t[8];
  const names=l==='en'?['Shoes','T-shirts','Hoodies','Jackets']:l==='zh'?['鞋类','T 恤','卫衣','夹克']:[1,3,2,4].map(i=>labels[i]);
  const popular=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'];
  const tags=popular.map(n=>'<a href="'+sheet+'?q='+encodeURIComponent(n)+'">'+e(n)+'</a>').join('');
  const groups=names.concat(w.slice(5,9)).map((n,i)=>'<a href="'+sheet+'?'+(i<4?'category='+cats[[1,3,2,4][i]]:'q='+['pants','shorts','bag','watch'][i-4])+'">'+svg(i)+e(n)+'</a>').join('');
  const visual=imageSearchPage(l).replace('<section ','<section hidden ').replace(/<h1>.*?<\/p>/,'').replace(/<script type="module".*?<\/script>/,'');
  const config={compare:w[3],convert:w[4],hint:w[12],failed:v[8],search:t[9],none:t[27]};
  return '<dialog id="qs" aria-label="'+e(t[9])+'"><div class="qtop"><form action="'+sheet+'"><button aria-label="'+e(t[9])+'">'+svg(9)+'</button><input type="search" autocomplete="off" maxlength="600" name="q" enterkeyhint="search" autofocus aria-label="'+e(placeholder)+'" placeholder="'+e(placeholder)+'"><button class="qcam" type="button" aria-label="'+e(v[0])+'">'+svg(8)+'</button><button class="qesc" type="button" aria-label="'+e(w[11])+'">Esc</button></form></div>'+
   '<div class="qbody"><div class="qassist" aria-live="polite"></div><input class="qfile" type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif"><button class="qwide qphoto"><i>'+svg(8)+'</i><span>'+e(v[0])+'<small>'+e(l==='en'?'Paste an image (Ctrl+V) or drag it here':v[3])+'</small></span><b>'+e(l==='en'?'Choose image':v[2])+'</b></button>'+visual+
   '<button class="qwide qpaste"><i>'+svg(10)+'</i>'+e(w[0])+'</button><div class="qtitle">'+e(t[15])+'</div><div class="qtags">'+tags+'</div><div class="qtitle">'+e(t[2])+'</div><div class="qgrid">'+groups+'</div><div class="qtitle">'+e(w[1])+'</div>'+
   '<div class="qgrid qtools"><a href="'+sheet+'"><i>'+svg(11)+'</i>'+e(w[2])+'</a><button data-tool="compare"><i>'+svg(12)+'</i>'+e(w[3])+'</button><button data-tool="convert"><i>'+svg(13)+'</i>'+e(w[4])+'</button></div></div>'+
   '<div class="qfoot"><span><kbd>↑</kbd> <kbd>↓</kbd> '+e(w[9])+'</span><span><kbd>↵</kbd> '+e(w[10])+'</span><span><kbd>Esc</kbd> '+e(w[11])+'</span><span><kbd>Ctrl</kbd> <kbd>V</kbd> '+e(v[0])+'</span></div><script type="application/json" class="qwords">'+JSON.stringify(config).replaceAll('<','\\u003c')+'</script></dialog><script>'+QUICK_CLIENT+'</script>';
 }
 const render=layout;
 layout=function(u,l,heading,body,status=200){
  if(!body.includes('<form class=find '))return render(u,l,heading,body,status);
  const t=messages[l],cat=u.searchParams.get('category'),home=!routeList(u);
  const name=cats.indexOf(cat)>0?t[13].split('|')[cats.indexOf(cat)]:'';
  if(home){
   const intro=words[l][13]||t[7];
   heading=l==='en'?'Oopbuy Spreadsheet – Finds, Prices & QC Photos':l==='zh'?'Oopbuy 电子表格 – 商品、价格和质检照片':heading;
   body=body.replace(/<p>.*?<\/p>/,()=>'<p>'+e(intro)+'</p>');
  }else{
   if(name){heading=name+' · '+t[1];body=body.replace(/<h1>.*?<\/h1>/,()=>'<h1>'+e(heading)+'</h1>')}
   const page=parseInt(u.searchParams.get('page'));if(page>1)heading+=' · '+page;
   const items=Array.from(body.matchAll(/<a class=tile href="(\/[a-z]+\/product\/[a-z-]+\/\d+\.html)"/g),m=>m[1]);
   if(items.length&&!u.searchParams.get('q'))body+=listSchema(items);
  }
  return render(u,l,heading,body+'<style>'+QUICK_STYLE+'</style>'+panel(l),status);
 };
 function listSchema(items){
  return structuredBlock({'@context':'https://schema.org','@type':'ItemList',itemListElement:items.map((path,i)=>({'@type':'ListItem',position:i+1,url:canonicalRoot+path}))});
 }
 const firstPage=home47;
 home47=async function(u,l){
  const t=messages[l],base='/'+l+'/',labels=t[13].split('|');
  const [response,products]=await Promise.all([firstPage(u,l),read('/AllProducts/?page=1&q=').then(h=>cards(h).filter(p=>p.img).slice(0,4)).catch(()=>[])]);
  const html=await response.text();
  const links=[1,3,2,4].map(i=>'<a href="'+base+'spreadsheet/?category='+cats[i]+'">'+e(labels[i])+'</a>').join('')+'<a href="'+base+'articles/qc/">QC</a><a href="'+base+'articles/shipping/">'+e(shipName[l])+'</a>';
  await prepareProductNames(products.map(p=>p.name),l).catch(()=>{});
  const latest=products.length?'<section class="d-latest"><div><h2>'+e(t[11])+'</h2><a href="'+base+'spreadsheet/">'+e(t[12])+' →</a></div><div class="grid">'+products.map(p=>tile(p,l)).join('')+'</div></section>'+listSchema(products.map(p=>base+'product'+p.path)):'';
  const out=html.replace(/<section class="intro47">([\s\S]*?<\/p>)([\s\S]*?<\/ol>)(<form class=find [\s\S]*?<\/form>)<\/section>/,(_,heading,guide,bar)=>
   '<section class="intro47 discover">'+heading+bar+'<div class="d-links">'+links+'</div></section>'+latest+'<section class="intro47 d-guide">'+guide+'</section>');
  return new Response(out,{status:response.status,headers:response.headers});
 };
})();

;{
 // Accept only media URLs supplied in the upstream listing or its QC gallery.
 const priorMedia = media;
 media = function(value) {
   if (typeof value === 'string' && /^https:\/\/(?:qcfinder\.eu\/p\/\d+|r2\.qcitems\.com\/finds\/\d+\/[a-z0-9_-]+)\.webp$/i.test(value)) return value;
   return priorMedia(value);
 };
}
