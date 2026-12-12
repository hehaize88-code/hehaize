const guideLabels='Guides|Ratgeber|Guides|Guías|Guide|Gidsen|Guias|Poradniki|Ghiduri|Guider|购物指南|Guider|Oppaat|Οδηγοί|Průvodci|Útmutatók|Ръководства|Sprievodcovia|Vodiči|ガイド|가이드|Hướng dẫn|คู่มือ|Panduan'.split('|')
const guides=editorial.trim().split(/^@/m).filter(Boolean).map(raw=>{
 const [meta,...rows]=raw.trim().split('\n'),[slug,title,ref]=meta.split('|')
 return {slug,title,ref,body:rows.filter(r=>!r.startsWith('?')),faq:rows.filter(r=>r.startsWith('?')).map(r=>r.slice(1).split('|'))}
}).reverse()
const cnTitles=['LoveGoBuy 物流跟踪：从卖家发货到本地签收','退换货申请：如何保存照片、核对费用并跟进退款','多笔订单分批入库，怎样安排仓储和合箱','尺码表怎么看？从平铺胸宽到鞋垫长度','商品标价到实际到手价，怎样算清每笔费用','运费试算：包装箱尺寸如何影响报价','发货前怎样看 LoveGoBuy 的 QC 验货照片','如何用截图和商品照片搜图','怎样分享选好款式和尺码的微店链接','如何用 LoveGoBuy 电子表格筛选商品']
const editions={en:guides}
for(const [k,rows] of Object.entries(regional))editions[k]=rows.map(([title,body,faq],i)=>({...guides[i],title,body,faq}))
const cnRows=zhFAQ.trim().split('\n').map(line=>line.split('|'))
const asianLines=asian.trim().split('\n')
for(let n=0;n<asianLines.length;n+=11){
 const k=asianLines[n]
 editions[k]=guides.map((g,i)=>{
  const row=asianLines[n+i+1].split('|')
  if(k==='zh-CN')return {...g,title:cnTitles[i],body:row,faq:cnRows.slice(i*3,i*3+3)}
  const [title,a,b,c,d,e,f]=row
  return {...g,title,body:[b,d,f],faq:[[a,b],[c,d],[e,f]]}
 })
}
const fullLabels='English|Englischer Volltext|Texte intégral en anglais|Texto completo en inglés|Testo completo in inglese|Volledige Engelse tekst|Texto completo em inglês|Pełny tekst po angielsku|Text complet în engleză|Hela texten på engelska|阅读英文全文|Hele teksten på engelsk|Koko teksti englanniksi|Πλήρες κείμενο στα αγγλικά|Celý text anglicky|Teljes angol szöveg|Пълен текст на английски|Celý text v angličtine|Cijeli tekst na engleskom|英語の全文を読む|영문 전체 보기|Đọc toàn văn tiếng Anh|อ่านฉบับเต็มภาษาอังกฤษ|Baca versi lengkap bahasa Inggris'.split('|')
const schema=data=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...data}).replace(/</g,'\\u003c')+'</script>'
async function journal({lang,base,t,route,slug,label}){
 const guides=editions[lang]
 const e=escape,href=g=>base+'articles/'+g.slug+'/'
 const selected=guides.find(g=>g.slug===slug)
 const isFAQ=route==='faq',home=route==='home'
 const titles=guides.map(g=>g.title)
 const cards=(home?guides.slice(0,3):guides).map((g,i)=>'<a class="story" href="'+href(g)+'"><small>LoveGoBuy &nbsp; / &nbsp; '+String(guides.length-i).padStart(2,'0')+'</small><h3>'+e(titles[i])+'</h3><b>↗</b></a>').join('')
 const head=(text,path)=>'<div class="sectionhead"><h2><a href="'+path+'">'+e(text)+' ↗</a></h2></div>'
 const list='<section class="journal">'+(home?head(label,base+'articles/'):'<h1>'+label+'</h1>')+'<div class="stories">'+cards+'</div></section>'
 if(!isFAQ&&!home&&!slug)return {title:label,body:list}
 if(slug&&!selected)return {title:'404',body:'<h1>404</h1>',status:404}
 const questions=home?[guides[0].faq[0],guides[3].faq[0],guides[5].faq[1],guides[6].faq[0],guides[8].faq[1]]:selected?selected.faq:guides.flatMap(g=>g.faq)
 const lines=questions.flat(),paragraphs=(selected?.body||[]).map(l=>l.replace(/^#/,''))
 const faq='<section class="faq" id="faq">'+(home?head(t.faq,base+'faq/'):isFAQ?'<h1>'+t.faq+'</h1>':'<h2>'+t.faq+'</h2>')+questions.map((_,i)=>'<details><summary>'+e(lines[i*2])+'</summary><p>'+e(lines[i*2+1])+'</p></details>').join('')+'</section>'
 if(home)return {body:list+faq}
 if(isFAQ)return {title:t.faq,body:faq+schema({'@type':'FAQPage',mainEntity:questions.map((_,i)=>({'@type':'Question',name:lines[2*i],acceptedAnswer:{'@type':'Answer',text:lines[2*i+1]}}))})}
 const g=selected,title=titles[guides.indexOf(g)],link=g.ref==='estimate'?'https://m.lovegobuy.com/shipping/estimation/index':'https://www.lovegobuy.com/article/index?article_id='+g.ref
 let section=0
 const html=g.body.map((l,i)=>l.startsWith('#')?((section++?'</details>':'')+'<details '+(section===1?'open':'')+'><summary>'+e(paragraphs[i])+'</summary>'):'<p>'+e(paragraphs[i])+'</p>').join('')+(section?'</details>':'')
 return {title,body:'<article class="reading"><a href="'+base+'articles/">← '+label+'</a><h1>'+e(title)+'</h1>'+html+(lang==='en'?'':'<p><a href="/en/articles/'+slug+'/">'+fullLabels[menuLanguages.indexOf(lang)]+' →</a></p>')+(g.body[0]===g.faq[0][1]?'':faq)+'<footer><a href="'+link+'">LoveGoBuy ↗</a> · <a href="'+base+'spreadsheet/">'+t.sheet+' →</a></footer></article>'+schema({'@type':'Article',headline:title,description:paragraphs[0],inLanguage:lang,articleBody:paragraphs.join('\n')})}
}
