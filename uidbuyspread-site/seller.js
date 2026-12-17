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

async function sellerData(id) {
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
