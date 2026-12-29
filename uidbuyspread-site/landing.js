
const brandArt='https://media.uidbuy.com/2026/11/20/162247/1795162967813-6q4a2jdds8v.png'
function landing({l,t,link,cats,label,search,total,guide}){
 const tr=homeText[l].map(esc)
 const spreadsheet=link({p:1})
 const services=[
 [tr[8],link({article:'weidian-to-uidbuy'}),'ed9868eb06c7452395a1b4c386d7a752'],
 [tr[9],agent+'/estimation','b03fff72e10f4de089621170d8b6a481'],
 [t.qc,link({article:'uidbuy-qc-photos'}),'95e6cd7867a84a52a0d0e6d7969683d6'],
 [tr[10],link({article:'uidbuy-tracking'}),'ea615cabb3c14d8f853e465e8ffb262b']
 ]
 const steps=[spreadsheet,services[2][1],link({article:'uidbuy-shipping-calculator'})]
 const glass=icon('M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6')
 const quick=['jackets','hoodies-sweaters','headwear','shoes'].map(key=>cats.find(([k])=>k===key)).filter(Boolean)
 return `<section class="orbit"><img class="stars" src="${brandArt}" alt="" referrerpolicy="no-referrer" fetchpriority="high"><div class="orb-inner">
 <h1>${esc(t.hero)}</h1><p class="fbcount">${total.toLocaleString(l)} · ${esc(t.all)} &nbsp; / &nbsp; ${esc(t.imgSearch)} &nbsp; / &nbsp; ${esc(t.qc)}</p>
 ${search.replace(/placeholder="[^"]*"/,'placeholder="'+tr[1]+'"').replace('class="btn">','class="btn">'+glass)}
 <div class="trends"><a href="${spreadsheet}">${esc(t.sheet)} ↗</a>${quick.map(([k,n])=>'<a href="'+link({cat:k})+'">'+label(n)+'</a>').join('')}</div>
 <a class="phoneBanner" href="${spreadsheet}"><img src="${brandArt}" alt="" referrerpolicy="no-referrer"><b>UIDBuy<br>${esc(t.sheet)}</b><span>${tr[11]} →</span></a>
 <div class="timeline">${steps.map((href,i)=>`<a href="${href}"><span>${i+1}</span><b>${tr[2+2*i]}</b><small>${tr[3+2*i]}</small></a>`).join('')}</div>
 </div></section>
 <section class="services" aria-label="${tr[12]}">${services.map(([txt,href,hash],i)=>`<a href="${href}" ${i===1?'target="_blank" rel="noopener"':''}><img src="https://media.uidbuy.com/webresource/v1/home/${hash}.png${i<3?'?v=20260914':''}" referrerpolicy="no-referrer" alt=""><b>${esc(txt)}</b></a>`).join('')}</section>
 <aside class="dock">${[[spreadsheet,t.sheet,icon('M3 4h18v16H3zM3 10h18M3 15h18M10 4v16')],[link({view:'image'}),t.imgSearch,camera],[link({view:'guides'}),guide,icon('M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14')],[link({view:'faq'}),t.faq,icon('M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 10a3 3 0 1 1 3 3v1m0 3h.01')],['#',t.home,icon('M4 13l8-8 8 8M12 5v15')]].map(([href,n,svg])=>`<a href="${href}" title="${esc(n)}" aria-label="${esc(n)}">${svg}<span>${esc(n)}</span></a>`).join('')}</aside>`
}

