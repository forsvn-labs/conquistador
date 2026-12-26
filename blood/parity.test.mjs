import { expect, test } from 'bun:test';
import { gen, property } from '@anomaly/tear/pbt';
import { propTest } from '@anomaly/tear/pbt/bun';
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { evaluateGate, parseGate } from '../tools/rubric-gate.mjs';

const library = new URL('../skills/conquistador/', import.meta.url);

const binary = fileURLToPath(new URL('./dist/conquistador-mcp', import.meta.url));

const rubrics = [];

for (const file of readdirSync(library, { recursive: true }).sort()) {
  if (!file.endsWith('.md')) continue;
  const gate = parseGate(readFileSync(new URL(file, library), 'utf8'));

  if (gate) rubrics.push({ rubric: 'conquistador/' + file, gate });
}

function run(input) {
  const result = spawnSync(binary, ['--engine'], { input, encoding: 'utf8', timeout: 3000 });

  if (result.error) throw result.error;
  expect(result.status).toBe(0);

  return JSON.parse(result.stdout);
}

function compare(gate, input) {
  let expected;

  try {
    expected = evaluateGate(gate, input);
  } catch (error) {
    if (!error.usage) throw error;
    expected = { error: error.message };
  }

  expect(run(JSON.stringify({ gate, input }))).toEqual(expected);
}

const scoresFor = (gate, score) => Object.fromEntries(gate.dimensions.map(name => [name, score]));

test('all bundled variants match the original evaluator, including usage errors', () => {
  expect(rubrics.length).toBeGreaterThanOrEqual(20);

  for (const { gate } of rubrics) {
    const { levels, min, max } = gate.scale;

    compare(gate, { scores: {} });
    compare(gate, { variant: 'unknown', scores: {} });

    for (const [variant, rules] of Object.entries(gate.variants)) {
      const scores = scoresFor(gate, levels?.at(-1) ?? max);
      const first = gate.dimensions[0];

      for (const score of levels ?? [min, max / 2, max, max + 1, '7']) {
        compare(gate, { variant, scores: scoresFor(gate, score) });
      }

      compare(gate, { variant, scores: { ...scores, [first]: 'N/A' } });
      compare(gate, { variant, scores: { ...scores, [first]: null } });
      compare(gate, { variant, scores: { unexpected: 0 } });
      compare(gate, { variant, scores, hardFails: ['unknown'] });

      if (gate.hardFails?.length) compare(gate, { variant, scores: {}, hardFails: gate.hardFails });

      for (const optional of rules.notApplicable ?? []) {
        compare(gate, { variant, scores: { ...scores, [optional]: 'N/A' } });
        compare(gate, { variant, scores: { ...scores, [optional]: undefined } });
      }
    }
  }
});

test('level caps, per-dimension floors and escaped keys survive the wire', () => {
  const gate = {
    dimensions: ['Ý "A"', 'B'], scale: { levels: ['fail', 'weak', 'pass'] },
    variants: { default: { minEach: 'weak', minScore: { B: 'pass' }, maxAtLevel: { weak: 1 } } },
  };

  compare(gate, { scores: scoresFor(gate, 'weak') });
  compare(gate, { scores: scoresFor(gate, 'invalid') });
});

const numeric = {
  dimensions: ['A', 'B'], scale: { min: 0, max: 10 },
  variants: { default: { minEach: 2, minScore: { A: 3 }, minTotal: 8, doneAt: 12, concernsBelowEach: 4 } },
};

test('equality at the total and completion thresholds passes each gate', () => {
  for (const score of [4, 6]) compare(numeric, { scores: { A: score, B: score } });
});

test('tiny scores retain the original decimal spelling in failure messages', () => {
  for (const A of [0.00001, 0.000001, 0.000012345, 1.1e-7, Number.MIN_VALUE]) {
    compare(numeric, { scores: { A, B: 0 } });
  }
});

propTest('fractional scores agree across every decision boundary', { maxRuns: 100 }, property(
  gen.int({ min: -1, max: 21 }), gen.int({ min: -1, max: 21 }),
  (a, b) => compare(numeric, { scores: { A: a / 2, B: b / 2 } }),
));

test('invalid UTF-8 and oversized requests cannot return a score', () => {
  for (const frame of [Buffer.from([0xff]), Buffer.alloc(524289, 32)]) {
    const result = spawnSync(binary, ['--engine'], { input: frame, encoding: 'utf8', timeout: 3000 });

    expect(result.stdout).toBe('');
    expect(result.status).not.toBe(0);
  }
});

test('malformed frames never produce a verdict', () => {
  for (const frame of ['', '{}', 'true', '{', '{}{}']) expect(run(frame)).toEqual({ error: 'Invalid scoring request.' });
});

function session(server, messages) {
  const { status, stdout, stderr } = spawnSync(server === binary ? binary : process.execPath, server === binary ? [] : [fileURLToPath(new URL(server, import.meta.url))], {
    input: messages.map(message => JSON.stringify({ jsonrpc: '2.0', ...message })).join('\n') + '\n',
    encoding: 'utf8', timeout: 15000, maxBuffer: 2 ** 22,
  });

  expect(status, stderr).toBe(0);

  return stdout.trim().split('\n').map(line => JSON.parse(line));
}

test('the opt-in MCP matches the existing stdio tool responses', () => {
  const messages = [
    { id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'parity', version: '1' } } },
    { method: 'notifications/initialized' },
    { id: 2, method: 'tools/list' },
    { id: 3, method: 'prompts/list' },
  ];

  for (const { rubric, gate } of rubrics) {
    for (const variant of Object.keys(gate.variants)) {
      const full = scoresFor(gate, gate.scale.levels?.at(-1) ?? gate.scale.max);

      for (const scores of [full, {}, { bad: 1 }]) {
        messages.push({ id: messages.length, method: 'tools/call', params: {
          name: 'conquistador_score', arguments: { rubric, variant, scores },
        } });
      }
    }
  }

  const original = session('../mcp/server.mjs', messages);

  expect(original.length).toBe(messages.length - 1);

  for (let i = 3; i < original.length; i += 3) {
    expect(original[i].result.structuredContent.verdict).toBe('pass');
    expect(original[i + 1].result.structuredContent.verdict).toBe('incomplete');
    expect(original[i + 2].result.isError).toBe(true);
  }

  expect(original[1].result.tools.length).toBe(8);
  expect(original[2].result.prompts.length).toBe(4);
  const pilot = session(binary, messages);

  expect(pilot[1].result.tools.pop().name).toBe('conquistador_workflow');
  expect(pilot).toEqual(original);
});
