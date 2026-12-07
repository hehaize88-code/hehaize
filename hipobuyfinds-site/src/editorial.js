const guidesUI={
 en:['Articles','Latest articles','Recent questions','Sources'],zh:['文章','最新文章','最新常见问题','参考来源'],de:['Artikel','Neue Artikel','Aktuelle Fragen','Quellen'],fr:['Articles','Articles récents','Questions récentes','Sources'],es:['Artículos','Últimos artículos','Preguntas recientes','Fuentes'],it:['Articoli','Ultimi articoli','Domande recenti','Fonti'],pt:['Artigos','Artigos recentes','Perguntas recentes','Fontes'],nl:['Artikelen','Nieuwste artikelen','Recente vragen','Bronnen'],pl:['Artykuły','Najnowsze artykuły','Ostatnie pytania','Źródła'],ro:['Articole','Articole recente','Întrebări recente','Surse'],sv:['Artiklar','Senaste artiklar','Senaste frågor','Källor'],da:['Artikler','Seneste artikler','Seneste spørgsmål','Kilder'],fi:['Artikkelit','Uusimmat artikkelit','Viimeisimmät kysymykset','Lähteet'],el:['Άρθρα','Πρόσφατα άρθρα','Πρόσφατες ερωτήσεις','Πηγές'],cs:['Články','Nejnovější články','Nejnovější otázky','Zdroje'],hu:['Cikkek','Legújabb cikkek','Legújabb kérdések','Források'],bg:['Статии','Нови статии','Последни въпроси','Източници'],sk:['Články','Najnovšie články','Najnovšie otázky','Zdroje'],hr:['Članci','Najnoviji članci','Nedavna pitanja','Izvori'],ja:['記事','最新記事','最近の質問','出典'],ko:['게시글','최신 글','최근 질문','출처'],vi:['Bài viết','Bài viết mới','Câu hỏi gần đây','Nguồn'],th:['บทความ','บทความล่าสุด','คำถามล่าสุด','แหล่งข้อมูล'],id:['Artikel','Artikel terbaru','Pertanyaan terbaru','Sumber']
};
const sourceLinks={
 fees:['HipoBuy · Service & Fees','https://hipobuy.com/notice/1740653781924810754'],
 guides:['HipoBuy Spreadsheet Buying Guides','https://hipobuy-spreadsheet.tech/guides/'],
 catalogue:['SSFinds · HipoBuy Spreadsheet','https://www.ssfinds.com/hipobuy-spreadsheet'],
 agent:['HipoBuy · Product details','https://hipobuy.com/goods/details?channel=WEIDIAN&id=7797612745'],
 photos:['HipoBuy spreadsheet and QC finder','https://hipobuywithqc.com/'],
 estimator:['HipoBuy · Shipping estimate','https://hipobuy.com/estimation'],
 claims:['HipoBuy · Parcel compensation','https://hipobuy.com/notice/1906603612122468353'],
 options:['Oopbuy Lists · Weidian product options','https://oopbuylists.com/product/weidian/7506441136']
};
const references={spreadsheet:['catalogue','fees'],qc:['photos','guides'],shipping:['fees','estimator'],sizing:['guides','options'],images:['catalogue','options'],prices:['fees','estimator'],links:['options','agent'],shoes:['guides','catalogue'],consolidation:['fees','estimator'],returns:['agent','claims']};
const zhTitles={spreadsheet:'如何使用 HipoBuy 商品表并保留微店原链接',links:'怎样在 HipoBuy 和其他平台打开同一款微店商品',images:'如何根据一张图片找到 HipoBuy 商品',sizing:'按卖家尺码表挑选合身的衣服',shoes:'如何比较 HipoBuy 鞋类商品、尺码和款式',qc:'国际寄送前如何查看 HipoBuy 仓库质检图',prices:'如何比较不同币种和平台的商品价格',shipping:'选择包裹线路前如何估算 HipoBuy 运费',consolidation:'哪些 HipoBuy 仓库商品适合合箱寄送',returns:'国际寄送前收到错误款式，该怎么处理'};
const articleKeyIndex=new Map(articleKeys.map((key,i)=>[key,i]));
const savedArticleWord=(line,lang)=>articleRows[lang]?.[articleKeyIndex.get(line)];
const copyCache=new Map();
const chineseCopy=new Map([...questions.flatMap((q,i)=>q.slice(0,2).map((v,j)=>[v,zhQuestions[i][j]])),...Object.keys(zhTitles).map(id=>[stories[id][0],zhTitles[id]])]);
async function articleWords(lines,l){
 if(l==='en')return lines;
 const target=l==='zh'?'zh-CN':l;
 const missing=[...new Set(lines)].filter(line=>!savedArticleWord(line,l)&&!(l==='zh'&&chineseCopy.has(line))&&!copyCache.has(target+'|'+line));
 const groups=[];let group=[],length=0;
 for(const line of missing){
   if(length+line.length>3200||group.length===18){groups.push(group);group=[];length=0}
   group.push(line);length+=line.length;
 }
 if(group.length)groups.push(group);
 await Promise.all(groups.map(async chunk=>{
   const query=new URLSearchParams({client:'dict-chrome-ex',sl:'en',tl:target});
   chunk.forEach(line=>query.append('q',line));
   for(const host of ['https://translate.googleapis.com','https://clients5.google.com']){
    try{
     const r=await fetch(host+'/translate_a/t?'+query,{cf:{cacheEverything:true,cacheTtl:604800},signal:AbortSignal.timeout(3500)});
     if(!r.ok)continue;const result=await r.json();
     if(!Array.isArray(result)||result.length!==chunk.length)continue;
     for(let i=0;i<chunk.length;i++){const v=Array.isArray(result[i])?result[i][0]:result[i];if(typeof v==='string'&&v.trim()){if(copyCache.size>=10000)copyCache.delete(copyCache.keys().next().value);copyCache.set(target+'|'+chunk[i],v)}}
     break;
    }catch{}
   }
 }));
 return lines.map(line=>(l==='zh'&&chineseCopy.get(line))||savedArticleWord(line,l)||copyCache.get(target+'|'+line)||line);
}
function structuredBlock(data){
 return '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>';
}
function articleURL(l,id){return '/'+l+'/articles/'+id+'/'}
async function editorialIndex(l){
 const ids=Object.keys(stories),titles=await articleWords(ids.map(id=>stories[id][0]),l);
 return '<section class="listing"><h1>'+e(guidesUI[l][0])+'</h1><div class="reading-grid">'+ids.map((id,i)=>'<a class="read-card" href="'+articleURL(l,id)+'">'+e(titles[i])+'</a>').join('')+'</div></section>';
}
async function articlePage(l,id){
 const story=stories[id],words=await articleWords(story.map(s=>s.replace(/^## /,'')),l);
 return structuredBlock({'@context':'https://schema.org','@type':'Article',headline:words[0],inLanguage:l,citation:references[id].map(k=>sourceLinks[k][1])})+'<article class="reading"><a href="/'+l+'/articles/">'+e(guidesUI[l][0])+'</a><h1>'+e(words[0])+'</h1>'+words.slice(1).map((line,i)=>story[i+1].startsWith('## ')?'<h2>'+e(line)+'</h2>':'<p>'+e(line)+'</p>').join('')+'<h2>'+e(guidesUI[l][3])+'</h2><ul>'+references[id].map(key=>'<li><a href="'+e(sourceLinks[key][1])+'">'+e(sourceLinks[key][0])+'</a></li>').join('')+'</ul></article>';
}
async function faqPage(l){
 const words=await articleWords(questions.flatMap(x=>x.slice(0,2)),l);
 return structuredBlock({'@context':'https://schema.org','@type':'FAQPage',mainEntity:questions.map((_,i)=>({'@type':'Question',name:words[i*2],acceptedAnswer:{'@type':'Answer',text:words[i*2+1]}}))})+'<section class="reading"><h1>FAQ</h1>'+questions.map((q,i)=>'<details id="q'+(i+1)+'"><summary>'+e(words[2*i])+'</summary><p>'+e(words[2*i+1])+' <a href="'+articleURL(l,q[2])+'">'+e(guidesUI[l][0])+'</a></p></details>').join('')+'<script>function openQuestion(){const d=document.getElementById(location.hash.slice(1));if(d instanceof HTMLDetailsElement)d.open=true}openQuestion();window.addEventListener("hashchange",openQuestion)</script></section>';
}
async function readingCards(l){
 const ids=Object.keys(stories).slice(-2).reverse(),qs=questions.slice(-2).reverse(),words=await articleWords([...ids.map(id=>stories[id][0]),...qs.map(q=>q[0])],l);
 return '<section class="reading-foot">'+[guidesUI[l][1],guidesUI[l][2]].map((heading,i)=>'<div><h2>'+e(heading)+'</h2>'+[0,1].map(j=>'<a class="read-card" href="'+(i?'/'+l+'/faq/#q'+(questions.length-j):articleURL(l,ids[j]))+'">'+e(words[2*i+j])+'</a>').join('')+'</div>').join('')+'</section>';
}

