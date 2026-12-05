import { spawn, spawnSync } from 'node:child_process';
import { spawnCommand } from './spawn.mjs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { NODE_TEST_FILES } from './test-shards.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
if (Number(process.versions.node.split('.')[0]) < 24) throw new Error('Use Node 24 or later.');
const npm = 'npm';
function run(command, args, cwd = root) {
  const { file, args: fileArgs, options } = spawnCommand(command, args);
  const result = spawnSync(file, fileArgs, { cwd, stdio: 'inherit', timeout: 600_000, ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
function runParallel(jobs) {
  return Promise.all(jobs.map(({ label, command, args, cwd = root }) => new Promise((done, fail) => {
    const { file, args: fileArgs, options } = spawnCommand(command, args);
    const child = spawn(file, fileArgs, { cwd, stdio: ['ignore', 'pipe', 'pipe'], ...options });
    let output = '';
    child.stdout.on('data', chunk => { output += chunk; });
    child.stderr.on('data', chunk => { output += chunk; });
    child.on('error', fail);
    child.on('close', (code, signal) => done({ label, status: signal ? 1 : (code ?? 1), output }));
  }))).then(results => {
    for (const item of results) {
      if (item.output.trim()) process.stdout.write(`[${item.label}]\n${item.output}`);
    }
    const failed = results.filter(item => item.status !== 0);
    if (failed.length) {
      for (const item of failed) console.error(`FAILED [${item.label}] (exit ${item.status})`);
      process.exit(failed[0].status || 1);
    }
  });
}
const [task, ...extra] = process.argv.slice(2);
if (extra.length) throw new Error('Use bootstrap, build, or test without extra arguments.');
if (task === 'bootstrap') {
  await runParallel([
    { label: 'root', command: npm, args: ['install', '--ignore-scripts', '--package-lock=false', '--no-audit', '--no-fund'] },
    ...['runtime', 'catalog', 'evals'].map(module => ({
      label: module,
      command: npm,
      args: ['ci', '--ignore-scripts', '--no-audit', '--no-fund'],
      cwd: resolve(root, module),
    })),
  ]);
} else if (task === 'build') {
  await runParallel([
    { label: 'runtime:build', command: npm, args: ['run', 'build'], cwd: resolve(root, 'runtime') },
    { label: 'runtime:typecheck', command: npm, args: ['run', 'typecheck:public'], cwd: resolve(root, 'runtime') },
    { label: 'catalog:typecheck', command: npm, args: ['run', 'typecheck'], cwd: resolve(root, 'catalog') },
  ]);
} else if (task === 'test') {
  // Every knowledge file must appear in its method's generated playbook map.
  run(process.execPath, ['tools/knowledge-map.mjs', '--check']);
  // Each declared copy of a shared method file must equal its one editable source.
  run(process.execPath, ['tools/method-copies.mjs', '--check']);
  run(process.execPath, ['--test', ...NODE_TEST_FILES]);
  for (const module of ['runtime', 'catalog', 'evals']) run(npm, ['test'], resolve(root, module));
  run(npm, ['run', 'catalog:check'], resolve(root, 'catalog'));
  run(npm, ['run', 'example:local'], resolve(root, 'evals'));
} else {
  throw new Error('Usage: node tools/dev.mjs bootstrap|build|test');
}
