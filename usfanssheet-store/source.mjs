const origin='https://cnbuycha.com';
function clean(s=''){return s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ').trim()}
async function read(path){const r=await fetch(origin+path,{headers:{Accept:'text/html','User-Agent':'Mozilla/5.0 (compatible; USFansFinds/1.0)'},cf:{cacheEverything:true,cacheTtl:180},signal:AbortSignal.timeout(12000)});if(r.status===404)return '';if(!r.ok)throw Error('Catalog unavailable');return r.text()}
function mediaUrl(raw){
 if(!raw)return '';
 try{
  const url=new URL(raw.replaceAll('&amp;','&'),origin);
  if(url.protocol!=='https:'||url.username||url.password||url.port)return '';
  if(url.origin===origin)return /^\/(media\/products|uploads)\//.test(url.pathname)?url.href:'';
  return url.hostname.endsWith('.geilicdn.com')||['qcfinder.eu','r2.qcitems.com'].includes(url.hostname)?url.href:'';
 }catch{return ''}
}
export async function catalog({page=1,cat='',q=''}) {
 const base=/^[a-z]+(?:-[a-z]+)*$/.test(cat)?cat:'AllProducts', size=12;
 const group=Math.ceil(page/5), params=new URLSearchParams({page:String(group)});if(q)params.set('q',q);
 const html=await read('/'+base+'/?'+params);
 if(!html.includes('results-summary'))throw Error('Catalog unavailable');
 const total=Number((html.match(/class="results-summary">([\d,]+)/)?.[1]||'0').replace(/,/g,''));
 const rows=[...html.matchAll(/<article class="product-card[^>]*>([\s\S]*?)<\/article>/g)].map(([,s])=>({id:s.match(/href="\/([a-z-]+\/\d+)\.html"/)?.[1]?.replace('/','~'),name:clean(s.match(/<h3>(.*?)<\/h3>/s)?.[1]),image:mediaUrl(s.match(/<img src="([^"]+)/)?.[1]),price:clean(s.match(/class="product-price"[^>]*>([^<]+)/)?.[1])})).filter(p=>p.id&&p.name);
 const categories=[...html.matchAll(/class="filter-btn[^"]*" href="\/([a-z-]+)\/"[^>]*><span class="btn-text">([^<]+)/g)].map(m=>({id:m[1],name:clean(m[2])}));
 const offset=((page-1)%5)*size;return {total,pages:Math.max(1,Math.ceil(total/size)),categories,items:rows.slice(offset,offset+size)};
}
function attrs(tag) {
  const result = {};
  for (const m of tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) result[m[1].toLowerCase()] = (m[2] ?? m[3]).replace(/&amp;/g,'&');
  return result;
}
function weidianLink(value) {
  if (!value) return null;
  try {
    const url = new URL(value, origin);
    const id = url.searchParams.get('itemID') || url.searchParams.get('itemId');
    if (!['http:', 'https:'].includes(url.protocol) || !/^(?:www\.)?weidian\.com$/.test(url.hostname) ||
        url.pathname !== '/item.html' || !/^\d+$/.test(id) || url.username || url.password) return null;
    url.protocol = 'https:';
    return {url, id};
  } catch { return null; }
}

function styleTarget(link, itemId, skuId, label) {
  if (!itemId) return '';
  // A source can publish a separate marketplace listing for each style.
  if (link && (link.id !== itemId || link.url.searchParams.has('skuId') ||
      link.url.searchParams.has('sku_id') || /^#sku_/.test(link.url.hash))) return link.url.href;
  if (!/^\d+$/.test(skuId || '')) return '';
  const url = new URL(link?.url.href || 'https://weidian.com/item.html?itemID=' + itemId);
  const encodedLabel = encodeURIComponent(label || '').replace(/_/g, '%5F');
  url.hash = 'sku_' + itemId + '_' + encodedLabel + '_' + skuId;
  return url.href;
}

export function productImages(html) {
  const result = {gallery:[], details:[], qc:[], styles:[]};
  const itemId = html.match(/class=["']product-id["']>\s*ID:\s*(\d+)/i)?.[1];
  const body = html.split(/class=["']product-detail["']/)[1]?.split(/class=["']product-list["']/)[0] || '';
  const contexts = [];
  const markup = body.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const match of markup.matchAll(/<(\/?)([\w-]+)\b[^>]*>/g)) {
    const [tag, closing, type] = match;
    if (closing) {
      const index = contexts.map(context => context.type).lastIndexOf(type);
      if (index >= 0) contexts.length = index;
      continue;
    }
    const a = attrs(tag), parent = contexts.at(-1) || {};
    const marker = [a.class, a.id, a['data-role'],a['data-image-type']].filter(Boolean).join(' ');
    let kind = parent.kind;
    if (/\b(?:qc(?:[-_ ]?(?:photos?|images?|gallery))?|quality[-_]control)\b|质检图/i.test(marker)) kind = 'qc';
    else if (/\b(?:styles?|variants?|sku[-_](?:list|items?|gallery)|style[-_](?:items?|gallery))\b/i.test(marker) || a['data-sku-id'] || a['data-style-url'] || a['data-variant-id']) kind = 'styles';
    else if (/\b(?:product-description|product-content|detail-images|product-details-content)\b/.test(marker)) kind = 'details';
    else if (/\bproduct-gallery\b/.test(marker)) kind = 'gallery';
    const link = weidianLink(a['data-style-url'] || a['data-weidian-url'] || a['data-url'] || a.href) || parent.link;
    const sku = a['data-sku-id'] || parent.sku;
    const label = a['data-style-name'] || a['data-variant-name'] || a.alt || a.title || parent.label;
    if (type === 'img' && kind) {
      const image = mediaUrl(a['data-src'] || a['data-original'] || a.src);
      if (image && kind === 'styles') {
        const url = styleTarget(link, itemId, sku, label);
        if (!result.styles.some(style => style.url === url && style.image === image)) result.styles.push({image, url, name:label || ''});
      } else if (image && !result[kind].includes(image)) result[kind].push(image);
    }
    if (!/^(?:img|br|input|meta|link|hr|source|wbr|area|base|embed|param|track)$/.test(type) && !tag.endsWith('/>')) {
      contexts.push({type, kind, link, sku, label});
    }
  }
  result.gallery=result.gallery.filter(src=>!result.qc.includes(src));
  result.details=result.details.filter(src=>!result.qc.includes(src)&&!result.gallery.includes(src));
  return result;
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
    const attrs = String(sku.attr_ids || '').split('-').filter(Boolean);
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


export async function detail(key,{variants=true}={}){
 if(!/^[a-z-]+~\d+$/.test(key))return null;
 const html=await read('/'+key.replace('~','/')+'.html');if(!html)return null;
 const name=clean(html.match(/<h1 class="product-title"[^>]*>(.*?)<\/h1>/s)?.[1]);
 if(!name)return null;
 const marketplaceId=html.match(/class="product-id">ID: (\d+)/)?.[1]||'';
 const media=productImages(html),images=media.gallery;
 const listedLink=clean(html.match(/href="(https:\/\/weidian\.com\/item\.html\?[^"]+)"/)?.[1]);
 const original=weidianLink(listedLink);
 const weidian=original?.id===marketplaceId?original.url.href:'';
 const agents=[];
 for(const [,raw,label] of html.matchAll(/<a href="(https:\/\/[^"]+)"[^>]*class="platform-option">[\s\S]*?<span>([^<]+)<\/span>/g)){
   const url=clean(raw),name=clean(label);
   try{
     const u=new URL(url);
     if(marketplaceId&&!u.username&&!u.password&&new RegExp('(?:^|[^0-9])'+marketplaceId+'(?:$|[^0-9])').test(decodeURIComponent(u.href))&&!agents.some(a=>a.name===name))agents.push({name,url});
   }catch{}
 }
 const seller=variants&&weidian ? await sellerData(marketplaceId) : {available:false,groups:[],skus:[],sellerGallery:[]};
 return {name,id:key,price:html.match(/itemprop="price" content="([\d.]+)"/)?.[1]||'',image:images[0],images,media,seller,marketplaceId,weidian,agents,buy:agents.find(a=>['www.usfans.com','usfans.com'].includes(new URL(a.url).hostname))?.url||''};
}
