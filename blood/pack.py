"""Embed tracked public methods. No home directory, network or prebuilt JS index."""
import base64
import gzip
import json
from pathlib import Path
import re
import subprocess
import unicodedata

BASE = Path(__file__).resolve().parent
ROOT = BASE.parent
LIB = 'skills/conquistador/'
EXTENSIONS = set('.md .json .yaml .yml .txt .csv .tsv .py .sh .swift .pbxproj .xcworkspacedata'.split())


def read(path):
    return json.loads((ROOT / path).read_bytes())


def category(key):
    if re.search(r'/fallbacks/|(?:/|-)(?:format-conventions|legibility-convention|why-this-works-convention|inputs-and-outputs)\.md$', key):
        return 'process'
    if '/platform-intelligence/' in key:
        return 'platform'
    if key.startswith('conquistador/channels/'):
        return 'channel'
    if re.search(r'/examples?(?:/|\.md$)', key):
        return 'example'
    if '/agents/' in key:
        return 'specialist'
    if re.fullmatch(r'conquistador/plays/[^/]+\.md', key):
        return 'play'
    if key.startswith('conquistador/integrations/'):
        return 'integration'
    if key.startswith('conquistador/standards/'):
        return 'standard'
    return 'checklist' if key.endswith('anti-patterns.md') else 'playbook'


def describe(key, raw):
    inner = key[len('conquistador/'):]
    if not key.endswith('.md') or inner in ('SKILL.md', 'METHOD.md') or key.endswith('/COMMAND.md') or re.fullmatch(r'commands/[^/]+/ENTRY\.md', inner):
        return dict(kind='', source='', title='', summary='')
    source = 'method' if inner.startswith('commands/') else 'play' if inner.startswith('plays/') else 'shared'
    body = raw.lstrip('\ufeff').lstrip()
    meta = {}
    if body.startswith('---\n') and '\n---' in body[4:]:
        header, body = body[4:].split('\n---', 1)
        meta = dict(re.findall(r'^([a-zA-Z_]+):[ \t]*"?(.*?)"?[ \t]*$', header, re.M))
    heading = re.search(r'^#{1,3}\s+(.+)$', body, re.M)
    title = meta.get('title') or (heading[1].strip() if heading else '')
    blocks = (part.strip() for part in re.split(r'\n\s*\n', body))
    intro = next((b for b in blocks if b and not b.startswith(('#', '```', '|', '<!--'))), '')
    summary = meta.get('summary') or meta.get('description') or intro
    summary = re.sub('[*_`]', '', re.sub(r'\s+', ' ', summary))
    summary = summary.encode('utf-16-le')[:440].decode('utf-16-le', errors='ignore')
    return dict(kind=category(key), source=source, title=title, summary=summary)


def files():
    paths = subprocess.check_output(['git','ls-files','-z','--',LIB], cwd=ROOT).decode().split('\0')
    for path in sorted(filter(None,paths),key=str.casefold):
        file = ROOT / path
        if file.suffix not in EXTENSIONS:
            raise ValueError(f'Unsupported resource: {path}')
        if file.resolve() != file or not file.is_file():
            raise ValueError(f'Invalid resource: {path}')
        raw = file.read_bytes().decode()
        key = path[len('skills/'):]
        yield dict(key=key,raw=raw,**describe(key,raw))


def validate(items, contract):
    resources = {'skills/'+item['key']:item['raw'] for item in items}
    for group in read('blood/copies.json')['groups']:
        source = resources[group['source']]
        for path in group['copies']:
            if (ROOT / path).read_bytes().decode() != source:
                raise ValueError(f'{path} differs from {group["source"]}')
    for name, method in contract['methods'].items():
        for path in [method['path'], *method.get('requiredResources',[])]:
            if path not in resources:
                raise ValueError(f'{name} missing {path}')
    for play in contract['plays']:
        for step in play['chain']:
            if step['path'] not in resources:
                raise ValueError(f'{play["name"]} missing {step["path"]}')


def main():
    catalog = read('blood/policy.json')
    contract = read(LIB+'routing-contract.json')
    catalog['version'] = read('plugin.json')['version']
    catalog['methods'] = list(contract['methods'].values())
    catalog['plays'] = contract['plays']
    items = list(files())
    validate(items, contract)
    catalog['files'] = items
    fold = []
    for i in range(128,65536):
        raw = unicodedata.normalize('NFKD',chr(i)).lower()
        text = re.sub('[^a-z0-9]+',' ',re.sub(r'[\u0300-\u036f]', '', raw)).strip()
        if text:
            fold.append([i,text])
    catalog['fold'] = fold
    payload = json.dumps(catalog,ensure_ascii=False,separators=(',',':')).encode()
    encoded = base64.b64encode(gzip.compress(payload,compresslevel=6,mtime=0)).decode()
    target = BASE/'src/embedded.blood'
    version = catalog['version']
    if not re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+', version):
        raise ValueError('Expected a three-part release version')
    source = f'namespace conquistador\nconst VERSION: str = "{version}"\nconst ARCHIVE: str = "{encoded}"\n'
    if not target.exists() or target.read_text()!=source:
        target.write_text(source)
    print(f'Bundled {len(items)} library files, {sum(bool(x["kind"]) for x in items)} searchable documents')


if __name__ == '__main__':
    main()
