const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
function read(k){try{return localStorage.getItem('journal:'+k)}catch{}}
function write(k,v){try{localStorage.setItem('journal:'+k,v)}catch{}}
const saved=new Set(JSON.parse(read('topics')||'[]')),lang=$('#lang'),params=new URLSearchParams(location.search)
const rows=all('#rows .row'),input=$('input[type=search]'),sort=$('#sort'),filters=all('[data-filter]')
const originals=all('[data-t]').map(e=>[e,e.textContent]), labels=all('[aria-label]').map(e=>[e,e.getAttribute('aria-label')])
const dictionary={},t=k=>dictionary[k]||k
let board=filters[Number(params.get('board'))]?.dataset.filter||'0',only=params.get('saved')==='1'
const qa=params.get('view')==='topics'
function render(){
 $('#saved small').textContent=saved.size
 for(const b of all('[data-save]')){
  const on=saved.has(b.dataset.save)
  b.setAttribute('aria-pressed',on)
  b.setAttribute('aria-label',t(on?'Remove bookmark':'Save topic'))
 }
 if(!input)return
 filters.forEach(b=>b.setAttribute('aria-pressed',!only&&!qa&&board===b.dataset.filter))
 $('#ask').classList.toggle('active',qa)
 $('#saved').classList.toggle('active',only)
 $('#topicTitle').textContent=only?t('Saved'):qa?t('Topics'):filters[board].textContent
 $('#rows').hidden=qa
 $('#questions').hidden=!qa
 sort.hidden=qa
 $('h1').textContent=only?t('Reading list'):qa?t('Topics'):board==='0'?t('Football boot forum'):filters[board].textContent
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-/]/g,' ')
 const q=norm(input.value.trim()).split(/\s+/)
 const list=rows.slice(),title=r=>r.querySelector('h2').textContent,time=r=>Number(r.querySelector('.by').textContent.match(/(\d+) min/)[1])
 if(sort.value==='abc')list.sort((a,b)=>title(a).localeCompare(title(b)))
 if(sort.value==='short')list.sort((a,b)=>time(a)-time(b))
 let n=0
 for(const r of list){
  const hay=norm(r.dataset.key+' '+title(r)+' '+r.querySelector('a').pathname+' '+r.querySelector('.meta').textContent)
  r.hidden=(only&&!saved.has(r.dataset.id))||(board!=='0'&&board!==r.dataset.board)||!q.every(k=>hay.includes(k))
  r.classList.toggle('lead',!n&&!r.hidden&&!only&&board==='0'&&!input.value&&sort.value==='pinned')
  if(!r.hidden)n++
  $('#rows').append(r)
 }
 if(qa){
  n=0
  for(const item of all('#questions details')){
   item.hidden=!q.every(k=>norm(item.textContent).includes(k))
   if(!item.hidden)n++
  }
 }
 $('#count').textContent=(input.value||qa||only||board!=='0')?(qa?t('Topics'):t('All topics'))+' / '+n:''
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
  if(qa||only){location.assign('/?board='+b.dataset.filter);return}
  board=b.dataset.filter
  if(board==='0')params.delete('board')
  else params.set('board',board)
  history.replaceState(null,'','/'+(params.size?'?'+params:''))
  render()
 })
 $('#find').onclick=e=>{e.preventDefault();input.focus();input.scrollIntoView({block:'center'})}
 if(location.hash==='#search')input.focus()
}
const words={en:['Shop now','Close'],de:['Jetzt kaufen','Schließen'],es:['Comprar ahora','Cerrar'],fr:['Acheter','Fermer'],it:['Acquista ora','Chiudi'],pl:['Kup teraz','Zamknij'],pt:['Comprar agora','Fechar'],ro:['Cumpără acum','Închide'],sv:['Handla nu','Stäng'],da:['Køb nu','Luk'],fi:['Osta nyt','Sulje'],nl:['Shop nu','Sluiten'],el:['Αγορά τώρα','Κλείσιμο'],cs:['Koupit nyní','Zavřít'],hu:['Vásárlás','Bezárás'],bg:['Купи сега','Затвори'],sk:['Kúpiť teraz','Zavrieť'],hr:['Kupi odmah','Zatvori'],sl:['Kupi zdaj','Zapri'],lt:['Pirkti dabar','Uždaryti'],lv:['Pirkt tagad','Aizvērt'],et:['Osta kohe','Sulge'],ga:['Ceannaigh anois','Dún'],mt:['Ixtri issa','Agħlaq']}
const strip=$('.retailer')
if(strip)strip.querySelector('button').onclick=()=>strip.remove()
async function translate(code){
 lang.value=code
 if(!lang.value)code=lang.value='en'
 lang.disabled=true
 try{
  const d=code==='en'?{}:Object.assign({},...await Promise.all(['editions','stars'].map(async dir=>(await fetch('/'+dir+'/'+code+'.json')).json())))
  for(const k of Object.keys(dictionary))delete dictionary[k]
  Object.assign(dictionary,d)
  const names={en:['Articles','Q&A'],de:['Artikel','Fragen'],es:['Artículos','Preguntas'],fr:['Articles','Questions'],it:['Articoli','Domande'],pl:['Artykuły','Pytania'],pt:['Artigos','Perguntas'],ro:['Articole','Întrebări'],sv:['Artiklar','Frågor'],da:['Artikler','Spørgsmål'],fi:['Artikkelit','Kysymykset'],nl:['Artikelen','Vragen'],el:['Άρθρα','Ερωτήσεις'],cs:['Články','Otázky'],hu:['Cikkek','Kérdések'],bg:['Статии','Въпроси'],sk:['Články','Otázky'],hr:['Članci','Pitanja'],sl:['Članki','Vprašanja'],lt:['Straipsniai','Klausimai'],lv:['Raksti','Jautājumi'],et:['Artiklid','Küsimused'],ga:['Ailt','Ceisteanna'],mt:['Artikli','Mistoqsijiet']}
  const [articles,questions]=names[code]||names.en
  dictionary['All topics']=articles
  dictionary.Topics=questions
  dictionary['Read topic']=code==='en'?'Read the article':t('Read topic')
  document.documentElement.lang=code
  $('#code').textContent=code.toUpperCase()
  write('language',code)
  originals.forEach(([e,k])=>e.textContent=t(k))
  labels.forEach(([e,k])=>e.setAttribute('aria-label',t(k)))
  if(strip)strip.querySelector('a span').textContent=(words[code]||words.en)[0]
  if(input)input.placeholder=t('Search by model, player or pitch')
  document.title=$('h1').textContent+' | Boot Journal'
 }catch{lang.value=document.documentElement.lang}
 finally{lang.disabled=false;render()}
}
lang.onchange=()=>translate(lang.value)
render()
translate(read('language')||'en')
