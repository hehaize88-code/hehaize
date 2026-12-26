from pathlib import Path
import json
def items():
 for f in sorted(Path('posts').glob('*txt')):
  head,*pars=f.read_text().strip().splitlines()
  slug,tag,title,desc,ids,src=head.split('|')
  yield dict(slug=slug,tag=tag,title=title,desc=desc,src=src,body=[x.removeprefix('## ') for x in pars if x])
