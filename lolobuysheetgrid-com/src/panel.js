const panelCSS = `
#finder{box-sizing:border-box;width:min(665px,calc(100vw - 24px));max-height:88dvh;margin:clamp(12px,8vh,80px) auto auto;padding:12px;border:1px solid #50434a;background:#191613;color:#fff;border-radius:18px;overflow:auto;box-shadow:0 30px 100px #0007}
#finder::backdrop{background:#160d15a8}body:has(#finder[open]){overflow:hidden}
#finder form,#finder .row,#finder .keys{display:flex;align-items:center;gap:8px}#finder form{position:sticky;top:0;z-index:1;background:white;color:#241923;padding:6px 8px;border-radius:12px;border:2px solid #ed651d}#finder input[type=search]{flex:1;min-width:0;background:white;color:#231922;border:0;padding:9px;font:inherit}
#finder button,#finder a{cursor:pointer;font:inherit;color:inherit;border:0;border-radius:9px;text-decoration:none}
#finder form button{background:#f1edf0;color:#231922;padding:9px}#finder .row,#finder .links a,#finder .suggest a{background:#2b242a;padding:12px}#finder .row{margin-top:12px;width:100%;text-align:left;color:white;border-radius:10px}#finder .row small{display:block;color:#d1c2cb;margin-top:3px}#finder .row b{margin-left:auto;background:#463740;border-radius:8px;padding:8px;font-size:.82rem}#finder .row i{font-style:normal;color:#ffac70}
#finder h2{font-size:.92rem;color:white;margin:16px 0 8px}#finder .links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}#finder .links a,#finder .suggest a{font-size:.85rem;font-weight:600}#finder .suggest{display:flex;flex-wrap:wrap;gap:6px}#finder .suggest a{padding:7px 10px}#finder a:hover,#finder button:hover{filter:brightness(1.17)}#finder :focus-visible{outline:2px solid #ffac70;outline-offset:2px}#finder .keys{margin:14px 0 0;border-top:1px solid #483740;padding:8px 0 0;color:#dcced6;font-size:.76rem}
#finder .vis{padding:12px;background:white;color:#20151d;margin-top:10px;border-radius:10px}#finder .vis h1,#finder .vis>p:first-of-type,#finder .vis .drop{display:none}
.find-trigger{font:inherit;border:0;background:transparent;cursor:pointer;color:inherit;padding:6px}.find-trigger svg{display:block}
@media(max-width:530px){#finder{margin:8px auto auto;max-height:92dvh}#finder .links{grid-template-columns:repeat(2,minmax(0,1fr))}#finder .keys{display:none}}
`;
const finderIcon='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>';
function edLink(l){return l==='en'?'Weidian link guide':'Weidian'}
function searchPanel(l,alreadyVisual){
 const t=messages[l],words=visualLabels[l]||visualLabels.en,base='/'+l+'/',sheet=base+'spreadsheet/',labels=t[13].split('|');
 const suggestions=['Jordan 4','Moncler','Stone Island','Chrome Hearts','Corteiz','Ralph Lauren','Nike Tech','Trapstar'];
 const links=entries=>entries.map(([href,label])=>'<a href="'+e(href)+'">'+e(label)+'</a>').join('');
 const shortcuts=[[sheet,t[1]],[base+'articles/warehouse-qc/',editionLabels[l][8]],[base+'articles/weidian-links/',edLink(l)]];
 const section=alreadyVisual?'':'<template id="finder-visual">'+imageSearchPage(l).replace(/<script type="module"[^>]*><\/script>/,'')+'</template>';
 return '<style>'+panelCSS+'</style><dialog id="finder" aria-label="'+e(t[9])+'"><form action="'+sheet+'"><button aria-label="'+e(t[9])+'">'+finderIcon+'</button><input type="search" name="q" autofocus required aria-label="'+e(t[8])+'" placeholder="'+e(t[8])+'"><button type="button" data-photo aria-label="'+e(words[0])+'">📷</button><button type="button" data-dismiss>Esc</button></form><button class="row" data-photo><i aria-hidden="true">▧</i><span><strong>'+e(words[0])+'</strong><small>'+e(words[3])+'</small></span><b>'+e(words[2])+'</b></button><button class="row" data-link><i aria-hidden="true">↗</i>'+e(pasteLabels[l]||t[8])+'</button><input hidden type="file" id="finder-file" accept="image/jpeg,image/png,image/webp,image/gif"><div id="finder-tracking" aria-live="polite"></div><div id="finder-results"></div>'+section+'<h2>'+e(t[15])+'</h2><div class="suggest">'+links(suggestions.map(s=>[sheet+'?q='+encodeURIComponent(s),s]))+'</div><h2>'+e(t[2])+'</h2><div class="links">'+links([1,3,2,4,5,6,7,9].map(i=>[sheet+'?category='+cats[i],({1:'👟',3:'👕',2:'🧥',4:'🧥',5:'👖',6:'🧢',7:'👜',9:'🎧'})[i]+' '+labels[i]]))+'</div><h2>'+e(t[37])+'</h2><div class="links">'+links(shortcuts)+'</div><div class="keys">↑ ↓ · Enter · Esc <span>Ctrl / ⌘ + V</span></div></dialog><script>'+panelClient+'</script>';
}
const pasteLabels={en:'Paste a product link or tracking number',zh:'粘贴商品链接或物流单号',de:'Produktlink oder Sendungsnummer einfügen',fr:'Coller un lien produit ou un numéro de suivi',es:'Pegar enlace o número de seguimiento',it:'Incolla un link o un numero di tracciamento',pt:'Colar link ou código de rastreio',pl:'Wklej link lub numer przesyłki',nl:'Plak een link of trackingnummer',da:'Indsæt produktlink eller sporingsnummer',ja:'商品リンクまたは追跡番号を貼り付け',ko:'상품 링크 또는 운송장 번호 붙여넣기',vi:'Dán liên kết hoặc mã vận đơn',th:'วางลิงก์หรือหมายเลขติดตาม',id:'Tempel tautan atau nomor pelacakan',ro:'Lipește linkul sau numărul de urmărire',cs:'Vložte odkaz nebo sledovací číslo',hu:'Illeszd be a linket vagy a nyomkövetési számot',sk:'Vložte odkaz alebo číslo zásielky',hr:'Zalijepite poveznicu ili broj pošiljke',el:'Επικόλληση συνδέσμου ή αριθμού αποστολής',bg:'Поставете линк или номер за проследяване',fi:'Liitä linkki tai seurantatunnus',sv:'Klistra in länk eller spårningsnummer'};
const panelClient=String.raw`(()=>{
 const d=document.getElementById('finder'), q=d.querySelector('[name=q]'), file=d.querySelector('#finder-file');
 if(!d.showModal)return;
 function open(trigger){
   if(d.open)return;
   const input=trigger.closest('.find')?.querySelector('[name=q]');
   q.value=input?.value||'';d.showModal();q.focus();
 }
 document.addEventListener('click',ev=>{
   const trigger=ev.target.closest('.find,.find-trigger');
   if(trigger){ev.preventDefault();open(trigger);if(ev.target.closest('.camera'))file.click()}
 });
 document.addEventListener('keydown',ev=>{
   if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();open(document.body)}
   if(!d.open&&ev.key==='Enter'&&document.activeElement.closest('.find')){ev.preventDefault();open(document.activeElement);return}
   if(d.open&&ev.key==='Escape'){ev.preventDefault();d.close();return}
   if(!d.open||!['ArrowUp','ArrowDown'].includes(ev.key))return;
   const links=[...d.querySelectorAll('.suggest a,.links a')],idx=links.indexOf(document.activeElement);
   ev.preventDefault();links[(idx<0?(ev.key==='ArrowDown'?0:links.length-1):(idx+(ev.key==='ArrowDown'?1:-1)+links.length)%links.length)].focus();
 });
 d.querySelector('form').addEventListener('submit',ev=>{
   const value=q.value.trim();
   try{
     let u=new URL(value);
     if(u.hostname==='www.lolobuy.com' && u.searchParams.has('url'))u=new URL(u.searchParams.get('url'));
     if(/^(?:www\.)?weidian\.com$/i.test(u.hostname)){
       const id=u.searchParams.get('itemID');if(/^\d+$/.test(id||''))q.value=id;
     }
   }catch{}
   if(/^[A-Z]{2}\d{9}[A-Z]{2}$/i.test(value)||/^1Z[A-Z0-9]{16}$/i.test(value)){
     ev.preventDefault();const a=document.createElement('a');a.href='https://www.17track.net/en/track?nums='+encodeURIComponent(value);a.textContent='17TRACK ↗';a.target='_blank';a.rel='noopener noreferrer';d.querySelector('#finder-tracking').replaceChildren(a);
   }
 });
 q.addEventListener('input',()=>d.querySelector('#finder-tracking').replaceChildren());
 d.querySelector('[data-dismiss]').onclick=()=>d.close();
 d.addEventListener('click',ev=>{if(ev.target===d){const r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)d.close()}});
 d.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>file.click());
 d.querySelector('[data-link]').onclick=async()=>{q.focus();try{const value=await navigator.clipboard.readText();if(value.trim())q.value=value.trim()}catch{}};
 function searchFile(photo,sourceURL){
   if(!photo)return;
   const template=d.querySelector('template'),results=d.querySelector('#finder-results');
   if(template&&!results.firstChild)results.append(template.content.cloneNode(true));
   const input=document.getElementById('visual-file');if(!input)return;
   const transfer=new DataTransfer();transfer.items.add(photo);input.files=transfer.files;input.dataset.sourceUrl=sourceURL||'';
   if(!template)d.close();
   input.dispatchEvent(new Event('change',{bubbles:true}));
   if(template&&!results.dataset.started){results.dataset.started='1';const module=document.createElement('script');module.type='module';module.src='/_visual/search.mjs?v=3';results.append(module)}
   (template?results:input).scrollIntoView({block:'nearest'});
 }
 file.onchange=()=>{searchFile(file.files[0]);file.value=''};
 d.ondragover=ev=>ev.preventDefault();
 d.ondrop=ev=>{ev.preventDefault();searchFile(ev.dataTransfer.files[0],ev.dataTransfer.getData('text/uri-list').split(/\r?\n/)[0])};
 document.addEventListener('paste',ev=>{if(!d.open)return;const item=[...ev.clipboardData.items].find(v=>v.type.startsWith('image/'));if(item){ev.preventDefault();ev.stopImmediatePropagation();searchFile(item.getAsFile(),ev.clipboardData.getData('text/uri-list'))}},true);
})();`;
