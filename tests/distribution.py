"""Check the actual install and release files. Run with python3 tests/distribution.py."""
import hashlib
import json
from pathlib import Path
import platform
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
EXE = 'conquistador-mcp'
VERSION = json.loads((ROOT / 'plugin.json').read_text())['version']


def invoke(binary, home):
    env = {'HOME': str(home), 'PATH': ''}
    version = subprocess.check_output([binary, '--version'], cwd=home, env=env, text=True, timeout=5)
    assert version.strip() == f'{EXE} {VERSION}', version
    result = subprocess.run([binary, '--unknown'], env=env, stdin=subprocess.DEVNULL,
                            capture_output=True, timeout=5)
    assert result.returncode != 0 and not result.stdout and b"Usage:" in result.stderr
    messages = [
        dict(id=1, method='initialize', params=dict(protocolVersion='2025-11-25', clientInfo={}, capabilities={})),
        dict(method='notifications/initialized'), dict(id=2, method='tools/list'),
        dict(id=3, method='tools/call', params={'name':'conquistador_search','arguments':{'query':'launch'}}),
    ]
    payload = ''.join(json.dumps(dict(jsonrpc='2.0', **row))+'\n' for row in messages)
    output = subprocess.check_output([binary], cwd=home, env=env, input=payload, text=True, timeout=15)
    init, tools, search = [json.loads(line)['result'] for line in output.splitlines()]
    assert init['serverInfo']['version'] == VERSION
    assert len(tools['tools']) == 9
    assert json.loads(search['content'][0]['text'])[0]['path'].startswith('skills/')


class Distribution(unittest.TestCase):
    def test_no_script_runtime(self):
        files = subprocess.check_output(['git','ls-files','-z'], cwd=ROOT).decode().split('\0')
        scripts = [f for f in files if f.endswith(('.js','.cjs','.mjs','.ts','.mts','.cts','.tsx','.jsx'))
                   or Path(f).name in {'package.json','bun.lock','package-lock.json','wrangler.toml'}]
        self.assertEqual(scripts, [], f'{len(scripts)} runtime or package files remain')
        for file in (ROOT / 'kit').glob('*.html'):
            self.assertNotIn('<script', file.read_text().lower(), file)
        for path in (ROOT / 'skills').rglob('*.md'):
            self.assertNotRegex(path.read_text(),r'`(?:npx (?:@forsvn/)?conquistador|conquistador (?:check|review|brief|connect|doctor|pin|signals|context))\b',str(path))

    def test_plugins(self):
        for path in ['plugin.json','.codex-plugin/plugin.json','.cursor-plugin/plugin.json','.claude-plugin/plugin.json']:
            plugin = json.loads((ROOT / path).read_text())
            self.assertEqual(plugin['version'], VERSION)
            self.assertNotIn('hooks', plugin)
            config = plugin.get('mcpServers','./mcp.json')
            if isinstance(config,str):
                config = json.loads((ROOT / config).read_text())['mcpServers']
            self.assertEqual(config['conquistador']['command'], EXE)
            self.assertFalse(config['conquistador'].get('args'))

    def test_release_and_install(self):
        system = {'Darwin':'macos','Linux':'linux'}[platform.system()]
        arch = {'arm64':'arm64','aarch64':'arm64','x86_64':'x86_64'}[platform.machine()]
        name = f'{EXE}-{VERSION}-{system}-{arch}'
        with tempfile.TemporaryDirectory(prefix='native release ') as home:
            home = Path(home)
            assets = home / 'release'
            assets.mkdir()
            for suffix in ['', '.sha256']:
                shutil.copy(ROOT / 'dist' / (name+suffix), assets)
            artifact = assets / name
            digest = hashlib.sha256(artifact.read_bytes()).hexdigest()
            self.assertEqual((assets / (name+'.sha256')).read_text(), f'{digest}  {name}\n')
            invoke(artifact, home)
            target = home / 'local prefix'
            cmd = ['sh', ROOT / 'install.sh', '--from', assets, '--prefix', target]
            subprocess.run(cmd, check=True, cwd=home)
            installed = target / 'bin' / EXE
            invoke(installed, home)
            artifact.write_bytes(b'corrupt')
            rejected = subprocess.run(cmd, cwd=home, capture_output=True)
            self.assertNotEqual(rejected.returncode, 0)
            self.assertIn(b'checksum mismatch', rejected.stderr)
            self.assertEqual(hashlib.sha256(installed.read_bytes()).hexdigest(), digest)
            subprocess.run(['make','install',f'PREFIX={target}'], cwd=ROOT, check=True)
            invoke(installed, home)


if __name__ == '__main__':
    unittest.main()
