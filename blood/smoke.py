"""Exercise the packaged server outside the checkout with no programs on PATH."""
import json
from pathlib import Path
import shutil
import subprocess
import tempfile


def run(path, calls):
    frames = [
        dict(id=0, method='initialize', params=dict(protocolVersion='2025-11-25', capabilities={}, clientInfo={})),
        dict(method='notifications/initialized'),
    ]
    for i, (tool, args) in enumerate(calls, 1):
        frames.append(dict(id=i, method='tools/call',
                           params=dict(name='conquistador_' + tool, arguments=args)))
    result = subprocess.run(
        [path], cwd=path.parent, check=True, capture_output=True, timeout=20,
        env={'PATH': '', 'HOME': str(path.parent), 'CONQUISTADOR_RECEIPT_KEY': 'example'},
        input=''.join(json.dumps(dict(jsonrpc='2.0', **row)) + '\n' for row in frames), text=True,
    )
    responses = [json.loads(line) for line in result.stdout.splitlines()]
    assert [row['id'] for row in responses] == list(range(len(calls) + 1))
    for row in responses:
        assert not row['result'].get('isError'), row
    return [row['result'] for row in responses[1:]]


with tempfile.TemporaryDirectory() as folder:
    server = Path(folder) / 'mcp'
    shutil.copy('dist/conquistador-mcp', server)
    draft = 'Three short words.'
    methods, files, read, brief, step, score, search, check = run(server, [
        ('methods', {}),
        ('files', dict(method='campaign')),
        ('read', dict(path='conquistador/commands/campaign/ENTRY.md')),
        ('brief', dict(task='Use Conquistador launch')),
        ('workflow', dict(play='launch')),
        ('score', dict(rubric='conquistador/commands/outreach/references/copy-validation-rubric.md',
                       variant='ready', scores={})),
        ('search', dict(query='launch')),
        ('check', dict(text=draft, maxWords=3)),
    ])
    assert len(json.loads(methods['content'][0]['text'])['plays']) >= 21
    assert 'campaign/ENTRY.md' in files['content'][0]['text']
    assert len(read['content'][0]['text']) > 80
    assert brief['structuredContent']['play'] == 'launch'
    assert json.loads(step['content'][0]['text'])['status'] == 'condition'
    assert score['structuredContent']['verdict'] == 'incomplete'
    assert json.loads(search['content'][0]['text'])[0]['path'].startswith('skills/')
    receipt = check['structuredContent']['receipt']
    valid, changed = run(server, [('verify', dict(text=text, receipt=receipt, maxWords=3))
                                  for text in (draft, draft + '!')])
    assert all(valid['structuredContent'][key] for key in ('valid', 'signed', 'clean'))
    assert not changed['structuredContent']['valid']
    print('PASS: all 9 MCP tools, standalone executable, empty PATH, signed receipt round trip')
