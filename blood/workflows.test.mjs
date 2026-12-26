import { expect, test } from 'bun:test';
import { gen, property } from '@anomaly/tear/pbt';
import { propTest } from '@anomaly/tear/pbt/bun';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createInterface } from 'node:readline';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBrief, knowledgeIndex, searchKnowledge } from '../tools/brief.mjs';
import { createMcpHandler, createMethodAccess } from '../tools/skills-mcp.mjs';
import { createEngine } from './native.mjs';

const engine = createEngine();

const options = { playbooks: [], persistCache: false, cwd: null };

const { contract } = knowledgeIndex(undefined, options);

const run = () => {
  const handler = createMcpHandler({ requireInitialize: false, bundledOnly: true, engine: createEngine() });

  return args => {
    const reply = handler({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'conquistador_workflow', arguments: args } });

    if (reply.error) throw new Error(reply.error.message);

    if (reply.result.isError) throw new Error(reply.result.content[0].text);

    return JSON.parse(reply.result.content[0].text);
  };
};

test('all bundled plays produce the same briefs and execute each declared step', () => {
  expect(contract.plays.length).toBeGreaterThanOrEqual(21);
  const access = createMethodAccess();
  const call = run();

  for (const play of contract.plays) {
    const task = 'Use Conquistador ' + play.name + ' for ' + play.intents[0];
    const brief = createBrief(task, options);

    expect(brief.play.name).toBe(play.name);
    expect(createBrief(task, { ...options, engine })).toEqual(brief);
    let state = call({ play: play.name });

    for (const step of brief.play.steps) {
      expect(state.step).toBe(step.step);
      expect(state.path).toBe(step.path);

      if (step.when) {
        expect(state.status).toBe('condition');
        expect(state.when).toBe(step.when);
        state = call({ token: state.token, action: 'include' });
      }

      expect(state.status).toBe('active');
      expect(state.guidance).toBe(access.read(step.path.slice(7)));
      state = call({ token: state.token, action: 'complete', result: 'Reviewed ' + step.path });
    }

    expect(state.status).toBe('completed');
    expect(state.results).toEqual(brief.play.steps.map(step => 'Reviewed ' + step.path));
    expect(state.token).toBeUndefined();
  }
});

test('a stale, foreign or invalid reply cannot advance a run', () => {
  const call = run();

  expect(() => call({ play: '../launch' })).toThrow();
  const start = call({ play: 'launch' });

  expect(() => call({ token: start.token, action: 'complete', result: 'early' })).toThrow();
  const skip = { token: start.token, action: 'skip' };

  expect(() => run()(skip)).toThrow();
  const next = call(skip);

  expect(next.step).toBe(2);
  expect(next.results).toEqual([null]);
  expect(() => call(skip)).toThrow();
  expect(() => call({ token: next.token, action: 'skip' })).toThrow();
  expect(() => call({ token: next.token, action: 'complete', result: ' ' })).toThrow();
  expect(() => call({ token: next.token, action: 'complete', result: 'x'.repeat(8001) })).toThrow();
  expect(call({ token: next.token, action: 'complete', result: 'Ready' }).results).toEqual([null, 'Ready']);
});

const terms = ['seo', 'sms', 'product', 'launch', 'email', 'outreach', 'mobile', 'developer', 'pricing', 'inbox', 'copy'];

propTest('ranked results preserve scores and order', { maxRuns: 50 }, property(
  gen.int({ min: 0, max: terms.length ** 2 - 1 }),
  i => {
    const query = terms[i % terms.length] + ' ' + terms[Math.floor(i / terms.length)];

    expect(searchKnowledge(query, { ...options, engine }), 'matching paths and scores').toEqual(searchKnowledge(query, options));
  },
));

test('search includes local playbooks only in the requested index', () => {
  const home = mkdtempSync(join(tmpdir(), 'cq-playbooks-'));

  try {
    mkdirSync(join(home, 'custom'));
    writeFileSync(join(home, 'custom', 'caldera.md'), '# Caldera\nA caldera test.');
    const custom = { ...options, playbooks: [join(home, 'custom')] };

    expect(searchKnowledge('caldera', { ...custom, engine })[0].source).toBe('user');
    expect(searchKnowledge('caldera', { ...options, engine })).toEqual(searchKnowledge('caldera', options));
  } finally { rmSync(home, { recursive: true, force: true }); }
});

function session(path, calls, home) {
  const requests = [
    { id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'pilot', version: '1' } } },
    { method: 'notifications/initialized' },
    ...calls.map(([tool, args], i) => ({ id: i + 2, method: 'tools/call', params: { name: 'conquistador_' + tool, arguments: args } })),
  ];

  const result = spawnSync('node', [fileURLToPath(new URL(path, import.meta.url))], {
    cwd: home, env: { PATH: process.env.PATH, CONQUISTADOR_HOME: home, CONQUISTADOR_CACHE: home },
    input: requests.map(request => JSON.stringify({ jsonrpc: '2.0', ...request })).join('\n') + '\n',
    encoding: 'utf8', timeout: 20000, maxBuffer: 8 ** 8,
  });

  expect(result.status, result.stderr).toBe(0);

  return result.stdout.trim().split('\n').map(line => JSON.parse(line).result);
}

test('stdio search, play briefs and relative reads match the original MCP', () => {
  const home = mkdtempSync(join(tmpdir(), 'cq-mcp-'));

  try {
    const calls = [
      ...['landing', 'launch', 'outbound'].map(name => ['brief', { task: 'Use Conquistador ' + name + ' for ' + contract.plays.find(p => p.name === name).intents[0] }]),
      ...['copy copy', 'ads', 'product hunt launch', 'zzzzunmatched', 'a the to', 'SMS', 'định vị'].map(query => ['search', { query }]),
      ['read', { from: 'conquistador/plays/launch.md', path: '../commands/campaign/ENTRY.md' }],
    ];

    const baseline = session('../mcp/server.mjs', calls, home);

    expect(baseline.length).toBe(calls.length + 1);

    for (const response of baseline) expect(response.isError).toBeUndefined();
    expect(session('./server.mjs', calls, home)).toEqual(baseline);
  } finally { rmSync(home, { recursive: true, force: true }); }
});

test('Blood resolves library links before the host opens a file', () => {
  const from = 'skills/conquistador/plays/launch.md';

  expect(engine.libraryPath('../commands/copy/ENTRY.md', from)).toBe('conquistador/commands/copy/ENTRY.md');
  expect(engine.libraryPath(from)).toBe('conquistador/plays/launch.md');
  expect(() => engine.libraryPath('../../../other.md', from)).toThrow();
  expect(() => engine.libraryPath('../commands/copy/ENTRY.md/', from)).toThrow();
});

test('three interactive stdio runs carry real search evidence to completion', async () => {
  const home = mkdtempSync(join(tmpdir(), 'cq-run-'));

  const child = spawn('node', [fileURLToPath(new URL('./server.mjs', import.meta.url))], {
    cwd: home, env: { PATH: process.env.PATH, CONQUISTADOR_HOME: home, CONQUISTADOR_CACHE: home },
  });

  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  let id = 0;
  const send = message => child.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...message }) + '\n');

  const rpc = async (method, params) => {
    send({ id: ++id, method, params });
    const line = await lines.next();
    const reply = JSON.parse(line.value);

    expect(reply.id).toBe(id);
    expect(reply.error).toBeUndefined();
    expect(reply.result.isError, reply.result.content?.[0].text).toBeUndefined();

    return reply.result;
  };

  const call = async (name, args) => {
    const value = await rpc('tools/call', { name: 'conquistador_' + name, arguments: args });

    return JSON.parse(value.content[0].text);
  };

  try {
    await rpc('initialize', { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'agent', version: '1' } });
    send({ method: 'notifications/initialized' });

    for (const play of ['landing', 'launch', 'outbound']) {
      const record = contract.plays.find(item => item.name === play);
      const task = 'Use Conquistador ' + play + ' for ' + record.intents[0];
      const brief = await rpc('tools/call', { name: 'conquistador_brief', arguments: { task } });

      expect(brief.structuredContent.play).toBe(play);
      let current = await call('workflow', { play });
      const expected = [];

      for (const stage of record.chain) {
        if (stage.when && play !== 'landing') {
          current = await call('workflow', { token: current.token, action: 'skip' });
          expected.push(null);
          continue;
        }

        if (stage.when) current = await call('workflow', { token: current.token, action: 'include' });
        expect(current.status).toBe('active');
        const reference = await rpc('tools/call', { name: 'conquistador_read', arguments: { path: current.path } });

        expect(current.guidance).toBe(reference.content[0].text);
        const [best] = await call('search', { query: play + ' ' + (stage.command ?? stage.method) });
        const result = best.path + ' — ' + best.title;

        expected.push(result);
        current = await call('workflow', { token: current.token, action: 'complete', result });
        expect(current.results).toEqual(expected);
      }

      expect(current.status).toBe('completed');
      expect(current.results).toEqual(expected);
    }
  } finally {
    child.stdin.end();
    child.kill();
    rmSync(home, { recursive: true, force: true });
  }
}, 60000);

test('missing guidance and oversized replies preserve the last usable workflow token', () => {
  const empty = mkdtempSync(join(tmpdir(), 'cq-unavailable-'));

  try {
    const advance = engine.createWorkflow();
    const root = fileURLToPath(new URL('..', import.meta.url));
    const access = createMethodAccess();
    const start = JSON.parse(advance({ play: 'launch' }, root, access, 524288));
    const reply = { token: start.token, action: 'skip' };

    expect(() => advance(reply, root, createMethodAccess(empty), 524288)).toThrow();
    expect(() => advance(reply, root, access, 1050)).toThrow('Workflow response too large');
    const next = JSON.parse(advance(reply, root, access, 524288));

    expect(next.step).toBe(2);
    expect(next.command).toBe('campaign');
    expect(next.results).toEqual([null]);
    expect(() => advance(reply, root, access, 524288)).toThrow();
  } finally { rmSync(empty, { recursive: true, force: true }); }
});
