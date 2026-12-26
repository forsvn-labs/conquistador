import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { accessSync, constants } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadRoutingContract } from '../tools/routing-contract.mjs';
import { isThinPlay, requirementsFiles } from '../tools/method-policy.mjs';

const binary = fileURLToPath(new URL('./dist/conquistador-mcp', import.meta.url));

const usage = message => Object.assign(new Error(message), { usage: true });

function standalone(frame) {
  const result = spawnSync(binary, ['--engine'], {
    input: JSON.stringify(frame),
    encoding: 'utf8',
    env: {},
    timeout: 3000,
    maxBuffer: 524288,
  });

  if (result.status !== 0 || !result.stdout) throw usage('The Blood engine could not process this request.');
  const report = JSON.parse(result.stdout);

  if (report?.error) throw usage(report.error);

  return report;
}

// Keep the original tokenizer, file access checks and index cache in the host.
// Only numeric postings and document kinds cross the process boundary.
function retrieve(index, words, search, request) {
  const docs = [...index.docs, ...index.users];

  if (search) docs.sort((a, b) => a.key.localeCompare(b.key));

  const query = {
    op: 'rank', search, total: index.total, average: index.averageLength,
    df: words.map(({ word }) => index.df.get(word) ?? 0),
    named: words.map(({ named }) => named),
  };

  const batches = [];
  let rows = [];
  let bytes = 0;

  for (const [id, doc] of docs.entries()) {
    const hits = [];
    const names = [];

    for (const [i, { word }] of words.entries()) {
      const frequency = doc.tf.get(word);

      if (frequency) hits.push([i, frequency]);

      if (doc.nameTerms.has(word)) names.push(i);
    }

    if (!hits.length && !names.length) continue;
    const row = { id, size: doc.bytes, length: doc.length, kind: doc.kind, names, hits };
    const size = Buffer.byteLength(JSON.stringify(row)) + 1;

    // Leave room for term statistics, even for an 8000-character brief.
    if (bytes + size > 400000 && rows.length) {
      batches.push(request({ ...query, rows }));
      rows = [];
      bytes = 0;
    }

    rows.push(row);
    bytes += size;
  }

  if (rows.length) batches.push(request({ ...query, rows }));
  const results = batches.flat();

  if (search && batches.length > 1) results.sort((a, b) => b.score - a.score || a.id - b.id);

  return results.map(({ id, score }) => ({ doc: docs[id], score }));
}

function rank(index, words, request) {
  const scores = new Map(retrieve(index, words, false, request).map(({ doc, score }) => [doc, score]));

  return doc => scores.get(doc) ?? 0;
}

function plan(play, prompt, request) {
  const stages = play.chain.map(step => ({
    path: step.path, command: Boolean(step.command), conditional: Boolean(step.when),
    promoted: Boolean(requirementsFiles(step.command, prompt)),
  }));

  return request({ op: 'plan', thin: isThinPlay(play.name), stages });
}

const workflowTool = {
  name: 'conquistador_workflow',
  description: 'Run a bundled play in this session. Start with play from a brief. For each reply use only the latest token. At condition, include or skip based on facts. At active, follow guidance and complete with a result. Save the results before disconnecting. Never authorizes external actions.',
  inputSchema: {
    type: 'object', additionalProperties: false, required: [],
    properties: {
      play: { type: 'string', maxLength: 100 },
      token: { type: 'string', maxLength: 36 },
      action: { type: 'string', enum: ['include', 'skip', 'complete'] },
      result: { type: 'string', maxLength: 8000 },
    },
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
};

function start(name, root, request) {
  const play = loadRoutingContract(root).plays.find(item => item.name === name);

  if (!play) throw usage('Choose a bundled play from conquistador_methods.');

  return { play, paths: plan(play, '', request).paths, included: false, results: [] };
}

function workflow(runs, request, args, root, access, limit) {
  const now = Date.now();

  for (const [key, run] of runs) if (run.expires <= now) runs.delete(key);
  const initial = args.play !== undefined;

  if (initial && (Object.keys(args).length !== 1 || runs.size >= 32)) throw usage('Start with only a play name. At most 32 runs can be active.');

  if (!initial && (!runs.has(args.token) || !workflowTool.inputSchema.properties.action.enum.includes(args.action))) {
    throw usage('Use a current session token and an action.');
  }

  if (args.result !== undefined && (args.action !== 'complete' || args.result.length > 8000)) throw usage('Only complete accepts a result, up to 8000 characters.');
  const run = initial ? start(args.play, root, request) : runs.get(args.token);
  const { play, paths } = run;

  const { status, results, included } = request({
    op: 'advance', conditions: play.chain.map(step => Boolean(step.when)),
    results: run.results, included: run.included, action: initial ? 'start' : args.action, output: args.result ?? '',
  });

  const reply = { play: play.name, status, results };

  if (status !== 'completed') {
    const index = results.length;
    const stage = play.chain[index];
    const path = paths[index];

    Object.assign(reply, stage, { path, step: index + 1, token: randomUUID() });

    if (status === 'active') reply.guidance = access.read(path.replace(/^skills\//, ''));
  }

  // Do not consume the last usable token if reading or encoding fails.
  const text = JSON.stringify(reply);

  if (Buffer.byteLength(JSON.stringify({ content: [{ type: 'text', text }] })) > limit - 1024) throw usage('Workflow response too large. Shorten your result.');
  runs.delete(args.token);

  if (reply.token) runs.set(reply.token, { play, paths, results, included, expires: now + 3600000 });

  return text;
}

export function createEngine(request = standalone) {
  accessSync(binary, constants.X_OK);

  return {
    libraryPath(path, from) {
      const resolved = request({ op: 'resolve', path, from });

      if (!resolved) throw new Error('Invalid path');

      return resolved;
    },
    evaluateGate: (gate, input) => request({ gate, input }),
    rank: (index, words) => rank(index, words, request),
    search: (index, words) => retrieve(index, words, true, request),
    plan: (play, prompt) => plan(play, prompt, request),
    workflowTool,
    createWorkflow() {
      const runs = new Map();

      return (...args) => workflow(runs, request, ...args);
    },
  };
}
