'use client'
import {useState,useEffect} from 'react'
import {Eye,Search,Bookmark,Globe2,ChevronDown,ChevronLeft,ChevronRight,MessageSquare,Menu,X,Copy,Check,Clock3} from 'lucide-react'
import {Avatar,Roundtable,readings,sampleCount} from './roundtable'
import extra from './extra.json'
import notices from './notice.json'
import data from './data.json'
import langs from './langs.json'
import en from './en.json'
type Item=typeof data[number]
type Post={id:number,body:string,author:string,parent:number,stamp:number}
const topics=en.slice(8,12)
const Logo=({home})=><a className="logo" href={home}><img src="/favicon.svg" alt=""/>BLKOUT<i>11</i></a>
export default function Journal({slug='',locale='en',dict,more}){
const home=locale==='en'?'/':'/'+locale+'/',path=(a:Item)=>home+'review/'+a.slug
const [pw,setPw]=useState(''),[registering,setReg]=useState(false)
const cn=locale==='zh'
const [mode,M]=useState('home'),[query,Q]=useState(''),[menu,N]=useState(false),[search,S]=useState(false),[filter,F]=useState(0),[lang,L]=useState(locale),[u,U]=useState(dict.ui),[saved,B]=useState<number[]>([]),[photo,P]=useState(0),[ad,A]=useState(true),[posts,T]=useState<Post[]>([]),[stats,D]=useState<any>({}),[reply,R]=useState<Post>(),[name,H]=useState(''),[msg,W]=useState(''),[error,E]=useState(''),[copy,C]=useState(false),[body,G]=useState<string[]>(dict.articles[data.find(x=>x.slug===slug)?.i]||[]),[original,O]=useState(false),[busy,Y]=useState(false)
let item=data.find(x=>x.slug===slug)
const [profile,J]=useState({signed:false,handle:''}),[modal,Z]=useState(false),[issue,I]=useState(''),[info,V]=useState(more)
const l=info.ui,note=info.notes[String(item?.i) as keyof typeof info.notes]
const img=(a:Item)=>'/'+a.i+(a.topic===topics[3]?'match.jpg':'-0.jpg')
const request=(input:object)=>fetch('/api/forum',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)})
async function refresh(){
 try{
 const xs:any=await (await fetch('/api/forum'+(slug?'?slug='+slug:''))).json()
 const result:any=Object.fromEntries(xs.stats.map((x:any)=>[x.slug,x]))
 for(const v of xs.views)result[v.slug]={...result[v.slug],views:v.views}
 D(result);T(xs.posts);J(xs)
 }catch{E('Unable to load comments')}
}
async function register(ev:React.FormEvent){ev.preventDefault();I('')
 try{const r=await request({action:registering?'register':'login',name:name.trim(),password:pw});if(!r.ok)return I(r.status===409?l[11]:r.status===429?'Please try later':(cn?'用户名或密码不正确':'Check username and password'));setPw('');await refresh();Z(false)}catch{I(u[38])}}
const login=()=>{I('');Z(true)}
const total=(a:Item)=>(stats[a.slug]?.total||0)+sampleCount(a.i)
const views=(a:Item)=><span className="reads" title={l[6]}><Eye aria-hidden size={16}/><span className="sr">{l[6]} </span>{((stats[a.slug]?.views||0)+readings[a.i]).toLocaleString(lang)}</span>
useEffect(()=>{const p=new URLSearchParams(location.search);M(p.get('view')||'home');B(JSON.parse(localStorage.studline||'[]'));refresh().then(async()=>{
 if(!slug||sessionStorage['read:'+slug])return
 sessionStorage['read:'+slug]='1'
 try{const response=await request({action:'view',slug});if(!response.ok)throw Error();const r:any=await response.json();D((d:any)=>({...d,[slug]:{...d[slug],views:r.views}}))}catch{sessionStorage.removeItem('read:'+slug)}
});if(location.hash==='#discussion')setTimeout(()=>document.getElementById('discussion')?.scrollIntoView(),300)},[])
const translated=(a:Item,k=0)=>u[42+3*data.indexOf(a)+k]
function bookmark(a:Item){const y=saved.includes(a.i)?saved.filter(id=>id!==a.i):saved.concat(a.i);B(y);localStorage.studline=JSON.stringify(y)}
function mark(a:Item){return <button className={'mark '+(saved.includes(a.i)?'on':'')} aria-label={u[saved.includes(a.i)?26:25]} onClick={()=>bookmark(a)}><Bookmark size={19} fill={saved.includes(a.i)?'currentColor':'none'}/></button>}
const nav=['home','reviews','forum','saved']
const label=(a:Item)=>u[8+topics.indexOf(a.topic)]
const meta=(a:Item)=><div className="meta"><b>{label(a)}</b><span>·</span><Clock3 size={14}/>{Math.ceil(a.body.join(' ').split(' ').length/200)} min · {views(a)}</div>
const card=(a:Item)=><article key={a.i}><div className={'art art'+a.i}><a href={path(a)}><img className={a.topic===topics[3]?'onpitch':''} src={img(a)} alt={a.title}/></a>{mark(a)}</div>{meta(a)}<h3><a href={path(a)}>{translated(a)}</a></h3><p>{translated(a,1)}</p><a className="count" href={path(a)+'#discussion'}><MessageSquare size={15}/>{total(a)||u[30]}</a></article>
const head=data[0],showHero=!item&&mode==='home'&&!search
const matches=data.filter(a=>(search||mode!=='saved'||saved.includes(a.i))&&(!filter||topics[filter]===a.topic)&&[a.name,a.title,a.desc,a.topic,a.slug,translated(a),translated(a,1),a.body.join(' ')].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
const forum=mode==='forum'&&!search
const a=item
async function send(ev:React.FormEvent){ev.preventDefault();if(!profile.handle)return login();if(busy)return;Y(true);E('');try{const r=await fetch('/api/forum',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({body:msg,slug,parent:reply?.id})});if(!r.ok){E(r.status===429?'Please wait a moment.':'Use plain text without links.');return}W('');R(undefined);await refresh()}catch{E(u[38])}finally{Y(false)}}
function post(p:Post,depth=0):React.ReactNode{return <div key={p.id} className="post" style={{marginLeft:depth&&depth<4?20:0}}><div><Avatar name={p.author}/><b>{p.author}</b> <small>{new Date(p.stamp).toLocaleDateString(lang)}</small></div><p>{p.body}</p><button onClick={()=>{R(p);if(!profile.handle)return login();document.getElementById('message')?.focus()}}>{u[13]}</button>{posts.filter(x=>x.parent===p.id).reverse().map(x=>post(x,depth+1))}</div>}
return <><header id="top"><div className="wrap bar"><Logo home={home}/><nav className={menu?'open':''}>{nav.map((v,i)=><a key={v} className={(a?'reviews':mode)===v?'active':''} href={i?home+'?view='+v:home}>{u[i]}</a>)}</nav><div className="tools"><button aria-label={u[4]} onClick={()=>{S(!search);Q('');F(0);N(false)}}>{search?<X/>:<Search/>}</button><a href={home+'?view=saved'} aria-label={u[3]}><Bookmark size={21}/>{saved.length>0&&<sup>{saved.length}</sup>}</a><label><Globe2 size={18}/>{lang.toUpperCase()}<ChevronDown size={15}/><select aria-label={u[36]} value={lang} onChange={e=>location.assign((e.target.value==='en'?'/':'/'+e.target.value+'/')+(slug?'review/'+slug:'')+location.search+location.hash)}>{Object.entries(langs).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label><button className="join" onClick={login}>{profile.handle||<>{l[0]}<span> / {l[1]}</span></>}</button><button className="mobile"  aria-label="Menu" onClick={()=>N(!menu)}><Menu/></button></div></div></header>{modal&&<dialog ref={d=>{if(d&&!d.open)d.showModal()}} onCancel={()=>Z(false)}><button className="close" aria-label={u[19]} onClick={()=>Z(false)}><X/></button><h2>{profile.handle?l[15]:l[0]+' / '+l[1]}</h2>
{!profile.handle?<form onSubmit={register}><div className="authswitch">{[false,true].map((b,i)=><button key={i} type="button" aria-pressed={registering===b} onClick={()=>{setReg(b);I('')}}>{l[i]}</button>)}</div><input required minLength={3} maxLength={24} autoComplete="username" placeholder={l[10]} value={name} onChange={e=>H(e.target.value)}/><input type="password" required minLength={10} maxLength={128} autoComplete={registering?'new-password':'current-password'} value={pw} onChange={e=>setPw(e.target.value)} placeholder={cn?'密码（至少 10 个字符）':'Password (10+ characters)'}/>{registering&&<small>{l[16]}</small>}{issue&&<p role="alert">{issue}</p>}<button className="cta">{l[registering?3:0]}</button></form>:<><div className="identity"><Avatar name={profile.handle}/>{profile.handle}</div><button className="logout" onClick={async()=>{await request({action:'logout'});location.reload()}}>{l[5]}</button></>}</dialog>}
<div className="notice" style={{textAlign:"center"}}>{notices[locale]}</div><main className="wrap" onClick={e=>{const link=(e.target as Element).closest("a");if(search&&link?.getAttribute("href")?.startsWith("/review/")&&!e.ctrlKey&&!e.metaKey){e.preventDefault();location.assign(link.href)}}}>
{search&&<div className="search"><Search/><input autoFocus value={query} placeholder={u[22]} onChange={e=>Q(e.target.value)}/><button onClick={()=>{S(false);Q('');F(0)}}><X/></button></div>}
{showHero&&<div className="lead"><section className="hero"><div className="feature"><span className="tag">{u[5]}</span><h1><a href={path(head)}>{lang==='en'?<>Nike Phantom 6 × Kobe:<br/>Beyond the Mamba</>:translated(head)}</a></h1><p>{translated(head,1)}</p><a className="cta" href={path(head)}>{u[6]}</a><a className="heroStats" href={path(head)+"#discussion"}>{views(head)}<MessageSquare size={16}/>{total(head)}</a></div></section><section className="rail"><h2><MessageSquare/>{l[8]}</h2>{[49,143,79].map(id=>{const x=data.find(d=>d.i===id)!;return <a href={path(x)+'#discussion'} key={id}><img src={img(x)} alt=""/><div><small>{x.name.split(' Elite')[0]}</small><b>{translated(x,2)}</b></div></a>})}<a href={home+'?view=forum'}>{u[2]}</a></section></div>}
{(!a||search)?<section className="feed"><div className="line"><h2>{search?u[4]:showHero?u[7]:u[nav.indexOf(mode)]||u[1]}</h2><div className="filters">{topics.map((x,i)=><button key={x} className={filter===i?'chosen':''} onClick={()=>F(i)}>{u[8+i]}</button>)}</div></div>
{forum?<div className="threads">{matches.sort((x,y)=>(stats[y.slug]?.latest||0)-(stats[x.slug]?.latest||0)).map(x=><a href={path(x)+'#discussion'} key={x.i}><img src={img(x)} alt=""/><div><b>{x.name}</b><h3>{translated(x,2)}</h3></div><span className="numbers">{views(x)}<span><MessageSquare size={16}/>{total(x)}</span></span></a>)}</div>:<div className="grid">{matches.filter(x=>!showHero||filter||x!==head).map(card)}</div>}
{!matches.length&&<center><p>{mode==='saved'&&!saved.length?u[31]:u[23]}</p><a className="cta" href={home+'?view=reviews'}>{u[41]}</a></center>}</section>:<>
{ad&&<aside><img src={'/'+a.i+'-0.jpg'} alt=""/><span>{a.name}</span><a href={a.shop} target="_blank" rel="sponsored nofollow noopener">{u[18]}</a><button aria-label={u[19]} onClick={()=>A(false)}><X size={18}/></button></aside>}
<div className="story"><div className="row">{meta(a)}{mark(a)}<button aria-label={u[32]} onClick={async()=>{await navigator.clipboard.writeText(location.href);C(true);setTimeout(()=>C(false),2000)}}>{copy?<Check/>:<Copy size={19}/>}</button></div>
<h1>{original?a.title:translated(a)}</h1><p className="intro">{original?a.desc:translated(a,1)}</p><div className="by">BLKOUT11 &nbsp; / &nbsp; 28.12.2026 &nbsp; / &nbsp; {a.name}</div>
{note?.[2]&&<figure><div><img src={img(a)} alt={note[2]}/><img src={'/'+a.i+'detail.jpg'} alt=""/></div><figcaption>{note[2]} · <a href={a.i===49?'https://www.soccerbible.com/boot-spotting/2024/10/lionel-messi-debuts-upcoming-adidas-x-bad-bunny-collaborative-f50/':a.url}>SoccerBible</a></figcaption></figure>}
<section className="analysis"><h2>{original?extra.notes[String(a.i) as keyof typeof extra.notes][0]:note[0]}</h2><p>{original?extra.notes[String(a.i) as keyof typeof extra.notes][1]:note[1]}</p></section>
<div className={'gallery art'+a.i}><button aria-label="Previous" onClick={()=>P((photo+2)%3)}><ChevronLeft/></button><img src={'/'+a.i+'-'+photo+'.jpg'} alt={a.name+' '+(photo+1)}/><button aria-label="Next" onClick={()=>P((photo+1)%3)}><ChevronRight/></button></div>
<div className="dots">{[0,1,2].map(i=><button aria-label={u[40]+(i+1)} key={i} className={i===photo?'current':''} onClick={()=>P(i)}/>)}</div>
<small>{u[34]}</small>{lang!=='en'&&<button className="translate" onClick={()=>O(!original)}>{original?u[28]:u[28]+' · '+u[27]}</button>}
<div className="copy">{(body.length&&!original?body:a.body).map((s,i)=>s.startsWith('#')?<h2 key={i}>{s.slice(1)}</h2>:<p key={i}>{s}</p>)}</div>
<p className="sources">{u[21]} · <a href={a.url} target="_blank" rel="noopener">{new URL(a.url).hostname}</a></p>
<section id="discussion"><h2>{u[12]} ({total(a)})</h2><p>{translated(a,2)}</p>{!profile.handle?<button className="cta" onClick={login}>{l[17]}</button>:<form onSubmit={send}>{reply&&<button type="button" onClick={()=>R(undefined)}>@{reply.author} <X size={16}/></button>}<div className="identity"><Avatar name={profile.handle}/>{profile.handle}</div><textarea id="message" placeholder={u[16]} value={msg} required maxLength={1600} onChange={e=>W(e.target.value)}/><button disabled={busy} className="cta">{u[reply?13:14]}</button></form>}{error&&<p role="alert">{error}</p>}{posts.filter(x=>!posts.some(y=>y.id===x.parent)).map(x=>post(x))}<div className="sample-heading">{u[12]} · {sampleCount(a.i)}</div><Roundtable id={a.i}/></section></div>
<div className="line"><h2>{u[20]}</h2></div><div className="grid">{data.filter(x=>x!==a).sort((x,y)=>Number(y.topic===a.topic)-Number(x.topic===a.topic)).slice(0,3).map(card)}</div></>}
</main><footer><div className="wrap bar"><Logo home={home}/><a href="#top">{u[39]}</a></div></footer></>}
