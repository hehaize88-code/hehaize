const articlesLabel='Articles|Artikel|Articles|Artículos|Articoli|Artikelen|Artigos|Artykuły|Articole|Artiklar|购物攻略|Artikler|Artikkelit|Άρθρα|Články|Cikkek|Статии|Články|Članci|記事|가이드|Bài viết|บทความ|Artikel'.split('|')
const faqLabel='FAQ|FAQ|FAQ|Preguntas frecuentes|FAQ|Veelgestelde vragen|Perguntas frequentes|FAQ|Întrebări frecvente|Vanliga frågor|常见问题|Ofte stillede spørgsmål|UKK|Συχνές ερωτήσεις|Časté otázky|GYIK|ЧЗВ|Časté otázky|Česta pitanja|よくある質問|자주 묻는 질문|Câu hỏi thường gặp|คำถามที่พบบ่อย|Tanya jawab'.split('|')
const moneyList='USD EUR GBP CNY JPY CAD AUD HKD TWD SGD NZD CHF SEK PLN CZK DKK HUF RON NOK BRL MXN INR THB KRW VND IDR MYR PHP AED'.split(' ')
const camera='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h4l2-3h6l2 3h4q1 0 1 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 1-2Z"/><circle cx="12" cy="13" r="4"/></svg>'
let ratesCache
async function rates(){
 if(!ratesCache||Date.now()-ratesCache.time>3600000)for(const url of ['https://open.er-api.com/v6/latest/USD','https://api.frankfurter.dev/v1/latest?base=USD']){
  try{let r=await fetch(url,{signal:AbortSignal.timeout(4200),cf:{cacheEverything:true,cacheTtl:3600}}),x=await r.json();if(r.ok&&x.rates?.CNY){ratesCache={time:Date.now(),rates:{USD:1,...x.rates},date:x.date||x.time_last_update_utc};break}}catch{}
 }
 return Response.json(ratesCache||{rates:{USD:1}},{headers:{'cache-control':'public,max-age=1800'}})
}
const memo=new Map()
async function prose(rows,l){
 if(l==='en')return rows
 if(!memo.has(l)) {
  const bytes=Uint8Array.from(atob(fixed[l]),c=>c.charCodeAt(0))
  const stream=new Response(bytes).body.pipeThrough(new DecompressionStream('gzip'))
  const lines=await new Response(stream).json()
  memo.set(l,new Map(savedLines.map((x,i)=>[x,lines[i]||x])))
 }
 return rows.map(x=>memo.get(l).get(x)||x)
}
const refLinks={tools:'https://bbdbuy.net/tools/',shipping:'https://bbdbuy.net/shipping/',qc:'https://bbdbuy.net/qc/',catalog:'https://bbdbuy.net/',platform:'https://www.bbdbuyeu.com/',example:'https://weidian.com/item.html?itemID=7880141682'}
async function editorial(l,section,slug,short=false){
 let k=Object.keys(locales).indexOf(l),a=articlesLabel[k],f=faqLabel[k],base='/'+l+'/'
 if(slug){
 const x=stories.find(s=>s.slug===slug);if(!x)return null
 const [title,...paragraphs]=await prose([x.title,...x.body],l)
 return {title:esc(title),html:`<article class="story"><a href="${base}articles/">← ${a}</a><h1>${esc(title)}</h1>${paragraphs.map((x,i)=>stories.find(y=>y.slug===slug).body[i].length<83&&!/[.!?]$/.test(stories.find(y=>y.slug===slug).body[i])&&i>0?'<h2>'+esc(x)+'</h2>':'<p>'+esc(x)+'</p>').join('')}<hr>${x.refs.map(y=>`<a target="_blank" rel="noopener" href="${refLinks[y]}">${new URL(refLinks[y]).hostname}${new URL(refLinks[y]).pathname} ↗</a>`).join(' · ')}<p><a class="action" href="${base}spreadsheet/">${messages[l][10]} →</a></p></article>`}
 }
 const rows=section==='articles'?[]:faqData.slice(0,short?4:faqData.length),post=section==='faq'?[]:stories.slice(0,short?3:stories.length)
 let data=await prose([...rows.flat(),...post.flatMap(x=>[x.title,x.summary])],l)
 const head=(t,k)=>`<div class="heading"><h2>${t}</h2>${short?`<a href="${base}${k}/">${messages[l][12]} →</a>`:''}</div>`
 let html=(rows.length?head(f,'faq')+`<section class="qa">${rows.map(()=>`<details><summary>${esc(data.shift())}</summary><p>${esc(data.shift())}</p></details>`).join('')}</section>`:'')+(post.length?head(a,'articles')+`<section class="posts">${post.map((x,i)=>`<a href="${base}articles/${x.slug}/"><small>BBDBuy　/　${String(i+1).padStart(2,'0')} ↗</small><h3>${esc(data.shift())}</h3><p>${esc(data.shift())}</p></a>`).join('')}</section>`:'')
 return {title:section==='faq'?f:a,html}
}
const savedLines=[...faqData.flat(),...stories.flatMap(x=>[x.title,x.summary]),...stories.flatMap(x=>x.body)]
