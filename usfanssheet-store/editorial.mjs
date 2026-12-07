function paragraphs(section) {
 return section.body.trim().split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);
}
function structured(data) {
 return '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>';
}
function mobileChapters(){
 const article=document.querySelector('.longread');
 const sections=[...article.querySelectorAll('section[id]')];
 const media=matchMedia('(max-width:680px)');
 function setState(section,open){
  section.querySelector('button').setAttribute('aria-expanded',String(open));
  for(const paragraph of section.querySelectorAll('p'))paragraph.hidden=!open;
 }
 function layout(){
  for(const [index,section] of sections.entries()){
   const h=section.querySelector('h2'),button=h.querySelector('button');
   if(media.matches && !button){
    const b=document.createElement('button');b.type='button';b.textContent=h.textContent;
    h.replaceChildren(b);b.addEventListener('click',()=>setState(section,b.getAttribute('aria-expanded')!=='true'));
    setState(section,location.hash?location.hash==='#'+section.id:index===0);
   }else if(!media.matches && button){
    setState(section,true);h.textContent=button.textContent;
   }
  }
 }
 function openAnchor(){
  const section=sections.find(s=>'#'+s.id===location.hash);
  if(media.matches && section)setState(section,true);
 }
 layout();media.addEventListener('change',layout);window.addEventListener('hashchange',openAnchor);
}
async function editorialPage({route,slug,lang,t,base,escape:e,origin}) {
 const all=[...guideA,...guideB];
 if(route==='faq'){
  const strings=faqEntries.flatMap(f=>[f.q,f.a]);
  const words=await editorialTexts(strings,lang), tr=s=>words.get(s)||s;
  const rows=faqEntries.map((f,i)=>'<details id="q'+(i+1)+'"><summary>'+e(tr(f.q))+'</summary><p>'+e(tr(f.a))+'</p>'+(/^(?:www\.)?usfans\.com$/.test(new URL(f.source).hostname)?'<a class="faqsource" rel="external" href="'+e(f.source)+'">'+e(t.sources)+' · USFans</a>':'')+'</details>').join('');
  return {title:t.faq,body:'<section class="faq fullfaq"><h1>'+e(t.faq)+'</h1>'+rows+'</section>'+structured({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqEntries.map(f=>({'@type':'Question',name:tr(f.q),acceptedAnswer:{'@type':'Answer',text:tr(f.a)}}))})};
 }
 if(!slug){
  const words=await editorialTexts(all.flatMap(g=>[g.title,g.summary]),lang);
  return {title:t.articles,body:'<section class="reading"><h1>'+e(t.articles)+'</h1><div class="articlegrid">'+all.map(g=>'<a href="'+base+'articles/'+g.slug+'/"><h2>'+e(words.get(g.title)||g.title)+'</h2><p>'+e(words.get(g.summary)||g.summary)+'</p></a>').join('')+'</div></section>'};
 }
 const guide=all.find(g=>g.slug===slug);if(!guide)throw Error('missing');
 const strings=[guide.title,guide.summary,...guide.sections.flatMap(s=>[s.heading,...paragraphs(s)])];
 const words=await editorialTexts(strings,lang),tr=s=>words.get(s)||s;
 const toc=guide.sections.map((s,i)=>'<a href="#s'+i+'">'+e(tr(s.heading))+'</a>').join('');
 const sections=guide.sections.map((s,i)=>'<section id="s'+i+'"><h2>'+e(tr(s.heading))+'</h2>'+paragraphs(s).map(p=>'<p>'+e(tr(p))+'</p>').join('')+'</section>').join('');
 const sources=guide.sources.map(s=>'<li><a rel="external" href="'+e(s.url)+'">'+e(s.title)+'</a></li>').join('');
 return {title:tr(guide.title),description:tr(guide.summary),body:'<article class="longread"><a class="crumb" href="'+base+'articles/">'+e(t.articles)+'</a><h1>'+e(tr(guide.title))+'</h1><p class="abstract">'+e(tr(guide.summary))+'</p><details class="contents"><summary>'+e(t.guides)+'</summary>'+toc+'</details>'+sections+'<aside><h2>'+e(t.sources)+'</h2><ul>'+sources+'</ul></aside></article><script>('+mobileChapters.toString()+')()</script>'+structured({'@context':'https://schema.org','@type':'Article',headline:tr(guide.title),description:tr(guide.summary),inLanguage:lang,mainEntityOfPage:origin+base+'articles/'+slug+'/',datePublished:'2026-12-07',citation:guide.sources.map(s=>s.url)})};
}
async function editorialCards({t,lang,base,escape:e}){
 const latest=[guideA[guideA.length-1],guideB[guideB.length-1],guideB[guideB.length-2]];
 const faq=faqEntries.slice(-2),words=await editorialTexts([...latest.map(g=>g.title),...faq.map(f=>f.q)],lang);
 const card=(type,title,url)=>'<a class="readcard" href="'+url+'"><small>'+e(type)+'</small><h3>'+e(words.get(title)||title)+'</h3></a>';
 return '<section class="readsection"><div class="sectionhead"><h2>'+e(t.guides)+'</h2><a href="'+base+'articles/">'+e(t.allArticles)+'</a></div><div class="reads">'+latest.map(g=>card(t.articles,g.title,base+'articles/'+g.slug+'/')).join('')+faq.map((f,i)=>card(t.faq,f.q,base+'faq/#q'+(faqEntries.length-1+i))).join('')+'</div></section>';
}
