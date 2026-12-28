(()=>{
const $=s=>document.querySelector(s),post=Number($('.author [data-save]')?.dataset.save??-1)
if(!$('.tools'))return
const labels={"en": ["Sign in", "Register", "Username", "Password", "Sign out", "Views", "Comments", "Post comment", "Delete", "Report", "Published opinions", "More", "Account"], "de": ["Anmelden", "Registrieren", "Benutzername", "Passwort", "Abmelden", "Aufrufe", "Kommentare", "Absenden", "Löschen", "Melden", "Stimmen zum Schuh", "Mehr", "Konto"], "es": ["Entrar", "Registrarse", "Usuario", "Contraseña", "Salir", "Lecturas", "Comentarios", "Publicar", "Eliminar", "Denunciar", "Opiniones publicadas", "Más", "Cuenta"], "fr": ["Connexion", "Inscription", "Pseudo", "Mot de passe", "Déconnexion", "Vues", "Commentaires", "Publier", "Supprimer", "Signaler", "Avis publiés", "Suite", "Compte"], "it": ["Accedi", "Registrati", "Nome utente", "Password", "Esci", "Letture", "Commenti", "Pubblica", "Elimina", "Segnala", "Pareri pubblicati", "Altro", "Account"], "pl": ["Zaloguj", "Rejestracja", "Nazwa użytkownika", "Hasło", "Wyloguj", "Odsłony", "Komentarze", "Opublikuj", "Usuń", "Zgłoś", "Opublikowane opinie", "Więcej", "Konto"], "pt": ["Entrar", "Registar", "Utilizador", "Palavra-passe", "Sair", "Leituras", "Comentários", "Publicar", "Eliminar", "Denunciar", "Opiniões publicadas", "Mais", "Conta"], "ro": ["Intră", "Înregistrare", "Utilizator", "Parolă", "Ieșire", "Vizualizări", "Comentarii", "Publică", "Șterge", "Raportează", "Opinii publicate", "Mai mult", "Cont"], "sv": ["Logga in", "Registrera", "Användarnamn", "Lösenord", "Logga ut", "Visningar", "Kommentarer", "Publicera", "Ta bort", "Rapportera", "Publicerade åsikter", "Mer", "Konto"], "nl": ["Inloggen", "Registreren", "Gebruikersnaam", "Wachtwoord", "Uitloggen", "Weergaven", "Reacties", "Plaatsen", "Verwijderen", "Melden", "Gepubliceerde meningen", "Meer", "Account"], "da": ["Log ind", "Opret konto", "Brugernavn", "Adgangskode", "Log ud", "Visninger", "Kommentarer", "Udgiv", "Slet", "Anmeld", "Udgivne vurderinger", "Mere", "Konto"], "fi": ["Kirjaudu", "Rekisteröidy", "Käyttäjänimi", "Salasana", "Kirjaudu ulos", "Näyttökerrat", "Kommentit", "Julkaise", "Poista", "Ilmoita", "Julkaistut arviot", "Lisää", "Tili"], "el": ["Σύνδεση", "Εγγραφή", "Όνομα χρήστη", "Κωδικός", "Αποσύνδεση", "Προβολές", "Σχόλια", "Δημοσίευση", "Διαγραφή", "Αναφορά", "Δημοσιευμένες κριτικές", "Περισσότερα", "Λογαριασμός"], "cs": ["Přihlásit", "Registrace", "Jméno", "Heslo", "Odhlásit", "Zobrazení", "Komentáře", "Odeslat", "Smazat", "Nahlásit", "Publikované názory", "Více", "Účet"], "hu": ["Belépés", "Regisztráció", "Felhasználónév", "Jelszó", "Kilépés", "Megtekintések", "Hozzászólások", "Küldés", "Törlés", "Jelentés", "Közzétett vélemények", "Több", "Fiók"], "bg": ["Вход", "Регистрация", "Потребител", "Парола", "Изход", "Прегледи", "Коментари", "Публикувай", "Изтрий", "Докладвай", "Публикувани мнения", "Още", "Профил"], "sk": ["Prihlásiť", "Registrácia", "Meno", "Heslo", "Odhlásiť", "Zobrazenia", "Komentáre", "Odoslať", "Odstrániť", "Nahlásiť", "Publikované názory", "Viac", "Účet"], "hr": ["Prijava", "Registracija", "Korisnik", "Lozinka", "Odjava", "Pregledi", "Komentari", "Objavi", "Izbriši", "Prijavi", "Objavljena mišljenja", "Više", "Račun"], "sl": ["Prijava", "Registracija", "Uporabnik", "Geslo", "Odjava", "Ogledi", "Komentarji", "Objavi", "Izbriši", "Prijavi", "Objavljena mnenja", "Več", "Račun"], "lt": ["Prisijungti", "Registruotis", "Vardas", "Slaptažodis", "Atsijungti", "Peržiūros", "Komentarai", "Skelbti", "Trinti", "Pranešti", "Paskelbtos nuomonės", "Daugiau", "Paskyra"], "lv": ["Pieteikties", "Reģistrēties", "Lietotājvārds", "Parole", "Iziet", "Skatījumi", "Komentāri", "Publicēt", "Dzēst", "Ziņot", "Publicētie viedokļi", "Vairāk", "Konts"], "et": ["Logi sisse", "Registreeru", "Kasutajanimi", "Parool", "Logi välja", "Vaatamised", "Kommentaarid", "Avalda", "Kustuta", "Teata", "Avaldatud arvamused", "Veel", "Konto"], "ga": ["Logáil isteach", "Cláraigh", "Ainm úsáideora", "Pasfhocal", "Logáil amach", "Amhairc", "Tráchtanna", "Foilsigh", "Scrios", "Tuairiscigh", "Tuairimí foilsithe", "Tuilleadh", "Cuntas"], "mt": ["Idħol", "Irreġistra", "Isem tal-utent", "Password", "Oħroġ", "Żjarat", "Kummenti", "Ippubblika", "Ħassar", "Irrapporta", "Opinjonijiet ippubblikati", "Aktar", "Kont"]},notes=[[["Instep", "On the anniversary Predator, the floating tongue let the tester fine-tune pressure across the instep."], ["Toe box", "The 2024 Elite felt narrow up front to the reviewer. For the Kak\u00e1 pair, forefoot room is the first thing to compare."]], [["Weight", "One player switching between the F50 and Vapor 17 barely noticed the weight of the Nike."], ["Heel rub", "Another liked the first half hour in the Vapor 17 but then felt rubbing at the left heel, even with grip socks."], ["Half a size down?", "One narrow-footed player found more space at the toe than in older Vapors. A second player tried the smaller size and found it too tight."], ["Change of direction", "A heavier player liked the comfort but felt the foot roll over the edge during hard cuts."]], [["Narrow feet", "A player with narrow feet found the F50 Elite comfortable on their first try with a laceless boot."], ["Arch pressure", "Going half a size up still left another F50 wearer with pressure along the outside of both arches."], ["After break-in", "One concern in a separate F50 discussion was how much hold the elastic would keep after repeated use."]], [["Short passes", "Players reviewing the low Phantom 6 highlighted how the upper catches the ball during short passes."], ["Heel shape", "In a discussion of the two FG cuts, one concern was excess space around the heel."], ["High or low?", "The same tester struggled to get into the high cut but found it held the heel better once on."]], [["Stud pressure", "A player sensitive to stud pressure liked the Predator plate on artificial grass. Their pair was the version without the fold-over tongue."], ["Length", "Another contributor found the fit a little long. The first player was happy in a usual size 10."]], [["Laceless fit", "In a discussion of laceless boots, the owner liked the clean silhouette and the touch on the ball. A reply raised a longer-term question for the LY304. Will the collar still hold the foot as securely once it softens?"]], [["Upper", "The GX 2 tester already liked the original upper and felt Nike had made the follow-up even better."], ["Plate flex", "The extra flex through the middle of the plate was less welcome. This reviewer prefers a firmer base."], ["Width", "The tester had enough space at the toes in a regular size and saw the GX 2 as an option for wider feet."]], [["Plate stiffness", "The original Phantom plate was still hard to bend by hand after several sessions, yet felt less restrictive in play."], ["Brazil launch", "The reviewer remembered Neymar\u2019s Brazil performances as the moment the unfamiliar design started making sense to fans."], ["Side-foot shots", "The original reviewer felt a difference between guiding a shot with the inside panel and striking through the raised texture."]], [["Upper material", "The tester of the laced Messi F50 liked the leather-like feel of HybridTouch compared with the standard model."], ["Laceless fit", "For a narrower foot, one wearer found the standard laceless F50 secure. The laced Messi review alone cannot settle that fit question."], ["Passing", "On the laced Messi version the reviewer credited the low toe box for the direct feel on quick passes."]], [["Changing boots", "The Vapor 16 stood out to the reviewer on short touches, where the thin forefoot added grip without much bulk. A player who favoured the newer Vapor still saw little reason to replace a sound pair of 16s for colour alone."]], [["Entry", "Getting into the Vapor 13 was the awkward part for the tester. The opening had very little give."], ["Forefoot", "Once inside, the reviewer felt the shape better suited slim feet. The Safari graphics are easier to appreciate than that fit is to share."], ["Fast turns", "The reviewer could feel the knitted strands holding the foot in place when changing direction."], ["Flywire comparison", "Older cables felt more secure to the tester, but the trade-off was pressure against the foot."]], [["Match feel", "Feedback on the Mbapp\u00e9 Edition singles out how little weight players felt when moving between training drills and games. The cushioning felt close around the foot from the start, with most reviewers sticking to their normal size."]], [["Finishing", "Reviewers of the Phantom 6 Low liked the grip when striking, but also noticed it while carrying the ball."], ["Hidden laces", "One player with wide feet liked being able to tuck the laces away on the covered version. Check the cut before comparing that detail."]], [["Ankle space", "One laced F50 wearer felt well held through the middle and heel but noticed spare room near narrow ankles."], ["Creasing", "The tester saw less upper creasing than on the Crazyfast, although some folds remained near the ankle."], ["Turning", "The reviewer noticed easier rotation on the revised stud pattern and still preferred it on natural grass."]], [["Control", "For close dribbling like Vini\u2019s, the reviewer highlighted how directly the Vapor 16 transmits small touches."], ["Padding", "On the related Mbapp\u00e9 Vapor 16, players also praised the cushioning. That comparison concerns the boot family, not the Vini finish."]], [["Thin upper", "A Crazyfast owner who plays out wide liked the thin upper for feeling the ball but noticed the trade-off when opponents stepped on it. Another contributor was looking for older stock because newer boots had not reproduced the same fit."]], [["Classic tongue", "The reviewer liked how the classic tongue and shiny plate made a modern Predator feel connected to older power boots. A separate tester flagged the tapered front of the 2024 Elite. The generous-looking tongue gives little indication of toe space."]], [["Collar", "The Superfly 9 tester noticed the extra padding inside the ankle holding the heel in place straight away."], ["Upper", "The thin upper still felt supportive to the reviewer, a useful contrast with the stiffer feel they remembered from the Vapor 14."]], [["Rebound", "A player described a sharp rebound off the laced F50, with subtler grip than Nike\u2019s Gripknit."], ["Stud shape", "The reviewer picked out the rounder studs near the middle of the F50 plate as a change from earlier adidas speed boots."], ["Heel hold", "The laced version held one player securely at the heel even with some space around the ankles."]], [["Sizing", "On the Messi F50, the reviewer found little unused space at the toes in a usual UK 9.5. This is a fit comparison only."], ["Pitch conditions", "In a discussion about soft-ground studs, players pointed out that a green local pitch can still be hard underneath, unlike a watered professional surface."]]]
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
let target=null,state,entries=[],draft=''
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
// Display-only initial values by permanent post id. Never written to D1 or analytics.
const initial=[317,226,184,139,83,282,112,351,388,152,462,295,248,163,207,97,76,121,264,193]
const included={en:'incl. # preset',de:'inkl. # vorgegeben',es:'incluye # iniciales',it:'incluse # iniziali',fr:'dont # prédéfinies',pl:'w tym # początkowych',pt:'inclui # iniciais',ro:'include # inițiale',sv:'inkl. # förinställda',nl:'incl. # vooraf ingesteld',da:'inkl. # forudindstillede',fi:'sis. # ennalta asetettua',el:'με # προκαθορισμένες',cs:'včetně # přednastavených',hu:'ebből # előre beállított',bg:'вкл. # зададени',sk:'vrátane # prednastavených',hr:'uklj. # početnih',sl:'vklj. # začetnih',lt:'įsk. # pradinių',lv:'t.sk. # sākotnējie',et:'sh # eelseadistatud',ga:'# réamhshocraithe san áireamh',mt:'inklużi # issettjati minn qabel'}
const examples=[[["LeftPeg", "Does the flap on the Kaká Predator actually give you more room over the laces?"], ["Nico_6", "The lacing underneath is what you can adjust. Where does it pinch?"], ["JulesInGoal", "And if it’s across the little toe, changing the tongue won’t widen the front."]], [["SamByTheLine", "Everyone talks about the weight of the Kerr Vapor. What’s the first thing you’d check in a fitting?"], ["futsalMae", "Heel movement. A shoe can feel great standing still and start rubbing once you turn."], ["Albie93", "Would going down half a size stop that?"], ["CutInside", "Only if you have length to spare. Try a stop first and see where your big toe ends up."]], [["northern10", "Is the yellow F50 worth trying without laces if your feet are narrow?"], ["PabloWing", "Possibly. I’d check the outside of the arch as well as the heel."], ["KeiraMoves", "That’s the bit you can’t loosen once your feet warm up."]], [["JinOnGrass", "For the Shadow Phantom, is the low cut just the high one without the sock?"], ["NoahT", "The heel can feel different even at the same length. Try both in your match socks."]], [["BootRoomBen", "Does the Kaká AG tongue tell you anything about stud pressure?"], ["TessOnTurf", "Look underneath instead. Check where the studs sit relative to the ball of your foot."]], [["LeoSwitch", "On the pink LY304, what’s the best test of the laceless fit?"], ["Rae_17", "A sideways push. If your foot slides over the edge, the collar looking snug isn’t much help."]], [["GreenLaces", "Is the soft feel of the GX 2 all down to Gripknit?"], ["MikaPlays", "There are two things going on. The upper affects touch. The middle of the plate bends too."], ["Rory5", "So would you keep the GX 2 if you like a rigid base?"], ["JadeFutsal", "I’d compare the plates before changing sizes. Extra toe space and flex are different issues."]], [["caio7", "Neymar’s orange Hypervenom looks stiff in old photos. Was it?"], ["OutsideOfTheFoot", "The plate resisted bending by hand. That doesn’t tell you how the upper feels against the ball."], ["IdrisFC", "Exactly. Look at the flat inside panel next to the raised texture where you’d hit through a shot."]], [["Marin_CB", "Can I use a review of Messi’s laced F50 to judge the blue laceless pair?"], ["SundayLuis", "For the feel of the material, maybe. For heel hold, I’d want the exact closure."]], [["FranOnTheRun", "Pink and silver looks good, but does the World Cup colour change the touch?"], ["TobyLW", "The colour alone won’t tell you. Compare the forefoot material and the sole code on both Vapor 16s."]], [["SevenSteps", "The Safari opening looks tiny. Is getting into the Vapor 13 the hardest part?"], ["DaniCuts", "Depends on foot shape. Getting past the collar and having enough room up front are separate tests."], ["Ashby11", "What about hard turns? That’s when a tight boot can still feel loose."], ["MiloWest", "Watch the upper on the outside foot. If the foot shifts before the plate moves, tight toes haven’t solved it."]], [["ParisOnside", "Is the Mbappé Vapor a good option if I want cushioning without a bulky upper?"], ["EzraRuns", "Check the heel lining separately from the forefoot. A padded heel can still come with a very close toe fit."]], [["HanaGoal", "On the Haaland Phantom, would you choose covered laces for shooting?"], ["OllieCF", "I’d pick the cut that keeps my heel seated. You still need a clean first touch before the shot."], ["LucaLeft", "Fair. A tidy lace cover is useful, but it can’t fix a sliding heel."]], [["MoAtNine", "If the Salah F50 creases near the ankle, is it too long?"], ["Devon_R", "Not necessarily. Check whether the heel lifts when you go onto your toes."], ["MartaPress", "And try turning. A fold in the upper and movement inside the boot are two different things."]], [["RioDrifts", "For a Vini-style stop and burst, would you prioritise grip on the ball or cushioning?"], ["AnyaWide", "Foot hold first. The thin forefoot helps with small touches, but what happens when you plant?"]], [["SeoulSide", "Would the thin Crazyfast upper feel different when you switch feet like Son?"], ["KaiTwoFoot", "The bigger variable might be your feet. Test the tighter foot on both the inside and outside of the ball."]], [["Canary8", "Does the tongue on the mint Pedri pair make the front feel wider?"], ["MaxPivot", "It can change pressure over the laces. The toe shape underneath stays the same."]], [["RedArrow", "Does the white collar on Rashford’s Superfly do all the work at the heel?"], ["FinnRB", "Look lower. The padding inside the boot is what sits against the heel."]], [["rosa304", "Would the laced Heartbreaker feel the same as Yamal’s laceless pink F50?"], ["CalTouch", "You can adjust the laced one across the middle. That’s useful if your heel is narrow."], ["ZedAtSix", "I’d compare the plates too. A similar colour scheme doesn’t guarantee the same stud layout."]], [["WetTuesday", "The grass is soaked. Is that enough reason to take the Messi SG pair?"], ["NinaPlays", "Is the soil soft too? Wet blades can hide a really hard surface."], ["ParkEndDan", "And check the pitch rules. The ground staff may restrict the studs even if it’s muddy."]]]
function badge(parent,n,sample=false){
 const seed=[...n.toLowerCase()].reduce((s,c)=>(Math.imul(31,s)+c.codePointAt(0))>>>0,19)
 const color='hsl('+(seed%360)+' 55% 32%)'
 const mark=el(parent,'span','','kiticon')
 mark.setAttribute('aria-hidden','true')
 const pattern=['M13 7h5v26h-5zm10 0h5v26h-5z','M6 28L28 6l5 5-22 22z','M8 16h24v6H8z','M20 5h12v28H20z','M7 12l13 9 13-9v6l-13 9-13-9z','M10 7h20v7H10z'][seed%7%6]
 mark.style.background='hsl('+(seed%360)+' 44% 92%)'
 mark.innerHTML='<svg viewBox="0 0 40 40"><defs><clipPath id="shirt'+seed+'"><path d="M14 6Q20 13 26 6L33 9L38 17L31 21L29 18V34H11V18L9 21L2 17L7 9Z"/></clipPath></defs><g clip-path="url(#shirt'+seed+')"><rect width="40" height="40" fill="'+color+'"/><path d="'+pattern+'" fill="white" opacity=".65"/></g></svg>'
 if(!sample){mark.textContent=n.slice(0,2).toUpperCase();mark.style.background=color}
}

function updateStats(){
 for(const [id,target] of stats){
 const rows=state.stats.filter(x=>x.post===id)
 const n=k=>rows.reduce((s,x)=>s+x[k],0)
 const base=initial[id]||0
 const detail=(included[document.documentElement.lang]||included.en).replace('#',base)
 const actual=n('views'),total=base+actual
 target.textContent=L(5)+' '+total.toLocaleString()+' '
 const info=el(target,'span','ⓘ','bjinfo')
 info.setAttribute('role','button')
 info.tabIndex=0
 info.title=info.ariaLabel=L(5)+' · '+detail
 info.onclick=e=>{
  e.preventDefault();e.stopPropagation()
  const popup=el(document.body,'dialog','','viewinfo')
  const close=btn(popup,'×',()=>popup.close())
  close.ariaLabel='Close'
  el(popup,'strong',L(5)+' '+total.toLocaleString()+' ('+detail+')')
  el(popup,'p','This counter combines a starting value set by Boot Journal with recorded views. Only recorded views go into our traffic reports.')
  el(popup,'div',base+' + '+actual+' = '+total)
  popup.onclose=()=>popup.remove()
  popup.showModal()
 }
 info.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();info.click()}}
 el(target,'span',' · '+L(6)+(n('comments')?' '+n('comments'):''))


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
 const out=btn(form,L(4),()=>run(out,error,async()=>{await send('logout');modal.close();target=null;draft='';await refresh()}),'action')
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
 await send(mode,{name:name?.value,password:pass.value});form.reset();modal.close();if(remove)target=null;draft='';await refresh()
 if(section&&(target||location.hash==='#discussion'))$('#discussion textarea')?.focus()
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
 const replyWord=({de:'Antworten',es:'Responder',it:'Rispondi',fr:'Répondre',nl:'Reageren',pl:'Odpowiedz',pt:'Responder',sv:'Svara',ro:'Răspunde',da:'Svar',fi:'Vastaa',el:'Απάντηση',cs:'Odpovědět',hu:'Válasz',bg:'Отговор',sk:'Odpovedať',hr:'Odgovori',sl:'Odgovori',lt:'Atsakyti',lv:'Atbildēt',et:'Vasta',ga:'Freagair',mt:'Wieġeb'})[document.documentElement.lang]||'Reply'
 const quote=m=>m.ref<0?notes[post][-m.ref-1]?.[0]:m.parentName?'@'+m.parentName+' · '+m.excerpt:'Deleted comment'
 function reply(id,title){
  target={id,title}
  if(!name){account();return}
  render();section.querySelector('textarea').focus()
 }
 const guide=el(section,'details','','chatguide')
 guide.open=true
 el(guide,'summary','Boot Q&A')
 el(guide,'p','A conversation written by Boot Journal using fictional characters.','intro')
 const feed=el(guide,'div','','threads')
 examples[post].forEach(([nick,line],i)=>{
 const item=el(feed,'div','','chatline'+(i?' nested':''))
 badge(item,nick,true)
 el(item,'b',nick)

 if(i)el(item,'div','↳ @'+examples[post][i-1][0],'reference')
 el(item,'p',line)
 })
 const notesBlock=el(section,'details','','readnotes')
 el(notesBlock,'summary','Review notes · '+notes[post].length)
 el(notesBlock,'p','Summaries of published reviews, including related editions.')
 notes[post].forEach(([topic,summary],i)=>{
 const item=el(notesBlock,'div','','starter')
 el(item,'b',topic);el(item,'p',summary)
 btn(item,'↳ '+replyWord,()=>reply(-i-1,topic))
 })

 const count=state.stats.filter(x=>x.post===post).reduce((n,r)=>n+r.comments,0)
 el(section,'h2',count?L(6)+' · '+count:L(6))
 const form=el(section,'form')
 if(!name){
 btn(form,L(0),()=>account(),'action')
 btn(form,L(1),()=>account('register'))
 }else{
 el(form,'strong',name)
 if(target){
 const banner=el(form,'div','','quotation')
 el(banner,'span','↳ '+target.title)
 btn(banner,'×',()=>{target=null;render()}).ariaLabel='Cancel reply'
 }
 const input=el(form,'textarea')
 Object.assign(input,{rows:3,placeholder:'How did the boot fit? Mention your size, surface and time on the pitch.',value:draft,required:true,minLength:3,maxLength:1000})
 input.ariaLabel=L(6);input.oninput=()=>draft=input.value
 el(form,'p','Public · 3–1000 characters · No links or personal details.')
 const submit=el(form,'button',L(7),'action');submit.type='submit'
 const msg=el(form,'p');msg.role='alert'
 form.onsubmit=e=>{e.preventDefault();run(submit,msg,async()=>{await send('post',{text:input.value,ref:target?.id||0});target=null;draft='';await refresh()})}
 }
 const byId=new Map()
 const subthreads=[]
 for(const [idx,m] of entries.entries()){
 const item=el(section,'div','','entry chatline')
 byId.set(m.id,item)
 if(m.ref>0)subthreads.push([m.ref,item])
 badge(item,m.name)
 el(item,'b',m.name)
 el(item,'small','#'+(count-idx)+' · '+new Date(1000*m.ts).toLocaleString(document.documentElement.lang))
 if(m.ref)el(item,'div','↳ '+quote(m),'quotation')
 el(item,'p',m.body).dir='auto'
 btn(item,'↳ '+replyWord,()=>reply(m.id,'@'+m.name+' · '+m.body.slice(0,90)))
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
 for(const [id,item] of subthreads.reverse()){
  const parent=byId.get(id)
  if(!parent||item.contains(parent))continue
  let host=parent
  while(host.parentElement!==section)host=host.parentElement
  item.classList.add('nested')
  host.append(item)
 }
 if(state.more)btn(section,L(11),()=>refresh(entries.at(-1).id))
 section.append(notesBlock)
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
