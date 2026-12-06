// Pilot of docs/RFC-REQUIREMENTS-SKILLS.md: standalone requirements skills and one workflow.
// The promoted skills ship in skills/. The remaining candidate stays in next/.
// Failure modes, listed before the skills were written:
//  1. a pilot skill folder without SKILL.md, or a front-matter name that differs from its folder;
//  2. a description longer than 200 characters (every description loads in every host session);
//  3. a body over the 3,500-byte budget;
//  4. a missing or reordered requirements section;
//  5. a link that is broken or leaves the skill folder (a copied skill must work alone);
//  6. a lost approval boundary or a lost "never invent" rule;
//  7. "Recommended tools" that require a tool instead of recommending it;
//  8. procedure that the RFC deletes: specialist agents, sequential fallbacks, numbered "Step" lists;
//  9. kept craft (the copy sales-page method) that differs from its source other than the link target;
// 10. a growth-doctrine copy that drifts from the parent's doctrine;
// 11. a legacy ID or `/conquistador <command>` route that stops resolving to its method;
// 12. a workflow chain that drops or reorders a step of the play it replaces, or names a skill
//     that neither a standalone skill nor a parent command provides.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBrief } from './brief.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const shipping = join(root, 'skills');
const candidates = join(root, 'next/skills');
// All batch candidates are promoted. A new candidate goes in next/skills/<name>.
const CANDIDATES = [];
const PROMOTED = ['campaign', 'channels', 'copy', 'diagnose', 'funnel', 'position', 'pricing'];
const folderFor = name => join(CANDIDATES.includes(name) ? candidates : shipping, name);
const workflows = join(root, 'next/workflows');
const parent = join(root, 'skills/conquistador');
const PILOT = [...PROMOTED, ...CANDIDATES];
const SECTIONS = ['Purpose', 'Inputs', 'Evidence', 'Deliverable', 'Acceptance checks', 'Approvals', 'Recommended tools'];
const BODY_BUDGET = 3500;
const read = path => readFileSync(path, 'utf8');
const split = text => {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(match, 'front matter');
  return { front: match[1], body: text.slice(match[0].length) };
};
const field = (front, name) => front.match(new RegExp(`^${name}:\\s*"?(.*?)"?$`, 'm'))?.[1];
const files = directory => readdirSync(directory, { recursive: true }).map(name => join(directory, name)).filter(path => statSync(path).isFile());
const links = text => [...text.replace(/```[\s\S]*?```/g, '').matchAll(/\]\(([^)\s]+)\)/g)].map(match => match[1])
  .filter(target => !/^(?:[a-z]+:|#)/i.test(target)).map(target => target.split('#')[0]);
const bodyOf = name => split(read(join(folderFor(name), 'SKILL.md'))).body;

test('only skills that won their blind comparison are discoverable in the shipped skills directory', () => {
  assert.deepEqual(readdirSync(shipping).sort(), ['conquistador', ...PROMOTED].sort());
  assert.deepEqual(existsSync(candidates) ? readdirSync(candidates).sort() : [], CANDIDATES);
});

for (const name of PILOT) {
  test(`${name}: discoverable skill with a short description and a bounded body`, () => {
    const { front, body } = split(read(join(folderFor(name), 'SKILL.md')));
    assert.equal(field(front, 'name'), name);
    const description = field(front, 'description');
    assert.ok(description && description.length <= 200, `${name} description is ${description?.length} characters`);
    assert.equal(field(front, '  kind'), 'requirements');
    assert.ok(Buffer.byteLength(body) <= BODY_BUDGET, `${name} body is ${Buffer.byteLength(body)} bytes`);
  });

  test(`${name}: requirements sections are present and in order`, () => {
    const headings = [...bodyOf(name).matchAll(/^## (.+)$/gm)].map(match => match[1]);
    assert.deepEqual(headings, SECTIONS);
  });

  test(`${name}: every link resolves inside the skill folder`, () => {
    const folder = folderFor(name);
    for (const path of files(folder).filter(file => file.endsWith('.md'))) {
      for (const target of links(read(path))) {
        const absolute = resolve(dirname(path), target);
        assert.ok(!relative(folder, absolute).startsWith('..') && !relative(folder, absolute).startsWith(sep), `${relative(root, path)} leaves its skill: ${target}`);
        assert.ok(existsSync(absolute), `${relative(root, path)} has a broken link: ${target}`);
      }
    }
  });

  test(`${name}: keeps the approval boundary and the never-invent rule`, () => {
    const body = bodyOf(name);
    const approvals = body.split('## Approvals')[1].split('\n## ')[0];
    assert.match(approvals, /explicit\s+approval/);
    assert.match(approvals, /Never/);
    assert.match(body, /[Nn]ever invent/);
  });

  test(`${name}: tools are recommended, never required`, () => {
    const tools = bodyOf(name).split('## Recommended tools')[1];
    assert.match(tools, /Optional\. Any tool that meets the requirement is fine\./);
    assert.doesNotMatch(tools, /\b(?:must|required|requires|always use|only use)\b/i);
  });

  test(`${name}: carries no deleted procedure`, () => {
    const folder = folderFor(name);
    assert.ok(!existsSync(join(folder, 'agents')) && !existsSync(join(folder, 'fallbacks')) && !existsSync(join(folder, 'scripts')));
    assert.doesNotMatch(bodyOf(name), /^#+ *Step \d|-agent\.md|sequential fallback/im);
  });
}

test('copy keeps the blind-tested sales-page craft word for word', () => {
  const source = join(parent, 'commands/copy/references');
  for (const path of ['sales-argument.md', 'headline-formulas.md', 'copy-review.md', 'examples/direct-response-examples.md']) {
    const original = read(join(source, path)).replace(/\]\(((?:\.\.\/)+)ENTRY\.md\)/g, ']($1SKILL.md)');
    assert.equal(read(join(folderFor('copy'), 'references', path)), original, path);
  }
});

test('growth-doctrine copies match the parent doctrine byte for byte', () => {
  const doctrine = read(join(parent, 'references/growth-doctrine.md'));
  for (const name of ['campaign', 'channels', 'diagnose', 'funnel', 'position']) assert.equal(read(join(folderFor(name), 'references/growth-doctrine.md')), doctrine, name);
});

test('legacy IDs and parent command routes still resolve', () => {
  const options = { root, playbooks: [], persistCache: false, cwd: null };
  const cases = [
    ['use write-copy for our pricing page hero', 'copy'],
    ['/conquistador copy hero for our app', 'copy'],
    ['research-positioning for my saas', 'position'],
    ['/conquistador position our analytics tool', 'position'],
    ['diagnose-growth: signups fell 30% last month', 'diagnose'],
    ['/conquistador diagnose why trials stopped converting', 'diagnose'],
    ['model-growth-funnel for $1M ARR', 'funnel'],
    ['/conquistador funnel for our Q1 target', 'funnel'],
    ['research-channel for our dev tool', 'channels'],
    ['/conquistador channels for our dev tool', 'channels'],
    ['plan-campaign for our v2 launch', 'campaign'],
    ['/conquistador campaign for our win-back offer', 'campaign'],
    ['design-pricing-and-packaging for our SaaS', 'pricing'],
    ['/conquistador pricing for our annual plan', 'pricing'],
  ];
  for (const [task, method] of cases) {
    const brief = createBrief(task, options);
    assert.deepEqual(brief.methods.map(item => item.name), [method], task);
  }
  for (const [task, name] of [
    ['/conquistador gtm for our first campaign', 'gtm'], ['position-to-campaign for our first campaign', 'gtm'],
    ['/conquistador report on our content', 'report'], ['content-performance-review of last month', 'report'],
    ['/conquistador qa our rendered asset', 'qa'], ['creative-asset-review of this poster', 'qa'],
  ]) {
    const { play } = createBrief(task, options);
    assert.equal(play?.name ?? play, name, task);
  }
  for (const task of ['launch-product for our new feature', '/conquistador launch our app on Product Hunt']) {
    const { play } = createBrief(task, options);
    assert.equal(play?.name ?? play, 'launch', task);
  }
});

test('launch workflow keeps the play chain and names only resolvable skills', () => {
  const chain = text => [...split(text).front.matchAll(/\{ (?:skill|command): ([a-z-]+)(?:, mode: [a-z-]+, legacy: ([a-z-]+))?/g)]
    .map(match => match[2] ?? match[1]);
  const workflow = read(join(workflows, 'launch.md'));
  assert.deepEqual(chain(workflow), chain(read(join(parent, 'plays/launch.md'))));
  for (const name of new Set([...split(workflow).front.matchAll(/skill: ([a-z-]+)/g)].map(match => match[1]))) {
    assert.ok(existsSync(join(folderFor(name), 'SKILL.md')) || existsSync(join(parent, 'commands', name, 'ENTRY.md')), name);
  }
  for (const target of links(workflow)) assert.ok(existsSync(resolve(workflows, target)), target);
  assert.match(workflow, /explicit\s+approval/);
});

test('the launch workflow preserves the shorter legacy first-campaign chain', () => {
  const firstCampaign = read(join(workflows, 'launch.md')).split('## First campaign')[1]?.split('\n## ')[0] ?? '';
  const skills = [...firstCampaign.matchAll(/^\d+\. `([a-z]+)`/gm)].map(match => match[1]);
  const legacy = [...split(read(join(parent, 'plays/gtm.md'))).front.matchAll(/command: ([a-z]+)[ ,}]/g)].map(match => match[1]);
  assert.deepEqual(skills, legacy);
});

// Batch 1 and batch 2 (2026-12-05, 2026-12-06): revised funnel drafts took a date from the real
// calendar ("one month left in the year", "December 1–6 sessions"). The briefs gave no date.
test('the funnel skill takes dates and time left only from the user', () => {
  const evidence = bodyOf('funnel').split('## Evidence')[1].split('\n## ')[0];
  assert.match(evidence, /today's date/);
  assert.match(evidence, /time left/);
  assert.match(bodyOf('funnel'), /- [^\n]*date[^\n]*come from the user\?/);
});
