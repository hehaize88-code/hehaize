import {finder} from './finder.mjs';
import {siteRoute,seoMetadata} from './seo.mjs';
import {catalog,detail,listedPhoto} from './catalog.mjs';
import {dict,langs} from './locales.mjs';
import {translateNames,sourceCatalogQuery} from './translation.mjs';
import {brandLogo,brandIcon,currencyPicker,fxPrice,fxRoute,fxScripts,fxCredit} from './brandfx.mjs';
import {renderProductDetail,readProductAssets} from './product.mjs';
import {imageSearchPage,imageSearchLabel,visualResponse} from './visual.mjs';
import {editorialPage,editorialNav,homeEditorial} from './editorial.mjs';
import editorialCss from './editorial.css';
import revision from './revision.css';
import mobileCss from './mobile.css';
import baseCss from './style.css';
import productCss from './product.css';

const displayCategories=['shoes','sweatshirts','t-shirts','jackets','pants-shorts','headwear','accessories','short-sets','electronics','other-stuff','jersey'];
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const camera='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.3"/></svg>';
function pageLink(path,params,changes={}) {
 const p=new URLSearchParams(params);
 for(const [key,value] of Object.entries(changes)){if(value)p.set(key,value);else p.delete(key)}
 return path+(p.size?'?'+p:'');
}
async function renderSite(url,request,env) {
 const parts=url.pathname.split('/').filter(Boolean);
 const lang=Object.hasOwn(langs,parts[0])?parts[0]:'en',t=dict[lang],params=url.searchParams;
 const root='/'+lang+'/',sheet=root+'spreadsheet/',visual=root+'image-search/';
 const item=parts[1]==='product'?'/'+parts.slice(2).join('/'):params.get('item'),raw=(params.get('q')||'').slice(0,160),q=raw.match(/(?:itemID=|item-micro-|[?&]id=)(\d+)/i)?.[1]||raw;
 if(parts[1]==='guide')return Response.redirect(url.origin+root+'articles/',302);
 if(params.has('category')&&!params.has('cat'))params.set('cat',params.get('category')==='hoodies-sweaters'?'sweatshirts':params.get('category'));
 const cat=displayCategories.includes(params.get('cat'))?params.get('cat'):'';
 const sort=['popular','price'].includes(params.get('sort'))?params.get('sort'):'latest';
 const page=Math.max(1,Math.min(99999,Math.trunc(Number(params.get('page')))||1));
 const isVisual=parts[1]==='image-search',isHome=!parts[1]&&!item&&!q&&!cat&&page===1&&sort==='latest';
 const isSheet=parts[1]!=='saved'&&!isHome&&!isVisual&&!item&&!['faq','articles'].includes(parts[1]);
 const explicitSize=params.get('size');
 const phoneRequest=/Mobile|Android|iPhone|iPod/i.test(request.headers.get('user-agent')||'');
 const pageSize=['12','20','60'].includes(explicitSize)?Number(explicitSize):(phoneRequest?20:60);
 const sizeField=isSheet?'<input type="hidden" name="size" value="'+pageSize+'">':'';
 const displayParams=new URLSearchParams(params);
 if(isSheet)displayParams.set('size',pageSize);
 const detectViewport=isSheet&&pageSize!==20?'<script>if(matchMedia("(max-width:740px)").matches){const u=new URL(location.href);u.searchParams.set("size","20");u.searchParams.set("page","'+(Math.floor((page-1)*pageSize/20)+1)+'");location.replace(u.href)}</script>':'';
 const words=(names,paths=[])=>translateNames(names,lang,{remote:true,paths});
 const imageLabel=imageSearchLabel(lang);
 const routeForLang=code=>url.pathname.replace(/^\/[a-z]{2}(?=\/|$)/,'/'+code)+(url.pathname==='/'?code+'/':'')+url.search;
 const languages=Object.entries(langs).map(([code,label])=>'<option value="'+escape(routeForLang(code))+'" '+(code===lang?'selected':'')+'>'+escape(label)+'</option>').join('');
 const edLabels=editorialNav(lang);
 const find=finder(lang,t,camera);
 const head='<header>'+brandLogo(lang)+'<nav class="mainnav">'+find.trigger+'<a href="'+sheet+'">'+escape(t.browse)+'</a><a href="'+visual+'">'+escape(imageLabel)+'</a><a href="'+root+'faq/">'+edLabels[0]+'</a><a href="'+root+'articles/">'+edLabels[1]+'</a></nav><div class="controls"><a class="my" href="'+root+'saved/">♡</a><select aria-label="'+escape(t.language)+'" onchange="location.href=this.value">'+languages+'</select>'+currencyPicker(lang)+'<a class="join" href="https://www.cssbuy.com/register" target="_blank" rel="noopener">'+escape(t.register)+'</a></div></header>';
 const form=(hero=false)=>'<form class="querybox" action="'+sheet+'">'+sizeField+(cat?'<input type="hidden" name="cat" value="'+cat+'">':'')+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(find.placeholder)+'" value="'+escape(q)+'"><a class="camera" href="'+visual+'" aria-label="'+escape(imageLabel)+'" title="'+escape(imageLabel)+'">'+camera+'</a>'+(hero?'':'<select name="sort" aria-label="'+escape(t.sort)+'" onchange="this.form.submit()">'+['latest','popular','price'].map(v=>'<option value="'+v+'" '+(v===sort?'selected':'')+'>'+escape(t[v==='price'?'low':v])+'</option>').join('')+'</select>')+'<button>'+escape(t.search)+'</button></form>';
 const browseTo=(changes={})=>escape(pageLink(sheet,displayParams,{item:'',match:'',...changes}));
 const chips='<nav class="chips" aria-label="'+escape(t.category)+'">'+['',...displayCategories].map(c=>'<a class="'+(c===cat?'on':'')+'" href="'+browseTo({cat:c,page:''})+'">'+escape(c?t[c]:t.all)+'</a>').join('')+'</nav>';
 const heading=lang==='en'?'CSSBuy Finds':t.headline
 let title=isHome?heading+' | '+(lang==='en'?'Spreadsheet, QC Photos & Image Search':t.browse+' · '+imageLabel):t.headline+' | '+t.browse,body='',status=200,meta='';
 const intro=lang==='en'?'Search by brand or photo, compare prices and check available QC photos before opening a listing.':t.intro;
 if(isHome||isSheet)meta='<meta name="description" content="'+escape((isHome?heading:t.headline)+' · '+intro+' '+t.shoes+', '+t['t-shirts']+', '+t.jackets+'.')+'">';
 try {
  if(parts[1]==='saved'){title='♡ '+t.items;body='<h1>'+title+'</h1><div class="grid" id="saved"></div><p><a href="'+sheet+'">'+t.browse+'</a></p>'}
  else if(['faq','articles'].includes(parts[1])){({title,body}=await editorialPage(lang,parts[1],parts[2]));}
  else if(isVisual){title=imageLabel;body=await imageSearchPage(lang)}
  else if(item) {
   const d=await detail(item);[title]=await words([d.title],[item]);
   body=await renderProductDetail({detail:d,title,lang,backUrl:pageLink(sheet,params,{item:'',match:'',options:''}),priceHtml:fxPrice(d.price,lang),allowSeller:true,translateTerms:words,match:params.get('match')||''});
   body=body.replace('</figure>','<a class="lookup" href="'+visual+'?from='+encodeURIComponent(item)+'">'+camera+' '+escape(imageLabel)+'</a></figure>');
  }else{
   const size=isHome?60:pageSize;
   const offset=(page-1)*size;
   const upstreamPage=Math.floor(offset/60)+1;
   const data=await catalog({category:cat==='sweatshirts'?'hoodies-sweaters':cat,page:upstreamPage,q:sourceCatalogQuery(q,lang),sort});
   const pages=Math.max(1,Math.ceil(data.total/size));
   if(isSheet&&page>pages)return Response.redirect(new URL(pageLink(sheet,displayParams,{page:pages}),url),302);
   const items=isHome?data.items.slice(0,11):data.items.slice(offset%60,offset%60+size);
   const names=await words(items.map(p=>p.title),items.map(p=>p.path));
   const cards=items.map((p,i)=>'<a class="card" href="'+escape(root+'product'+p.path)+'"><div class="frame"><img src="'+escape(p.image)+'" alt="'+escape(names[i])+'" '+(i<4?'':'loading="lazy"')+'></div><div class="name">'+escape(names[i])+'</div><div class="price">'+fxPrice(p.price,lang)+'</div></a>');
   if(isHome){
    const list=items.map((p,i)=>({'@type':'ListItem',position:i+1,name:names[i],url:'https://cssbuyfinds.site'+root+'product'+p.path}))
    meta+='<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'WebSite',name:'CSSBuy Finds',url:'https://cssbuyfinds.site/',inLanguage:lang},{'@type':'ItemList',name:t.latest,itemListElement:list}]}).replaceAll('<','\\u003c')+'</script>'
   }
   const total=data.total.toLocaleString(lang),range=items.length?(offset+1).toLocaleString(lang)+'–'+(offset+items.length).toLocaleString(lang):'0';
   const rangeText=range+' / '+total;
   const hidden=[['cat',cat],['q',q],['sort',sort]].filter(([,v])=>v).map(([k,v])=>'<input type="hidden" name="'+k+'" value="'+escape(v)+'">').join('');
   const paging='<form class="paging" action="'+sheet+'">'+sizeField+hidden+(page>1?'<a href="'+browseTo({page:page-1})+'">'+t.prev+'</a>':'')+'<label>'+t.page+' <input type="number" name="page" min="1" max="'+pages+'" value="'+page+'"> / '+pages+'</label> <button>'+t.go+'</button>'+(page<pages?'<a href="'+browseTo({page:page+1})+'">'+t.next+'</a>':'')+'</form>';
   if(isHome){
    const poster=items.slice(0,3).map((p,i)=>'<a href="'+escape(root+'product'+p.path)+'"><img src="'+escape(p.image)+'" alt="'+escape(names[i])+'"></a>').join('');
    const resources=[[sheet,lang==='en'?'CSSBuy Spreadsheet':t.browse],[visual,imageLabel],[root+'articles/cssbuy-warehouse-qc-photos/',t.qc],[root+'articles/cssbuy-shipping-calculator/',lang==='en'?'Shipping guide':edLabels[1]+' · ✈']];
    const tiles=resources.map(([href,label],i)=>'<a href="'+href+'"><b>'+['▦',camera,'✓','✈'][i]+'</b>'+escape(label)+' <span aria-hidden="true">↗</span></a>').join('');
    body='<div class="portal-top"><div class="portal-inner"><a class="portal-notice" href="'+sheet+'"><b>'+escape(t.items)+'</b> '+total+' · '+escape(t.browse)+'</a><section class="portal-hero"><div><h1>'+escape(heading)+'</h1><p>'+escape(intro)+'</p>'+form(true)+'<div class="portal-links"><a href="#categories">'+escape(t.category)+'</a><a href="'+sheet+'?sort=popular">'+escape(t.popular)+'</a><a href="https://www.cssbuy.com/estimates" target="_blank" rel="noopener">CSSBuy ✈ ↗</a></div></div><div class="portal-poster">'+poster+'</div></section><nav class="portal-tiles">'+tiles+'</nav></div></div><div class="portal-lower"><section id="categories"><div class="bar"><h2>'+escape(t.latest)+'</h2><a href="'+sheet+'">'+escape(t.browse)+'</a></div>'+chips+'<div class="grid">'+cards.slice(3).join('')+'</div></section>'+await homeEditorial(lang)+'</div>';
   }
   else body='<section class="sheet"><div class="bar"><h1>'+escape(t.headline)+'</h1><strong>'+escape(t.items)+' · '+rangeText+'</strong></div>'+form()+chips+paging+(cards.length?'<div class="grid">'+cards.join('')+'</div>':'<p>'+escape(t.empty)+'</p>')+paging+'</section>';
  }
 }catch(error){status=error.status===404?404:503;title=status===404?t.empty:t.unavailable;body='<section class="notice"><h1>'+escape(title)+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a> · <a href="'+sheet+'">'+t.back+'</a></section>'}
 const seo=seoMetadata(url,lang,title,status,env);
 const html='<!doctype html><html lang="'+lang+'"><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">'+seo.head+meta+'<title>'+escape(title)+'</title>'+brandIcon+detectViewport+'<style>'+baseCss+'\n'+productCss+editorialCss+revision+mobileCss+find.styles+'</style></head><body class="'+(isHome?'portal':'')+'">'+head+'<main>'+body+'</main><footer>'+escape(t.headline)+' · '+fxCredit+'</footer>'+find.panel+fxScripts()+'<script>('+favorites.toString()+')();'+translateVisible.toString()+'</script>'+'</body></html>';
 return new Response(html,{status,headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':status===200?'public,max-age=30':'no-store','X-Robots-Tag':seo.robots,'Vary':'User-Agent'}});
}
export default {async fetch(request,env){const url=new URL(request.url);if(url.pathname==='/photo-for-search'){
 const item=url.searchParams.get('from')
 if(!/^\/[a-z0-9-]+\/\d+\.html$/i.test(item))return new Response('',{status:400})
 try{
 const d=await detail(item),pics=await readProductAssets(d,false)
 const image=pics.gallery[0]
 if(!image||!listedPhoto(new URL(image)))throw Error()
 const r=await fetch(image,{redirect:'manual',headers:{'Accept':'image/webp,image/jpeg,image/png,image/*','Referer':'https://cnbuycha.com/'},cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':1800,'400-599':0}}})
 const mime=r.headers.get('content-type')||''
 if(!r.ok||mime.includes('text/'))return Response.json({status:r.status,mime})
 return new Response(r.body,{headers:{'content-type':mime.startsWith('image/')?mime:'image/webp','cache-control':'public,max-age=3600'}})
 }catch(err){return Response.json({status:0,reason:err.name})}
}
const special=await siteRoute(url,env);if(special)return special;if(url.pathname.startsWith('/_visual/'))return visualResponse(request);const fx=await fxRoute(url.pathname);if(fx)return fx;if(url.pathname==='/favicon.ico')return Response.redirect('https://assets.cssbuy.com/icon/css_192.png');return renderSite(url,request,env)}};
function favorites(){
 const select=document.querySelector('header select[onchange]')
 if(select){
  const box=document.createElement('details'),head=document.createElement('summary'),panel=document.createElement('div')
  box.className='language-picker';head.textContent=document.documentElement.lang.toUpperCase()+' ⌄';head.title=select.getAttribute('aria-label');head.setAttribute('aria-label',head.title)
  box.append(head,panel);select.before(box);select.hidden=true
  for(const opt of select.options){
   const a=document.createElement('a')
   a.textContent=opt.text;a.href=opt.value
   if(opt.selected)a.setAttribute('aria-current','page')
   panel.append(a)
  }
  box.ontoggle=()=>{if(box.open)[...panel.children].forEach((a,i)=>a.href=select.options[i].value)}
  document.addEventListener('click',e=>{if(!box.contains(e.target))box.open=false})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')box.open=false})
 }

 if(document.querySelector('[data-translate]'))translateVisible()

 const l=document.documentElement.lang, box=document.querySelector('#saved'), saved=new Set(JSON.parse(localStorage.getItem('cssbuy.saved')||'[]'))
 const toggle=(el,k)=>{
 if(!k)return
 const b=document.createElement('button');b.className='heart';b.type='button'
 function draw(){b.textContent=saved.has(k)?'♥':'♡';b.setAttribute('aria-pressed',saved.has(k))}
 draw();b.onclick=e=>{e.preventDefault();e.stopPropagation();saved.has(k)?saved.delete(k):saved.add(k);localStorage.setItem('cssbuy.saved',JSON.stringify([...saved]));draw();if(box&&!saved.has(k))renderSaved()};el.append(b)
 }
 for(const a of document.querySelectorAll('.card'))toggle(a.querySelector('.frame'),new URL(a.href).pathname.split('/product')[1])
 const pd=document.querySelector('.pd figure')
 if(pd)toggle(pd,new URL(location.href).searchParams.get('item')||location.pathname.split('/product')[1])
 if(!box)return
 const phone=matchMedia('(max-width:740px)')
 const nav=document.createElement('nav')
 nav.className='paging saved-pages'
 box.after(nav)
 let current=0
 phone.addEventListener('change',()=>{current=0;renderSaved()})
 function renderSaved(){
 const keys=[...saved],size=phone.matches?20:Math.max(1,keys.length),total=Math.ceil(keys.length/size)
 current=Math.max(0,Math.min(current,total-1))
 box.replaceChildren();nav.replaceChildren()
 nav.hidden=total<=1
 if(total>1){
 const move=(step,label)=>{
 const button=document.createElement('button')
 button.textContent=label;button.disabled=current+step<0||current+step>=total
 button.onclick=()=>{current+=step;renderSaved();box.scrollIntoView({block:'start'})}
 return button}
 nav.append(move(-1,'←'),(current+1)+' / '+total,move(1,'→'))
 }
 for(const k of keys.slice(current*size,(current+1)*size)){
 if(!/^\/[a-z0-9-]+\/\d+\.html$/i.test(k))continue
 const a=document.createElement('a');a.href='/'+l+'/product'+k;a.textContent=k;box.append(a)
 fetch(a.href).then(r=>r.text()).then(s=>{const doc=new DOMParser().parseFromString(s,'text/html'),img=doc.querySelector('.pd-main img'),title=doc.querySelector('h1');if(img&&title){const name=document.createElement('span');name.textContent=title.textContent;a.replaceChildren(img,name);toggle(a,k)}}).catch(()=>{})
 }
 }
 renderSaved()
}
async function translateVisible(){
 const lang=document.documentElement.lang
 if(lang==='en')return
 const nodes=[...document.querySelectorAll('summary[data-translate],p[data-translate],[data-translate] h1,[data-translate] h2,[data-translate] p')]
 let queue=[],group=[],len=0
 for(const el of nodes){
  const value=el.textContent.trim(),size=encodeURIComponent(value).length
  if(!value)continue
  if(group.length&&len+size>2800){queue.push(group);group=[];len=0}
  group.push(el);len+=size+5
 }
 if(group.length)queue.push(group)
 async function lane(){
  while(queue.length){
   const batch=queue.shift(),texts=batch.map(x=>x.textContent.trim())
   try{
    const query=new URLSearchParams({client:'gtx',sl:'en',tl:lang,dt:'t',q:texts.join('\n')})
    const r=await fetch('https://translate.googleapis.com/translate_a/single?'+query,{referrerPolicy:'no-referrer',credentials:'omit',signal:AbortSignal.timeout(8000)})
    if(!r.ok)continue
    const rows=(await r.json())[0].map(x=>x[0]||'').join('').trim().split(/\s*\n\s*/)
    if(rows.length===batch.length)batch.forEach((x,i)=>{if(rows[i])x.textContent=rows[i]})
   }catch{}
  }
 }
 await Promise.all([lane(),lane(),lane()])
}
