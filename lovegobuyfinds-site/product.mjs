import {localOption} from './i18n.mjs'



export function productView(d,{t,lang,currencySelect=()=>'',optionLabel=name=>localOption(name,lang),image,escape:e,localName,link,price,matched}){
 const productName=localName(d.name,lang)
 const media=d.media||{gallery:d.images||[],details:[],qc:[]}
 const seller=d.seller||{groups:[],skus:[]}
 const groups=seller.groups.filter(g=>g.values.length).sort((a,b)=>Number(b.values.some(v=>v.image))-Number(a.values.some(v=>v.image)))
 const validPhotos=new Set([...(media.all||[]),...media.gallery,...media.details,...media.qc,...(media.styles||[]).map(style=>style.image),...(seller.sellerGallery||[]),...groups.flatMap(g=>g.values.map(v=>v.image)),...seller.skus.map(s=>s.image)])
 const first=matched&&validPhotos.has(matched)?matched:d.image||media.gallery[0]||[...validPhotos].find(Boolean)||''
 const details=[...new Set(media.details)].filter(x=>!media.qc.includes(x))
 const thumb=(src,caption,i,styleUrl='',isStyle=false)=>'<button data-style="'+isStyle+'" aria-pressed="'+(src===first)+'" title="'+e(caption)+'" type="button" class="pd-thumb" data-style-url="'+e(styleUrl)+'" data-photo="'+e(src)+'" aria-label="'+e(caption+' '+(i+1))+'">'+image(src,caption+' '+(i+1))+'</button>'
 const gallery=(label,imgs,empty)=>'<section class="pd-media"><h2>'+e(label)+' <small>'+imgs.length+'</small></h2>'+(imgs.length?'<div class="pd-photos">'+imgs.map((src,i)=>'<a href="'+e(src)+'" target="_blank" rel="noopener noreferrer">'+image(src,label+' '+(i+1))+'</a>').join('')+'</div>':'<p>'+e(empty)+'</p>')+'</section>'
 const smallImage=href=>{
   const url=new URL(href)
   url.searchParams.set('w','140')
   url.searchParams.set('h','140')
   url.searchParams.set('cp','1')
   return url.href
 }
 const choices=groups.map(g=>{
   const legend=optionLabel(g.name)||t.option
   return '<fieldset class="pd-field" data-option-field><legend>'+(legend===t.styles?'':e(legend))+' <span class="pd-selected"></span></legend><div class="pd-choices">'+g.values.map(v=>{
     const text=optionLabel(v.name)||t.option+' '+v.id
     return '<button type="button" class="'+(v.image?'pd-style-tile':'pd-option')+'" data-option="'+e(v.id)+'" data-picture="'+e(v.image)+'" title="'+e(text)+'" aria-label="'+e(legend+' '+text)+'" aria-pressed="false">'+(v.image?image(smallImage(v.image),text):e(text))+'</button>'
   }).join('')+'</div></fieldset>'
 }).join('')
 const alternatives=(d.agents||[]).filter(a=>a.name.toLowerCase()!=='lovegobuy');
 const agents=alternatives.length?'<details class="pd-agent"><summary>'+e(t.agents)+'</summary><div class="pd-agent-list">'+alternatives.map(a=>'<a href="'+e(a.url)+'" target="_blank" rel="nofollow noopener noreferrer">'+e(a.name)+'</a>').join('')+'</div></details>':''
 const copy=d.weidian?'<button type="button" class="pd-copy" data-copy-item="'+e(d.weidian)+'" data-item-text="'+e(t.copyItem)+'" data-style-text="'+e(t.copyStyle)+'" data-success="'+e(t.copied)+'" data-manual="'+e(t.copyManually)+'">'+e(t.copyItem)+'</button>':''
 const state=JSON.stringify({gallery:media.gallery,skus:seller.skus,hint:t.skuChoice,photo:matched&&validPhotos.has(matched)?matched:null}).replace(/</g,'\\u003c')
 const fallback=d.weidian?'<a href="'+e(d.weidian)+'" target="_blank" rel="nofollow noopener noreferrer">'+e(t.chooseOptions)+' · Weidian</a>':''
 const hasStyles=Boolean(choices||media.styles?.length)
 const nativeStyles=(media.styles||[]).map((v,i)=>thumb(v.image,v.name?optionLabel(v.name):t.styles,i,v.url,true)).join('')
 const tiles=nativeStyles+choices
 const film=media.gallery.length>1?'<div class="pd-film">'+media.gallery.map((v,i)=>thumb(v,t.gallery,i)).join('')+'</div>':''
 return '<article class="pd" data-product-view><div class="pd-back"><a href="'+link()+'">'+e(t.sheet)+'</a> / <span>'+e(productName)+'</span></div><div class="pd-columns"><figure><figcaption>'+e(t.gallery)+' <small>'+media.gallery.length+'</small></figcaption>'+(first?'<a class="pd-main" href="'+e(first)+'" target="_blank" rel="noopener noreferrer">'+image(first,productName,false)+'<output'+(media.gallery.includes(first)?'':' hidden')+'>'+String(media.gallery.indexOf(first)+1)+' / '+media.gallery.length+'</output></a>':'')+film+'</figure><section class="pd-purchase"><h1>'+e(productName)+'</h1>'+(d.marketplaceId?'<div class="pd-id">'+e(t.productId)+' <b>'+e(d.marketplaceId)+'</b></div>':'')+'<div class="pd-price">'+price(d.price)+' '+currencySelect('product-currency')+'</div>'+(d.buy?'<a class="btn pd-buy" href="'+e(d.buy)+'" target="_blank" rel="nofollow noopener noreferrer">'+e(t.buy)+'</a>':'')+'<div class="pd-actions">'+agents+copy+'</div><div class="pd-status" role="status" aria-live="polite"></div><section class="pd-options"><h2>'+e(t.styles)+(groups.some(g=>g.values.some(v=>v.image))?' <small>· '+groups.find(g=>g.values.some(v=>v.image)).values.filter(v=>v.image).length+'</small>':'')+'</h2><div class="pd-tiles" tabindex="0">'+tiles+'</div>'+(!hasStyles&&fallback?'<p>'+fallback+'</p>':'')+'</section></section></div>'+gallery(t.qc,media.qc,t.noQc)+(details.length?gallery(t.detailPhotos,details,''):'')+'<script type="application/json" class="pd-model">'+state+'</script><script>('+bindProductSource+')()</script></article>'
}

