const currencies='USD AUD BRL CAD CHF CNY CZK DKK EUR GBP HKD HUF IDR ILS INR ISK JPY KRW MXN MYR NOK NZD PHP PLN RON SEK SGD THB TRY ZAR'.split(' ')
const brandAssets={'/brand.png':'20261201-1blCLwhKXB5cC6xv.png','/favicon.png':'20260323-LXIFltkjsB35tcs5.png'}
const cacheOpt={cacheEverything:true,cacheTtlByStatus:{'200-299':3600,'400-599':0}}
async function rates(){
 for(const url of ['https://api.frankfurter.dev/v2/rates?base=USD','https://open.er-api.com/v6/latest/USD']){
 try{
 const r=await fetch(url,{cf:cacheOpt,signal:AbortSignal.timeout(5000)})
 if(!r.ok)continue
 const data=await r.json(),values=Array.isArray(data)?Object.fromEntries(data.map(v=>[v.quote,v.rate])):data.rates
 if(values?.CNY&&values?.EUR)return Response.json({rates:{...values,USD:1},date:data[0]?.date||data.time_last_update_utc,source:new URL(url).hostname},{headers:{'cache-control':'public,max-age=1800'}})
 }catch{}
 }
 return new Response('',{status:503})
}
async function cards(rows,l){
 const names=await translateNames(rows.map(x=>x.title),l,{remote:true,paths:rows.map(x=>x.path)})
 return rows.map((p,i)=>card({...p,name:names[i]},l)).join('')
}
function navTitle(l){return 'Articles|Ratgeber|Guides|Guías|Guide|Artikelen|Guias|Poradniki|Ghiduri|Guider|选购指南|Guider|Oppaat|Οδηγοί|Články|Útmutatók|Статии|Články|Vodiči|ガイド|가이드|Hướng dẫn|บทความ|Panduan'.split('|')[Object.keys(locales).indexOf(l)]}
function heading(title,link,word){return '<div class="sectionhead"><h2>'+esc(title)+'</h2><a href="'+link+'">'+word+' ↗</a></div>'}
const allowStyles=true
async function pageView(l,page,u,segments){
 const t=messages[l],d=dict[l],prefix='/'+l+'/',list=prefix+'spreadsheet/'
 let title,body
 if(page==='home'){
 const {items,total}=await catalog()
 if(!items.length)throw Error()
 const picks=items.slice(0,8)
 const art=['shoes','jackets','accessories'].map((v,i)=>items.find(p=>p.path.startsWith('/'+v+'/'))||items[i%items.length])
 const [grid,foot]=await Promise.all([cards(picks,l),homeRead(l)])
 title='CNShopper '+t[1]
 body='<section class="banner"><div class="mosaic">'+art.map(x=>'<img src="'+esc(x.image)+'" alt="">').join('')+'</div><div class="front"><span class="cap">'+total.toLocaleString(l)+' '+d.items+'　/　'+t[2]+' 11</span><h1>CNShopper<br>'+esc(t[1])+'</h1>'+search(l)+'<a href="'+list+'">'+t[10]+' →</a><a href="'+prefix+'image-search/">'+d.imageSearch+' ↗</a></div></section>'+orderLinks(l)+chips(l)+heading(t[11],list,t[12])+'<div class="grid">'+grid+'</div>'+schema({'@type':'ItemList',itemListElement:picks.map((p,i)=>({'@type':'ListItem',position:i+1,url:u.origin+prefix+'product'+p.path}))})+foot
 }else if(['spreadsheet','categories'].includes(page)){
 const s=u.searchParams,c=s.get('category'),category=cats.includes(c)?c:'AllProducts',q=(s.get('q')||'').trim().slice(0,160),sort=s.get('sort')||'latest',p=Math.max(1,parseInt(s.get('page'))||1)
 if(p>100000)return null
 let query=q.match(/[?&](?:itemID|id)=(\d+)/i)?.[1]||sourceCatalogQuery(q,l)
 const data=await catalog({category,q:query,sort,page:Math.ceil(p/5)})
 const pages=Math.max(1,Math.ceil(data.total/12)),start=((p-1)%5)*12
 if(p>pages){u.searchParams.set('page',pages);return Response.redirect(u.href,302)}
 const rows=data.items.slice(start,start+12)
 title=page==='categories'?t[2]:category==='AllProducts'?t[1]:t[13].split('|')[cats.indexOf(category)]
 body='<section class="listing"><h1>'+esc(title)+'</h1>'+search(l,q)+chips(l,category)+'<div class="sectionhead"><b>'+data.total.toLocaleString(l)+' '+(l==='en'&&data.total===1?'Product':d.items)+' · '+p+' / '+pages+'</b><select id="sort" aria-label="'+esc(d.sort)+'">'+['latest','click','price'].map((v,i)=>'<option value="'+v+'" '+(v===sort?'selected':'')+'>'+t[14+i]+'</option>').join('')+'</select></div><div class="grid">'+(rows.length?await cards(rows,l):'<p>'+t[27]+'</p>')+'</div>'+pagination(p,pages,u,l)+'</section>'
 }else if(page==='product'){
 const path='/'+segments.slice(2).join('/'),obj=await detail(path)
 const nameTask=translateNames([obj.title],l,{remote:true,paths:[path]})
 const assetTask=readProductAssets(obj,allowStyles)
 title=(await nameTask)[0]
 const assets=await assetTask
 body=await renderProductDetail({detail:obj,assets,lang:l,title,backUrl:list,priceHtml:obj.price?'<span data-usd="'+esc(obj.price)+'">$'+esc(obj.price)+' USD</span>':'—',note:t[41],translateTerms:v=>translateNames(v,l,{remote:true}),match:u.searchParams.get('match')||''})
 }else if(page==='image-search'){title=imageSearchLabel(l);body=imageSearchPage(l)}
 else if(['faq','guide','articles'].includes(page))return reader(l,page,segments[2])
 else return null
 return {title,body}
}
export default {async fetch(request){
 const u=new URL(request.url),path=u.pathname
 const prod=productionRoutes(u);if(prod)return prod
 if(Object.hasOwn(brandAssets,path)){
 let res=await fetch('https://api.cnshopper.com/storage/admin/'+brandAssets[path],{cf:cacheOpt})
 if(!res.ok||!res.headers.get('Content-Type')?.startsWith('image/'))return Response.redirect('https://api.cnshopper.com/storage/admin/'+brandAssets[path],302)
 return new Response(res.body,{headers:{'content-type':'image/png','cache-control':'public,max-age=7200'}})}
 if(path==='/app-v3.js')return new Response(CLIENT,{headers:{'Content-Type':'application/javascript;charset=utf-8'}})
 if(path.startsWith('/_visual/'))return visualResponse(request)
 if(path==='/compare'){
 const src=u.searchParams.get('src')||''
 if(!/^https:\/\/(?:cnbuycha\.com\/(?:uploads|media\/products)\/|si\.geilicdn\.com\/|qcfinder\.eu\/(?:p|qc)\/|r2\.qcitems\.com\/finds\/)[a-z0-9_\/.-]+\.(?:jpg|jpeg|png|webp)(?:\?v=\d+)?$/i.test(src)||src.includes('..'))return new Response('',{status:400})
 const res=await fetch(src,{redirect:'manual',cf:cacheOpt,signal:AbortSignal.timeout(3500)})
 if(!res.ok||!/^image\/(?:jpe?g|webp|png)/i.test(res.headers.get('content-type')))return new Response('',{status:404})
 return new Response(res.body,{headers:{'content-type':res.headers.get('content-type'),'cache-control':'public,max-age=1800','x-content-type-options':'nosniff'}})
 }
 if(path==='/api/rates')return rates()
 if(path.startsWith('/cover/')&&productPath.test(path.slice(6))){let img=(await detail(path.slice(6))).images[0];return img?Response.redirect(img,302):new Response('',{status:404})}
 const s=path.split('/').filter(Boolean),l=s[0],page=s[1]||'home'
 if(!l)return Response.redirect(u.origin+'/en/',308)
 if(!Object.hasOwn(locales,l))return new Response('',{status:404})
 const html=(title,body,status=200)=>new Response(layout(l,title,body,u),{status,headers:{'content-type':'text/html;charset=utf-8','x-robots-tag':status===200&&!u.searchParams.has('q')?'index,follow':'noindex','cache-control':'public,max-age=30'}})
 try{
 const view=await pageView(l,page,u,s)
 if(view instanceof Response)return view
 if(!view)return html('404','<h1>404</h1>',404)
 return html(view.title,view.body)
 }catch(e){console.warn(e.message);return html('CNShopper','<section class="guide"><h2>'+messages[l][34]+'</h2><a class="btn" href="'+esc(path+u.search)+'">'+messages[l][35]+'</a></section>',e.status===404?404:503)}
}}
const refPrices=["Reference price · Check the selected option on CNShopper","Richtpreis · Auswahl bei CNShopper prüfen","Prix indicatif · Vérifiez la variante sur CNShopper","Precio orientativo · Comprueba la opción en CNShopper","Prezzo indicativo · Verifica la variante su CNShopper","Richtprijs · Controleer de variant op CNShopper","Preço indicativo · Confira a opção na CNShopper","Cena orientacyjna · Sprawdź wariant na CNShopper","Preț orientativ · Verifică varianta pe CNShopper","Riktpris · Kontrollera varianten på CNShopper","参考价 · 所选款式的实际价格以 CNShopper 结算页为准","Vejledende pris · Tjek varianten på CNShopper","Viitehinta · Tarkista vaihtoehto CNShopperissa","Ενδεικτική τιμή · Ελέγξτε την επιλογή στο CNShopper","Orientační cena · Ověřte variantu na CNShopper","Irányár · Ellenőrizd a változatot a CNShopper oldalán","Ориентировъчна цена · Проверете варианта в CNShopper","Orientačná cena · Overte variant na CNShopper","Okvirna cijena · Provjerite opciju na CNShopperu","参考価格 · 選択した商品の価格はCNShopperでご確認ください","참고 가격 · 선택한 옵션의 가격은 CNShopper에서 확인하세요","Giá tham khảo · Kiểm tra phân loại trên CNShopper","ราคาอ้างอิง · ตรวจสอบตัวเลือกที่ CNShopper","Harga acuan · Periksa varian di CNShopper"]
