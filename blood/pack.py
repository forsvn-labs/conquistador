"""Compile tracked public library data only. No environment or home discovery."""
import base64
import gzip
import hashlib
import json
import re
import subprocess
import unicodedata
from pathlib import Path

base = Path(__file__).resolve().parent
root = base.parent
read = lambda path: json.loads((root / path).read_text())
catalog = read('blood/policy.json')
contract = read('skills/conquistador/routing-contract.json')
docs = {d['key']: d for d in read('tools/search-index.json')['docs']}
paths = subprocess.check_output(['git','ls-files','-z','skills/conquistador'],cwd=root).decode().split('\0')
files = []
for path in sorted(filter(None, paths),key=str.casefold):
    file = root / path
    if file.suffix not in '.md .json .yaml .yml .txt .csv .tsv .py .sh .swift .pbxproj .xcworkspacedata'.split():
        continue
    if file.resolve() != file or not file.is_file():
        raise ValueError(path)
    raw = file.read_bytes()
    key = path[7:]
    meta = docs.get(key)
    if meta and hashlib.sha256(raw).hexdigest() != meta['digest']:
        raise ValueError(f'Refresh stale library metadata for {key}')
    body = raw.decode()
    files.append(dict(key=key,raw=body,kind=meta['kind'] if meta else '',source=meta['source'] if meta else '',
                      title=meta['title'] if meta else '',summary=meta['summary'] if meta else ''))
if set(docs) - {f['key'] for f in files}:
    raise ValueError('Missing indexed resources')
catalog['version'] = read('package.json')['version']
catalog['methods'] = list(contract['methods'].values())
catalog['plays'] = contract['plays']
catalog['files'] = files
catalog['fold'] = [[i, re.sub('[^a-z0-9]+',' ',re.sub(r'[\u0300-\u036f]', '', unicodedata.normalize('NFKD',chr(i)).lower())).strip()] for i in range(128,65536) if re.search('[a-zA-Z0-9]',unicodedata.normalize('NFKD',chr(i)))]
payload = json.dumps(catalog,ensure_ascii=False,separators=(',',':')).encode()
encoded = base64.b64encode(gzip.compress(payload,compresslevel=6,mtime=0)).decode()
target=base/'src/embedded.blood'
source=f'namespace conquistador\nconst ARCHIVE: str = "{encoded}"\n'
if not target.exists() or target.read_text()!=source:
    target.write_text(source)
print(f'Bundled {len(files)} library files, {len(docs)} searchable documents')
