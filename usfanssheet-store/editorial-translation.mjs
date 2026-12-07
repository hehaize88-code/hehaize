import {editorialKeys,editorialBundles} from './editorial-offline.mjs';

const editorialPositions=new Map(editorialKeys.map((value,index)=>[value,index]));
const loadedEditorial=new Map();
const liveEditorial=new Map();
const pendingEditorial=new Map();
let resumeEditorialRequests=0;
async function offlineEditorial(lang){
 if(!editorialBundles[lang])return [];
 if(!loadedEditorial.has(lang)){
  const promise=(async()=>{
   const data=Uint8Array.from(atob(editorialBundles[lang]),letter=>letter.charCodeAt(0));
   const stream=new Response(data).body.pipeThrough(new DecompressionStream('gzip'));
   return new Response(stream).json();
  })().catch(()=>{loadedEditorial.delete(lang);return []});
  loadedEditorial.set(lang,promise);
 }
 return loadedEditorial.get(lang);
}
async function liveEditorialBatch(parts,lang){
 const params=new URLSearchParams({client:'gtx',sl:'en',tl:lang,dt:'t',q:parts.join('\n')});
 const url='https://translate.googleapis.com/translate_a/single?'+params;
 if(pendingEditorial.has(url))return pendingEditorial.get(url);
 const job=(async()=>{
  const response=await fetch(url,{signal:AbortSignal.timeout(3000),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':86400,'400-599':0}}});
  if(response.status===429){resumeEditorialRequests=Date.now()+60000;return}
  if(!response.ok)return;
  const answer=await response.json();
  if(!Array.isArray(answer[0]))return;
  const lines=answer[0].map(segment=>segment[0]||'').join('').trim().split(/\s*\n\s*/);
  if(lines.length!==parts.length||lines.some(line=>!line))return;
  parts.forEach((text,i)=>{
   if(liveEditorial.size>=12000)liveEditorial.delete(liveEditorial.keys().next().value);
   liveEditorial.set(lang+'\0'+text,lines[i]);
  });
 })().catch(()=>{}).finally(()=>pendingEditorial.delete(url));
 pendingEditorial.set(url,job);
 return job;
}
export async function editorialTexts(texts,lang){
 const strings=[...new Set(texts.filter(v=>typeof v==='string'&&v.trim()))];
 const result=new Map(strings.map(s=>[s,s]));
 if(lang==='en')return result;
 const fallback=await offlineEditorial(lang);
 const pending=[];
 for(const s of strings){
  const translated=fallback[editorialPositions.get(s)]||liveEditorial.get(lang+'\0'+s);
  if(translated)result.set(s,translated);
  else if(s.length<=3300)pending.push(s);
 }
 if(!pending.length||Date.now()<resumeEditorialRequests)return result;
 const batches=[];let size=0;
 for(const s of pending){
  if(!batches.length||size+s.length>3300){batches.push([]);size=0}
  batches.at(-1).push(s);size+=s.length+1;
 }
 // Each page contains one guide at most. Bound concurrent and total requests
 // on a cold cache even if a future page accidentally sends the whole catalog.
 let cursor=0;const count=Math.min(8,batches.length);
 async function run(){
  while(cursor<count&&Date.now()>=resumeEditorialRequests)await liveEditorialBatch(batches[cursor++],lang);
 }
 await Promise.all(Array.from({length:Math.min(3,count)},run));
 for(const s of pending){
  const translated=liveEditorial.get(lang+'\0'+s);if(translated)result.set(s,translated);
 }
 return result;
}
