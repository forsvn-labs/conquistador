#!/usr/bin/env node
// Exercise local Markdown checks and the real Lavish HTML server.
// node tools/e2e/review.mjs [OUT_DIR]
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAVISH_PACKAGE } from '../review.mjs';

const root = resolve(fileURLToPath(new URL('../../', import.meta.url)));

const out = resolve(process.argv[2] ?? join(root, 'dist/e2e/review'));

const cli = join(root, 'runtime', 'bin', 'conquistador.js');

const sha = spawnSync('git', ['-C', root, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).stdout.trim();

const work = realpathSync(mkdtempSync(join(tmpdir(), 'conquistador-e2e-review-')));

const home = join(work, 'home');

const project = join(work, 'project');

mkdirSync(project, { recursive: true });

mkdirSync(out, { recursive: true });

const env = { ...process.env, CONQUISTADOR_HOME: home };

const checks = [];

const log = [];

function check(id, name, ok, detail = '') {
  checks.push({ id, name, ok: Boolean(ok), detail: String(detail).slice(0, 600) });
  console.log(`${ok ? '✓' : '✗'} ${id} ${name}${detail && !ok ? `  ${String(detail).slice(0, 300)}` : ''}`);
}

function review(args, timeout = 15_000) {
  const result = spawnSync(process.execPath, [cli, 'review', ...args], { cwd: project, env, encoding: 'utf8', timeout });
  log.push(`$ conquistador review ${args.join(' ')}\n[exit ${result.status}]\n${result.stdout}${result.stderr}`);

  return { status: result.status, stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
}

const field = (text, name) => new RegExp(`^${name}: (.+)$`, 'm').exec(text)?.[1]?.trim() ?? '';

const source = join(project, 'draft.md');

const text = 'Pick a day for the call.\n';

writeFileSync(source, text);

const opened = review([source, '--no-open']);

check('R1', 'local review asks a human to review the draft', opened.status === 0 && /approval: pending/.test(opened.stdout) && /human/i.test(opened.stdout), opened.stdout + opened.stderr);

check('R2', 'review leaves the source untouched and creates no session or install',
  readFileSync(source, 'utf8') === text && !existsSync(join(project, '.conquistador')) && !existsSync(home));

writeFileSync(source, 'Unlock the power of our revolutionary, game-changing solution.\n');

const revised = review([source, '--json']);

const report = revised.stdout && JSON.parse(revised.stdout);

check('R3', 'changed text produces findings and no approval', revised.status === 2 && report?.findings?.length && report.approval?.state === 'pending', revised.stdout + revised.stderr);

const kitTarget = join(project, 'review', 'social-posts.html');

const copied = review(['kit', 'social-posts', kitTarget]);

const lavish = review([kitTarget, '--no-open'], 300_000);

const lavishServer = field(lavish.stdout, 'server');

const lavishUrl = /url: "?(http:\/\/127\.0\.0\.1:\d+\/session\/[\w-]+)/.exec(lavish.stdout)?.[1] ?? '';

let answered = 0;

try { answered = (await fetch(lavishUrl || lavishServer, { signal: AbortSignal.timeout(5000) })).status; } catch (error) { answered = error.message; }

check('R4', `a kit template opens in ${LAVISH_PACKAGE} with --no-open`, copied.status === 0 && lavish.status === 0 && Boolean(lavishUrl), lavish.stdout + lavish.stderr);

check('R5', 'the Lavish server answers on its own loopback port', answered === 200, `${lavishUrl || lavishServer}: ${answered}`);

const lavishEnd = review(['end', kitTarget], 300_000);

check('R6', 'end closes the HTML review', lavishEnd.status === 0, lavishEnd.stdout + lavishEnd.stderr);

const result = {
  schema: 'conquistador.e2e.review/v2', at: new Date().toISOString(), sha, node: process.version, platform: `${process.platform}-${process.arch}`,
  lavish: LAVISH_PACKAGE, checks, ok: checks.every(item => item.ok),
};

writeFileSync(join(out, 'report.json'), `${JSON.stringify(result, null, 2)}\n`);

writeFileSync(join(out, 'commands.log'), log.join('\n'));

writeFileSync(join(out, 'report.md'), [
  '# Review E2E', '', `- Commit: ${sha}`, `- Lavish: ${LAVISH_PACKAGE}`, `- Result: ${result.ok ? 'PASS' : 'FAIL'}`, '',
  '| ID | Check | Result |', '|---|---|---|',
  ...checks.map(item => `| ${item.id} | ${item.name} | ${item.ok ? 'pass' : 'FAIL'} |`), '',
].join('\n'));

rmSync(work, { recursive: true, force: true });

console.log(`\n${result.ok ? 'PASS' : 'FAIL'} ${checks.filter(item => item.ok).length}/${checks.length}: ${join(out, 'report.json')}`);

process.exitCode = result.ok ? 0 : 1;
