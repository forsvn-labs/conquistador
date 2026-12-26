"""Stage only a verified executable and its checksum for the current host."""
from hashlib import sha256
from pathlib import Path
import platform
import shutil
import subprocess
import json

root = Path(__file__).resolve().parents[1]
version = json.loads((root/'plugin.json').read_bytes())['version']
system = {'Darwin':'macos','Linux':'linux'}[platform.system()]
arch = {'arm64':'arm64','aarch64':'arm64','x86_64':'x86_64'}[platform.machine()]
if system == 'macos' and arch != 'arm64':
    raise SystemExit('Unsupported release target')
binary = root / 'blood/dist/conquistador-mcp'
actual = subprocess.check_output([binary, '--version'], text=True).strip()
if actual != f'conquistador-mcp {version}':
    raise SystemExit('Rebuild before packaging')
dest = root / 'dist' / f'conquistador-mcp-{version}-{system}-{arch}'
dest.parent.mkdir(exist_ok=True)
shutil.copyfile(binary, dest)
dest.chmod(0o755)
digest = sha256(dest.read_bytes()).hexdigest()
dest.with_name(dest.name+'.sha256').write_text(f'{digest}  {dest.name}\n')
print(dest)
