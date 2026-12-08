function faqPage(l){
 const questions=editorialData[l].faqs;
 return faqSchema(questions)+'<section class="reading"><h1>'+e(guidesUI[l][2])+'</h1>'+questions.map(([q,a],i)=>'<details id="q'+(i+1)+'"><summary>'+e(q)+'</summary><p>'+e(a)+'</p></details>').join('')+'</section><script>function showQuestion(){const d=document.getElementById(location.hash.slice(1));if(d instanceof HTMLDetailsElement)d.open=true}showQuestion();onhashchange=showQuestion</script>';
}
function readingCards(l){
 const {articles,faqs}=editorialData[l],base='/'+l+'/';
 const cards=(header,links)=>'<div><h2>'+e(header)+'</h2>'+links.map(([url,label])=>'<a class="read-card" href="'+e(url)+'">'+e(label)+'</a>').join('')+'</div>';
 return '<section class="reading-foot">'+cards(guidesUI[l][2],faqs.slice(-3).reverse().map(([q],i)=>[base+'faq/#q'+(faqs.length-i),q]))+cards(guidesUI[l][1],articles.slice(-2).reverse().map(a=>[base+'articles/'+a.slug+'/',a.title]))+'</section>';
}
