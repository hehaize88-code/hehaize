const refs={order:['How to order','shopping-guide/how-to-order'],pay:['Two-step payment','shopping-guide/2-step-payment-process'],qc:['QC & warehousing','shopping-guide/qc-and-warehousing'],shipping:['Shipping guide','shopping-guide/shipping-guide'],estimate:['Shipping estimator','freightEstimation'],returns:['Returns & refunds','legal/return-and-refund-policy'],track:['Order tracking','buyer-protection/order-tracking'],delivery:['Delivery & customs','support/delivery-and-customs']}
const trMap=new Map()
async function languageText(l,rows){
 if(l==='en')return rows
 let chunks=[],chunk=[],size=0
 for(let s of rows){
 const n=encodeURIComponent(s).length
 if(chunk.length>=12||n+size>4200){chunks.push(chunk);chunk=[];size=0}
 chunk.push(s);size+=n
 }
 if(chunk.length)chunks.push(chunk)
 async function group(batch){
 const qs=new URLSearchParams({client:'dict-chrome-ex',sl:'en',tl:l==='zh'?'zh-CN':l})
 for(const s of batch)qs.append('q',s)
 const key=qs.toString()
 if(trMap.has(key))return trMap.get(key)
 for(const domain of ['translate.googleapis.com','clients5.google.com']){
 try{
 const r=await fetch('https://'+domain+'/translate_a/t?'+key,{signal:AbortSignal.timeout(3500),cf:{cacheEverything:true,cacheTtlByStatus:{'200-299':604800,'400-599':0}}})
 if(!r.ok)continue
 const data=await r.json(),out=data.map(x=>Array.isArray(x)?x[0]:x)
 if(out.length!==batch.length||out.some(x=>typeof x!=='string'||!x))continue
 if(trMap.size>300)trMap.clear()
 trMap.set(key,out);return out
 }catch{}
 }
 return batch
 }
 return (await Promise.all(chunks.map(group))).flat()
}
function schema(data){return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...data}).replace(/</g,'\\u003c')+'</script>'}
function metaTags(l,title,u){
 if(u.pathname==='/'+l+'/')return schema({'@type':'WebSite',name:'CNShopper '+messages[l][1],url:u.origin+u.pathname,inLanguage:l,potentialAction:{'@type':'SearchAction',target:u.origin+u.pathname+'spreadsheet/?q={search_term_string}','query-input':'required name=search_term_string'}})
 return schema({'@type':'WebPage',name:title,url:u.href,inLanguage:l})}
function qBlock(q,a,ix,l){return '<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p><a href="/'+l+'/articles/'+articles[ix].slug+'/">'+navTitle(l)+' →</a></details>'}
async function readingCards(l,n){
 const chosen=articles.slice(0,n),data=await languageText(l,chosen.flatMap(a=>[a.title,a.body[0].split('. ')[0]+'.']))
 return '<div class="reads">'+chosen.map((a,i)=>'<a href="/'+l+'/articles/'+a.slug+'/"><span>'+String(i+1).padStart(2,'0')+'　↗</span><h3>'+esc(data[i*2])+'</h3><p>'+esc(data[i*2+1])+'</p></a>').join('')+'</div>'
}
async function questions(l,n){
 const sample=faq.slice(0,n),rows=await languageText(l,sample.flatMap(v=>v.slice(0,2)))
 return '<div class="questions">'+sample.map((v,i)=>qBlock(rows[2*i],rows[2*i+1],v[2],l)).join('')+'</div>'+schema({'@type':'FAQPage',mainEntity:sample.map((v,i)=>({'@type':'Question',name:rows[2*i],acceptedAnswer:{'@type':'Answer',text:rows[2*i+1]}}))})
}
async function homeRead(l){
 const [q,c]=await Promise.all([questions(l,5),readingCards(l,3)])
 return '<section class="resources">'+heading(navTitle(l),'/'+l+'/articles/',messages[l][12])+c+heading('FAQ','/'+l+'/faq/',messages[l][12])+q+'</section>'
}
async function reader(l,page,slug){
 let title=page==='articles'?navTitle(l):'FAQ'
 if(!slug)return {title,body:'<section class="library"><h1>CNShopper '+title+'</h1>'+(page==='articles'?await readingCards(l,10):await questions(l,faq.length))+'</section>'}
 const a=articles.find(x=>x.slug===slug)
 if(!a)return null
 const sources=a.refs.split(',').map(k=>refs[k]),[h,...texts]=await languageText(l,[a.title,...a.body.map(s=>s.replace(/^#/,'')),...sources.map(x=>x[0])])
 const address='/'+l+'/articles/'
 let body='<article class="essay"><a href="'+address+'">← '+navTitle(l)+'</a><h1>'+esc(h)+'</h1>'
 body+=a.body.map((s,i)=>s.startsWith('#')?'<h2>'+esc(texts[i])+'</h2>':'<p>'+esc(texts[i])+'</p>').join('')
 body+='<aside><b>CNShopper</b>'+sources.map((v,i)=>'<a rel="noopener" target="_blank" href="https://cnshopper.com/'+v[1]+'">'+esc(texts[i+a.body.length])+' ↗</a>').join('')+'</aside><a href="'+address+'">← '+navTitle(l)+'</a></article>'+schema({'@type':'Article',headline:h,inLanguage:l,datePublished:'2026-12-14',author:{'@type':'Organization',name:'CNShopper Finds'}})
 return {title:h,body}
}
