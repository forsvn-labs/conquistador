import { expect, test } from 'bun:test';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import { gen, property } from '@anomaly/tear/pbt';
import { propTest } from '@anomaly/tear/pbt/bun';
import { loadRoutingContract } from '../tools/routing-contract.mjs';
import { searchKnowledge } from '../tools/brief.mjs';

const server = fileURLToPath(new URL('./dist/conquistador-mcp', import.meta.url));

const frame = (id, method, params) => JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n';

const start = frame(0, 'initialize', { clientInfo: {}, capabilities: {}, protocolVersion: '2024-11-05' });

const ready = frame(undefined, 'notifications/initialized');

const search = (query, id) => frame(id, 'tools/call', { name: 'conquistador_search', arguments: { query } });

const parse = output => output.trim().split('\n').map(line => JSON.parse(line));

function session(input, home = tmpdir()) {
  const result = spawnSync(server, [], {
    cwd: home, input, encoding: 'utf8', timeout: 30000, maxBuffer: 16 * 1024 * 1024,
    env: { PATH: process.env.PATH, CONQUISTADOR_HOME: home, CONQUISTADOR_CACHE: home },
  });

  if (result.error) throw result.error;
  expect(result.status, result.stderr).toBe(0);

  return parse(result.stdout);
}

test('native transport negotiates once, suppresses notifications and recovers after bad frames', () => {
  const input = Buffer.concat([
    Buffer.from(ready + frame(1, 'tools/list') + start + start + ready + start),
    Buffer.from([255, 10]), Buffer.from('bad\n' + frame(2, 'unknown') + frame('你好', 'ping') + '{'),
  ]);

  const replies = session(input);

  expect(replies.map(reply => reply.error?.code ?? 'ok')).toEqual([-32600, 'ok', -32600, -32601, -32700, -32700, -32601, 'ok', -32700]);
  expect(replies[1].result.protocolVersion).toBe('2024-11-05');
  expect(replies[7].id).toBe('你好');
  expect(replies.at(-1).error.message).toBe('Incomplete JSONL frame');
});

test('accept exactly 64 KiB then stop at the first oversized request', () => {
  const ping = frame(1, 'ping').trim().padEnd(65536);
  const replies = session(ping + '\n' + ping + ' \n' + frame(2, 'ping'));

  expect(replies.map(reply => reply.id)).toEqual([1, null]);
  expect(replies[1].error.message).toBe('Request limit exceeded');
});

test('a blocked client cannot hold the server open', async () => {
  expect(existsSync(server)).toBe(true);
  const child = spawn(server, []);
  const exit = once(child, 'exit');
  const timer = setTimeout(() => child.kill('SIGKILL'), 8000);

  try {
    child.stdin.on('error', () => {});
    child.stdin.end(start + ready + frame(3, 'tools/list').repeat(300));
    const [code, signal] = await exit;

    expect(signal).not.toBe('SIGKILL');
    expect(code === 0 || signal === 'SIGALRM').toBe(true);
  } finally { clearTimeout(timer); }
}, 12000);

const probes = ['seo', 'marketing', 'launch', 'app store', 'outbound outreach', 'Định vị', 'pricing strategy', 'product hunt', 'studies', 'podcasts', 'email', 'zzzunmatched'];

const queries = [...probes, 'caldera', 'a the or', 'ĐỊNH VỊ', 'sales copywriting', 'launch launch', 'campaign', 'sms'];

function answers(words, home) {
  const replies = session(start + ready + words.map(search).join(''), home);

  return replies.slice(1).map(reply => JSON.parse(reply.result.content[0].text));
}

test('resident index includes current local files without writing a derived disk cache', () => {
  const home = mkdtempSync(join(tmpdir(), 'cq-native-'));

  try {
    const playbooks = join(home, 'playbooks');
    mkdirSync(playbooks);
    writeFileSync(join(playbooks, 'case-studies.md'), '# Các nghiên cứu\n\nĐịnh vị. Caldera studies, pricing and outreach.');
    const expected = words => words.map(query => searchKnowledge(query, { playbooks: [playbooks], persistCache: false, packagedIndex: false }));

    expect(answers(queries, home)).toEqual(expected(queries));
    expect(readdirSync(home)).toEqual(['playbooks']);
    writeFileSync(join(playbooks, 'case-studies.md'), '# Zebraquartz');
    expect(answers(['zebraquartz'], home)[0][0].source).toBe('user');
  } finally { rmSync(home, { recursive: true, force: true }); }
});

propTest('UTF-8 request IDs survive a full stdio round trip', { maxRuns: 12 }, property(
  gen.int({ min: 1, max: 64 }), n => {
    const id = '🧭'.repeat(n);

    expect(session(frame(id, 'ping'))[0].id, 'same UTF-16 id').toBe(id);
  },
));

test('an incomplete UTF-8 sequence waits for the next chunk', async () => {
  const child = spawn(server, []);

  try {
    const id = 'à🧭';
    const input = Buffer.from(frame(id, 'ping'));
    const cut = input.indexOf('🧭') + 2;
    const output = new Response(child.stdout).text();

    child.stdin.write(input.subarray(0, cut));
    await Bun.sleep(40);
    child.stdin.end(input.subarray(cut));
    expect(parse(await output)).toEqual([{ jsonrpc: '2.0', id, result: {} }]);
  } finally { child.kill(); }
});

test('every play brief survives transport and native indexing unchanged', () => {
  const home = mkdtempSync(join(tmpdir(), 'cq-brief-'));

  try {
    const calls = loadRoutingContract().plays.map(({ name, intents }, id) => frame(id + 1, 'tools/call', {
      name: 'conquistador_brief', arguments: { task: 'Use Conquistador ' + name + ' for ' + intents[0] },
    }));

    const input = start + ready + calls.join('');

    const baseline = spawnSync(process.execPath, [fileURLToPath(new URL('../mcp/server.mjs', import.meta.url))], {
      cwd: home, env: { PATH: process.env.PATH, CONQUISTADOR_HOME: home, CONQUISTADOR_CACHE: home },
      input, encoding: 'utf8', timeout: 30000, maxBuffer: 16 * 1024 * 1024,
    });

    expect(baseline.status, baseline.stderr).toBe(0);
    const original = parse(baseline.stdout);

    expect(original.length).toBe(calls.length + 1);

    for (const reply of original.slice(1)) expect(reply.result.structuredContent.play).toBeTruthy();
    expect(session(input, home)).toEqual(original);
  } finally { rmSync(home, { recursive: true, force: true }); }
}, 60000);
