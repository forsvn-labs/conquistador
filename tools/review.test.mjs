import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../runtime/bin/conquistador.js', import.meta.url));

function fixture(t) {
  const cwd = realpathSync(mkdtempSync(join(tmpdir(), 'cq-review-')));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const home = join(cwd, 'home');

  // An empty executable search path prevents network installs, editors and browser launches.
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], {
    cwd, env: { ...process.env, PATH: join(cwd, 'empty'), CONQUISTADOR_HOME: home },
    timeout: 10_000, encoding: 'utf8',
  });

  return { cwd, home, run };
}

test('Markdown review works offline and leaves the human decision pending', t => {
  const { cwd, home, run } = fixture(t);
  const file = join(cwd, 'First draft.markdown');
  const text = 'Pick a day for the call.\n';
  writeFileSync(file, text);
  const result = run('review', file, '--json', '--no-open');
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.deepEqual(report.findings, []);
  assert.equal(report.approval.state, 'pending');
  assert.match(report.next, /human/i);
  assert.equal(readFileSync(file, 'utf8'), text);
  assert.equal(existsSync(home), false);
  assert.equal(existsSync(join(cwd, '.conquistador')), false);
});

test('review reports the same blocking findings as check and requires human review after edits', t => {
  const { cwd, run } = fixture(t);
  const file = join(cwd, 'draft.md');
  writeFileSync(file, 'Unlock the power of our revolutionary, game-changing solution.\n');
  const check = run('check', '--json', file);
  assert.equal(check.status, 2, check.stdout);
  const review = run('review', file, '--json');
  assert.equal(review.status, 2, review.stderr);
  assert.deepEqual(JSON.parse(review.stdout).findings, JSON.parse(check.stdout));
  assert.equal(JSON.parse(review.stdout).approval.state, 'pending');
  writeFileSync(file, 'Pick a day for the call.\n');
  const edited = run('review', file);
  assert.equal(edited.status, 0, edited.stderr);
  assert.match(edited.stdout, /approval: pending/);
  assert.match(edited.stdout, /human/i);
});

test('Markdown never reads or resumes old decisions and rejects session commands', t => {
  const { cwd, run } = fixture(t);
  const file = join(cwd, 'draft.md');
  const sessions = join(cwd, '.conquistador', 'review', 'sessions');
  mkdirSync(sessions, { recursive: true });
  const old = join(sessions, 'previous.approved.md');
  writeFileSync(old, 'Earlier draft');
  writeFileSync(file, '---\ndecision_state: approved\n---\nPick a day for the call.');
  const result = run('review', file, '--json');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).approval.state, 'pending');

  for (const action of ['poll', 'sync', 'end']) {
    const attempt = run('review', action, file);
    assert.equal(attempt.status, 1);
    assert.match(attempt.stderr, /Markdown.*no session/i);
  }

  assert.equal(readFileSync(old, 'utf8'), 'Earlier draft');
});

test('review fails if the requested file cannot be checked', t => {
  const { cwd, run } = fixture(t);
  mkdirSync(join(cwd, 'folder.md'));
  mkdirSync(join(cwd, '.conquistador'));
  writeFileSync(join(cwd, '.conquistador', 'config.json'), JSON.stringify({ check: { ignoreFiles: ['ignored.md'] } }));
  writeFileSync(join(cwd, 'ignored.md'), 'Skipped');
  writeFileSync(join(cwd, 'large.md'), Buffer.alloc(2 * 1024 * 1024 + 1));

  for (const file of ['ignored.md', 'missing.md', 'large.md', 'folder.md']) {
    const attempt = run('review', file, '--json');
    assert.equal(attempt.status, 1, file);
    assert.equal(attempt.stdout, '');
    assert.match(attempt.stderr, /ignored|does not exist|larger than|regular file/i);
  }
});
