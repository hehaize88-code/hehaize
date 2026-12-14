import chinese from './chinese.json';
const localCache=new Map();const remoteLanguagesEnabled=true;
function translatableFields(node,slots){
 if(Array.isArray(node)){node.forEach(value=>translatableFields(value,slots));return}
 if(!node||typeof node!=='object')return;
 for(const [key,value] of Object.entries(node)){
  if(['q','a','summary','title','heading','label'].includes(key)&&typeof value==='string')slots.push([node,key]);
  else if(key==='paragraphs')value.forEach((_,i)=>slots.push([value,i]));
  else if(typeof value==='object')translatableFields(value,slots);
 }
}
async function translateGroup(values,lang){
 const marker='\n';
 const qs=new URLSearchParams({client:'gtx',sl:'en',tl:lang==='zh'?'zh-CN':lang,dt:'t',q:values.join(marker)});
 try{
 const p=new URLSearchParams({client:'gtx',sl:'en',tl:lang==='zh'?'zh-CN':lang})
 p.set('client','dict-chrome-ex');for(const v of values)p.append('q',v)
 const r=await fetch('https://translate.googleapis.com/translate_a/t?'+p,{signal:AbortSignal.timeout(3200),cf:{cacheEverything:true,cacheTtl:86400}})
 if(r.ok){const a=await r.json();if(Array.isArray(a)&&a.length===values.length){const b=a.map(v=>Array.isArray(v)?v[0]:v);if(b.every(v=>typeof v==='string'&&v.length))return b}}
 }catch{}
 const response=await fetch('https://translate.googleapis.com/translate_a/single?'+qs,{signal:AbortSignal.timeout(6500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':604800,'400-599':0}}});
 if(!response.ok)throw Error('Translation unavailable');
 const rows=(await response.json())[0].map(r=>r[0]||'').join('').trim().split(/\s*\n\s*/);
 if(rows.length===values.length&&rows.every(Boolean))return rows;
 if(values.length===1)return [rows.join(' ')];
 if(values.length>4)throw Error('incomplete translation');const mid=Math.ceil(values.length/2);
 return (await translateGroup(values.slice(0,mid),lang)).concat(await translateGroup(values.slice(mid),lang));
}
async function translateEdition(key,source,lang){
 if(lang==='en'||!remoteLanguagesEnabled)return source;
 const cacheKey=key+'/'+lang;
 if(localCache.has(cacheKey))return localCache.get(cacheKey);
 const edition=structuredClone(source),slots=[];translatableFields(edition,slots);
 const groups=[];let group=[],length=0;
 for(const slot of slots){const value=slot[0][slot[1]],size=encodeURIComponent(value).length;if(length+size>2450&&group.length){groups.push(group);group=[];length=0}group.push(slot);length+=size+5}
 if(group.length)groups.push(group);
 let i=0;await Promise.all(Array.from({length:Math.min(4,groups.length)},async()=>{while(i<groups.length){const g=groups[i++];const translated=await translateGroup(g.map(([o,k])=>o[k]),lang);g.forEach(([o,k],j)=>o[k]=translated[j])}}));
 if(localCache.size>360)localCache.delete(localCache.keys().next().value);localCache.set(cacheKey,edition);return edition;
}
export function editorialLanguage(lang){return lang==='zh'||remoteLanguagesEnabled?lang:'en'}
export async function localizeEditorial(key,source,lang){
 const zh=lang==='zh'
 if(zh&&key.includes('faq'))return chinese.faq.slice(0,source.length)
 if(zh&&Array.isArray(source))return source.map(x=>({...x,...chinese.titles[x.slug]}))
 try{const out=await Promise.race([translateEdition(key,source,lang),new Promise((_,rej)=>setTimeout(()=>rej(Error()),7000))])
 return zh?{...out,...chinese.titles[key],sources:source.sources}:out
 }catch{
 if(Array.isArray(source))return source.map(v=>({...v,needsTranslation:true}))
 return {...source,needsTranslation:true}
}
}