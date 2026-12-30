const publicOrigin='https://lolobuysheethub.store';
const measurement='G-9WTJWSW36P';
const languages=Object.keys(locales).filter(k=>messages[k]);
const sitePaths=['','spreadsheet/','categories/','faq/','articles/','guide/','image-search/',...articleSlugs.map(s=>'articles/'+s+'/')];
async function sitemap(){
 const urls=new Set(languages.flatMap(l=>sitePaths.map(p=>'/'+l+'/'+p)));
 try{
   const titles=await refreshTitles(new URL(publicOrigin));
   for(const path of Object.keys(titles))urls.add('/en/product'+path);
 }catch{
 for(const [category,ids] of Object.entries(routes))for(const id of ids)urls.add('/en/product/'+category+'/'+id+'.html');
 }
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...urls].map(p=>'<url><loc>'+publicOrigin+p+'</loc></url>').join('\n')+'\n</urlset>';
 return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=1800'}})
}
function htmlMetadata(u,l,status){
 const noindex=status!==200||u.searchParams.has('q');
 const canonical=new URL(u.pathname,publicOrigin);
 if(u.pathname.endsWith('/spreadsheet/')){
  if(cats.includes(u.searchParams.get('category'))&&u.searchParams.get('category')!=='AllProducts')canonical.searchParams.set('category',u.searchParams.get('category'));
  const page=parseInt(u.searchParams.get('page'));if(page>1)canonical.searchParams.set('page',page)
 }
 const alternate=k=>e(canonical.href.replace('/'+l+'/','/'+k+'/'));
 const analytics=measurement?'<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurement+'")</script>':'';
 return '<meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><meta name="referrer" content="no-referrer"><meta name="robots" content="'+(noindex?'noindex,follow':'index,follow,max-image-preview:large')+'">'+(noindex?'':'<link rel="canonical" href="'+e(canonical.href)+'">'+languages.map(k=>'<link rel="alternate" hreflang="'+k+'" href="'+alternate(k)+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+alternate('en')+'">')+analytics;
}
function brandAsset(icon){
 return new Response(Uint8Array.from(atob(icon?favicon:logo),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/png','Cache-Control':'public,max-age=86400'}})
}
