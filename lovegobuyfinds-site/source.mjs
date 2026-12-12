const origin='https://cnbuycha.com'
const clean=(s='')=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\s+/g,' ').trim()
async function read(path){
 const r=await fetch(origin+path,{headers:{Accept:'text/html'},cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':150,'400-599':0}},signal:AbortSignal.timeout(14000)})
 if(!r.ok)throw Error('catalog '+r.status)
 return r.text()
}
function photo(tag){
 const a=attrs(tag),src=a['data-src']||a.src
 if(!src)return ''
 try{const u=new URL(src,origin);return /^(www\.)?cnbuycha\.com$|\.geilicdn\.com$/.test(u.hostname)&&u.protocol==='https:'?u.href:''}catch{return ''}
}
export async function catalog({page=1,cat='',q=''}={}){
 if(!/^[a-z0-9-]{1,48}$/.test(cat))cat='AllProducts'
 const query=new URLSearchParams({page:String(Math.ceil(page/3)),sort:'new'})
 if(q)query.set('q',q)
 const html=await read('/'+cat+'/?'+query)
 const categories=[]
 for(const m of html.split('<article')[0].matchAll(/<a\b[^>]*href="\/([a-z0-9-]+)\/"[^>]*>([\s\S]*?)<\/a>/gi)){
 const name=clean(m[2]);if(name&&!categories.some(x=>x.id===m[1])&&!/^(about|admin|contact|guides|faq|blog|agents)$/i.test(m[1]))categories.push({id:m[1],name})
 }
 const rows=[]
 for(const m of html.matchAll(/<article\b[^>]*product-card[^>]*>([\s\S]*?)<\/article>/gi)){
 const h=m[1],a=h.match(/href="\/([\w-]+)\/(\d+)\.html/),name=clean(h.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1])
 if(!a||!name)continue
 rows.push({id:a[1]+'~'+a[2],name,price:h.match(/class="product-price"[^>]*>\s*\$?([\d.]+)/)?.[1],image:photo(h.match(/<img\b[^>]*>/)?.[0]||'')})
 }
 const total=Number(html.match(/Browse ([\d,]+) China shopping/i)?.[1]?.replaceAll(',','')||html.match(/([\d,]+) products/i)?.[1]?.replaceAll(',','')||rows.length)
 if(!rows.length&&!q&&page===1)throw Error('catalog format')
 const start=(page-1)%3*20
 return {rows,items:rows.slice(start,start+20),categories,total,pages:Math.max(1,Math.ceil(total/20))}
}
export async function detail(id,variants=true){
 if(!/^[\w-]{1,48}~\d{1,9}$/.test(id))return null
 const html=await read('/'+id.replace('~','/')+'.html')
 const name=clean(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1])
 if(!name)return null
 const area=html.split('data-gallery-track')[1]?.split('class="product-info"')[0]||html.split('class="product-gallery"')[1]?.split('<h1')[0]||''
 const gallery=[...new Set([...area.split('<article')[0].matchAll(/<img\b[^>]*>/g)].map(m=>photo(m[0])).filter(Boolean))]
 const market=html.match(/https?:\/\/(?:www\.)?weidian\.com\/item\.html\?[^"']*?itemID=(\d+)/i)?.[1]||''
 const scope=html.split(/<article\b|class="related-products"/)[0]
 const group=pattern=>{
   const stack=[],images=new Set()
   for(const m of scope.matchAll(/<(\/?)(section|div|figure|ul|img)\b[^>]*>/gi)){
    const tag=m[2].toLowerCase()
    if(tag==='img'){if(stack.some(x=>x.hit)){const src=photo(m[0]);if(src)images.add(src)}continue}
    if(m[1]){const pos=stack.map(x=>x.tag).lastIndexOf(tag);if(pos>=0)stack.length=pos}
    else stack.push({tag,hit:pattern.test(attrs(m[0]).class||'')})
   }
   return [...images]
 }
 const qc=group(/\bqc[-_ ]?(photos?|gallery|images?)\b/i)
 const details=[...new Set([...group(/\b(product-description|detail-images|product-content|details-gallery)\b/i),...gallery.slice(1)])].filter(v=>!qc.includes(v))
 const seller=market&&variants?await sellerData(market):{available:false,groups:[],skus:[],sellerGallery:[]}
 return {id,name,image:gallery[0],price:html.match(/itemprop="price" content="([\d.]+)"/)?.[1]||html.match(/class="product-price"[^>]*>\s*\$?([\d.]+)/)?.[1],marketplaceId:market,agents:market?agentLinks(html,market):[],weidian:market?'https://weidian.com/item.html?itemID='+market:'',buy:market?'https://www.lovegobuy.com/product?id='+market+'&shop_type=weidian':'',media:{gallery,details,qc,styles:[]},seller}
}
function attrs(tag) {
  const result = {};
  for (const m of tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) result[m[1].toLowerCase()] = (m[2] ?? m[3]).replace(/&amp;/g,'&');
  return result;
}
function agentLinks(html, id) {
  const vendors={'cnfans.com':'CNFans','mulebuy.com':'Mulebuy','oopbuy.com':'Oopbuy','allchinabuy.com':'AllChinaBuy','kakobuy.com':'Kakobuy','acbuy.com':'ACBuy','ootdbuy.com':'OOTDBuy','hubbuycn.com':'HubBuyCN','eastmallbuy.com':'EastMallBuy','loongbuy.com':'Loongbuy','superbuy.com':'Superbuy','sugargoo.com':'Sugargoo','orientdig.com':'Orientdig','bbdbuy.com':'BBDBuy','hoobuy.com':'Hoobuy','joyagoo.com':'Joyagoo','ponybuy.com':'PonyBuy','lovegobuy.com':'Lovegobuy','panglobalbuy.com':'PanGlobalBuy','basetao.com':'Basetao'};
  const agents=[];
  for (const match of html.matchAll(/<a\b[^>]*class="platform-option"[^>]*>/g)) {
    try {
      const url=new URL(attrs(match[0]).href);
      const label=vendors[url.hostname.replace(/^www\./,'')];
      if(!label || url.username || url.password || agents.some(agent=>agent.name===label) || !['https:','http:'].includes(url.protocol) || !new RegExp('(?:^|[^0-9])'+id+'(?:$|[^0-9])').test(decodeURIComponent(url.href)))continue;
      url.protocol='https:';
      agents.push({name:label,url:url.href});
    } catch { /* Malformed source URL. */ }
  }
return agents}
function styleTarget(link, itemId, skuId, label) {
  if (!itemId) return '';
  // A source can publish a separate marketplace listing for each style.
  if (link && (link.id !== itemId || link.url.searchParams.has('skuId') ||
      link.url.searchParams.has('sku_id') || /^#sku_/.test(link.url.hash))) return link.url.href;
  if (!/^\d+$/.test(skuId || '')) return '';
  const url = new URL(link?.url.href || 'https://weidian.com/item.html?itemID=' + itemId);
  url.searchParams.set('skuId', skuId);
  const encodedLabel = encodeURIComponent(label || '').replace(/_/g, '%5F');
  url.hash = 'sku_' + itemId + '_' + encodedLabel + '_' + skuId;
  return url.href;
}

function variantImage(value) {
  if (!value) return '';
  try {
    const raw = typeof value === 'string' ? value : value.url || value.img || value.src;
    const url = new URL(raw, 'https://weidian.com');
    if (url.username || url.password || !['https:','http:'].includes(url.protocol) ||
        !/(?:^|\.)geilicdn\.com$/.test(url.hostname)) return '';
    url.protocol = 'https:';
    return url.href;
  } catch { return ''; }
}

function sellerVariants(model, id) {
  if (String(model?.item_info?.item_id) !== id) throw Error('Mismatched Weidian item');
  const options = model.sku_properties || {};
  const groups = (options.attr_list || []).map(group => ({
    name: String(group.attr_title || ''),
    values: (group.attr_values || []).filter(v => v.attr_id != null).map(v => ({
      name: String(v.attr_value ?? v.attr_id), id: String(v.attr_id), image: variantImage(v.img)
    }))
  })).filter(group => group.values.length);
  const skus = Object.entries(options.sku || {}).flatMap(([key,sku]) => {
    const skuId = String(sku.id ?? key);
    const attrs = Array.isArray(sku.attr_ids) ? sku.attr_ids.map(String) : String(sku.attr_ids || '').split('-').filter(Boolean);
    if (!/^\d+$/.test(skuId) || !attrs.length) return [];
    const url = styleTarget(null, id, skuId, String(sku.title || ''));
    return [{id:skuId, attrs, image:variantImage(sku.img), url}];
  });
  // Some listings supply the option's picture only on the SKU combinations.
  for (const group of groups) for (const value of group.values) {
    if (value.image) continue;
    const photos = new Set(skus.filter(s=>s.attrs.includes(value.id)).map(s=>s.image).filter(Boolean));
    if (photos.size === 1) value.image = photos.values().next().value;
  }
  return {available:true,groups,skus,sellerGallery:[]};
}

export async function sellerData(id) {
  const empty={available:false,groups:[],skus:[],sellerGallery:[]};
  id=String(id);
  if (!/^\d{6,16}$/.test(id)) return empty;
  const flags={cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':900,'400-599':0}}};
  const api=new URL('https://thor.weidian.com/detail/getItemInfo/1.0');
  api.searchParams.set('param',JSON.stringify({vitemId:id,lang:'en',from:'h5'}));
  try {
    const r=await fetch(api,{...flags,signal:AbortSignal.timeout(5000)});
    if(r.ok)return sellerVariants((await r.json()).result?.default_model,id);
  } catch { /* Try the corresponding public seller page. */ }
  try {
    const r=await fetch('https://weidian.com/item.html?itemID='+id,{...flags,signal:AbortSignal.timeout(4500)});
    if(!r.ok)return empty;
    const html=await r.text();
    const tag=html.match(/<script\b[^>]*\bid="__rocker-render-inject__"[^>]*>/i)?.[0];
    if(!tag)return empty;
    const data=tag.match(/data-obj="([^"]+)"/)?.[1] || '';
    const json=data.replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&#x([\da-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
    return sellerVariants(JSON.parse(json).result?.default_model,id);
  } catch { return empty; }
}



