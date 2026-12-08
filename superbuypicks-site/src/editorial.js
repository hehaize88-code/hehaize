const guidesUI={
 en:['Articles','Latest articles','Recent questions','Sources'],zh:['文章','最新文章','最新常见问题','参考来源'],de:['Artikel','Neue Artikel','Aktuelle Fragen','Quellen'],fr:['Articles','Articles récents','Questions récentes','Sources'],es:['Artículos','Últimos artículos','Preguntas recientes','Fuentes'],it:['Articoli','Ultimi articoli','Domande recenti','Fonti'],pt:['Artigos','Artigos recentes','Perguntas recentes','Fontes'],nl:['Artikelen','Nieuwste artikelen','Recente vragen','Bronnen'],pl:['Artykuły','Najnowsze artykuły','Ostatnie pytania','Źródła'],ro:['Articole','Articole recente','Întrebări recente','Surse'],sv:['Artiklar','Senaste artiklar','Senaste frågor','Källor'],da:['Artikler','Seneste artikler','Seneste spørgsmål','Kilder'],fi:['Artikkelit','Uusimmat artikkelit','Viimeisimmät kysymykset','Lähteet'],el:['Άρθρα','Πρόσφατα άρθρα','Πρόσφατες ερωτήσεις','Πηγές'],cs:['Články','Nejnovější články','Nejnovější otázky','Zdroje'],hu:['Cikkek','Legújabb cikkek','Legújabb kérdések','Források'],bg:['Статии','Нови статии','Последни въпроси','Източници'],sk:['Články','Najnovšie články','Najnovšie otázky','Zdroje'],hr:['Članci','Najnoviji članci','Nedavna pitanja','Izvori'],ja:['記事','最新記事','最近の質問','出典'],ko:['게시글','최신 글','최근 질문','출처'],vi:['Bài viết','Bài viết mới','Câu hỏi gần đây','Nguồn'],th:['บทความ','บทความล่าสุด','คำถามล่าสุด','แหล่งข้อมูล'],id:['Artikel','Artikel terbaru','Pertanyaan terbaru','Sumber']
};
const faqHeadings = {
 en:'Frequently asked questions', zh:'常见问题', de:'Häufig gestellte Fragen', fr:'Questions fréquentes',
 es:'Preguntas frecuentes', it:'Domande frequenti', nl:'Veelgestelde vragen', pt:'Perguntas frequentes',
 pl:'Najczęściej zadawane pytania', ro:'Întrebări frecvente', sv:'Vanliga frågor', da:'Ofte stillede spørgsmål',
 fi:'Usein kysytyt kysymykset', el:'Συχνές ερωτήσεις', cs:'Časté dotazy', hu:'Gyakori kérdések',
 bg:'Често задавани въпроси', sk:'Časté otázky', hr:'Česta pitanja', ja:'よくある質問', ko:'자주 묻는 질문',
 vi:'Câu hỏi thường gặp', th:'คำถามที่พบบ่อย', id:'Pertanyaan umum'
};
const faqEvidence=[
 ['Superbuy shopping guide','https://www.superbuy.com/en/page/shopguidelines/'],
 ['Superbuy shipping calculator','https://www.superbuy.com/en/page/query/freight/'],
 ['Superbuy services and fees','https://www.superbuy.com/en/page/guide/feecomposition/'],
 ['Superbuy Help Center','https://www.superbuy.com/en/page/help/']
];
const editorialCache = new Map();
const editorialTranslations={};
async function prepareEditorial(lang){
 if(!compressedEditorial[lang]||editorialTranslations[lang])return;
 const bytes=Uint8Array.from(atob(compressedEditorial[lang]),c=>c.charCodeAt(0));
 editorialTranslations[lang]=await new Response(new Response(bytes).body.pipeThrough(new DecompressionStream('gzip'))).json();
}
const writtenChinese = new Map(questions.flatMap((row,i) => row.slice(0,2).map((text,j) => [text,zhQuestions[i][j]])));
function editorialKey(value) {
 let hash = 2166136261;
 for (let i=0;i<value.length;i++) hash = Math.imul(hash ^ value.charCodeAt(i),16777619);
 return (hash >>> 0).toString(16);
}
function editorialLookup(text,lang) {
 if (lang==='en') return text;
 if (lang==='zh' && writtenChinese.has(text)) return writtenChinese.get(text);
 return editorialTranslations[lang]?.[editorialKey(text)] || editorialCache.get(lang+'|'+text);
}
async function articleWords(lines,lang) {
 if (lang==='en') return lines;
 await prepareEditorial(lang);
 const missing=[...new Set(lines.filter(line=>!editorialLookup(line,lang)))];
 let groups=[], chunk=[], bytes=0;
 for (const line of missing) {
  const next=encodeURIComponent(line).length+3;
  if(chunk.length && (bytes+next>4700 || chunk.length>=9)){groups.push(chunk);chunk=[];bytes=0}
  chunk.push(line);bytes+=next;
 }
 if(chunk.length) groups.push(chunk);
 await Promise.all(groups.map(async batch=>{
  const params=new URLSearchParams({client:'dict-chrome-ex',sl:'en',tl:lang==='zh'?'zh-CN':lang});
  for(const line of batch) params.append('q',line);
  for(const host of ['https://translate.googleapis.com','https://clients5.google.com']){
   try{
    const result=await fetch(host+'/translate_a/t?'+params,{cf:{cacheEverything:true,cacheTtl:604800},signal:AbortSignal.timeout(3500)});
    if(!result.ok)continue;
    const values=await result.json();
    if(!Array.isArray(values)||values.length!==batch.length)continue;
    values.forEach((item,i)=>{
     const text=Array.isArray(item)?item[0]:item;
     if(typeof text==='string'&&text.trim()){
      if(editorialCache.size>=6000)editorialCache.delete(editorialCache.keys().next().value);
      editorialCache.set(lang+'|'+batch[i],text);
     }
    });
    break;
   }catch{}
  }
 }));
 return lines.map(line=>editorialLookup(line,lang)||line);
}
function structuredBlock(data){
 return '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>';
}
function articleURL(lang,id){return '/'+lang+'/articles/'+id+'/'}
function editorialStory(id){
 const lines=stories[id], body=[], links=new Map();
 let sources=false;
 for(const raw of lines.slice(1)){
  const line=raw.trim();
  if(/^#{1,3}\s+(sources|references|further reading|source notes)\b/i.test(line)){sources=true;continue}
  if(sources||/^https?:\/\//.test(line)){
   const markdown=/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
   const matches=[...line.matchAll(markdown)];
   if(matches.length){for(const [,label,url] of matches)links.set(url,label)}
   else for(const match of line.matchAll(/https?:\/\/[^\s<>)]+/g)){
    const url=match[0].replace(/[.,;]+$/,'');
    links.set(url,new URL(url).hostname.replace(/^www\./,''));
   }
   continue;
  }
  if(line)body.push({heading:/^#{2,3}\s+/.test(line),text:line.replace(/^#{2,3}\s+/,'')});
 }
 return {title:lines[0],body,links:[...links].map(([url,label])=>[label,url])};
}
function sourceList(links){
 return '<ul class="references">'+links.map(([label,url])=>'<li><a href="'+e(url)+'">'+e(label)+'</a></li>').join('')+'</ul>';
}
async function editorialIndex(lang){
 const ids=Object.keys(stories), titles=await articleWords(ids.map(id=>stories[id][0]),lang);
 return '<section class="listing"><h1>'+e(guidesUI[lang][0])+'</h1><div class="reading-grid">'+ids.map((id,i)=>'<a class="read-card" href="'+articleURL(lang,id)+'">'+e(titles[i])+'</a>').join('')+'</div></section>';
}
async function articlePage(lang,id){
 const story=editorialStory(id);
 const [title,...lines]=await articleWords([story.title,...story.body.map(row=>row.text)],lang);
 const sourceNames=await articleWords(story.links.map(row=>row[0]),lang);
 const localizedLinks=story.links.map((row,i)=>[sourceNames[i],row[1]]);
 const schema={'@context':'https://schema.org','@type':'Article',headline:title,inLanguage:lang,citation:story.links.map(row=>row[1])};
 return structuredBlock(schema)+'<article class="reading"><a href="/'+lang+'/articles/">'+e(guidesUI[lang][0])+'</a><h1>'+e(title)+'</h1>'+lines.map((v,i)=>story.body[i].heading?'<h2>'+e(v)+'</h2>':'<p>'+e(v)+'</p>').join('')+(story.links.length?'<h2>'+e(guidesUI[lang][3])+'</h2>'+sourceList(localizedLinks):'')+'</article>';
}
async function faqPage(lang){
 const words=await articleWords(questions.flatMap(row=>row.slice(0,2)),lang);
 const evidenceLabels=await articleWords(faqEvidence.slice(0,-1).map(row=>row[0]),lang);
 const localizedEvidence=faqEvidence.map((row,i)=>[evidenceLabels[i]||('Superbuy · '+faqHeadings[lang]),row[1]]);
 const schema={'@context':'https://schema.org','@type':'FAQPage',inLanguage:lang,mainEntity:questions.map((_,i)=>({'@type':'Question',name:words[i*2],acceptedAnswer:{'@type':'Answer',text:words[i*2+1]}}))};
 return structuredBlock(schema)+'<section class="reading"><h1>'+e(faqHeadings[lang])+'</h1>'+questions.map((q,i)=>'<details id="q'+(i+1)+'"><summary>'+e(words[i*2])+'</summary><p>'+e(words[i*2+1])+' <a href="'+articleURL(lang,q[2])+'">'+e(guidesUI[lang][0])+'</a></p></details>').join('')+'<h2>'+e(guidesUI[lang][3])+'</h2>'+sourceList(localizedEvidence)+'<script>function openQuestion(){const d=document.getElementById(location.hash.slice(1));if(d instanceof HTMLDetailsElement)d.open=true}openQuestion();window.addEventListener("hashchange",openQuestion)</script></section>';
}
async function readingCards(lang){
 const ids=Object.keys(stories).slice(-3).reverse();
 const articleCards=ids.map(id=>({href:articleURL(lang,id),text:stories[id][0]}));
 const faqCards=questions.slice(-3).reverse().map((q,i)=>({href:'/'+lang+'/faq/#q'+(questions.length-i),text:q[0]}));
 const groups=[articleCards,faqCards], labels=await articleWords(groups.flat().map(item=>item.text),lang);
 let index=0;
 return '<section class="reading-foot">'+groups.map((group,i)=>'<div><h2>'+e(guidesUI[lang][i+1])+'</h2>'+group.map(card=>'<a class="read-card" href="'+card.href+'">'+e(labels[index++])+'</a>').join('')+'</div>').join('')+'</section>';
}
