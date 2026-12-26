import { expect, test } from 'bun:test';
import { gen, property } from '@anomaly/tear/pbt';
import { propTest } from '@anomaly/tear/pbt/bun';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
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
