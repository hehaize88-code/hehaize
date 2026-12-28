(()=>{
const $=s=>document.querySelector(s),post=Number($('.author [data-save]')?.dataset.save??-1)
if(!$('.tools'))return
const labels={"en": ["Sign in", "Register", "Username", "Password", "Sign out", "Views", "Comments", "Post comment", "Delete", "Report", "Published opinions", "More", "Account"], "de": ["Anmelden", "Registrieren", "Benutzername", "Passwort", "Abmelden", "Aufrufe", "Kommentare", "Absenden", "Löschen", "Melden", "Stimmen zum Schuh", "Mehr", "Konto"], "es": ["Entrar", "Registrarse", "Usuario", "Contraseña", "Salir", "Lecturas", "Comentarios", "Publicar", "Eliminar", "Denunciar", "Opiniones publicadas", "Más", "Cuenta"], "fr": ["Connexion", "Inscription", "Pseudo", "Mot de passe", "Déconnexion", "Vues", "Commentaires", "Publier", "Supprimer", "Signaler", "Avis publiés", "Suite", "Compte"], "it": ["Accedi", "Registrati", "Nome utente", "Password", "Esci", "Letture", "Commenti", "Pubblica", "Elimina", "Segnala", "Pareri pubblicati", "Altro", "Account"], "pl": ["Zaloguj", "Rejestracja", "Nazwa użytkownika", "Hasło", "Wyloguj", "Odsłony", "Komentarze", "Opublikuj", "Usuń", "Zgłoś", "Opublikowane opinie", "Więcej", "Konto"], "pt": ["Entrar", "Registar", "Utilizador", "Palavra-passe", "Sair", "Leituras", "Comentários", "Publicar", "Eliminar", "Denunciar", "Opiniões publicadas", "Mais", "Conta"], "ro": ["Intră", "Înregistrare", "Utilizator", "Parolă", "Ieșire", "Vizualizări", "Comentarii", "Publică", "Șterge", "Raportează", "Opinii publicate", "Mai mult", "Cont"], "sv": ["Logga in", "Registrera", "Användarnamn", "Lösenord", "Logga ut", "Visningar", "Kommentarer", "Publicera", "Ta bort", "Rapportera", "Publicerade åsikter", "Mer", "Konto"], "nl": ["Inloggen", "Registreren", "Gebruikersnaam", "Wachtwoord", "Uitloggen", "Weergaven", "Reacties", "Plaatsen", "Verwijderen", "Melden", "Gepubliceerde meningen", "Meer", "Account"], "da": ["Log ind", "Opret konto", "Brugernavn", "Adgangskode", "Log ud", "Visninger", "Kommentarer", "Udgiv", "Slet", "Anmeld", "Udgivne vurderinger", "Mere", "Konto"], "fi": ["Kirjaudu", "Rekisteröidy", "Käyttäjänimi", "Salasana", "Kirjaudu ulos", "Näyttökerrat", "Kommentit", "Julkaise", "Poista", "Ilmoita", "Julkaistut arviot", "Lisää", "Tili"], "el": ["Σύνδεση", "Εγγραφή", "Όνομα χρήστη", "Κωδικός", "Αποσύνδεση", "Προβολές", "Σχόλια", "Δημοσίευση", "Διαγραφή", "Αναφορά", "Δημοσιευμένες κριτικές", "Περισσότερα", "Λογαριασμός"], "cs": ["Přihlásit", "Registrace", "Jméno", "Heslo", "Odhlásit", "Zobrazení", "Komentáře", "Odeslat", "Smazat", "Nahlásit", "Publikované názory", "Více", "Účet"], "hu": ["Belépés", "Regisztráció", "Felhasználónév", "Jelszó", "Kilépés", "Megtekintések", "Hozzászólások", "Küldés", "Törlés", "Jelentés", "Közzétett vélemények", "Több", "Fiók"], "bg": ["Вход", "Регистрация", "Потребител", "Парола", "Изход", "Прегледи", "Коментари", "Публикувай", "Изтрий", "Докладвай", "Публикувани мнения", "Още", "Профил"], "sk": ["Prihlásiť", "Registrácia", "Meno", "Heslo", "Odhlásiť", "Zobrazenia", "Komentáre", "Odoslať", "Odstrániť", "Nahlásiť", "Publikované názory", "Viac", "Účet"], "hr": ["Prijava", "Registracija", "Korisnik", "Lozinka", "Odjava", "Pregledi", "Komentari", "Objavi", "Izbriši", "Prijavi", "Objavljena mišljenja", "Više", "Račun"], "sl": ["Prijava", "Registracija", "Uporabnik", "Geslo", "Odjava", "Ogledi", "Komentarji", "Objavi", "Izbriši", "Prijavi", "Objavljena mnenja", "Več", "Račun"], "lt": ["Prisijungti", "Registruotis", "Vardas", "Slaptažodis", "Atsijungti", "Peržiūros", "Komentarai", "Skelbti", "Trinti", "Pranešti", "Paskelbtos nuomonės", "Daugiau", "Paskyra"], "lv": ["Pieteikties", "Reģistrēties", "Lietotājvārds", "Parole", "Iziet", "Skatījumi", "Komentāri", "Publicēt", "Dzēst", "Ziņot", "Publicētie viedokļi", "Vairāk", "Konts"], "et": ["Logi sisse", "Registreeru", "Kasutajanimi", "Parool", "Logi välja", "Vaatamised", "Kommentaarid", "Avalda", "Kustuta", "Teata", "Avaldatud arvamused", "Veel", "Konto"], "ga": ["Logáil isteach", "Cláraigh", "Ainm úsáideora", "Pasfhocal", "Logáil amach", "Amhairc", "Tráchtanna", "Foilsigh", "Scrios", "Tuairiscigh", "Tuairimí foilsithe", "Tuilleadh", "Cuntas"], "mt": ["Idħol", "Irreġistra", "Isem tal-utent", "Password", "Oħroġ", "Żjarat", "Kummenti", "Ippubblika", "Ħassar", "Irrapporta", "Opinjonijiet ippubblikati", "Aktar", "Kont"]},notes=[[["https://lockhartbootblog.com/2024/03/16/adidas-predator-elite-ft-review/","On the anniversary Predator, the floating tongue let the tester fine-tune pressure across the instep."],["https://www.fourfourtwo.com/reviews/adidas-predator-elite-review-upgraded-both-aesthetically-and-for-performance-the-latest-version-could-be-its-best-ever","The 2024 Elite felt narrow up front to the reviewer. For the Kaká pair, forefoot room is the first thing to compare."]],[["https://www.reddit.com/r/bootroom/comments/1yswu6b/my_honest_review_of_both_speed_boots_vapor_17/","One player switching between the F50 and Vapor 17 barely noticed the weight of the Nike."],["https://www.reddit.com/r/bootroom/comments/1u0th99","Another liked the first half hour in the Vapor 17 but then felt rubbing at the left heel, even with grip socks."]],[["https://www.reddit.com/r/bootroom/comments/1yswu6b/my_honest_review_of_both_speed_boots_vapor_17/","A player with narrow feet found the F50 Elite comfortable on their first try with a laceless boot."],["https://www.reddit.com/r/bootroom/comments/1utruci","Going half a size up still left another F50 wearer with pressure along the outside of both arches."]],[["https://www.nike.com/t/phantom-6-low-elite-erling-haaland-soccer-cleats-XmHqLlVc/reviews","Players reviewing the low Phantom 6 highlighted how the upper catches the ball during short passes."],["https://www.reddit.com/r/bootroom/comments/1s472e6","In a discussion of the two FG cuts, one concern was excess space around the heel."]],[["https://www.reddit.com/r/bootroom/comments/1iat1cn","A player sensitive to stud pressure liked the Predator plate on artificial grass. Their pair was the version without the fold-over tongue."],["https://www.reddit.com/r/bootroom/comments/1iat1cn","Another contributor found the fit a little long. The first player was happy in a usual size 10."]],[["https://www.reddit.com/r/bootroom/comments/1q98z60","In a discussion of laceless boots, the owner liked the clean silhouette and the touch on the ball."],["https://www.reddit.com/r/bootroom/comments/1q98z60","A reply raised a longer-term question for the LY304. Will the collar still hold the foot as securely once it softens?"]],[["https://www.fourfourtwo.com/reviews/nike-phantom-gx-2-elite-review-an-improvement-on-the-best-football-boot-of-2023","The GX 2 tester already liked the original upper and felt Nike had made the follow-up even better."],["https://www.fourfourtwo.com/reviews/nike-phantom-gx-2-elite-review-an-improvement-on-the-best-football-boot-of-2023","The extra flex through the middle of the plate was less welcome. This reviewer prefers a firmer base."]],[["https://soccercleats101.com/2013/07/16/nike-hypervenom-phantom-review/","The original Phantom plate was still hard to bend by hand after several sessions, yet felt less restrictive in play."],["https://soccercleats101.com/2013/07/16/nike-hypervenom-phantom-review/","The reviewer remembered Neymar’s Brazil performances as the moment the unfamiliar design started making sense to fans."]],[["https://www.fourfourtwo.com/reviews/adidas-f50-elite-messi-review-only-the-best-will-do-for-the-goat","The tester of the laced Messi F50 liked the leather-like feel of HybridTouch compared with the standard model."],["https://www.reddit.com/r/bootroom/comments/1yswu6b/my_honest_review_of_both_speed_boots_vapor_17/","For a narrower foot, one wearer found the standard laceless F50 secure. The laced Messi review alone cannot settle that fit question."]],[["https://www.fourfourtwo.com/buying-guide/best-football-boots-for-speed-year-the-latest-ranges-from-nike-adidas-puma-new-balance-and-mizuno","The Vapor 16 stood out to the reviewer on short touches, where the thin forefoot added grip without much bulk."],["https://www.reddit.com/r/bootroom/comments/1uh0y8n/vapor17_vs_vapor16_fit_advice/","A player who favoured the newer Vapor still saw little reason to replace a sound pair of 16s for colour alone."]],[["https://boothype.com/2019/12/13/review-nike-mercurial-vapor-13/","Getting into the Vapor 13 was the awkward part for the tester. The opening had very little give."],["https://boothype.com/2019/12/13/review-nike-mercurial-vapor-13/","Once inside, the reviewer felt the shape better suited slim feet. The Safari graphics are easier to appreciate than that fit is to share."]],[["https://www.nike.com/t/mercurial-vapor-16-elite-firm-ground-low-top-soccer-cleats-aF5hbEJb/reviews","Feedback on the Mbappé Edition singles out how little weight players felt when moving between training drills and games."],["https://www.nike.com/t/mercurial-vapor-16-elite-firm-ground-low-top-soccer-cleats-aF5hbEJb/reviews","The cushioning felt close around the foot from the start, with most reviewers sticking to their normal size."]],[["https://www.nike.com/t/phantom-6-low-elite-erling-haaland-soccer-cleats-XmHqLlVc/reviews","Reviewers of the Phantom 6 Low liked the grip when striking, but also noticed it while carrying the ball."],["https://www.reddit.com/r/bootroom/comments/1s472e6","One player with wide feet liked being able to tuck the laces away on the covered version. Check the cut before comparing that detail."]],[["https://www.reddit.com/r/bootroom/comments/1jkzms1","One laced F50 wearer felt well held through the middle and heel but noticed spare room near narrow ankles."],["https://www.fourfourtwo.com/reviews/adidas-f50-elite-review-does-the-return-of-the-iconic-boot-live-up-to-expectations","The tester saw less upper creasing than on the Crazyfast, although some folds remained near the ankle."]],[["https://www.fourfourtwo.com/buying-guide/best-football-boots-for-speed-year-the-latest-ranges-from-nike-adidas-puma-new-balance-and-mizuno","For close dribbling like Vini’s, the reviewer highlighted how directly the Vapor 16 transmits small touches."],["https://www.nike.com/t/mercurial-vapor-16-elite-firm-ground-low-top-soccer-cleats-aF5hbEJb/reviews","On the related Mbappé Vapor 16, players also praised the cushioning. That comparison concerns the boot family, not the Vini finish."]],[["https://www.reddit.com/r/bootroom/comments/1yslupo/adidas_x_crazyfast_laceless_fg/","A Crazyfast owner who plays out wide liked the thin upper for feeling the ball but noticed the trade-off when opponents stepped on it."],["https://www.reddit.com/r/bootroom/comments/1yslupo/adidas_x_crazyfast_laceless_fg/","Another contributor was looking for older stock because newer boots had not reproduced the same fit."]],[["https://lockhartbootblog.com/2024/03/16/adidas-predator-elite-ft-review/","The reviewer liked how the classic tongue and shiny plate made a modern Predator feel connected to older power boots."],["https://www.fourfourtwo.com/reviews/adidas-predator-elite-review-upgraded-both-aesthetically-and-for-performance-the-latest-version-could-be-its-best-ever","A separate tester flagged the tapered front of the 2024 Elite. The generous-looking tongue gives little indication of toe space."]],[["https://soccercleats101.com/2022/08/23/nike-air-zoom-mercurial-superfly-9-elite-review/","The Superfly 9 tester noticed the extra padding inside the ankle holding the heel in place straight away."],["https://soccercleats101.com/2022/08/23/nike-air-zoom-mercurial-superfly-9-elite-review/","The thin upper still felt supportive to the reviewer, a useful contrast with the stiffer feel they remembered from the Vapor 14."]],[["https://www.reddit.com/r/bootroom/comments/1jkzms1","A player described a sharp rebound off the laced F50, with subtler grip than Nike’s Gripknit."],["https://www.fourfourtwo.com/reviews/adidas-f50-elite-review-does-the-return-of-the-iconic-boot-live-up-to-expectations","The reviewer picked out the rounder studs near the middle of the F50 plate as a change from earlier adidas speed boots."]],[["https://www.fourfourtwo.com/reviews/adidas-f50-elite-messi-review-only-the-best-will-do-for-the-goat","On the Messi F50, the reviewer found little unused space at the toes in a usual UK 9.5. This is a fit comparison only."],["https://www.reddit.com/r/bootroom/comments/1wn8p22/increasing_popularityuse_of_fg_boots_by_pros/","In a discussion about soft-ground studs, players pointed out that a green local pitch can still be hard underneath, unlike a watered professional surface."]]]
const L=i=>(labels[document.documentElement.lang]||labels.en)[i]
function el(parent,tag,text='',cls=''){
 const a=document.createElement(tag)
 a.textContent=text;a.className=cls;parent.append(a);return a
}
function btn(parent,title,fn,cls){
 const b=el(parent,'button',title,cls);b.type='button';b.onclick=fn;return b
}
const modal=el(document.body,'dialog'),member=btn($('.tools'),'',()=>account())
member.id='member';modal.id='reader'
const stats=[]
for(const row of document.querySelectorAll('.row[data-id]'))stats.push([+row.dataset.id,el(row.querySelector('.caption'),'span','','bjstat')])
const section=post>=0?el($('article'),'section'):null
if(section){
 section.id='discussion'
 const link=el($('.author .by'),'a','','bjstat');link.href='#discussion';stats.push([post,link])
}
if($('footer details'))el($('footer details'),'p','Public usernames and comments are stored until deleted. A secure cookie keeps you signed in for 14 days. A temporary browser ID deduplicates reads. We use short-lived hashed request limits to prevent spam.','bjnotice')
let state,entries=[],draft=''
const read=before=>fetch('/community/read?post='+post+(before?'&before='+before:''),{cache:'no-store'}).then(parse)
async function parse(r){
 const data=await r.json()
 if(!r.ok)throw Error(data.error||'Please retry.')
 return data
}
const send=(action,values={})=>fetch('/community/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,post})}).then(parse)
async function run(b,out,fn){
 b.disabled=true;out.textContent=''
 try{await fn()}catch(e){out.textContent=e.message||'Please retry.'}finally{b.disabled=false}
}
function updateStats(){
 for(const [id,target] of stats){
 const rows=state.stats.filter(x=>x.post===id)
 const n=k=>rows.reduce((s,x)=>s+x[k],0)
 target.textContent=L(5)+' '+n('views').toLocaleString()+'   ·   '+L(6)+' '+n('comments')
 }
}
async function refresh(before){
 const data=await read(before);state=data;entries=before?entries.concat(data.messages):data.messages;render()
}
function account(mode=state?.name?'profile':'login'){
 modal.replaceChildren()
 const close=btn(modal,'×',()=>modal.close(),'exit');close.ariaLabel='Close'
 const signup=mode==='register',remove=mode==='close'
 const title=mode==='profile'?state.name:remove?'Delete account':L(+signup)
 el(modal,'h2',title)
 const form=el(modal,'form')
 const error=el(modal,'p');error.role='alert'
 if(mode==='profile'){
 const out=btn(form,L(4),()=>run(out,error,async()=>{await send('logout');modal.close();draft='';await refresh()}),'action')
 btn(form,'Delete account',()=>account('close'))
 return
 }
 function field(title,type,auto,min,max){
 const input=el(el(form,'label',title),'input')
 Object.assign(input,{type,autocomplete:auto,minLength:min,maxLength:max,required:true});return input
 }
 if(signup)el(form,'p','Choose a public name (3–24 letters A–Z, numbers or underscores). Use a unique password of 12–128 characters. No email or password recovery. Save your password.')
 if(remove)el(form,'p','Your profile and all your comments will be deleted permanently. Enter your password to confirm.')
 const name=remove?null:field(L(2),'text','username',3,24)
 if(name)name.pattern='[a-zA-Z0-9_]{3,24}'
 const pass=field(L(3),'password',signup?'new-password':'current-password',12,128)
 const go=el(form,'button',title,'action');go.type='submit'
 btn(form,remove?'Cancel':L(+!signup),()=>account(remove?'profile':signup?'login':'register'))
 form.onsubmit=e=>{
 e.preventDefault();run(go,error,async()=>{
 await send(mode,{name:name?.value,password:pass.value});form.reset();modal.close();draft='';await refresh()
 if(section&&location.hash==='#discussion')$('#discussion textarea')?.focus()
 })
 }
 if(!modal.open)modal.showModal()
 ;(name||pass).focus()
}
function render(){
 if(!state)return
 const name=state.name
 member.classList.toggle('signed',!!name)
 member.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></svg>'
 member.title=member.ariaLabel=name?L(12)+' · '+name:L(0)+' / '+L(1)
 el(member,'span',name?L(12):L(0))
 updateStats()
 if(!section)return
 section.replaceChildren()
 el(section,'h2',L(10))
 el(section,'p','Editorial summaries of public discussions and reviews. Some cover related versions of the boot. These are not verified reviews of the linked pair.')
 for(const [url,summary] of notes[post]){
 const item=el(section,'div',summary,'opinion')
 const source=el(item,'a',new URL(url).hostname.replace(/^www\./,'')+' ↗')
 Object.assign(source,{href:url,target:'_blank',rel:'noopener noreferrer nofollow'})
 }
 el(section,'h2',L(6)+' · '+state.stats.filter(x=>x.post===post).reduce((n,r)=>n+r.comments,0))
 const form=el(section,'form')
 if(!name){
 btn(form,L(0),()=>account(),'action')
 btn(form,L(1),()=>account('register'))
 }else{
 el(form,'strong',name)
 const input=el(form,'textarea')
 Object.assign(input,{rows:3,placeholder:'How did the boot fit? Mention your size, surface and time on the pitch.',value:draft,required:true,minLength:3,maxLength:1000})
 input.ariaLabel=L(6);input.oninput=()=>draft=input.value
 el(form,'p','Public · 3–1000 characters · No links or personal details.')
 const submit=el(form,'button',L(7),'action');submit.type='submit'
 const msg=el(form,'p');msg.role='alert'
 form.onsubmit=e=>{e.preventDefault();run(submit,msg,async()=>{await send('post',{text:input.value});draft='';await refresh()})}
 }
 for(const m of entries){
 const item=el(section,'div','','entry');el(item,'b',m.name)
 el(item,'small',new Date(1000*m.ts).toLocaleString(document.documentElement.lang))
 el(item,'p',m.body).dir='auto'
 if(name){
 const result=el(item,'small')
 const act=btn(item,L(m.mine?8:9),()=>run(act,result,async()=>{
 if(!confirm(act.textContent+'?'))return
 await send(m.mine?'delete':'report',{id:m.id})
 if(m.mine)await refresh()
 else{result.textContent='Reported';act.remove()}
 }))
 }
 }
 if(state.more)btn(section,L(11),()=>refresh(entries.at(-1).id))
}
new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
member.textContent=L(0)
refresh().then(()=>{
 if(!section)return
 if(location.hash==='#discussion')section.scrollIntoView()
 let timer
 function visible(){
 clearTimeout(timer)
 if(document.visibilityState==='visible')timer=setTimeout(async()=>{
 document.removeEventListener('visibilitychange',visible)
 let visitor=crypto.randomUUID().replaceAll('-','')
 try{
 const key='bj.read.'+Math.floor(Date.now()/1800000)
 for(const k of Object.keys(localStorage))if(k.startsWith('bj.read.')&&k!==key)localStorage.removeItem(k)
 visitor=localStorage.getItem(key)||visitor;localStorage.setItem(key,visitor)
 }catch{}
 try{
 const res=await send('view',{visitor})
 if(res.views){state.stats=state.stats.filter(x=>x.post!==post||!x.views);state.stats.push({post,views:res.views,comments:0});updateStats()}
 }catch{}
 },8000)
 }
 document.addEventListener('visibilitychange',visible);visible()
}).catch(()=>{if(section)btn(section,'Reload discussion',()=>refresh())})
})()
