const paths={bag:'M4 6h16l1 15H3L4 6M8 9v4a4 4 0 0 0 8 0V9M9 6a3 3 0 1 1 6 0',heart:'M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z',globe:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M2.5 12h19M12 2.5q-9 9.5 0 19 9-9.5 0-19',down:'m6 9 6 6 6-6',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',sort:'M3 6h18M3 12h12M3 18h6',all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',shoe:'m3 7 4 2 4-3 5 6 5 2q2 1 1 5H2zM3 16h19M12 11l2-2',tee:'M8 3 2 6l2 6 3-2v11h10V10l3 2 2-6-6-3q-4 6-8 0Z',pants:'M6 3h12l2 18h-6l-2-11-2 11H4ZM6 7h12',hat:'M3 15a9 9 0 0 1 18 0H3l5 4h13l-3-4M12 6q-4 3-3 9',jacket:'M8 3h8l4 4 2 12-4 1-1-7v8H7v-8l-1 7-4-1L4 7ZM8 3l4 6 4-6M12 9v12',close:'M6 6l12 12M6 18 18 6',hood:'M8 6q0-5 4-5t4 5l5 4v10h-4v2H7v-2H3V10ZM8 6l4 4 4-4M9 18l1-3h4l1 3'}
const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
paths.cam='M3 6h4l2-3h6l2 3h4v15H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'
const $=id=>document.getElementById(id),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),all=s=>[...document.querySelectorAll(s)],main=$('main'),modal=$('modal')
const code=Object.hasOwn(L.languages,localStorage.lang49)?localStorage.lang49:localStorage.lang49==='zh'?'zh-CN':'en',t=L.copy[code],name=x=>localized(x,false),opt=x=>localized(x,true),cats='AllProducts shoes hoodies-sweaters t-shirts jackets pants-shorts headwear accessories short-sets electronics other-stuff jersey'.split(' ')
const get=async u=>{let r=await fetch(u);if(!r.ok)throw Error(u);return r.json()},api=params=>get('/api?'+new URLSearchParams(params)),curList='USD CNY EUR GBP CAD AUD JPY KRW PLN CHF SEK DKK NOK CZK HUF RON THB VND IDR BRL MXN INR NZD SGD HKD AED'.split(' ')
let cur=localStorage.currency49||'USD',fx={rates:{USD:1}},likes=JSON.parse(localStorage.likes49||'[]'),z,url=new URL(location.href),route=url.pathname,q=url.searchParams,cat=Number(q.get('c'))||0,query=q.get('q')||'',page=Math.max(1,parseInt(q.get('page'))||1),sort=q.get('sort')||'',result,matchPaths=[],timer
const highlighted=new Map()
function fileID(src){
 let u=new URL(src,location.origin);if(u.pathname==='/cdn')u=new URL(u.searchParams.get('src'))
 let h=2166136261
 for(const x of u.pathname.split('/').pop())h=Math.imul(h^x.charCodeAt(0),16777619)
 return h&65535
}
function localized(input,option){
 let v=String(input??'').trim()
 if(!v)return v
 const render=option?L.localOption:L.localName
 if(code==='en')return render(v,code)
 const phrases=z[115]||{}
 v=v.replace(/(\d+)\s*styles?\s+top\b/ig,'$1 styles').replace(/(\d+)\s*styles?\b/ig,'$1 '+t.styles)
 const values=[]
 if(phraseRE)v=v.replace(phraseRE,(s)=>{let label=phrases[s.toLowerCase()];if(!label)return s;values.push(label);return '◆'+(values.length-1)+'◆'})
 return render(v,code).replace(/◆(\d+)◆/g,(_,i)=>values[+i])
}
let phraseRE
const money=p=>new Intl.NumberFormat(code,{style:'currency',currency:fx.rates[cur]?cur:'USD'}).format(p*(fx.rates[cur]||1)),amount=p=>'<b data-price="'+Number(p)+'">'+money(p)+'</b>',img=(src,title='',lazy=true)=>'<img '+(lazy?'loading="lazy" ':'')+'alt="'+esc(title)+'" src="'+esc(src)+'">',action=(href,label,cls='btn')=>'<a class="'+cls+'" href="'+esc(href)+'" '+(href.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':'')+'>'+esc(label)+'</a>',uid=id=>'https://www.uidbuy.com/product/3/'+id,section=(s,link,label)=>'<div class="line title"><h2>'+esc(s)+'</h2>'+(link?action(link,label||z[34],'more'):'')+'</div>'
const choices=(id,list,active,label)=>'<label class="small">'+label+icon('down')+'<select aria-label="'+esc(id==='lang'?t.language:id==='cur'?t.currency:z[4])+'" id="'+id+'">'+Object.entries(list).map(([k,v])=>'<option value="'+k+'" '+(k===active?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'
const notify=s=>{clearTimeout(timer);$('notice').hidden=false;$('notice').textContent=s;timer=setTimeout(()=>$('notice').hidden=true,3500)}
const show=html=>{modal.innerHTML='<button aria-label="'+esc(z[15])+'" class="ico" data-act="close">'+icon('close')+'</button>'+html;modal.showModal()}
modal.onclick=e=>{if(e.target===modal)modal.close()}
function topBar(){
 $('header').innerHTML='<div class="wrap line"><a href="/"><img src="/logo.webp" alt="UIDBuy"></a><nav>'+[['/',t.home],['/spreadsheet',t.sheet],['/categories',t.categories],['/image-search',t.imgSearch],['/guides',z[0]],['/faq',t.faq]].map(([p,v])=>action(p,v,route===p?'active':'')).join('')+'</nav><div class="tools"><button class="ftrigger" aria-label="'+esc(t.search)+'">'+icon("search")+'</button>'+choices('lang',L.languages,code,icon('globe')+code.slice(0,2).toUpperCase())+choices('cur',Object.fromEntries(curList.map(c=>[c,c])),cur,cur)+'<a class="ico '+(route==='/saved'?'on':'')+'" href="/saved" aria-label="'+esc(z[51])+'">'+icon('heart')+'</a>'+action('https://www.uidbuy.com/register',t.register)+'</div></div>'
 $('lang').onchange=e=>{localStorage.lang49=e.target.value;location.reload()}
 $('cur').onchange=e=>{let next=e.target.value;if(!fx.rates[next]){notify(t.fxError);topBar();return}cur=localStorage.currency49=next;topBar();all('[data-price]').forEach(n=>n.textContent=money(+n.dataset.price))}
 $('foot').innerHTML='<div class="wrap"><div class="line"><strong>UIDBuy Spreadsheet</strong><div class="row">'+action('/guides/weidian-links',z[39],'')+action('/guides/qc-photos',t.qc,'')+action('/guides/shipping-calculator',z[38],'')+action('/faq',t.faq,'')+'</div></div><p>'+esc(z[14])+'</p><div class="row" id="rates"></div></div>'
 if(fx.time_last_update_unix)$('rates').innerHTML=esc(z[53])+' · '+new Date(1000*fx.time_last_update_unix).toLocaleDateString(code)+' · '+action('https://www.exchangerate-api.com','ExchangeRate-API','more')
}
const search=()=>'<form action="/spreadsheet">'+icon('search')+'<input type="search" name="q" aria-label="'+esc(t.search)+'" value="'+esc(query)+'" maxlength="100" placeholder="'+esc(t.placeholder)+'"><button type="button" class="ico" data-act="camera" aria-label="'+esc(t.imgSearch)+'">'+icon('cam')+'</button><button class="btn">'+esc(t.search)+'</button></form>'
const category=i=>i?z[22+i]:t.all
const strip=()=>'<div class="strip row">'+cats.map((_,i)=>'<a class="pill '+(cat===i?'active':'')+'" href="/spreadsheet?c='+i+'">'+icon(['all','shoe','hood','tee','jacket','pants','hat','bag','tee','all','all','tee'][i])+esc(category(i))+'</a>').join('')+'</div>'
const card=(x,i)=>'<div class="card"><a href="'+esc(x.path)+(highlighted.has(x.path)?'?photo='+highlighted.get(x.path):'')+'">'+img(x.photo,name(x.title),i>9)+'<span title="'+esc(name(x.title))+'">'+esc(name(x.title))+'</span>'+amount(x.price)+'</a><button aria-label="'+esc(z[1])+'" class="ico '+(likes.includes(x.path)?'on':'')+'" data-save="'+esc(x.path)+'">'+icon('heart')+'</button></div>'
const grid=items=>'<div class="grid">'+items.map(card).join('')+'</div>'
const faqs=n=>Array.from({length:n},(_,i)=>'<details><summary>'+esc(z[55+i*2])+'</summary><p>'+esc(z[56+i*2])+'</p></details>').join('')
const guides=(n,skip=-1)=>'<div class="reading">'+slugs.map((s,i)=>i===skip?'':'<a class="guide" href="/guides/'+s+'"><small>'+esc([t.sheet,z[40],t.imgSearch,t.styles,t.qc,z[38],t.size,t.currency,z[38],z[41]][i])+'</small>'+esc(z[105+i])+'</a>').filter(Boolean).slice(0,n).join('')+'</div>'
const loading=()=>'<div class="grid">'+('<div class="loading"></div>').repeat(5)+'</div>'
const crumb=(v,path='/spreadsheet')=>'<div class="crumb">'+action('/',t.home,'')+' / '+action(path,v,'')+'</div>'
const bare=s=>'<div class="middle">'+esc(s)+'</div>'
const fail=()=>bare(t.error)+'<div class="middle"><button class="pill" data-act="retry">'+esc(t.retry)+'</button></div>'
async function home(){
 const h=z[116].map(esc),official="https://www.uidbuy.com/"
 document.body.classList.add('landing')
 document.title=code==='en'?'UIDBuy Spreadsheet | Search Finds, Prices & QC Photos':t.hero+' | '+h[0]
 const banner=document.createElement('div')
 banner.className='campaign'
 banner.innerHTML='<a href="'+official+'" target="_blank" rel="noopener"><img src="/art/1.webp" alt="UIDBuy · '+h[23]+'"></a><button class="dismiss" aria-label="'+esc(z[15])+'">'+icon('close')+'</button>'
 document.body.prepend(banner)
 const dock=()=>document.body.classList.toggle('docked',scrollY>banner.offsetHeight+40)
 banner.querySelector('button').onclick=()=>{banner.remove();document.body.style.setProperty('--ribbon','0px');dock()}
 addEventListener('scroll',dock,{passive:true})
 const find=search().replace(esc(t.placeholder),esc(finderCopy[code][0])).replace('<button class="btn">','<button class="btn">'+icon('search'))
 const quick='<div class="popular">'+action('/spreadsheet',t.sheet,'')+[4,2,6,1].map((c,i)=>'<a href="/spreadsheet?c='+c+'">'+icon(['jacket','hood','hat','shoe'][i])+h[i+2]+'</a>').join('')+'</div>'
 const steps='<div class="steps">'+['weidian-links','qc-photos','shipping-calculator'].map((k,i)=>'<a href="/guides/'+k+'"><i>'+(i+1)+'</i><b>'+h[6+2*i]+'</b><span>'+h[7+2*i]+'</span></a>').join('')+'</div>'
 const news='<div class="news"><a class="wrap" href="/guides/shipping-calculator"><svg viewBox="0 0 24 24"><path d="M3 9h4l13-6v18L7 15H3zM7 9v6l2 6h3l-2-5"/></svg><b>'+h[12]+'</b><span>'+esc(z[110])+'</span></a></div>'
 const promos='<div class="promos">'+['/faq','/guides/weidian-links',official].map((p,i)=>'<a href="'+p+'" '+(i===2?'target="_blank" rel="noopener"':'')+'><img src="/art/'+(i+2)+'.webp" alt="'+[esc(t.faq),h[14],h[23]][i]+'"></a>').join('')+'</div>'
 const services='<section class="service"><h2>'+h[13]+'</h2><div class="services">'+['/spreadsheet','/guides/warehouse-and-tracking','/guides/qc-photos','/guides/shipping-calculator'].map((p,i)=>'<a href="'+p+'"><img loading="lazy" src="/art/'+(i+7)+'.webp" alt=""><b>'+h[14+i]+'</b><p>'+h[18+i]+'</p></a>').join('')+'</div></section>'
 main.innerHTML='<section class="sky"><img class="space" src="/art/6.webp" alt="" fetchpriority="high"><div class="wrap"><h1>'+(code==='en'?'UIDBuy Spreadsheet':esc(t.hero))+'</h1>'+find+quick+steps+'</div></section>'+news+'<div class="wrap">'+strip()+section(t.latest,'/spreadsheet',t.browse)+'<div id="latest">'+loading()+'</div>'+promos+services+'<div class="block">'+section(z[5],'/guides',z[7])+guides(4)+'</div><div class="block">'+section(t.faq,'/faq',z[22])+faqs(5)+'</div></div>'
 const notes=document.querySelector('[data-field-notes="home"]')
 if(notes)main.querySelector('.news').after(notes)
 dock()
 main.querySelector('form').addEventListener('submit',e=>{
 const input=e.target.elements.q.value.trim(),id=input.match(/^(?:https?:\/\/(?:www\.)?weidian\.com\/item\.html\?[^#]*?itemID=|https?:\/\/(?:www\.)?uidbuy\.com\/product\/3\/)(\d{8,14})(?:[&#?].*)?$/i)?.[1]
 if(id){e.preventDefault();location.href=uid(id)}
 })
 try{let {items,total}=await api({c:0});document.querySelector('.popular a').append(' · '+total.toLocaleString(code));$('latest').innerHTML=grid(items.slice(0,10))}catch{$('latest').innerHTML=fail()}
}
async function sheet(){
 if(!cats[cat])cat=0
 if(cat&&!query)document.title=category(cat)+' | '+t.hero
 main.innerHTML='<div class="wrap page"><div class="line"><h1>'+esc(t.sheet)+'</h1>'+search()+'</div>'+strip()+'<div class="line title"><div class="row"><h2>'+esc(query||category(cat))+'</h2><span class="muted" id="total"></span></div>'+choices('order',{'':z[4],click:z[3],price:t.price},sort,icon('sort')+esc(sort==='price'?t.price:sort==='click'?z[3]:z[4]))+'</div><div id="list">'+loading()+'</div><div id="pg" class="row pag"></div></div>'
 $('order').onchange=e=>{q.set('sort',e.target.value);q.delete('page');location.href=url.href}
 document.querySelector('.strip .active')?.scrollIntoView({block:'nearest',inline:'nearest'})
 const num=query.match(/(?:itemID=|^)(\d{8,14})(?:&|$)/i)?.[1]
 let data=await api({c:cat,q:num||L.sourceQuery(query,code),page,sort})
 let max=Math.max(1,Math.ceil(data.total/60))
 if(page>max&&data.total){q.set('page',max);location.replace(url.href);return}
 $('total').textContent=data.total.toLocaleString(code)
 $('list').innerHTML=data.items.length?grid(data.items):'<div class="middle">'+esc(t.empty)+(num?action(uid(num),t.buy):'')+action('/spreadsheet',t.all,'pill')+'</div>'
 if(max>1){
 const dest=n=>{const p=new URL(url);p.searchParams.set('page',n);return p.pathname+p.search}
 $('pg').innerHTML=(page>1?action(dest(page-1),t.prev,'pill'):'')+'<input type="number" id="num" aria-label="'+esc(t.page)+'" value="'+page+'" min="1" max="'+max+'"> / '+max+' <button class="btn" id="jump">'+esc(z[45])+'</button>'+(page<max?action(dest(page+1),t.next,'pill'):'')
 $('jump').onclick=()=>location.href=dest(Math.max(1,Math.min(max,parseInt($('num').value)||1)));$('num').onkeydown=e=>{if(e.key==='Enter')$('jump').click()}
 }
}
async function categories(){
 main.innerHTML='<div class="wrap page"><h1>'+esc(t.categories)+'</h1>'+strip()+'<div class="grid" id="cg"></div></div>'
 let i=1
 async function next(){while(i<cats.length){const n=i++,el=$('cat'+n);let data=await api({c:n}).catch(()=>null);el.innerHTML=(data?.items[0]?img(data.items[0].photo,category(n)):'')+'<span>'+esc(category(n))+'</span><b>'+esc(data?.total)+'</b>'}}
 $('cg').innerHTML=cats.slice(1).map((_,j)=>'<a id="cat'+(j+1)+'" class="card" href="/spreadsheet?c='+(j+1)+'">'+esc(category(j+1))+'</a>').join('')
 await Promise.all([next(),next(),next()])
}
let chosen=[],groups=[],skus=[],activeSku='',weidian='',d
function selectPhoto(src){
 $('big').src=src;all('.thumbs button').forEach(b=>b.classList.toggle('active',b.firstChild.getAttribute('src')===src))
}
function choose(i,j){
 let v=groups[i].values[j];chosen[i]=v
 if(v.img)selectPhoto(v.img)
 $('label'+i).textContent=opt(v.name)
 all('#g'+i+' button').forEach((b,k)=>b.classList.toggle('active',k===j))
 let complete=groups.every((_,k)=>chosen[k])
 activeSku=complete?skus.find(([sku,ids])=>ids.length===groups.length&&chosen.every(v=>ids.includes(v.id)))?.[0]||'':''
 $('copy').textContent=activeSku?t.copyStyle:t.copyItem
 $('sku').textContent=activeSku?'SKU '+activeSku+' · '+z[54]:complete&&skus.length?z[50]:t.skuChoice
}
function drag(el){
 let y,sy,pulling=false
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||e.clientX>=el.getBoundingClientRect().left+el.clientWidth)return;y=e.clientY;sy=el.scrollTop;pulling=false})
 el.addEventListener('pointermove',e=>{if(y==null||!(e.buttons&1))return;if(Math.abs(y-e.clientY)>4){pulling=true;el.setPointerCapture(e.pointerId);el.scrollTop=sy+y-e.clientY}})
 el.addEventListener('pointerup',()=>{y=null;setTimeout(()=>pulling=false,30)})
 el.addEventListener('click',e=>{if(pulling)e.stopImmediatePropagation()},true)
}
function stockLabel(d){
 const labels={en:'In stock|Out of stock',de:'Auf Lager|Ausverkauft',fr:'En stock|Épuisé',es:'Disponible|Agotado',it:'Disponibile|Esaurito',pt:'Em estoque|Esgotado',pl:'Dostępny|Wyprzedany','zh-CN':'有货|缺货',nl:'Op voorraad|Uitverkocht',sv:'I lager|Slutsåld',da:'På lager|Udsolgt',fi:'Varastossa|Loppu',el:'Διαθέσιμο|Εξαντλημένο',cs:'Skladem|Vyprodáno',sk:'Na sklade|Vypredané',hr:'Na zalihi|Rasprodano',bg:'В наличност|Изчерпано',ro:'În stoc|Stoc epuizat',hu:'Raktáron|Elfogyott',ja:'在庫あり|在庫切れ',ko:'재고 있음|품절',vi:'Còn hàng|Hết hàng',id:'Tersedia|Habis',th:'มีสินค้า|สินค้าหมด'}
 return d.availability?' <small style="font-size:13px;font-weight:500">'+(labels[code]||labels.en).split('|')[d.availability==='InStock'?0:1]+'</small>':''
}
async function detail(){
 main.innerHTML='<div class="wrap page narrow">'+crumb(t.sheet)+loading()+'</div>'
 d=await api({item:route})
 weidian=d.id?'https://weidian.com/item.html?itemID='+d.id:''
 main.innerHTML='<div class="wrap page narrow">'+crumb(t.sheet)+'<div class="detail"><div class="gallery"><div class="line"><span>'+esc(t.gallery)+'</span><small>'+d.photos.length+'</small></div><button class="mainImg" data-act="zoom"><img id="big" src="'+esc(d.photos[0])+'" alt="'+esc(name(d.title))+'"></button><div class="thumbs">'+d.photos.map((p,i)=>'<button data-pic="'+i+'" class="'+(i?'':'active')+'">'+img(p,name(d.title))+'</button>').join('')+'</div></div><div class="info"><h1>'+esc(name(d.title))+'</h1><p class="muted">'+esc(t.productId)+' '+esc(d.id||route.split('/')[2].split('.')[0])+'</p><div class="amount">'+amount(d.price)+stockLabel(d)+'</div>'+(d.id?action(uid(d.id),t.buy)+'<div class="duo"><button id="agents" class="pill">'+icon('all')+esc(t.agents)+icon('down')+'</button><button class="pill" id="copy">'+esc(t.copyItem)+'</button></div>':'')+'<div id="options">'+esc(t.styles)+' …</div><p id="sku" class="hint"></p></div></div><div class="qc">'+section(t.qc)+(d.qc.length?'<div class="grid">'+d.qc.map(p=>'<button data-qc>'+img(p,t.qc)+'</button>').join('')+'</div>':'<p class="muted">'+esc(t.noQc)+' '+esc(z[8])+'</p>')+action('/guides/qc-photos',z[109],'more')+'</div></div>'
 const hit=Number(q.get('photo'))
 if(hit){const chosenPic=d.photos.find(v=>fileID(v)===hit);if(chosenPic)selectPhoto(chosenPic)}
 document.title=name(d.title)+' | UIDBuy'
 if(!d.id){$('options').textContent=t.noStyles;return}
 $('agents').onclick=()=>show('<h2>'+esc(t.agents)+'</h2>'+d.agents.map(([label,href])=>action(href,label,'pill')).join(''))
 $('copy').onclick=async()=>{let link=weidian+(activeSku?'&skuId='+activeSku:'');try{await navigator.clipboard.writeText(link);notify(t.copied)}catch{show('<p>'+esc(t.copyManually)+'</p><input class="copybox" readonly value="'+esc(link)+'">');modal.querySelector('input').select()}}
 let o=await get('/options?item='+encodeURIComponent(route)).catch(()=>({}))
 groups=o.groups||[];skus=o.skus||[]
 $('options').innerHTML=groups.length?groups.map((g,i)=>'<div class="group"><b>'+esc(g.values.some(v=>v.img)?t.styles:/size|尺码|尺寸/i.test(g.name)?t.size:/color|颜色/i.test(g.name)?t.color:t.option)+'</b><span id="label'+i+'"></span><div class="opts" id="g'+i+'">'+g.values.map((v,j)=>'<button data-pair="'+i+','+j+'" title="'+esc(opt(v.name))+'" class="'+(v.img?'':'noPic')+'">'+(v.img?img(v.img,opt(v.name)):esc(opt(v.name)))+'</button>').join('')+'</div></div>').join(''):esc(t.noStyles)
 all('.opts').forEach(drag)
 if(groups.length){$('sku').textContent=t.skuChoice;groups.forEach((g,i)=>{if(g.values.length===1)choose(i,0)
 if(hit){let j=g.values.findIndex(v=>v.img&&fileID(v.img)===hit);if(j>=0){selectPhoto(g.values[j].img);let el=$('g'+i);el.scrollTop=el.children[j].offsetTop-el.children[0].offsetTop}}
 })}
}
function imageFeatures(image) {
  function pixels(width) {
    const canvas=document.createElement('canvas');
    canvas.width=width; canvas.height=8;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#fff'; ctx.fillRect(0,0,width,8);
    ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,0,0,width,8);
    return ctx.getImageData(0,0,width,8).data;
  }
  const tile=pixels(8), color=[];
  for(let y=0;y<4;y++) for(let x=0;x<4;x++) for(let c=0;c<3;c++) {
    let total=0;
    for(let dy=0;dy<2;dy++) for(let dx=0;dx<2;dx++) total+=tile[((y*2+dy)*8+x*2+dx)*4+c]>>3;
    color.push(Math.round(total/4));
  }
  const gray=pixels(9),lum=i=>.299*gray[i]+.587*gray[i+1]+.114*gray[i+2];
  let bits='';
  for(let y=0;y<8;y++) for(let x=0;x<8;x++) {
    const pos=(y*9+x)*4;
    bits+=lum(pos+4)>lum(pos)?'1':'0';
  }
  const width=image.naturalWidth||image.width,height=image.naturalHeight||image.height;
  const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
  function area(cols,rows) {
    const cells=[];
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const sx=Math.floor(x*width/cols),sy=Math.floor(y*height/rows);
      const sw=Math.max(1,Math.floor((x+1)*width/cols)-sx),sh=Math.max(1,Math.floor((y+1)*height/rows)-sy);
      // Bound memory for very large camera originals; ordinary catalog photos use native cell means.
      const scale=Math.min(1,384/Math.max(sw,sh));c.width=Math.max(1,Math.round(sw*scale));c.height=Math.max(1,Math.round(sh*scale));
      ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
      ctx.drawImage(image,sx,sy,sw,sh,0,0,c.width,c.height);
      const a=ctx.getImageData(0,0,c.width,c.height).data,rgb=[0,0,0];
      for(let i=0;i<a.length;i+=4){rgb[0]+=a[i];rgb[1]+=a[i+1];rgb[2]+=a[i+2]}
      cells.push(rgb.map(v=>Math.round(v/(a.length/4))));
    }
    return cells;
  }
  const grayArea=area(9,8).map(rgb=>.299*rgb[0]+.587*rgb[1]+.114*rgb[2]);
  let areaBits='';
  for(let y=0;y<8;y++)for(let x=0;x<8;x++)areaBits+=grayArea[y*9+x]>grayArea[y*9+x+1]?'1':'0';
  const areaHash=Array.from({length:16},(_,i)=>parseInt(areaBits.slice(i*4,i*4+4),2));
  return {areaHash,areaColor:area(4,4).flat().map(v=>v>>3),color,hash:Array.from({length:16},(_,i)=>parseInt(bits.slice(i*4,i*4+4),2))};
}
function rank(feat,raw,filename=""){
 const fid=filename.length>=20?fileID("/"+encodeURI(filename)):null
 const table=Array.from({length:256},(_,v)=>v.toString(2).split('1').length-1)
 const modes=[0,1].map(m=>{
 const a=m?feat.areaColor:feat.color,h=m?feat.areaHash:feat.hash
 let arr=Array.from({length:8},(_,i)=>h[2*i]*16+h[2*i+1])
 for(let i=0;i<48;i+=3)arr.push(Math.floor((a[i]+a[i+1]+a[i+2])/3))
 for(let j=0;j<3;j++)arr.push(Math.floor(a.filter((_,k)=>k%3===j).reduce((s,x)=>s+x,0)/16))
 return arr
 })
 highlighted.clear();const scores=new Map(),photos=new Map()
 for(let offset=0;offset+32<=raw.length;offset+=32){
 let key=raw[offset]+(raw[offset+1]<<8)+((raw[offset+2]&127)<<16),target=modes[raw[offset+2]>>7],ham=0,diff=0
 for(let k=0;k<8;k++)ham+=table[raw[offset+3+k]^target[k]]
 for(let k=8;k<27;k++)diff+=(raw[offset+3+k]-target[k])**2
 let score=.67*Math.sqrt(diff/19)/31+.33*ham/64
 if(fid===raw[offset+30]+256*raw[offset+31]&&score<.14)score-=.3
 if(!scores.has(key)||scores.get(key)>score){scores.set(key,score);photos.set(key,raw[offset+30]+256*raw[offset+31])}
 }
 return [...scores].sort((a,b)=>a[1]-b[1]).slice(0,20).map(([k])=>{let p='/'+cats[k>>16]+'/'+(k&65535)+'.html';highlighted.set(p,photos.get(k));return p})
}
async function resolvePaths(paths,parent){
 if(!paths.length)return
 parent.innerHTML=paths.map(()=>'<div class="loading"></div>').join('')
 let nodes=[...parent.children],i=0
 async function run(){while(i<paths.length){let j=i++,p=paths[j];try{const x=await api({item:p});nodes[j].outerHTML=card({...x,path:p,photo:x.photos.find(v=>fileID(v)===highlighted.get(p))||x.photos[0]},j)}catch{nodes[j].outerHTML=action(p,t.retry,'pill')}}}
 await Promise.all([run(),run(),run(),run()])
}
function searchView(){
 main.innerHTML='<div class="wrap page">'+crumb(t.sheet)+'<h1>'+esc(t.imgSearch)+'</h1><div class="drop" id="drop">'+icon('cam')+'<button class="btn" data-act="camera">'+esc(t.uploadImage)+'</button><div id="preview"></div><span id="status"></span></div><div id="matches" class="grid"></div></div>'
 let drop=$('drop')
 drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');runFile(e.dataTransfer.files[0])}
}
let counter=0,buffer,loadedAt=0
async function runFile(file){
 if(!file)return
 if($('finder')?.open)$('finder').close()
 if(!$('matches')){document.body.classList.remove('landing','docked');document.querySelector('.campaign')?.remove();history.pushState({},'', '/image-search');searchView();scrollTo(0,0)}
 let stamp=++counter
 $('status').textContent=t.searching;$('matches').innerHTML=''
 const src=URL.createObjectURL(file)
 try{
 let photo=new Image();photo.alt=t.imgSearch;photo.src=src;await photo.decode();if(stamp!==counter)return
 $('preview').replaceChildren(photo)
 if(!buffer||Date.now()-loadedAt>300000){
  try{
   const r=await fetch('/visual?v=sync49')
   if(!r.ok)throw Error()
   const fresh=new Uint8Array(await r.arrayBuffer())
   if(!fresh.length||fresh.length%32)throw Error()
   buffer=fresh;loadedAt=r.headers.get('X-Synced-Covers')==='unavailable'?0:Date.now()
  }catch(e){if(!buffer)throw e}
 }
 if(stamp!==counter)return
 let ranked=rank(imageFeatures(photo),buffer,file.name)
 $('status').textContent=t.matches
 await resolvePaths(ranked,$('matches'))
 }catch{if(stamp===counter)$('status').textContent=t.imageError}finally{URL.revokeObjectURL(src)}
}
$('upload').onchange=e=>{runFile(e.target.files[0]);e.target.value=''}
addEventListener('paste',e=>{if(e.clipboardData.files[0]?.type.startsWith('image/'))runFile(e.clipboardData.files[0])})
addEventListener('popstate',()=>location.reload())
async function guide(){
 const slug=route.split('/')[2],idx=slugs.indexOf(slug)
 const load=lang=>get('/article?v=4&slug='+slug+'&lang='+lang)
 let a=await load(code).catch(()=>load('en'))
 document.title=z[105+idx]+' | UIDBuy'
 main.innerHTML='<article>'+crumb(z[0],'/guides')+'<h1>'+esc(z[105+idx])+'</h1>'+a.body.map(s=>s.startsWith('## ')?'<h2>'+esc(s.slice(3))+'</h2>':'<p>'+esc(s)+'</p>').join('')+'<div class="source">'+action('https://uidbuy.com/page/beginnerGuide','UIDBuy · '+z[39],'')+action('https://www.uidbuy.com/','UIDBuy','')+action('https://play.google.com/store/apps/details?id=com.uidbuy.mall','UIDBuy · Google Play','')+action('/spreadsheet',t.browse,'')+'</div></article><div class="wrap block">'+section(z[42],'/guides',z[7])+guides(4,idx)+'</div>'
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return
 let {act,save,pic,pair,qc}=b.dataset
 if(act==='camera')$('upload').click()
 if(act==='close')modal.close()
 if(act==='retry')location.reload()
 if(save){
 likes=likes.includes(save)?likes.filter(p=>p!==save):likes.concat(save);localStorage.likes49=JSON.stringify(likes)
 b.classList.toggle('on',likes.includes(save));b.setAttribute('aria-pressed',String(likes.includes(save)))
 if(route==='/saved'&&!likes.includes(save)){b.closest('.card').remove();if(!likes.length)location.reload()}
 }
 if(pic!=null)selectPhoto(d.photos[+pic])
 if(pair)choose(...pair.split(',').map(Number))
 if(act==='zoom'||qc!=null){show(img(qc!=null?b.firstChild.src:$('big').src,name(d.title),false));modal.querySelector('img').className='preview';modal.style.width='min(850px,94vw)';modal.onclose=()=>modal.style.width=''}
})
document.addEventListener('error',e=>{
 const el=e.target
 if(el.tagName!=='IMG')return
 if(el.src.includes('/cdn?src=')&&!el.dataset.alt){el.dataset.alt=1;let v=new URL(el.src).searchParams.get('src');if(/^https:\/\/(?:[\w.-]+\.geilicdn\.com|qcfinder\.eu|r2\.qcitems\.com)\//.test(v)){el.src=v;return}}
 if(el.closest('.opts')){let b=el.parentElement;b.className='noPic';b.textContent=b.title;return}
 let link=el.closest('a')
 if(link&&!el.dataset.other&&link.pathname.endsWith('.html')){el.dataset.other=1;api({item:link.pathname}).then(x=>{let p=x.photos.find(p=>new URL(p,location.href).href!==el.src);if(p)el.src=p}).catch(()=>{})}
},true)
async function start(){
 document.documentElement.lang=code;document.title=t.hero
 z=await get('/labels49?lang='+code)
 if(z[115]&&Object.keys(z[115]).length)phraseRE=new RegExp('(?<![a-zA-Z])(?:'+Object.keys(z[115]).sort((a,b)=>b.length-a.length).join('|')+')(?![a-zA-Z])','ig')
 topBar();setupFinder()
 const pageNames={'/spreadsheet':t.sheet,'/faq':t.faq,'/saved':z[51],'/categories':t.categories,'/guides':z[0],'/image-search':t.imgSearch}
 if(pageNames[route])document.title=pageNames[route]+' | UIDBuy'
 get('/rates').then(r=>{fx=r;if(!r.rates[cur])cur='USD';topBar();all('[data-price]').forEach(n=>n.textContent=money(n.dataset.price))}).catch(()=>{cur='USD';topBar();notify(t.fxError)})
 if(route==='/')return home()
 if(route==='/spreadsheet')return sheet()
 if(route==='/categories')return categories()
 if(route==='/image-search')return searchView()
 if(route==='/saved'){main.innerHTML='<div class="wrap page"><h1>'+esc(z[51])+'</h1><div class="grid block" id="savedGrid"></div></div>';if(!likes.length)$('savedGrid').innerHTML=bare(z[52]);else await resolvePaths(likes.slice().reverse(),$('savedGrid'));return}
 if(route==='/faq'){main.innerHTML='<div class="text">'+crumb(t.sheet)+'<h1>'+esc(t.faq)+'</h1>'+faqs(25)+'</div>';return}
 if(route==='/guides'){main.innerHTML='<div class="wrap page">'+crumb(t.sheet)+'<h1>'+esc(z[0])+'</h1><div class="block">'+guides(10)+'</div></div>';return}
 if(route.startsWith('/guides/'))return guide()
 return detail()
}
start().catch(err=>{main.innerHTML=fail();console.error(err.message)})
