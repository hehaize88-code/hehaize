"""Build static article editions from the public English copy; skip unchanged editions."""
import concurrent.futures
import gzip
import hashlib
import json
import os
from pathlib import Path
import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parents[1] / 'src'
out = root / 'editions'
out.mkdir(exist_ok=True)
articles = {p.stem: [s.lstrip('# ').strip() for s in p.read_text().splitlines() if s.strip()]
            for p in sorted((root / 'reading').glob('*.md'))}
questions = [line for line in (root / 'questions.txt').read_text().splitlines() if line.strip()]
source = dict(articles, faq=questions)
revision = hashlib.sha256(json.dumps(source, ensure_ascii=False).encode()).hexdigest()
languages = [k for k in json.loads((root / 'reading-labels.json').read_text()) if k != 'en']

def get(url):
    req = Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json'})
    with urlopen(req, timeout=14) as resp:
        return json.load(resp)

def batch(lines, lang):
    target = 'zh-CN' if lang == 'zh' else lang
    err = None
    for host, mode in [('translate.googleapis.com', 't'), ('translate.googleapis.com', 'single'), ('clients5.google.com', 't')]:
        try:
            if mode == 't':
                query = urlencode(dict(client='dict-chrome-ex', sl='en', tl=target, q=lines), doseq=True)
                data = get('https://' + host + '/translate_a/t?' + query)
                result = [s[0] if isinstance(s,list) else s for s in data]
            else:
                query = urlencode(dict(client='gtx',sl='en',tl=target,dt='t',q='\n'.join(lines)))
                data = get('https://' + host + '/translate_a/single?' + query)
                result = ''.join(s[0] for s in data[0] if s[0]).strip().splitlines()
            if len(result) == len(lines) and all(isinstance(s,str) and s.strip() for s in result):
                return result
            err = ValueError('inconsistent segment count')
        except Exception as exc:
            err = exc
    if len(lines) > 1 and isinstance(err,ValueError):
        mid=len(lines)//2
        return batch(lines[:mid],lang)+batch(lines[mid:],lang)
    raise RuntimeError(f'{lang}: {err}')

def edition(lang):
    destination = out / (lang+'.json.gz')
    if destination.exists() and json.loads(gzip.decompress(destination.read_bytes())).get('revision') == revision:
        return
    translated = {}
    for slug, lines in source.items():
        groups, group = [], []
        for line in lines:
            if group and len(urlencode({'q':'\n'.join(group+[line])})) > 4000:
                groups.append(group)
                group = []
            group.append(line)
        if group:
            groups.append(group)
        translated[slug] = []
        for group in groups:
            for attempt in range(3):
                try:
                    translated[slug].extend(batch(group,lang))
                    break
                except RuntimeError:
                    if attempt == 2:
                        raise
                    time.sleep(3 * (attempt+1))
    result = json.dumps(dict(revision=revision,content=translated),ensure_ascii=False,separators=(',',':')).encode()
    destination.write_bytes(gzip.compress(result,compresslevel=9,mtime=0))
    print(lang, 'ready', flush=True)

with concurrent.futures.ThreadPoolExecutor(max_workers=int(os.environ.get('TRANSLATION_WORKERS',4))) as executor:
    list(executor.map(edition, languages))
