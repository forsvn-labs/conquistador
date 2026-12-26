import { expect, test } from 'bun:test';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { issueReceipt, verifyReceipt } from '../tools/check-receipt.mjs';

const binary = new URL('./dist/conquistador-mcp', import.meta.url);

const key = 'local-interoperability-example';

function run(calls) {
  const home = mkdtempSync(join(tmpdir(), 'cq-alone-'));

  try {
    const path = join(home, 'mcp');
    copyFileSync(binary, path);
    mkdirSync(join(home, 'playbooks'));
    writeFileSync(join(home, 'playbooks', 'lemongrass.md'), '# Lemongrass\n\nLemongrass campaign.');

    const messages = [
      { id: 0, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: {} } },
      { method: 'notifications/initialized' },
      ...calls.map(([tool, args], i) => ({ id: i + 1, method: 'tools/call', params: { name: 'conquistador_' + tool, arguments: args } })),
    ];

    const result = spawnSync(path, [], {
      cwd: home, env: { PATH: '', HOME: home, CONQUISTADOR_HOME: home, CONQUISTADOR_RECEIPT_KEY: key }, timeout: 20000,
      input: messages.map(m => JSON.stringify({ jsonrpc: '2.0', ...m })).join('\n') + '\n', encoding: 'utf8',
    });

    expect(result.status, result.stderr).toBe(0);
    const replies = result.stdout.trim().split('\n').map(line => JSON.parse(line));

    expect(replies.length).toBe(calls.length + 1);

    return replies.slice(1).map(row => row.result);
  } finally { rmSync(home, { recursive: true, force: true }); }
}

const data = reply => JSON.parse(reply.content[0].text);

test('one executable serves all nine tools without a runtime or checkout', () => {
  const text = 'One two three.';
  const receipt = issueReceipt(text, { clean: true, blocking: 0, channel: 'general', format: 'markdown' }, key);

  const [methods, files, read, brief, workflow, score, search, check, verify, changed, outside] = run([
    ['methods', {}], ['files', { method: 'campaign' }], ['read', { path: 'conquistador/commands/campaign/ENTRY.md' }],
    ['brief', { task: 'Write a launch email for our new calendar app', context: 'Calendar app' }],
    ['workflow', { play: 'launch' }],
    ['score', { rubric: 'conquistador/commands/outreach/references/copy-validation-rubric.md', variant: 'ready', scores: {} }],
    ['search', { query: 'lemongrass' }], ['check', { text, maxWords: 2 }], ['verify', { text, receipt }],
    ['verify', { text: text + '!', receipt }], ['read', { path: '../mcp' }],
  ]);

  expect(data(methods).plays.length).toBeGreaterThanOrEqual(21);
  expect(data(files).files).toContain('conquistador/commands/campaign/ENTRY.md');
  expect(read.content[0].text.length).toBeGreaterThan(80);
  expect(brief.structuredContent.command).toBe('copy');
  expect(data(workflow).status).toBe('condition');
  expect(score.structuredContent.verdict).toBe('incomplete');
  expect(data(search)[0].source).toBe('user');
  expect(check.structuredContent.clean).toBe(false);
  expect(verifyReceipt(text, check.structuredContent.receipt, key).valid).toBe(true);
  expect(verify.structuredContent.valid).toBe(true);
  expect(changed.structuredContent.valid).toBe(false);
  expect(outside.isError).toBe(true);
});

test('checks catch unsupported claims, channel limits, placeholders and changed inputs', () => {
  const text = 'Keep the first line.';
  const receipt = issueReceipt(text, { clean: true, blocking: 0, channel: 'general', format: 'markdown', maxWords: 10, context: 'proof' }, key);

  const [clean, bad, long, email, forged, mismatch, wordLimit, html] = run([
    ['check', { text }],
    ['check', { text: 'Unlock 50% faster delivery. TODO', context: 'Delivery by courier.' }],
    ['check', { text: 'x'.repeat(281), channel: 'x' }],
    ['check', { text: 'Get started', channel: 'email' }],
    ['verify', { text, receipt: { ...receipt, clean: false } }],
    ['verify', { text, receipt, context: 'different' }],
    ['verify', { text, receipt, maxWords: 5 }],
    ['check', { text: '<p>One two</p><script>hidden text</script>', format: 'html', maxWords: 2 }],
  ]).map(row => row.structuredContent);

  expect(clean.clean).toBe(true);
  expect(bad.findings.map(f => f.rule)).toEqual(expect.arrayContaining(['ai-unlock', 'claim-number-unsourced', 'claim-placeholder', 'claim-not-in-context']));
  expect(long.findings.some(f => f.rule === 'x-length')).toBe(true);
  expect(email.findings.some(f => f.rule === 'email-unsubscribe-missing')).toBe(true);
  expect([forged.valid, mismatch.valid, wordLimit.valid]).toEqual([false, false, false]);
  expect(html.findings.some(f => f.rule === 'over-word-limit')).toBe(false);
});
