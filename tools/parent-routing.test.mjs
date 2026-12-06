import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createConquistador } from '../api/index.mjs';
import { loadAssignment } from '../hosts/coding-agent/contracts.mjs';
import { skillMethodContext, loadSkillAssets } from '../runtime/src/skill-assets.ts';
import { loadRuntimeCorpus } from '../runtime/src/corpus.ts';
import { createBrief, packBrief } from './brief.mjs';
import { loadRoutingContract } from './routing-contract.mjs';
import { explicitInvocation, invokedCommand } from './request-text.mjs';
const options = { playbooks: [], persistCache: false };
const contract = loadRoutingContract(process.cwd());
const prefixes = ['conquistador ', '/conquistador ', 'Use Conquistador ', '$conquistador:conquistador '];
// Failure modes: prefix-dependent command/workflow selection, lost aliases, empty parent
// falls through, management becomes marketing, explicit choices lose to context, negation ignored.
test('every command and workflow is reachable through each parent invocation', () => {
  for (const name of [...Object.keys(contract.methods), ...contract.plays.map(p => p.name)]) {
    for (const prefix of prefixes) {
      const task = prefix + name, b = createBrief(task, options);
      assert.ok(b.methods?.[0]?.name === name || b.play?.name === name, task);
      if (b.play) assert.ok(b.play.steps.some(step => step.now), task);
    }
  }
});
test('legacy command and play names remain reachable', () => {
  for (const item of [...Object.values(contract.methods), ...contract.plays])
    for (const legacy of item.legacy ?? []) {
      const b = createBrief(`Use Conquistador ${legacy}`, options);
      assert.ok(b.methods?.[0]?.name === item.name || b.play?.name === item.name, legacy);
    }
});
test('plain parent, management and unrecognized explicit requests return bounded parent guidance', () => {
  for (const task of ['Conquistador', '/conquistador', '$conquistador:conquistador', 'Use Conquistador',
    'Conquistador help', 'Conquistador hooks off', 'Conquistador update', 'Conquistador status',
    'Conquistador remove', 'Conquistador unpin docs', 'Conquistador frobnicate']) {
    const brief = createBrief(task, options);
    assert.equal(brief.action, 'brief', task);
    const pack = packBrief(brief);
    assert.equal(pack.structured.action, 'brief', task);
    assert.match(pack.text, /conquistador_methods/);
    assert.match(pack.text, /conquistador --help/);
    assert.doesNotMatch(pack.text, /Continue with the user request without marketing guidance/);
    assert.ok(Buffer.byteLength(JSON.stringify({content:[{type:'text',text:pack.text}],structuredContent:pack.structured})) <= 4000);
  }
});
test('plain invocation activates intentionally; quoted, negated and incidental mentions do not', () => {
  assert.equal(explicitInvocation('Conquistador docs'), true);
  for (const task of ['Do not use Conquistador docs.', 'The example says "Conquistador docs".', 'We compared Conquistador yesterday.']) {
    assert.equal(explicitInvocation(task), false, task);
    assert.equal(invokedCommand(task), null, task);
  }
  for (const prefix of prefixes) {
    const b = createBrief(`${prefix}docs Write a guide to email marketing.`, options);
    assert.equal(b.methods[0]?.name, 'docs');
  }
});

test('natural purpose wording does not become an explicit command, and an opt-out suppresses routing', () => {
  const natural = createBrief('plan a launch', options);
  const invoked = createBrief('Use Conquistador to plan a launch', options);
  assert.equal(invoked.play?.name, natural.play?.name);
  assert.equal(invoked.methods[0]?.name, natural.methods[0]?.name);
  assert.equal(createBrief('Do not use Conquistador. Update the docs.', options).action, 'none');
});

const root = fileURLToPath(new URL('../', import.meta.url));
const skills = join(root, 'skills');
const body = name => readFileSync(join(skills, name, 'SKILL.md'), 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '').trim();
const salesReferences = ['references/sales-argument.md', 'references/headline-formulas.md',
  'references/examples/direct-response-examples.md', 'references/copy-review.md'];
const referenceCases = [
  ['position', 'research-positioning for our product', ['references/growth-doctrine.md']],
  ['copy', 'use write-copy for our pricing page hero', []],
  ['copy', '/conquistador copy Write a sales letter opening', salesReferences],
  ['copy', 'Write a direct-response landing page that sells our subscription', salesReferences],
  ['copy', 'Write a landing page to sell course tickets', salesReferences],
  ['copy', 'Write a landing page for our free newsletter', []],
  ['diagnose', 'diagnose-growth: signups fell 30% last week', ['references/growth-doctrine.md']],
  ['campaign', 'plan-campaign for our v2 launch in three weeks', ['references/growth-doctrine.md']],
  ['pricing', 'design-pricing-and-packaging for our podcast editing app', []],
  ['channels', 'research-channel for our CLI tool for solo developers', ['references/growth-doctrine.md']],
  ['funnel', 'model-growth-funnel for our $50,000 new MRR target in Q1', ['references/growth-doctrine.md']],
];

test('legacy CLI and hosted tool briefs deliver the promoted body and expose every applicable reference', () => {
  const api = createConquistador();
  for (const [name, task, refs] of referenceCases) {
    const cli = execFileSync(process.execPath, ['runtime/bin/conquistador.js', 'brief', task, '--full'], { cwd: root, encoding: 'utf8' });
    assert.ok(cli.includes(body(name)), task);
    for (const size of ['compact', 'full']) {
      const result = api.callTool('conquistador_brief', { task, size });
      assert.equal(result.structuredContent.command, name, task);
      assert.ok(result.content[0].text.includes(body(name)), task);
      const paths = [...result.structuredContent.inlined.map(item => item.path), ...result.structuredContent.situational];
      for (const ref of refs) {
        const path = `skills/conquistador/commands/${name}/${ref}`;
        assert.ok(paths.includes(path), `${size}: ${path}`);
        assert.ok(cli.includes(path), path);
        const resource = api.callTool('conquistador_read', { path });
        assert.ok(resource.content[0].text.includes(readFileSync(join(root, path), 'utf8').trim()), path);
      }
    }
  }
});

test('served steps, app context and team assignments use the tested body and only its applicable references', async () => {
  const corpus = loadRuntimeCorpus(skills);
  for (const [name, task, refs] of referenceCases) {
    const entry = `conquistador/commands/${name}/`;
    const paths = ['ENTRY.md', ...refs];
    const served = skillMethodContext(loadSkillAssets(name, skills), 24000, { task });
    assert.ok(served.includes(body(name)), task);
    assert.deepEqual([...served.matchAll(/<skill-method path="([^"]+)">/g)].map(match => match[1]).sort(), [...paths].sort(), task);
    const app = corpus.resolve(`/conquistador ${name} ${task}`);
    assert.deepEqual(app.fileIds, paths.map(path => entry + path).sort(), task);
    const assigned = await loadAssignment(root, { role: 'outcome', skills: [name], workflows: [], goal: task, knowledgeHandles: [] });
    assert.deepEqual(assigned.methods.map(item => item.path).sort(), paths.map(path => 'skills/' + entry + path).sort(), task);
  }
});

test('first and later workflow steps route to the promoted entries even when a play keeps its own craft', async () => {
  for (const record of contract.plays.filter(play => play.dependencies.some(name => ['campaign', 'channels', 'copy', 'diagnose', 'funnel', 'position', 'pricing'].includes(name)))) {
    const play = record.name;
    for (const step of record.chain.filter(step => ['campaign', 'channels', 'copy', 'diagnose', 'funnel', 'position', 'pricing'].includes(step.command))) {
      assert.ok(step.path.endsWith('/ENTRY.md'), `${play}: ${step.path}`);
    }
    const b = createBrief(`/conquistador ${play}`, options);
    assert.equal(b.play.name, play);
    for (const step of b.play.steps.filter(step => ['campaign', 'channels', 'copy', 'diagnose', 'funnel', 'position', 'pricing'].includes(step.command))) {
      assert.ok(step.path.endsWith(`/${step.command}/ENTRY.md`), `${play} step ${step.step}: ${step.path}`);
      assert.equal(readFileSync(step.absolute, 'utf8').trim(), body(step.command));
      assert.ok(readFileSync(b.play.absolute, 'utf8').includes(`(../commands/${step.command}/ENTRY.md)`), play);
    }
  }
  const outbound = await loadAssignment(root, { role: 'outcome', skills: ['position'], workflows: ['outbound'], goal: 'Find the paying audience', knowledgeHandles: [] });
  assert.ok(outbound.methods.some(item => item.path.endsWith('/position/ENTRY.md')));
  assert.ok(outbound.methods.every(item => !item.path.endsWith('/position/COMMAND.md')));
});

test('small edits with caller context still deliver the complete requirements within the assist budget', () => {
  const api = createConquistador();
  const context = 'A verified product fact. '.repeat(50);
  for (const [name, task] of [['copy', 'Shorten this sales page headline'], ['position', 'Shorten this positioning line']]) {
    const result = api.callTool('conquistador_brief', { task: `/conquistador ${name} ${task}`, context });
    assert.equal(result.structuredContent.mode, 'assist');
    assert.ok(result.content[0].text.includes(body(name)), task);
    assert.ok(Buffer.byteLength(JSON.stringify(result)) <= 4000, task);
    if (result.structuredContent.callerContextStatus === 'included') assert.ok(result.content[0].text.includes(context.trim()));
    else assert.equal(result.structuredContent.callerContextStatus, 'retained-by-caller');
  }
});
