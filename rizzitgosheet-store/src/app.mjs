import {panel,terms} from './panel.mjs'
import {origin,seo,machine} from './production.mjs';
import {renderEditorial, editorialNav} from './editorial.mjs';
import {mobileGrid} from './mobile.mjs';
import {foot,ui,marks} from './editorial.mjs';import theme from './theme.css';import icon from './fav.png';import brandImage from './brand.png';
import {catalog,detail} from './catalog.mjs';
import {dict,langs} from './locales.mjs';
import {translateNames,sourceCatalogQuery} from './translation.mjs';
import {brandLogo,brandIcon,currencyPicker,fxPrice,fxRoute,fxScripts,fxCredit} from './brandfx.mjs';
import {renderProductDetail} from './product.mjs';
import {imageSearchPage,imageSearchLabel,visualResponse} from './visual.mjs';
import {brand,allowSeller,remoteTranslation} from './settings.mjs';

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
async function renderSite(url,request) {
 const parts=url.pathname.split('/').filter(Boolean);
 const lang=Object.hasOwn(langs,parts[0])?parts[0]:'en',t=dict[lang],params=url.searchParams;
 const root='/'+lang+'/',sheet=root+'spreadsheet/',visual=root+'image-search/';
 const item=parts[1]==='item'?'/'+parts.slice(2).join('/'):params.get('item'),q=(params.get('q')||'').slice(0,160);
 const cat=displayCategories.includes(params.get('cat'))?params.get('cat'):'';
 const sort=['popular','price'].includes(params.get('sort'))?params.get('sort'):'latest';
 const page=Math.max(1,Math.min(99999,Math.trunc(Number(params.get('page')))||1));
 const isVisual=parts[1]==='image-search',isHome=!parts[1]&&!item&&!q&&!cat&&page===1&&sort==='latest';
 const isSheet=!isHome&&!isVisual&&!item&&!['faq','articles'].includes(parts[1]);
 const explicitSize=params.get('size');
 const phoneRequest=/Mobile|Android|iPhone|iPod/i.test(request.headers.get('user-agent')||'');
 const pageSize=(explicitSize==='20'||(explicitSize!=='60'&&phoneRequest))?20:60;
 const sizeField=isSheet?'<input type="hidden" name="size" value="'+pageSize+'">':'';
 const displayParams=new URLSearchParams(params);
 if(isSheet)displayParams.set('size',pageSize);
 const detectViewport=isSheet&&!['20','60'].includes(explicitSize)?'<script>if(matchMedia("(max-width:740px)").matches && '+pageSize+'!==20){const u=new URL(location.href);u.searchParams.set("size","20");location.replace(u.href)}</script>':'';
 const words=(names,paths)=>translateNames(names,lang,{remote:remoteTranslation,paths});
 const imageLabel=imageSearchLabel(lang);
 const routeForLang=code=>url.pathname.replace(/^\/[a-z]{2}(?=\/|$)/,'/'+code)+(url.pathname==='/'?code+'/':'')+url.search;
 const languages=Object.entries(langs).map(([code,label])=>'<option value="'+escape(routeForLang(code))+'" '+(code===lang?'selected':'')+'>'+escape(label)+'</option>').join('');
 
 const wordsUI=ui(lang),pa=terms(lang);let desc='',markup='';
 const shortcuts=[['weidian-sku-links',wordsUI[1],'M3 3h3l2 12h12l2-9H7M11 20a1 1 0 1 1-2 0a1 1 0 0 1 2 0M20 20a1 1 0 1 1-2 0a1 1 0 0 1 2 0'],['warehouse-qc',t.qc,'M3 6h5l2-3h5l2 3h4v14H3z M16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0'],['shipping-calculator',({en:'Shipping calculator',zh:'运费估算',ja:'送料計算',de:'Versandkosten',es:'Calculadora de envío',fr:'Frais de port',it:'Costi di spedizione',pl:'Koszt wysyłki',pt:'Calcular frete',ro:'Cost de livrare',sv:'Fraktkostnad',nl:'Verzendkosten',da:'Fragtpris',fi:'Toimituskulut',el:'Μεταφορικά',cs:'Cena dopravy',hu:'Szállítási díj',bg:'Цена за доставка',sk:'Cena dopravy',hr:'Trošak dostave',ko:'배송비 계산',vi:'Tính phí vận chuyển',th:'คำนวณค่าส่ง',id:'Biaya pengiriman'})[lang]||'RizzitGO · $','M3 5h12v12H3z M15 9h4l3 4v4h-7M9 18a2 2 0 1 1-4 0a2 2 0 1 1 4 0M21 18a2 2 0 1 1-4 0a2 2 0 1 1 4 0']]
 const tools='<aside class="quick">'+shortcuts.map(([path,label,d])=>'<a href="'+root+'articles/'+path+'/"><svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'+escape(label)+'<small>↗</small></a>').join('')+'</aside>'; const head='<header>'+brandLogo(lang)+'<nav class="mainnav"><a href="'+sheet+'">'+escape(lang==='en'?'Spreadsheet':lang==='zh'?'电子表格':t.browse)+'</a><a href="'+visual+'">'+escape(imageLabel)+'</a>'+editorialNav(lang)+'</nav><div class="controls"><button class="rg-open" data-finder aria-label="'+escape(t.search)+'" aria-haspopup="dialog"><svg viewBox="0 0 24 24"><path d="M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0M15 15l6 6"/></svg></button><select aria-label="'+escape(t.language)+'" onchange="location.href=this.value">'+languages+'</select>'+currencyPicker(lang)+'<a class="join" target="_blank" rel="noopener" href="https://rizzitgo.com/">'+escape(wordsUI[5])+' ↗</a></div></header>';
 const form=(hero=false)=>'<form class="querybox" action="'+sheet+'">'+sizeField+(cat?'<input type="hidden" name="cat" value="'+cat+'">':'')+'<input type="search" name="q" aria-label="'+escape(t.search)+'" placeholder="'+escape(pa[15]||wordsUI[12])+'" value="'+escape(q)+'"><a class="camera" href="'+visual+'" aria-label="'+escape(imageLabel)+'" title="'+escape(imageLabel)+'">'+camera+'</a>'+(hero?'':'<select name="sort" aria-label="'+escape(t.sort)+'" onchange="this.form.submit()">'+['latest','popular','price'].map(v=>'<option value="'+v+'" '+(v===sort?'selected':'')+'>'+escape(t[v==='price'?'low':v])+'</option>').join('')+'</select>')+'<button>'+escape(t.search)+'</button></form>';
 const browseTo=(changes={})=>escape(pageLink(sheet,displayParams,{item:'',match:'',...changes}));
 const chips='<nav class="chips" aria-label="'+escape(t.category)+'">'+['',...displayCategories].map(c=>'<a class="'+(c===cat?'on':'')+'" href="'+browseTo({cat:c,page:''})+'">'+escape(c?t[c]:t.all)+'</a>').join('')+'</nav>';
 let title=t.headline,body='',status=200;
 try {
  if(['faq','articles'].includes(parts[1])){const e=await renderEditorial(parts,lang); if(!e)return new Response('Page not found',{status:404}); title=e.title;body=e.body;desc=e.body.match(/<p class="lead">([^<]+)/)?.[1]?.replaceAll('&amp;','&')||e.title+' · '+t.intro;}
  else if(isVisual){title=imageLabel+" | RizzitGO";desc=imageLabel+" · "+t.photos+" · "+t.styles+" · "+t.qc;body=await imageSearchPage(lang)}
  else if(item) {
   const d=await detail(item);[title]=await words([d.title],[item]);
   desc=title+" · RizzitGO · "+t.id+" "+d.id+" · "+t.styles+" · "+t.qc;body=await renderProductDetail({note:wordsUI[6],detail:d,title,lang,backUrl:pageLink(sheet,params,{item:'',match:''}),priceHtml:fxPrice(d.price,lang),allowSeller,translateTerms:words,match:params.get('match')||''});
  }else{
   const size=isHome?60:pageSize;
   const offset=(page-1)*size;
   const upstreamPage=Math.floor(offset/60)+1;
   const data=await catalog({category:cat==='sweatshirts'?'hoodies-sweaters':cat,page:upstreamPage,q:sourceCatalogQuery(q,lang),sort:isHome?'popular':sort});
   const pages=Math.max(1,Math.ceil(data.total/size));
   if(isSheet&&page>pages)return Response.redirect(new URL(pageLink(sheet,displayParams,{page:pages}),url),302);
   const items=isHome?data.items.filter(p=>p.image).slice(0,10):data.items.slice(offset%60,offset%60+size);
   const names=await words(items.map(p=>p.title),items.map(p=>p.path));
   const picture=(p,i)=>p.image?'<div class="frame"><img src="'+escape(p.image)+'" alt="'+escape(names[i])+'" '+(i<4?'':'loading="lazy"')+'></div>':'<div class="frame rg-plain">'+escape(t.details)+' ↗</div>';
   const cards=items.map((p,i)=>'<a class="card" href="'+root+'item'+escape(p.path)+'">'+picture(p,i)+'<div class="name">'+escape(names[i])+'</div><div class="price">'+fxPrice(p.price,lang)+'</div></a>');
   const total=data.total.toLocaleString(lang),range=items.length?(offset+1).toLocaleString(lang)+'–'+(offset+items.length).toLocaleString(lang):'0';
   const rangeText=range+' / '+total;
   const hidden=[['cat',cat],['q',q],['sort',sort]].filter(([,v])=>v).map(([k,v])=>'<input type="hidden" name="'+k+'" value="'+escape(v)+'">').join('');
   const paging='<form class="paging" action="'+sheet+'">'+sizeField+hidden+(page>1?'<a href="'+browseTo({page:page-1})+'">'+t.prev+'</a>':'')+'<label>'+t.page+' <input type="number" name="page" min="1" max="'+pages+'" value="'+page+'"> / '+pages+'</label> <button>'+t.go+'</button>'+(page<pages?'<a href="'+browseTo({page:page+1})+'">'+t.next+'</a>':'')+'</form>';
   desc=lang==='en'?(isHome?'Browse '+total+' products in the RizzitGO spreadsheet. Search by photo or Weidian ID, check available QC photos and compare buying links.':'Search the RizzitGO product catalog by name, brand or item ID. Browse '+total+' listings with prices and links to buying agents.'):t.headline+' · '+total+' '+t.items+'. '+t.intro
   if(isHome){
    title=lang==='en'?'RizzitGO Spreadsheet – '+total+' Finds, QC Photos & Image Search':t.headline+' · '+total+' '+t.items
    const dataLD={'@context':'https://schema.org','@graph':[
      {'@type':'WebSite',name:'RizzitGO Spreadsheet',url:origin+root,inLanguage:lang,potentialAction:{'@type':'SearchAction',target:origin+sheet+'?q={search_term_string}','query-input':'required name=search_term_string'}},
      {'@type':'ItemList',name:t.popular,itemListElement:items.map((p,i)=>({'@type':'ListItem',position:i+1,url:origin+root+'item'+p.path,name:names[i]}))}
    ]}
    markup='<script type="application/ld+json">'+JSON.stringify(dataLD).replaceAll('<','\\u003c')+'</script>'

    const photos=[1,5,7].map(i=>items[i]).filter(Boolean).map(p=>'<a href="'+root+'item'+escape(p.path)+'"><img src="'+escape(p.image)+'" alt="'+escape(names[items.indexOf(p)])+'"></a>').join('');
    body='<section class="welcome"><div><a class="badge" href="'+sheet+'"><i></i>'+total+' '+escape(t.items)+'</a><h1>'+escape(t.headline).replace('RizzitGO','<span>RizzitGO</span>')+'</h1><p>'+escape(lang==='en'?'Search by photo, paste a Weidian link or browse by category. Check prices and available QC photos before choosing an agent.':t.intro)+'</p>'+form(true)+'<div class="rg-links"><a class="more" href="'+sheet+'">'+escape(lang==='en'?'Spreadsheet':lang==='zh'?'电子表格':t.browse)+' ↗</a><button data-finder="convert">'+escape(pa[5])+'</button><a class="more" href="https://track.rizzitgo.com/" target="_blank" rel="noopener">'+escape(pa[13])+' ↗</a></div></div><div class="shots">'+photos+'<svg viewBox="0 0 100 100"><path fill="#d0ff00" stroke="#191c13" stroke-width="3" d="M50 2Q53 47 98 50Q53 53 50 98Q47 53 2 50Q47 47 50 2Z"/></svg></div></section>'+tools+chips+'<div class="bar"><h2>'+escape(t.popular)+'</h2><a href="'+sheet+'?sort=popular">'+escape(wordsUI[3])+' →</a></div><div class="grid">'+cards.join('')+'</div>'+foot(lang);
   }
   else {title=t.headline+' · '+t.browse;body='<section class="sheet"><div class="bar"><h1>'+escape(t.headline)+'</h1><strong>'+escape(t.items)+' · '+rangeText+'</strong></div>'+form()+chips+paging+(cards.length?mobileGrid(cards,t.items,offset):'<p>'+escape(t.empty)+'</p>')+paging+'</section>';}
  }
 }catch(error){status=error.status===404?404:503;title=status===404?t.empty:t.unavailable;body='<section class="notice"><h1>'+escape(title)+'</h1><a href="'+escape(url.pathname+url.search)+'">'+t.retry+'</a> · <a href="'+sheet+'">'+t.back+'</a></section>'}
 const html='<!doctype html><html lang="'+lang+'"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">'+seo(lang,url,status)+(desc?'<meta name="description" content="'+escape(desc.slice(0,180))+'">':'')+markup+'<title>'+escape(title)+'</title>'+brandIcon+detectViewport+'<style>'+baseCss+'\n'+productCss+mobileCss+theme+'</style><body >'+head+'<main>'+body+'</main><footer>'+escape(wordsUI[4])+' · RizzitGO · '+fxCredit+'<a href="https://rizzitgo.com/" target="_blank" rel="noopener">'+escape(t.register)+' ↗</a>'+'</footer>'+fxScripts()+marks(lang)+panel(lang,t,wordsUI,isVisual)+'</body></html>';
 return new Response(html,{status,headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':status===200?'public,max-age=30':'no-store','Vary':'User-Agent','Referrer-Policy':'no-referrer'}});
}
export default {async fetch(request,env){const url=new URL(request.url);if(url.origin!==origin||url.pathname==='/')return Response.redirect(origin+(url.pathname==='/'?'/en/':url.pathname)+url.search,308);
 const machineResponse=await machine(url.pathname);if(machineResponse)return machineResponse;
  if(['/logo.png','/favicon.png','/favicon.ico'].includes(url.pathname))return new Response(url.pathname==='/logo.png'?brandImage:icon,{headers:{'Content-Type':'image/png','Cache-Control':'public,max-age=86400'}});
 if(url.pathname==='/')return Response.redirect(origin+'/en/'+url.search,308);
 
 const legacy=url.searchParams.get('item');if(legacy&&/^\/[a-z0-9-]+\/\d+\.html$/.test(legacy)){const lang=url.pathname.split('/')[1];if(Object.hasOwn(langs,lang)){url.pathname='/'+lang+'/item'+legacy;url.searchParams.delete('item');return Response.redirect(url.href,308)}}
 if(!/^\/(?:_visual\/|currency\.js$|exchange-rates\.json$|favicon\.ico$)/.test(url.pathname)){const path=url.pathname.split('/');if(!Object.hasOwn(langs,path[1])||!/^\/[a-z]{2}\/(?:spreadsheet\/|image-search\/|faq\/|articles\/(?:[a-z0-9-]+\/)?|item\/[a-z0-9-]+\/\d+\.html)?$/.test(url.pathname))return new Response('Page not found',{status:404})}
 if(url.pathname.startsWith('/_visual/'))return visualResponse(request,env);const fx=await fxRoute(url.pathname);if(fx)return fx;if(url.pathname==='/favicon.ico')return brand.icon?Response.redirect(brand.icon):new Response(null,{status:204});return renderSite(url,request)}};
