// A stated length is a hard limit. In the batch 1 blind comparison (2026-12-05), 8 of 10 losses
// were drafts 5 to 18 words over the requested limit. The checker counts words so an agent and a
// host can prove the count instead of estimating it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { createHash, createHmac } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { extractDocument } from './check/extract.mjs';
import { countWords, parseMaxWords } from './check/word-limit.mjs';
import { runCheck } from './check/index.mjs';
import { createMcpHandler } from './skills-mcp.mjs';
import { issueReceipt } from './check-receipt.mjs';

const words = (text, extension = '.md') => countWords(extractDocument(text, extension));

test('counts the words a reader sees, not Markdown syntax', () => {
  assert.equal(words('# Pricing plan\n\n- **Charge** per club.\n- Test it — then decide.\n'), 9);
  assert.equal(words('---\ntitle: Not counted here\n---\nFive words are in here.\n'), 5);
  assert.equal(words('| Tier | Price |\n| --- | ---: |\n| Pro | $5,000 |\n'), 4);
  assert.equal(words('Read [the pricing RFC](https://example.com/a/b/c) first.\n'), 5);
  assert.equal(words('Rates moved 36%–42% · see `docs`.\n<!-- a hidden note with seven words -->\n'), 5);
  assert.equal(words('```js\nconst notCopy = 1;\n```\nOnly this counts.\n'), 3);
  assert.equal(words('<p>Three <strong>short</strong> words</p>', '.html'), 3);
  assert.equal(words('', '.txt'), 0);
  // Reference-link definitions are link targets, not copy. A footnote definition is copy.
  assert.equal(words('See [pricing] now.\n\n[pricing]: https://example.com/a/b/c "Pricing"\n'), 3);
  assert.equal(words('Read this.[^1]\n\n[^1]: Source two words.\n'), 5);
  assert.equal(words('See [pricing] now.\n\n[pricing]:\n  https://example.com/a/b/c "Pricing"\n'), 3);
  assert.equal(words('[Label]:\nThis line is copy.\n'), 5);
  // CommonMark: a destination on the next line can be relative, with an optional title.
  assert.equal(words('See [pricing] now.\n\n[pricing]:\n  pricing.html\n'), 3);
  assert.equal(words('See [pricing] now.\n\n[pricing]:\n  <pricing page.html> (Pricing)\n'), 3);
  // The extractor drops <...> as a tag; the next copy line must still count.
  assert.equal(words('See [pricing] now.\n[pricing]:\n  <pricing page.html>\nExtra\n'), 4);
  // Without a destination the label is visible text: 1 + 7 words.
  assert.equal(words('[pricing]:\n\nNot a target after a blank line.\n'), 8);
});

test('accepts only whole-number limits from 1 to 10,000', () => {
  for (const good of [1, 120, 10000, '80', ' 80 ']) assert.equal(parseMaxWords(good), Number(String(good).trim()));
  for (const bad of [0, -1, 1.5, 10001, '', 'abc', '12abc', '1e3', null, undefined, true, [80]]) assert.equal(parseMaxWords(bad), null, String(bad));
});

const project = () => {
  const root = mkdtempSync(join(tmpdir(), 'conquistador-word-limit-'));
  writeFileSync(join(root, 'draft.md'), 'One two three four five.\n\nSix seven eight.\n');
  return root;
};
const run = async (args, cwd) => {
  let stdout = '';
  let stderr = '';
  const code = await runCheck(args, { cwd, stdout: { write: text => { stdout += text; } }, stderr: { write: text => { stderr += text; } } });
  return { code, stdout, stderr };
};

test('the CLI fails a draft over --max-words and names the line where the limit is crossed', async () => {
  const root = project();
  for (const args of [['--json', '--max-words', '6', 'draft.md'], ['--json', '--max-words=6', 'draft.md'], ['draft.md', '--max-words', '6', '--json']]) {
    const { code, stdout } = await run(args, root);
    assert.equal(code, 2, args.join(' '));
    const over = JSON.parse(stdout).filter(finding => finding.rule === 'over-word-limit');
    assert.equal(over.length, 1);
    assert.equal(over[0].severity, 'error');
    assert.equal(over[0].line, 3);
    assert.match(over[0].message, /8 words; the limit is 6\. Cut 2\./);
  }
});

test('a draft at the limit passes, and no limit means no length finding', async () => {
  const root = project();
  assert.equal((await run(['--max-words', '8', 'draft.md'], root)).code, 0);
  const { code, stdout } = await run(['--json', 'draft.md'], root);
  assert.equal(code, 0);
  assert.deepEqual(JSON.parse(stdout), []);
});

test('the CLI rejects a missing or invalid limit instead of ignoring it', async () => {
  const root = project();
  for (const args of [['--max-words', 'draft.md'], ['--max-words', '0', 'draft.md'], ['--max-words=1.5', 'draft.md'], ['draft.md', '--max-words'], ['--max-words=8=oops', 'draft.md']]) {
    const { code, stderr } = await run(args, root);
    assert.equal(code, 1, args.join(' '));
    assert.match(stderr, /--max-words/);
  }
});

test('an option that only shares the --max-words prefix is unknown', async () => {
  const root = project();
  for (const args of [['--max-words-extra=6', 'draft.md'], ['--max-wordsy', '6', 'draft.md']]) {
    const { code, stderr } = await run(args, root);
    assert.equal(code, 1, args.join(' '));
    assert.match(stderr, /Unknown option/);
  }
});

test('a waiver or ignore rule cannot hide the word limit', async () => {
  const root = project();
  writeFileSync(join(root, 'draft.md'), '<!-- conquistador-disable over-word-limit, *: agent says fine -->\nOne two three four five six seven eight.\n');
  mkdirSync(join(root, '.conquistador'));
  writeFileSync(join(root, '.conquistador', 'config.json'), JSON.stringify({ check: { ignoreRules: ['over-word-limit'] } }));
  const { code, stdout } = await run(['--json', '--max-words', '6', 'draft.md'], root);
  assert.equal(code, 2);
  assert.equal(JSON.parse(stdout).filter(finding => finding.rule === 'over-word-limit').length, 1);
});

const handler = createMcpHandler({ requireInitialize: false, receiptKey: 'server-only-receipt-key' });
const call = (name, args) => handler({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } });
const text = 'Charge per club, not per seat.\n\nClubs share one account.\n';

test('conquistador_check enforces maxWords and records it in a signed receipt', () => {
  const over = call('conquistador_check', { text, maxWords: 9 }).result.structuredContent;
  assert.equal(over.clean, false);
  assert.equal(over.blocking, 1);
  assert.deepEqual(over.findings.map(finding => finding.rule), ['over-word-limit']);
  assert.equal(over.receipt.maxWords, 9);
  assert.equal(over.receipt.clean, false);

  const fits = call('conquistador_check', { text, maxWords: 10 }).result.structuredContent;
  assert.equal(fits.clean, true);
  assert.equal(fits.receipt.maxWords, 10);
  assert.equal(call('conquistador_check', { text }).result.structuredContent.receipt.maxWords, null);
});

test('conquistador_check rejects an invalid maxWords', () => {
  for (const maxWords of [0, -3, 1.5, 10001, '120', null, true]) {
    const response = call('conquistador_check', { text, maxWords });
    assert.ok(response.error || response.result?.isError, `maxWords ${JSON.stringify(maxWords)} was accepted`);
  }
});

test('verify rejects a receipt checked with a different word limit, or with none', () => {
  const { receipt } = call('conquistador_check', { text, maxWords: 10 }).result.structuredContent;
  const verify = args => call('conquistador_verify', { text, receipt, ...args }).result.structuredContent;
  assert.equal(verify({ maxWords: 10 }).valid, true);
  assert.equal(verify({}).valid, true);
  assert.equal(verify({ maxWords: 20 }).valid, false);
  assert.match(verify({ maxWords: 20 }).reason, /word limit 10, not 20/);

  const plain = call('conquistador_check', { text }).result.structuredContent.receipt;
  const result = call('conquistador_verify', { text, receipt: plain, maxWords: 10 }).result.structuredContent;
  assert.equal(result.valid, false);
  assert.match(result.reason, /no word limit/);

  const raised = call('conquistador_verify', { text, receipt: { ...receipt, maxWords: 500 } }).result.structuredContent;
  assert.equal(raised.valid, false);
  assert.match(raised.reason, /signature/);
});

test('a receipt without a word limit keeps the earlier signature', () => {
  const now = issueReceipt(text, { clean: true, blocking: 0, channel: 'general', format: 'markdown' }, 'key');
  const limited = issueReceipt(text, { clean: true, blocking: 0, channel: 'general', format: 'markdown', maxWords: 10 }, 'key');
  // Receipts issued before the word limit signed [sha256, clean, blocking, channel, format, contextSha256].
  const sha256 = createHash('sha256').update(text).digest('hex');
  const legacy = createHmac('sha256', 'key').update(JSON.stringify([sha256, true, 0, 'general', 'markdown', null])).digest('hex');
  assert.equal(now.signature, legacy);
  assert.equal(now.maxWords, null);
  assert.notEqual(limited.signature, now.signature);
});
