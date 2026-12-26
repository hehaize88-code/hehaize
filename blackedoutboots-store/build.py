from prepare import items,Path,json
from html import escape as e
from math import ceil
root=Path('public')
base='https://blackedoutboots.store'
posts=list(items())
boards=['All topics','Boot comparisons','Fit & surfaces','Releases','Player editions']
group=[3,1,2,2,2,4,1,4,1,3]
group.extend([4]*(len(posts)-10))
order=list(range(10,len(posts)))+list(range(10))
icons={
'search':'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
'save':'<path d="M6 3h12v18l-6-4.5L6 21Z"/>',
'pin':'<path d="M15 2l7 7-2 1-2-1-5 6-.5 4L5 11.5l4-.5 6-5-1-2zM4 20l5-5"/>',
'0':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
'1':'<path d="M3 7h18m-5-5 5 5-5 5M21 17H3m5-5-5 5 5 5"/>',
'2':'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 5v14M2 9h3v6H2m20-6h-3v6h3"/>',
'3':'<path d="m14 2-11 12h8l-1 8 11-13h-8z"/>',
'4':'<path d="M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 0 1-8 0Z"/>',
'link':'<path d="m9 15 6-6m-5-2 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 0 1-7-7l3-3"/>',
'globe':'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>',
'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
'arrow':'<path d="M5 12h14m-6-6 6 6-6 6"/>',
'open':'<path d="M5 19 19 5M7 5h12v12"/>',
'back':'<path d="M5 12h14M11 6l-6 6 6 6"/>'
}
def icon(k):return f'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{icons[str(k)]}</svg>'
def tr(k):return '<span data-t>'+e(k)+'</span>'
def badge(i):return f'<span class="badge b{group[i]}">{icon(group[i])}</span>'
def url(i):return '/'+posts[i]['slug']+'.html'
def save(i):return f'<button aria-label="Save topic" data-save="{i}" aria-pressed="false">{icon("save")}</button>'
def duration(i):return str(ceil(len(' '.join(posts[i]['body']).split())/210))+' min'
models=json.loads(Path('models.json').read_text())
def banner(i):
 item=models[i]
 return f'''<aside class="retailer"><div class="wrap"><img src="/img/{item['pic']}-0.jpg" alt=""><div><small>blackedout.io</small><b>{e(item['model'])}</b></div><a href="{e(item['url'])}" target="_blank" rel="noopener noreferrer nofollow" title="{e(item['name'])}"><span>Shop now</span>{icon('open')}</a><button type="button" aria-label="Close"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16"/></svg></button></div></aside>'''
def cover(i):
 return f'''<div class="cover"><img src="/img/{models[i]['pic']}-0.jpg" alt="{e(models[i]['model'])}" loading="{'lazy' if i!=order[0] else 'eager'}"><small>{order.index(i)+1:02}</small></div>'''
def row(i):
 a=posts[i]
 return f'''<div class="row{' lead' if i==order[0] else ''}" data-id="{i}" data-board="{group[i]}" data-key="{e(models[i]['name'])}"><a href="{url(i)}">{cover(i)}<div class="caption"><div class="meta"><span class="featured">{tr('Highlights')} &nbsp; / &nbsp; </span>{tr(a['tag'])} &nbsp; / &nbsp; <span class="by">{duration(i)}</span></div><h2>{tr(a['title'])}</h2><div class="intro"><p>{tr(a['desc'])}</p><strong>{tr("Read topic")} →</strong></div></div></a>{save(i)}</div>'''
def questions(i):
 a=posts[i];lines=Path(f'posts/{i+1:02}.txt').read_text().splitlines()
 n=0;out=''
 for k,line in enumerate(lines):
  if not line.startswith('## '):continue
  n+=1
  if '?' in line or line.startswith(('## Wingers receiving','## Midfielders playing','## How to make a useful','## How to identify football boots','## A worked example with two blue','## A quick answer','## AG vs FG')):
   out+=f'''<details data-group="{group[i]}"><summary>{tr(line[3:])}<small>{tr(a["tag"])}</small></summary><p>{tr(lines[k+1])}</p><a href="{url(i)}#part-{n}">{tr(a['title'])} →</a></details>'''
 return out
opts=''.join(f'<option value="{l[:2]}">{l.split("|")[1]} · {l[:2].upper()}</option>' for l in Path('languages.txt').read_text().splitlines())
def mast(home):
 tabs=''.join(f'<button data-filter="{i}" aria-pressed="{str(i==0).lower()}">{tr(b)}</button>' if home else f'<a href="/?board={i}">{tr(b)}</a>' for i,b in enumerate(boards))
 return f'''<div class="strip">{tr('Independent football boot journal')}</div><header><div class="wrap bar"><a class="brand" aria-label="Boot Journal home" href="/"><img src="/journal.svg" width="32" height="32" alt="">Boot Journal</a><nav>{tabs}<a href="/?view=topics" id="ask">{tr("Topics")}</a></nav><div class="tools"><label class="lang">{icon('globe')}<b id="code">EN</b>⌄<select aria-label="Language" id="lang">{opts}</select></label><a href="/#search" aria-label="Search" id="find">{icon('search')}</a><a href="/?saved=1" id="saved" aria-label="Saved">{icon('save')}<small>0</small></a></div></div></header>'''
footer=f'''<footer class="wrap"><div>© 2026 Boot Journal · {tr("Independent football boot journal")}</div><details><summary>{tr('Privacy')}</summary>{tr('We use Google Analytics to measure site traffic. Your language and bookmarks stay in this browser.')}</details><a href="#top">{tr("Back to top")} ↑</a></footer>'''
def page(path,title,desc,main,schema):
 schema.update({'@context':'https://schema.org','url':base+path})
 meta=f'''<!doctype html><html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{e(title)} | Boot Journal</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{base+path}"><link rel="icon" href="/journal.svg"><meta name="google-site-verification" content="LguoaKKhNljHk-RsyMS4XPzMrEvFSRawCCKyDxajJcQ"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD"><link rel="stylesheet" href="/journal.css"><script type="application/ld+json">{json.dumps(schema)}</script><script async src="https://www.googletagmanager.com/gtag/js?id=G-H7TB5P4WFB"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','G-H7TB5P4WFB',{{allow_google_signals:false,allow_ad_personalization_signals:false}})</script><script defer src="/players.js"></script></head><body>'''
 (root/(path[1:] or 'index.html')).write_text(meta+mast(path=='/')+main+footer+'</body></html>')
home=f'''<main class="wrap library"><div class="crumb"><a href="/">{tr('Home')}</a> / <span id="topicTitle">{tr('All topics')}</span></div>
<div class="topline"><h1>{tr('Football boot forum')}</h1><div class="filters"><label class="search">{icon('search')}<input type="search" placeholder="Search by model, player or pitch" aria-label="Search topics"></label><select id="sort" aria-label="Sort topics"><option data-t value="pinned">Pinned first</option><option data-t value="short">Read time</option><option value="abc">A – Z</option></select></div></div>
<div id="count" aria-live="polite"></div><div id="rows">{''.join(row(i) for i in order)}</div><div id="questions" hidden>{''.join(questions(i) for i in order)}</div>
<div hidden id="empty"><h2>{tr('No matching topics')}</h2><p>{tr("Try another player, boot or surface.")}</p><a href="/">{tr('Reset filters')}</a></div></main>'''
page('/','Football boot forum','Explore 20 football boot articles featuring Ronaldo, Messi, Mbappé and more. Compare Nike Mercurial, Phantom, adidas F50 and Predator fit, colourways and stud types.',home,{'@type':'CollectionPage','name':'Football boot forum','mainEntity':{'@type':'ItemList','itemListElement':[{'@type':'ListItem','position':n,'url':base+url(i),'name':posts[i]['title']} for n,i in enumerate(order,1)]}})
for i,a in enumerate(posts):
 raw=Path(f'posts/{i+1:02}.txt').read_text().splitlines()[1:]
 text=toc='';n=0
 for line in raw:
  if line.startswith('## '):
   n+=1;toc+=f'<a href="#part-{n}">{tr(line[3:])}</a>';text+=f'<h2 id="part-{n}">{tr(line[3:])}</h2>'
  elif line:text+=f'<p>{tr(line)}</p>'
 related=({10:[7,17],11:[1,14],12:[6,3],13:[2,18],14:[11,8],15:[2,17],16:[0,6],17:[10,11],18:[5,13],19:[8,4],5:[18,2],8:[19,14],7:[10,11],1:[11,17],0:[16,4],6:[12,16],4:[19,0],2:[15,13],3:[11,12],9:[14,11]})[i]
 content=banner(i)+f'''<main class="wrap post"><div class="crumb"><a href="/">{icon('back')}{tr('All topics')}</a><span>/</span><a href="/?board={group[i]}">{tr(boards[group[i]])}</a></div><div class="columns"><article><div class="meta">{tr(a['tag'])} &nbsp; / &nbsp; {duration(i)}</div><h1>{tr(a['title'])}</h1><div class="author"><div><b>Boot Journal</b><div class="by">26 Dec 2026 · {duration(i)}</div></div>{save(i)}</div>{cover(i)}<div class="prose">{text}</div><div class="method"><b>{tr('Editorial analysis')}</b><br>{tr('Based on published specifications and photographs. We have not wear-tested or authenticated the pair in the linked listing.')}</div><div class="sources"><b>{tr('Sources')}</b>{''.join('<div>'+e(x)+'</div>' for x in a['src'].split(' / '))}</div></article><aside class="box toc"><h2>{tr('On this page')}</h2>{toc}</aside></div><section class="related"><h2>{tr("Read next")}</h2>{''.join(row(j) for j in related)}</section></main>'''
 page(url(i),a['title'],a['desc'],content,{'@type':'Article','headline':a['title'],'image':base+'/img/'+str(models[i]['pic'])+'-0.jpg','about':{'@type':'Thing','name':models[i]['name']},'description':a['desc'],'author':{'@type':'Organization','name':'Boot Journal'},'datePublished':'2026-12-26','mainEntityOfPage':base+url(i)})
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+base+p+'</loc></url>\n' for p in ['/']+[url(i) for i in order])+'</urlset>')
