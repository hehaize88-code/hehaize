import {packed,names} from './catalog-dictionary.mjs';
import {title} from './locale.mjs';
const saved = new Map();
const dictionaries = new Map();
const keyFor = n => n.replace(/&amp;/g,'&').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
function unpack(data) {
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
}
let nameList;
async function dictionary(lang) {
  if (!packed[lang]) return new Map();
  if (!dictionaries.has(lang)) {
    nameList ||= unpack(names);
    const decoded=Promise.all([nameList,unpack(packed[lang])]).then(([keys,values])=>new Map(keys.map((k,i)=>[keyFor(k),values[i]||k])));
    if(dictionaries.size>=4) dictionaries.delete(dictionaries.keys().next().value);
    dictionaries.set(lang,decoded);
  }
  return dictionaries.get(lang);
}
const isCode = value => /^[A-Z\d][A-Z\d./ -]*$/.test(value);
export async function displayTitles(lang, names) {
  const originals = [...new Set(names.filter(Boolean))];
  const dict=await dictionary(lang);
  const result = new Map(originals.map(n => [n,dict.get(keyFor(n))||title(lang,n)]));
  const pending = originals.filter(n => {
    if (dict.has(keyFor(n))) return false;
    const key = lang+'|'+n;
    if (saved.has(key)) {result.set(n,saved.get(key));return false}
    return !isCode(n) && (lang !== 'en' || /[\u3400-\u9fff]/.test(n));
  });
  if (!pending.length) return result;
  const batch = pending.map(n=>n.replace(/\s+/g,' ').trim()).join('\n');
  if (batch.length>3500) return result;
  const q=new URLSearchParams({client:'gtx',sl:'auto',tl:lang==='zh'?'zh-CN':lang,dt:'t',q:batch});
  try {
    const response=await fetch('https://translate.googleapis.com/translate_a/single?'+q,{signal:AbortSignal.timeout(2300),cf:{cacheEverything:true,cacheTtl:604800}});
    if (!response.ok) return result;
    const payload=await response.json();
    const lines=payload[0].map(part=>part[0]||'').join('').trim().split(/\r?\n/);
    if (lines.length!==pending.length) return result;
    pending.forEach((n,i)=>{
      const output=lines[i].trim();
      if (!output) return;
      if(saved.size>=4096) saved.delete(saved.keys().next().value);
      saved.set(lang+'|'+n,output);result.set(n,output);
    });
  }catch{}
  return result;
}
