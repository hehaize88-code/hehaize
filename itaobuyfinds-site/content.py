import json,pathlib
base='https://www.itaobuy.com/'
links={'home':('iTaoBuy',base),'manual':('Fill & Buy',base+'manual-input'),'cost':('Estimation',base+'freight-estimate'),'help':('Help Center',base+'help/center'),'return':('Returns',base+'help/detail?articleCode=return_without_reason&namespaceCode=help_center'),'logistics':('Logistics',base+'help/detail?articleCode=logistics_description&namespaceCode=help_center'),'sheet':('Spreadsheet','/en/spreadsheet/'),'visual':('Image search','/en/image-search/'),'register':('iTaoBuy',base+'register'),'fx':('ExchangeRate-API','https://www.exchangerate-api.com/')}
def link(k):
 l,u=links[k];return dict(label=l,url=u)
faq=[]
for line in open('questions.txt'):
 k,q,a=line.strip().split('|');faq.append(dict(q=q,a=a,source=link(k)))
articles=[]
for p in sorted(pathlib.Path('.').glob('guide*.txt')):
 chunks=p.read_text().strip().split('\n# ')
 slug,title,summary,refs=chunks.pop(0).strip().split('\n')
 sections=[]
 for c in chunks:
  h,*ps=c.strip().split('\n');sections.append(dict(heading=h,paragraphs=[x for x in ps if x]))
 print(slug,sum(len(x.split()) for s in sections for x in s['paragraphs']))
 articles.append(dict(slug=slug,title=title,summary=summary,sources=[link(k) for k in refs.split()],sections=sections))
for name,obj in [('editorial-a',articles),('faq-data',faq)]:
 open(name+'.json','w').write(json.dumps(obj,ensure_ascii=False))

rows=[x.strip().split('|') for x in open('chinese.txt')];assert len(rows)==34
json.dump(dict(titles={a['slug']:dict(title=x,summary=y) for a,(x,y) in zip(articles,rows[:10])},faq=[dict(q=x,a=y,source=r['source']) for r,(x,y) in zip(faq,rows[10:])]),open('chinese.json','w'),ensure_ascii=False)
