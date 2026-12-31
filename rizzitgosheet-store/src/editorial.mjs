import library from './i18n/data.json'
import headings from './i18n/headings.json'
export const keys=['spreadsheet-search','image-search','weidian-sku-links','currency-converter','size-chart','warehouse-qc','shipping-calculator','parcel-consolidation','tracking','returns']
const refs=['https://rizzitgo.com/how-it-work/','https://docs.rizzitgo.com/guide/en','https://rizzitgo.com/freight-calculator/','https://track.rizzitgo.com/','https://rizzitgo.com/agreement/','https://www.exchangerate-api.com/docs/free']
const refList=[[0,1],[1,0],[1,0],[5,2],[0],[0,4],[2,0],[2,0],[3,0],[0,4]]
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const schema=obj=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...obj}).replaceAll('<','\\u003c')+'</script>'
export const ui=l=>library[l][0]
const getFAQ=l=>Array.from({length:(ui(l).length-13)/2},(_,i)=>[ui(l)[13+2*i],ui(l)[14+2*i]])
const question=([q,a])=>'<details><summary>'+e(q)+'</summary><p>'+e(a)+'</p></details>'
const card=(l,i)=>'<a class="story" href="/'+l+'/articles/'+keys[i]+'/"><small>'+String(i+1).padStart(2,'0')+' ↗</small><h3>'+e(library[l][i+1][0])+'</h3><p>'+e(library[l][i+1][1])+'</p></a>'
export function editorialNav(l){return '<a href="/'+l+'/faq/">FAQ</a><a href="/'+l+'/articles/">'+e(ui(l)[1])+'</a>'}
export function foot(l){
 const row=(title,p)=>'<div class="bar"><h2>'+e(title)+'</h2><a href="/'+l+'/'+p+'/">'+e(ui(l)[3])+' →</a></div>'
 return '<section class="below">'+row(ui(l)[8],'articles')+'<div class="stories">'+library[l].slice(1).map((_,i)=>i).reverse().slice(0,3).map(i=>card(l,i)).join('')+'</div>'+row(ui(l)[0],'faq')+getFAQ(l).slice(0,5).map(question).join('')+'</section>'
}
export async function renderEditorial(parts,l){
 const w=ui(l),faq=getFAQ(l),box=(title,content)=>({title,body:'<section class="ed"><h1>'+e(title)+'</h1>'+content+'</section>'})
 const sources=indices=>'<aside class="ed-sources"><b>'+e(w[2])+'</b>'+indices.map(i=>'<a href="'+refs[i]+'" target="_blank" rel="noopener">'+new URL(refs[i]).hostname+new URL(refs[i]).pathname+' ↗</a>').join('')+'</aside>'
 if(parts[1]==='faq')return box('RizzitGO · '+w[0],faq.map(question).join('')+sources([0,1,2,3,4,5])+schema({'@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}))
 if(!parts[2])return box('RizzitGO · '+w[1],'<div class="stories">'+library[l].slice(1).map((_,i)=>card(l,i)).join('')+'</div>')
 let i=keys.indexOf(parts[2]);if(i<0||!library[l][i+1])return
 const a=library[l][i+1]

 const picks=[[3,4,5],[7,8,9],[11,12,13],[16,17,18],[15,14],[10,24],[18,19],[20,21],[22,23],[25,26]][i]
 const more='<h2>'+e(w[0])+'</h2>'+picks.map(k=>question(faq[k])).join('')
 return box(a[0],'<article lang="'+l+'"><p class="lead">'+e(a[1])+'</p>'+headings[i].map((h,j)=>'<details '+(j?'':'open')+'><summary>'+e(a[h])+'</summary>'+a.slice(h+1,headings[i][j+1]).map(x=>'<p>'+e(x)+'</p>').join('')+'</details>').join('')+'</article>'+more+sources(refList[i])+'<p><a href="/'+l+'/articles/">← '+e(w[1])+'</a></p>'+schema({'@type':'Article',headline:a[0],description:a[1],inLanguage:l,articleBody:a.slice(2).join(' ')}))
}
export function marks(l){
 return '<script>('+function(txt){
 const narrow=matchMedia('(max-width:740px)')
 const panels=document.querySelectorAll('.ed details,.below details')
 function groupPanels(){
   for(const panel of panels){
     if(narrow.matches)panel.setAttribute('name','mobile-reading')
     else panel.removeAttribute('name')
   }
 }
 groupPanels()
 narrow.addEventListener('change',groupPanels)
 let cache={}
 try{cache=JSON.parse(localStorage.getItem('rg-hearts')||'{}')}catch{}
 const header=document.querySelector('header .controls'),flag=document.createElement('button')
 flag.className='fav';flag.title=txt[1];flag.textContent='♡';header.prepend(flag)
 const dialog=document.createElement('dialog');dialog.className='saved';document.body.append(dialog)
 flag.onclick=()=>{
 dialog.innerHTML='<button class="close">×</button><h2></h2>';dialog.querySelector('h2').textContent=txt[1]
 dialog.querySelector('button').onclick=()=>dialog.close()
 let count=0
 for(const [url,x] of Object.entries(cache)){
 if(!/^\/[a-z-]+\/\d+\.html$/.test(url)||(x.pic&&!x.pic.startsWith('https://cnbuycha.com/')))continue
 const link=document.createElement('a'),im=new Image()
 link.href='/'+document.documentElement.lang+'/item'+url;if(x.pic){im.src=x.pic;link.append(im)}link.append(document.createTextNode(x.name));dialog.append(link);count++
 }
 if(!count)dialog.append(document.createTextNode(txt[2]))
 dialog.showModal()
 }
 for(let a of document.querySelectorAll('.card')){
 const k=a.pathname.split('/item')[1],f=a.querySelector('.frame');if(!k||!f)continue
 let b=document.createElement('button');b.className='heart';b.type='button'
 function paint(){b.textContent=cache[k]?'♥':'♡';b.title=cache[k]?txt[1]:txt[0];b.setAttribute('aria-pressed',String(!!cache[k]))}
 b.onclick=ev=>{ev.preventDefault();ev.stopPropagation();if(cache[k])delete cache[k];else cache[k]={pic:f.querySelector('img')?.src||'',name:a.querySelector('.name').textContent};try{localStorage.setItem('rg-hearts',JSON.stringify(cache))}catch{}paint()}
 paint();f.append(b)
 }
 if(location.hash.startsWith('#/'))location.replace('/'+document.documentElement.lang+'/item'+location.hash.slice(1))
 }.toString()+')('+JSON.stringify(ui(l).slice(9,12)).replaceAll('<','\\u003c')+')</script>'
}