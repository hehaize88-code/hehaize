const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
function read(k){try{return localStorage.getItem('journal:'+k)}catch{}}
function write(k,v){try{localStorage.setItem('journal:'+k,v)}catch{}}
const saved=new Set(JSON.parse(read('topics')||'[]')),lang=$('#lang'),params=new URLSearchParams(location.search)
const rows=all('#rows .row'),input=$('input[type=search]'),sort=$('#sort'),filters=all('[data-filter]')
const originals=all('[data-t]').map(e=>[e,e.textContent]), labels=all('[aria-label]').map(e=>[e,e.getAttribute('aria-label')])
const dictionary={},t=k=>dictionary[k]||k
let board=filters[Number(params.get('board'))]?.dataset.filter||'0',only=params.get('saved')==='1'
function render(){
 $('#saved small').textContent=saved.size
 for(const b of all('[data-save]')){
  const on=saved.has(b.dataset.save)
  b.setAttribute('aria-pressed',on)
  b.setAttribute('aria-label',t(on?'Remove bookmark':'Save topic'))
 }
 if(!input)return
 filters.forEach(b=>b.setAttribute('aria-pressed',board===b.dataset.filter))
 $('#topicTitle').textContent=t(only?'Saved':'Topics')
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-/]/g,' ')
 const q=norm(input.value.trim()).split(/\s+/)
 const list=rows.slice(),title=r=>r.querySelector('a').textContent,time=r=>Number(r.querySelector('.by').textContent.match(/(\d+) min/)[1])
 if(sort.value==='abc')list.sort((a,b)=>title(a).localeCompare(title(b)))
 if(sort.value==='short')list.sort((a,b)=>time(a)-time(b))
 let n=0
 for(const r of list){
  const hay=norm(title(r)+' '+r.querySelector('a').pathname+' '+r.querySelector('.meta').textContent)
  r.hidden=(only&&!saved.has(r.dataset.id))||(board!=='0'&&board!==r.dataset.board)||!q.every(k=>hay.includes(k))
  if(!r.hidden)n++
  $('#rows').append(r)
 }
 $('#count').textContent=n
 $('#empty').hidden=n>0
 $('#empty p').textContent=t(only&&!saved.size?'Save a topic with the bookmark icon to read it later.':'Try another player, boot or surface.')
}
for(const b of all('[data-save]'))b.onclick=()=>{
 const id=b.dataset.save
 if(saved.has(id))saved.delete(id)
 else saved.add(id)
 write('topics',JSON.stringify([...saved]))
 render()
}
if(input){
 input.id='search'
 input.oninput=sort.onchange=render
 filters.forEach(b=>b.onclick=()=>{
  board=b.dataset.filter
  if(board==='0')params.delete('board')
  else params.set('board',board)
  history.replaceState(null,'','/'+(params.size?'?'+params:''))
  render()
 })
 if(location.hash==='#search')input.focus()
}
if($('#copy'))$('#copy').onclick=async()=>{
 const url=location.origin+location.pathname
 try{await navigator.clipboard.writeText(url)}catch{return prompt(t('Copy link'),url)}
 const btn=$('#copy'),old=btn.innerHTML
 btn.disabled=true
 btn.textContent='✓ '+t('Link copied')
 setTimeout(()=>{btn.innerHTML=old;btn.disabled=false},1700)
}
async function translate(code){
 lang.value=code
 if(!lang.value)code=lang.value='en'
 lang.disabled=true
 try{
  const d=code==='en'?{}:await (await fetch('/lang/'+code+'.json')).json()
  for(const k of Object.keys(dictionary))delete dictionary[k]
  Object.assign(dictionary,d)
  document.documentElement.lang=code
  $('#code').textContent=code.toUpperCase()
  write('language',code)
  originals.forEach(([e,k])=>e.textContent=t(k))
  labels.forEach(([e,k])=>e.setAttribute('aria-label',t(k)))
  if(input)input.placeholder=t('Search by model, player or pitch')
  document.title=$('h1').textContent+' | Boot Journal'
 }catch{lang.value=document.documentElement.lang}
 finally{lang.disabled=false;render()}
}
lang.onchange=()=>translate(lang.value)
render()
translate(read('language')||'en')
