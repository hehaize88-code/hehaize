function pdAttributes(tag){
 const result={};
 for(const match of tag.matchAll(/\s([\w:-]+)=(?:"([^"]*)"|'([^']*)')/g))result[match[1].toLowerCase()]=decode(match[2]??match[3]);
 return result;
}
function pdAgents(html,id){
 const agents=[];
 for(const m of html.matchAll(/<a\b([^>]*\bclass="platform-option"[^>]*)>([\s\S]*?)<\/a>/gi)){
  try{
   const link=new URL(pdAttributes(' '+m[1]).href);
   const name=text(m[2].match(/<span[^>]*>([\s\S]*?)<\/span>/i)?.[1]);
   if(name&&!agents.some(v=>v.name.toLowerCase()===name.toLowerCase())&&name.toLowerCase()!=='uidbuy'&&link.protocol==='https:'&&!link.username&&!link.password&&new RegExp('(?:^|[^0-9])'+id+'(?:$|[^0-9])').test(decodeURIComponent(link.href)))agents.push({name,url:link.href});
  }catch{}
 }
 return agents;
}
function pdMedia(html,p){
 const section=html.split(/<section\b[^>]*class="product-list"/i)[0].split(/<(?:section|div)\b[^>]*class="product-detail"[^>]*>/i).pop();
 const gallery=new Set(p.imgs),qc=new Set(),details=new Set(),styles=[],stack=[];
 for(const token of section.matchAll(/<(\/?)([\w-]+)\b[^>]*>/g)){
  const [tag,closing,kind]=token;
  if(closing){
   const i=stack.findLastIndex(el=>el.kind===kind);
   if(i>=0)stack.length=i;
   continue;
  }
  const a=pdAttributes(tag), markers=[a.class,a.id,a['data-role'],a['data-type'],a['data-image-type'],a.alt].filter(Boolean).join(' ');
  const parent=stack.at(-1);
  let type=parent?.type;
  let optionLink=parent?.optionLink || '';
  const sourceLink=a['data-weidian-url'] || a['data-style-url'] || a.href;
  if(sourceLink){
   try{
    const u=new URL(sourceLink);
    if(u.protocol==='https:' && /^(?:www\.)?weidian\.com$/.test(u.hostname) && u.pathname==='/item.html' && /^\d+$/.test(u.searchParams.get('itemID'))){
     const id=u.searchParams.get('itemID');
     if(id!==p.id || u.hash || [...u.searchParams.keys()].some(k=>/^sku(?:_?id)?$/i.test(k)))optionLink=u.href;
    }
   }catch{}
  }
  const skuId=a['data-sku-id'] || parent?.skuId || '';
  const optionLabel=a['data-option-name'] || a['data-style-name'] || parent?.optionLabel || '';
  if(/\b(?:qc(?:[-_ ](?:photos?|images?|gallery))?|quality[-_ ]control)\b|质检图/i.test(markers))type='qc';
  else if(/\b(?:styles|variants|sku[-_](?:items?|list|gallery)|style[-_](?:items?|gallery))\b/i.test(markers))type='style';
  else if(/\b(?:product-description|product-content|detail-images|product-details-content)\b/.test(markers))type='detail';
  if(kind==='img'&&type){
   const raw=a['data-src']||a['data-original']||a.src;
   const src=raw&&media(raw);
   if(src && type==='style'){
    const name=optionLabel || a.alt || '';
    const link=optionLink || (/^\d+$/.test(skuId) && p.original ? p.original+'#sku_'+p.id+'_'+encodeURIComponent(name).replace(/_/g,'%5F')+'_'+skuId : '');
    if(!styles.some(v=>v.image===src && v.link===link))styles.push({image:src,name,link});
   }else if(src)(type==='qc'?qc:details).add(src);
  }
  if(!/^(?:img|br|input|meta|link|hr|source|wbr|area|base|embed|param|track)$/.test(kind)&&!tag.endsWith('/>'))stack.push({kind,type,skuId,optionLabel,optionLink});
 }
 for(const src of gallery)details.add(src);
 for(const src of qc){gallery.delete(src);details.delete(src)}
 return {gallery:[...gallery],details:[...details],qc:[...qc],styles};
}
const pdDecode = value => value.replace(/&(amp|lt|gt|quot|apos|#x[\da-f]+|#\d+);/gi,(entity,key)=>{
  if(key[0]!=='#')return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[key.toLowerCase()];
  const n=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1));
  return n>0&&n<=0x10ffff?String.fromCodePoint(n):entity;
});
function pdURL(value,base){
  try{const u=new URL(value,base);return value&&u.protocol==='https:'&&!u.password&&!u.username?u:null}catch{return null}
}
function pdOriginal(value,id){
  const u=pdURL(value);
  return u&&/^(?:www\.)?weidian\.com$/.test(u.hostname)&&u.pathname==='/item.html'&&u.searchParams.get('itemID')===String(id)?u:null;
}
function pdHostImage(value,source){
  const u=pdURL(value,source?'https://cnbuycha.com/':'https://weidian.com/');
  return u&&(source?/^(?:www\.)?cnbuycha\.com$/:/(?:^|\.)geilicdn\.com$/).test(u.hostname)?u.href:'';
}
function pdSkuURL(original,id,sku,label){
  if(!original||!/^\d+$/.test(sku))return '';
  const u=new URL(original);
  u.hash='sku_'+id+'_'+encodeURIComponent(label).replace(/_/g,'%5F')+'_'+sku;
  return u.href;
}
function pdSellerModel(model,id,original){
  if(String(model?.item_info?.item_id)!==String(id))return null;
  const source=model.sku_properties||{};
  const groups=(source.attr_list||[]).map(g=>({name:String(g.attr_title||''),values:(g.attr_values||[]).filter(v=>v.attr_id!=null).map(v=>({id:String(v.attr_id),name:String(v.attr_value??v.attr_id),image:pdHostImage(v.img?.url||v.img,false)}))})).filter(g=>g.values.length);
  const skus=Object.entries(source.sku||{}).flatMap(([key,s])=>{
    const skuId=String(s.id??key),attrs=String(s.attr_ids||'').split('-').filter(Boolean),url=pdSkuURL(original,id,skuId,String(s.title||''));
    return url&&attrs.length?[{id:skuId,attrs,image:pdHostImage(s.img?.url||s.img,false),url}]:[];
  });
  const images=new Map();
  for(const sku of skus)if(sku.image)for(const attr of sku.attrs){
    if(!images.has(attr))images.set(attr,new Set());
    images.get(attr).add(sku.image);
  }
  for(const group of groups)for(const v of group.values)if(!v.image&&images.get(v.id)?.size===1)v.image=[...images.get(v.id)][0];
  return {groups,skus};
}
async function readSellerOptions(original,id){
 const empty={groups:[],skus:[]};
 if(!original)return empty;
 const api=new URL('https://thor.weidian.com/detail/getItemInfo/1.0');
 api.searchParams.set('param',JSON.stringify({vitemId:id,lang:'en',from:'h5'}));
 for(const url of [api.href,original.href]){
   try{
     const response=await fetch(url,{signal:AbortSignal.timeout(5500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':600,'400-599':0}}});
     if(!response.ok)continue;
     let data;
     if(url===api.href)data=await response.json();
     else{
       const tag=(await response.text()).match(/<script\b[^>]*\bid=["']__rocker-render-inject__["'][^>]*>/i)?.[0];
       const raw=tag?.match(/\bdata-obj="([^"]+)"/i)?.[1];
       if(!raw)continue;
       data=JSON.parse(pdDecode(raw));
     }
     const seller=pdSellerModel(data.result?.default_model,id,original);
     if(seller?.groups.length && seller.skus.length)return seller;
   }catch{}
 }
 return empty;
}
