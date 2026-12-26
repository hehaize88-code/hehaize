from pathlib import Path
import re,json
base='https://blackedoutboots.store'
root=Path('public')
measurement='G-H7TB5P4WFB'
urls=[]
for p in sorted(root.glob('*.html')):
 if p.name=="googledec2538cb510c9a8.html":continue
 path='/' if p.stem=='index' else '/'+p.name
 src=p.read_text()
 hide=p.stem in ['saved','search','best-sellers']
 url=base+('/shop.html' if p.stem=='best-sellers' else path)
 if not hide:urls.append(url)
 tags=f'<link rel="canonical" href="{url}"><meta name="google-site-verification" content="LguoaKKhNljHk-RsyMS4XPzMrEvFSRawCCKyDxajJcQ"><meta name="msvalidate.01" content="5C3F81E3632C3A1AB9E5CF1F80D171BD">'
 if p.stem in ['saved','search']:tags+='<meta name="robots" content="noindex,follow">'
 tags+=f"""<script async src="https://www.googletagmanager.com/gtag/js?id={measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','{measurement}',{{allow_google_signals:false,allow_ad_personalization_signals:false}})</script>"""
 src=src.replace('</head>',tags+'</head>')
 p.write_text(src)
(root/'googledec2538cb510c9a8.html').write_text('google-site-verification: googledec2538cb510c9a8.html')
(root/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+u+'</loc></url>\n' for u in urls)+'</urlset>')
assert len(set(urls))==36
