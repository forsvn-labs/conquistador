import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const timingsPath = resolve(root, 'tools/test-timings.json');

export const NODE_TEST_FILES = [
  'tools/dev.test.mjs',
  'tools/render-diagram.test.mjs',
  'tools/explicit-docs.test.mjs',
  'tools/docs-loading.test.mjs',
  'tools/docs-natural-routing.test.mjs',
  'tools/parent-routing.test.mjs',
  'tools/method-copies.test.mjs',
  'tools/search-index.test.mjs',
  'tools/signals.test.mjs',
  'tools/behavior-contract.test.mjs',
  'tools/front-door.test.mjs',
  'tools/onboard.test.mjs',
  'tools/bot-pack.test.mjs',
  'tools/plugin-payload.test.mjs',
  'tools/installer-reach.test.mjs',
  'tools/conquistador-hook.test.mjs',
  'tools/project-installation.test.mjs',
  'tools/install.test.mjs',
  'tools/context-selection.test.mjs',
  'tools/routing-contract.test.mjs',
  'tools/proactive.test.mjs',
  'tools/plugin-contracts.test.mjs',
  'tools/setup.test.mjs',
  'tools/setup-portability.test.mjs',
  'tools/lazy-discovery.test.mjs',
  'tools/setup-entry.test.mjs',
  'tools/installation-doctor.test.mjs',
  'tools/content-learning-contracts.test.mjs',
  'tools/skills-mcp.test.mjs',
  'tools/agent-tools.test.mjs',
  'tools/mcp-http.test.mjs',
  'tools/mcp-worker.test.mjs',
  'tools/hosted-keys.test.mjs',
  'tools/login-keys.test.mjs',
  'tools/hosted-brief.test.mjs',
  'tools/score-compact.test.mjs',
  'tools/check-receipt.test.mjs',
  'tools/review.test.mjs',
  'hosts/coding-agent/orchestrate.test.mjs',
  'hosts/coding-agent/operator.test.mjs',
  'hosts/coding-agent/operator-experience.test.mjs',
  'tools/package-boundary.test.mjs',
  'tools/domain-package.test.mjs',
  'tools/conquistador-mode.test.mjs',
  'tools/integration-releases.test.mjs',
  'tools/onboarding.test.mjs',
  'tools/growth-diagnosis.e2e.test.mjs',
  'tools/outreach-craft.test.mjs',
  'tools/shared-writing.test.mjs',
  'tools/growth-doctrine.test.mjs',
  'tools/copy-pass-through.test.mjs',
  'tools/social-craft.test.mjs',
  'tools/ads-craft.test.mjs',
  'tools/thin-default.test.mjs',
  'tools/thin-surfaces.test.mjs',
  'tools/requirements-skills.test.mjs',
  'tools/distill.test.mjs',
  'tools/check-ai-tells.test.mjs',
  'tools/facts-channels.test.mjs',
  'tools/freshness.test.mjs',
];

const DEFAULT_WEIGHT_MS = 2000;

export function loadTimings() {
  if (!existsSync(timingsPath)) return {};
  const parsed = JSON.parse(readFileSync(timingsPath, 'utf8'));

  return parsed?.files instanceof Object ? parsed.files : {};
}

export function partitionShards(files, totalShards, timings = loadTimings()) {
  if (!Number.isInteger(totalShards) || totalShards < 1) {
    throw new Error(`Invalid shard count: ${totalShards}`);
  }

  const buckets = Array.from({ length: totalShards }, () => ({ weight: 0, files: [] }));

  const ranked = files
    .map((file, index) => ({ file, index, weight: Number(timings[file]) > 0 ? Number(timings[file]) : DEFAULT_WEIGHT_MS }))
    .sort((a, b) => b.weight - a.weight || a.index - b.index);

  for (const item of ranked) {
    let target = 0;

    for (let i = 1; i < buckets.length; i += 1) {
      if (buckets[i].weight < buckets[target].weight) target = i;
    }

    buckets[target].files.push(item.file);
    buckets[target].weight += item.weight;
  }

  return buckets;
}

export function verifyCompleteness(totalShards, files = NODE_TEST_FILES, timings = loadTimings()) {
  const buckets = partitionShards(files, totalShards, timings);
  const seen = new Map();

  for (let i = 0; i < buckets.length; i += 1) {
    for (const file of buckets[i].files) {
      seen.set(file, (seen.get(file) ?? 0) + 1);
    }
  }

  const expected = new Set(files);
  const missing = files.filter(file => !seen.has(file));
  const duplicates = [...seen.entries()].flatMap(([file, count]) => count > 1 ? [file] : []);
  const extra = [...seen.keys()].filter(file => !expected.has(file));
  const nonexistent = files.filter(file => !existsSync(resolve(root, file)));

  if (missing.length || duplicates.length || extra.length || nonexistent.length || seen.size !== files.length) {
    throw new Error(
      `Shard completeness failed: expected=${files.length}, covered=${seen.size}, ` +
      `missing=${missing.join(',') || 'none'}, duplicates=${duplicates.join(',') || 'none'}, ` +
      `extra=${extra.join(',') || 'none'}, nonexistent=${nonexistent.join(',') || 'none'}`
    );
  }

  return buckets;
}

function runNodeTest(files) {
  return new Promise((resolveExit, reject) => {
    const child = spawn(process.execPath, ['--test', ...files], { cwd: root, stdio: 'inherit' });
    child.on('error', reject);
    child.on('close', (code, signal) => resolveExit(signal ? 1 : (code ?? 1)));
  });
}

function measureFile(file) {
  return new Promise((resolveResult, reject) => {
    const started = performance.now();
    const child = spawn(process.execPath, ['--test', file], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', chunk => { stderr += chunk; });
    child.on('error', reject);
    child.on('close', code => {
      resolveResult({ file, ms: Math.max(1, Math.round(performance.now() - started)), code: code ?? 1, stderr });
    });
  });
}

async function measureAll(concurrency) {
  const results = new Array(NODE_TEST_FILES.length);
  let next = 0;
  const workers = Math.min(concurrency, NODE_TEST_FILES.length);
  await Promise.all(Array.from({ length: workers }, async () => {
    while (next < NODE_TEST_FILES.length) {
      const index = next;
      next += 1;
      const entry = await measureFile(NODE_TEST_FILES[index]);
      results[index] = entry;
      console.log(`${entry.code === 0 ? 'pass' : 'FAIL'}  ${String(entry.ms).padStart(6)} ms  ${entry.file}`);
    }
  }));
  const failed = results.filter(entry => entry.code !== 0);

  if (failed.length) {
    for (const entry of failed) console.error(`FAILED ${entry.file}:\n${entry.stderr}`);
    process.exit(1);
  }

  const files = Object.fromEntries(results.map(entry => [entry.file, entry.ms]));
  writeFileSync(timingsPath, `${JSON.stringify({ schema: 'conquistador.test-timings/v1', files }, null, 2)}\n`);
  console.log(`Wrote ${results.length} file timings to ${timingsPath}`);
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const argv = process.argv.slice(2);

  const option = (name, fallback = '') => {
    const direct = argv.find(arg => arg.startsWith(`${name}=`));

    if (direct !== undefined) return direct.slice(name.length + 1);
    const index = argv.indexOf(name);

    return index >= 0 ? argv[index + 1] : fallback;
  };

  if (argv.includes('--measure')) {
    const jobs = Number(option('--jobs', String(Math.min(4, Math.max(1, availableParallelism())))));
    await measureAll(jobs);
  } else if (argv.includes('--check')) {
    const total = Number(option('--shards', '4'));
    const buckets = verifyCompleteness(total);
    console.log(`Shard completeness verified: ${NODE_TEST_FILES.length} files across ${total} shards (0 missing, 0 duplicates).`);
    buckets.forEach((bucket, index) => {
      console.log(`  shard ${index + 1}/${total}: ${bucket.files.length} files, est ${(bucket.weight / 1000).toFixed(1)}s`);
    });
  } else {
    const shardArg = option('--shard', '');
    const match = /^(\d+)\/(\d+)$/.exec(shardArg);

    if (!match) {
      console.error('Usage: node tools/test-shards.mjs --shard K/N | --check --shards N | --measure');
      process.exit(2);
    }

    const shardIndex = Number(match[1]);
    const totalShards = Number(match[2]);

    if (totalShards < 1 || shardIndex < 1 || shardIndex > totalShards) {
      throw new Error(`Invalid shard range: ${shardArg}`);
    }

    const buckets = verifyCompleteness(totalShards);
    const bucket = buckets[shardIndex - 1];
    console.log(`Running shard ${shardIndex}/${totalShards}: ${bucket.files.length} files (est ${(bucket.weight / 1000).toFixed(1)}s)`);
    const exitCode = await runNodeTest(bucket.files);
    process.exit(exitCode);
  }
}
