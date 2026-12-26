"""Black-box acceptance tests for the installed stdio protocol, with no worker."""
import hashlib
import hmac
import json
import os
from pathlib import Path
import signal
import subprocess
import tempfile
import time
import unittest

ROOT = Path(__file__).resolve().parents[1]
BINARY = ROOT / "blood/dist/conquistador-mcp"
KEY = 'test-only'
INIT = dict(protocolVersion='2025-11-25', capabilities={}, clientInfo={})


def frame(method, number=None, params=None):
    data = dict(jsonrpc='2.0', method=method)
    if number is not None:
        data['id'] = number
    if params is not None:
        data['params'] = params
    return (json.dumps(data, ensure_ascii=False)+'\n').encode()


START = frame('initialize', 0, INIT) + frame('notifications/initialized')


class Native(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.home = Path(temp.name)
        self.env = dict(PATH='', HOME=temp.name, CONQUISTADOR_HOME=temp.name,
                        CONQUISTADOR_RECEIPT_KEY=KEY)
        self.server = None
        self.serial = 0

    def spawn(self, **args):
        p = subprocess.Popen([BINARY], cwd=self.home, env=self.env,
                             stdin=subprocess.PIPE, stdout=subprocess.PIPE, **args)
        def close():
            if p.poll() is None:
                p.kill()
            p.wait(timeout=5)
            p.stdin.close()
            p.stdout.close()
        self.addCleanup(close)
        return p

    def batch(self, data):
        output = subprocess.check_output([BINARY], cwd=self.home, env=self.env, input=data, timeout=15)
        return [json.loads(row) for row in output.splitlines()]

    def rpc(self, method, params):
        if self.server is None:
            self.server = self.spawn()
            self.server.stdin.write(START)
            self.server.stdin.flush()
            self.assertEqual(json.loads(self.server.stdout.readline())['id'], 0)
        self.serial += 1
        self.server.stdin.write(frame(method,self.serial,params))
        self.server.stdin.flush()
        row = json.loads(self.server.stdout.readline())
        self.assertEqual(row['id'], self.serial)
        return row['result']

    def call(self, name, *, reject=False, **args):
        result = self.rpc('tools/call', dict(name='conquistador_'+name, arguments=args))
        self.assertEqual(bool(result.get('isError')), reject, str(result)[:240])
        if reject:
            return
        if 'structuredContent' in result:
            return result['structuredContent']
        text = result['content'][0]['text']
        return text if name == 'read' else json.loads(text)

    def test_all_workflows(self):
        contract = json.loads((ROOT / 'skills/conquistador/routing-contract.json').read_text())
        self.assertGreaterEqual(len(contract['plays']),21)
        for play in contract['plays']:
            name = play['name']
            brief = self.call('brief',task='Use Conquistador '+name+' for '+play['intents'][0])
            self.assertEqual(brief['play'],name)
            step = self.call('workflow',play=name)
            evidence = []
            for i,record in enumerate(play['chain'],1):
                self.assertEqual(step['step'], i)
                if record.get('when'):
                    self.assertEqual(step['status'],'condition')
                    self.assertEqual(step['when'],record['when'])
                    step = self.call('workflow',token=step['token'],action='include')
                self.assertEqual(step['status'],'active')
                self.assertIn(step['path'],[record['path'],record['path'].replace('/COMMAND.md','/ENTRY.md')])
                self.assertEqual(step['guidance'],(ROOT / step['path']).read_text())
                result = 'Reviewed '+step['path']
                if name in ('landing','launch','outbound'):
                    result = self.call('search',query=name+' '+(record.get('command') or record['method']))[0]['path']
                evidence.append(result)
                step = self.call('workflow',token=step['token'],action='complete',result=result)
                self.assertEqual(step['results'],evidence)
            self.assertEqual(step['status'],'completed')
            self.assertNotIn('token',step)

    def test_stale_and_invalid_steps(self):
        first = self.call('workflow',play='launch')['token']
        self.call('workflow',token=first,action='complete',result='early',reject=True)
        second = self.call('workflow',token=first,action='skip')['token']
        self.call('workflow',token=first,action='skip',reject=True)
        for bad in [' ', 'x'*8001]:
            self.call('workflow',token=second,action='complete',result=bad,reject=True)
        self.assertEqual(self.call('workflow',token=second,action='complete',result='OK')['results'],[None,'OK'])
        self.server = None
        self.call('workflow',token=first,action='skip',reject=True)

    def test_ranks(self):
        cases = json.loads(Path(__file__).with_name('ranking.json').read_text())
        self.assertEqual(len(cases),121)
        for query, expected in cases.items():
            rows = self.call('search',query=query)
            self.assertEqual([r['path'] for r in rows[:3]],['skills/conquistador/'+s for s in expected],query)
            scores = [r['score'] for r in rows]
            self.assertEqual(scores, sorted(scores, reverse=True))

    def test_rubrics(self):
        cases = json.loads(Path(__file__).with_name('rubrics.json').read_text())
        self.assertGreaterEqual(len(cases),20)
        for path, variants in cases.items():
            gate = json.loads((ROOT/'skills'/path).read_text().split('```json conquistador-gate\n')[1].split('\n```')[0])
            for variant, examples in variants.items():
                self.call('score', rubric=path, variant=variant, scores={'bogus':3}, reject=True)
                for case in examples:
                    value = case['score']
                    scores = {} if value is None else dict.fromkeys(gate['dimensions'], value)
                    report = self.call('score',rubric=path,variant=variant,scores=scores)
                    self.assertEqual((report['verdict'],report['total']), (case['verdict'],case['total']),path)

    def test_signed_checks(self):
        text = 'One two three.'
        report = self.call('check',text=text,maxWords=2,context='proof')
        receipt = report['receipt']
        payload = [hashlib.sha256(text.encode()).hexdigest(),False,1,'general','markdown',
                   hashlib.sha256(b'proof').hexdigest(),2]
        signature = hmac.digest(KEY.encode(),json.dumps(payload,separators=(',',':')).encode(),'sha256')
        self.assertEqual(receipt['signature'],signature.hex())
        self.assertTrue(self.call('verify',receipt=receipt,text=text)['valid'])
        for changes in [dict(context='other'),dict(maxWords=1),dict(channel='x'),dict(receipt=dict(receipt,clean=True))]:
            self.assertFalse(self.call('verify',**dict(dict(text=text,receipt=receipt),**changes))['valid'])
        draft = self.call('check',text='Unlock 50% faster delivery. TODO',context='Delivery by courier.')
        self.assertTrue({'ai-unlock','claim-number-unsourced','claim-placeholder','claim-not-in-context'}
                        <= {f['rule'] for f in draft['findings']})
        for channel, text, rule in [('x','x'*281,'x-length'),('email','Get started','email-unsubscribe-missing')]:
            self.assertIn(rule,[f['rule'] for f in self.call('check',channel=channel,text=text)['findings']])

    def test_prompts_and_local_playbooks(self):
        prompts = self.rpc('prompts/list',{})['prompts']
        self.assertEqual(len(prompts),4)
        for prompt in prompts:
            result = self.rpc('prompts/get',dict(name=prompt['name'],arguments=dict(product='Caldera')))
            self.assertIn('Caldera',result['messages'][0]['content']['text'])
        directory = self.home / 'playbooks'
        directory.mkdir()
        path = directory / 'case.md'
        path.write_text('# Caldera\n\nĐịnh vị. Caldera.')
        self.assertEqual(self.call('search',query='caldera')[0]['source'],'user')
        path.write_text('# Zebraquartz')
        self.server = None
        self.assertEqual(self.call('search',query='zebraquartz')[0]['source'],'user')
        self.assertEqual(list(self.home.iterdir()),[directory])
        self.call('read',path='../case.md',reject=True)
        self.call('read',path='../../../../case.md',reject=True,**{'from':'conquistador/plays/launch.md'})

    def test_frames(self):
        ping = frame('ping',1).rstrip().ljust(65536)
        self.assertEqual([r['id'] for r in self.batch(ping+b'\n'+ping+b' \n'+ping+b'\n')],[1,None])
        replies = self.batch(frame('tools/list',1)+START+b'\xff\nbad\n'+frame('unknown',2)+frame('ping','你好')+b'{')
        self.assertEqual([r.get('error',{}).get('code') for r in replies],[-32600,None,-32700,-32700,-32601,None,-32700])
        ids = ['🧭'*i for i in range(1,66)]
        self.assertEqual([r['id'] for r in self.batch(b''.join(frame('ping',i) for i in ids))],ids[:-1]+[None])
        p = self.spawn()
        raw = frame('ping','à🧭')
        cut = raw.index('🧭'.encode())+2
        p.stdin.write(raw[:cut])
        p.stdin.flush()
        time.sleep(.05)
        self.assertEqual(json.loads(p.communicate(raw[cut:],timeout=5)[0])['id'],'à🧭')

    def test_blocked_reader(self):
        p = self.spawn()
        p.stdin.write(START+frame('tools/list',3)*60)
        p.stdin.close()
        self.assertIn(p.wait(timeout=9),[-signal.SIGALRM,0])


if __name__ == '__main__':
    signal.alarm(100)
    unittest.main()
