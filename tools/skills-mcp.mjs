import { constants, openSync, closeSync, readSync, fstatSync, lstatSync, realpathSync, opendirSync, readFileSync } from 'node:fs';
import { dirname, join, extname, posix, relative, sep } from 'node:path';
import { createBrief, packBrief, searchKnowledge } from './brief.mjs';
import { commandDocumentFor, isThinCommand, isThinPlay } from './method-policy.mjs';
import { checkDocument, counted } from './check/index.mjs';
import { channels, detectChannel, normalizeChannel } from './check/channels.mjs';
import { extractDocument } from './check/extract.mjs';
import { contextClaims } from './check/context-claims.mjs';
import { MAX_WORD_LIMIT } from './check/word-limit.mjs';
import { evaluateGate, parseGate } from './rubric-gate.mjs';
import { issueReceipt, verifyReceipt } from './check-receipt.mjs';
import { packageRootOf } from './module-root.mjs';

export const LIMITS = Object.freeze({ request: 65536, file: 262144, response: 524288, files: 256, depth: 12, methods: 128, entries: 2048, context: 8000, checkText: 60000, checkFindings: 100 });

const checkFormats = { markdown: '.md', html: '.html', text: '.txt' };

// A message the caller can act on. Other failures keep the generic text so paths and internals stay private.
const usageError = message => Object.assign(new Error(message), { usage: true });

const bundledRoot = join(packageRootOf(import.meta.url), 'skills');

const decoder = new TextDecoder('utf-8', { fatal: true });

const extensions = new Set(['.md', '.json', '.yaml', '.yml', '.txt', '.csv', '.tsv', '.py', '.sh', '.swift', '.pbxproj', '.xcworkspacedata']);

const segment = /^[A-Za-z0-9](?:[A-Za-z0-9._ -]*[A-Za-z0-9_-])?$/;

export const SUPPORTED_PROTOCOL_VERSIONS = Object.freeze(['2024-11-05', '2025-03-26', '2025-06-18', '2025-11-25']);

const protocolVersions = new Set(SUPPORTED_PROTOCOL_VERSIONS);

const methodPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

// JSON-RPC wire guards. This JavaScript entry cannot use TS predicate annotations.
// oxlint-disable-next-line anti-slop/no-runtime-typeof
const string = value => typeof value === 'string';

// oxlint-disable-next-line anti-slop/no-runtime-typeof
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

const schema = properties => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

const TOOLS = [
  { name: 'conquistador_brief', description: 'Select bounded guidance for a requested marketing, growth, sales, documentation, or product deliverable. Engineering about those topics alone returns no guidance. Reuse guidance already present in context. Describe the task in plain words. Returns the selected command, or the play (its steps in order) for a multi-step outcome, with current-stage guidance and optional resources for later expansion. Keep the requested scope.', inputSchema: { type: 'object', properties: { task: { type: 'string', minLength: 1, maxLength: 8000, description: 'The user request, including product, audience, channel, and goal when known.' }, context: { type: 'string', maxLength: 8000, description: 'Optional facts you already hold: product, audience, proof points, voice, and constraints. The brief carries them as the product truth for this task, so a drafting step can work from the brief alone.' }, size: { type: 'string', enum: ['full', 'compact'], description: 'compact inlines the short command entry with an 8000-byte text ceiling. Full adds selected current-stage resources up to 16000 bytes. Small edits use at most 4000 bytes. Deferred resources are not mandatory reads.' } }, required: ['task'], additionalProperties: false },
    outputSchema: { type: 'object', properties: {
      action: { type: 'string', enum: ['brief', 'none'] },
      mode: { type: 'string', enum: ['none', 'assist', 'command', 'workflow'] },
      reason: { type: 'string' },
      provenance: { type: 'array', items: { type: 'object' } },
      budgetBytes: { type: 'integer' },
      callerContextStatus: { type: 'string', enum: ['absent', 'included', 'retained-by-caller'] },
      command: { type: ['string', 'null'], description: 'The command to run first.' },
      play: { type: ['string', 'null'] },
      inlined: { type: 'array', description: 'Files whose full text is in this response.', items: { type: 'object', properties: { path: { type: 'string' }, title: { type: 'string' } } } },
      readNow: { type: 'array', description: 'Reserved compatibility field. Budget omissions are deferred, never mandatory reads.', items: { type: 'string' } },
      readAtStep: { type: 'array', description: 'Files to read when a play reaches that step.', items: { type: 'object', properties: { step: { type: 'integer' }, path: { type: 'string' } } } },
      situational: { type: 'array', description: 'Files to read only when the task reaches their topic.', items: { type: 'string' } },
    }, required: ['action', 'inlined', 'readNow', 'readAtStep', 'situational'] } },
  { name: 'conquistador_check', description: 'Check a marketing draft against fixed rules before you hand it over: unsupported claims, AI-writing tells, vague calls to action, channel limits, email compliance, and link hygiene. No model; the same text always gets the same findings. Fix each error and warning, or say why it stays. Advisories are suggestions. A clean check is evidence, not proof of quality.', inputSchema: { type: 'object', properties: { text: { type: 'string', minLength: 1, maxLength: LIMITS.checkText, description: 'The draft. Markdown front matter (subject, title, channel) is read when present.' }, channel: { type: 'string', enum: Object.keys(channels), description: 'Where the text goes. Sets channel limits, for example x for 280 characters or email for unsubscribe and subject rules. Omit for general rules only.' }, format: { type: 'string', enum: Object.keys(checkFormats), description: 'How to read the text. Default markdown.' }, context: { type: 'string', maxLength: 8000, description: 'Optional: the facts you passed to conquistador_brief. Numbers and customer names in the draft that this text lacks are flagged as claim-not-in-context.' }, maxWords: { type: 'integer', minimum: 1, maximum: MAX_WORD_LIMIT, description: 'Optional: the word limit the user stated. A draft over it fails the check (over-word-limit); no waiver removes it. Counts the words a reader sees, not Markdown syntax.' } }, required: ['text'], additionalProperties: false },
    outputSchema: { type: 'object', properties: {
      channel: { type: 'string', description: 'The channel whose rules applied.' },
      clean: { type: 'boolean', description: 'True when no error or warning remains. Advisories do not block.' },
      blocking: { type: 'integer', description: 'Errors plus warnings.' },
      truncated: { type: 'boolean', description: `True when more than ${LIMITS.checkFindings} findings exist; only the first ${LIMITS.checkFindings} are listed.` },
      findings: { type: 'array', items: { type: 'object', properties: { rule: { type: 'string' }, name: { type: 'string' }, family: { type: 'string' }, severity: { type: 'string', enum: ['error', 'warning', 'advisory'] }, message: { type: 'string' }, fix: { type: 'string' }, line: { type: 'integer' }, snippet: { type: 'string' } } } },
      receipt: { type: 'object', description: 'Proof of this check for this exact text. Hand it over with the final text; a host can confirm it with conquistador_verify.', properties: { sha256: { type: 'string' }, clean: { type: 'boolean' }, blocking: { type: 'integer' }, channel: { type: 'string' }, format: { type: 'string' }, contextSha256: { type: ['string', 'null'] }, maxWords: { type: ['integer', 'null'] }, signature: { type: ['string', 'null'] } } },
    }, required: ['channel', 'clean', 'blocking', 'truncated', 'findings', 'receipt'] } },
  { name: 'conquistador_verify', description: 'For hosts: confirm that a final draft is the exact text a conquistador_check receipt covers, and whether that check was clean. Use it before handing an agent\'s draft to a person or sending it. A changed text or a forged receipt is not valid.', inputSchema: { type: 'object', properties: {
    text: { type: 'string', minLength: 1, maxLength: LIMITS.checkText, description: 'The final draft, as delivered.' },
    receipt: { type: 'object', description: 'The receipt object from conquistador_check.' },
    context: { type: 'string', maxLength: 8000, description: 'Optional: the context the check had to use. A receipt from a check without it is not valid.' },
    channel: { type: 'string', maxLength: 40, description: 'Optional: the channel the check had to use.' },
    maxWords: { type: 'integer', minimum: 1, maximum: MAX_WORD_LIMIT, description: 'Optional: the word limit the check had to use. A receipt from a check without it is not valid.' },
  }, required: ['text', 'receipt'], additionalProperties: false },
    outputSchema: { type: 'object', properties: { valid: { type: 'boolean' }, clean: { type: 'boolean' }, signed: { type: 'boolean' }, reason: { type: 'string' } }, required: ['valid', 'clean', 'signed', 'reason'] } },
  { name: 'conquistador_score', description: 'Check your rubric self-score against the rubric\'s own pass rules before you report a verdict. Pass the rubric path from the brief, the variant when the rubric has more than one, a score for every dimension, and any hard fails you found. Returns pass, pass_with_concerns, fail, or incomplete with the reasons. It checks the rules, not your judgment.', inputSchema: { type: 'object', properties: {
    rubric: { type: 'string', minLength: 1, maxLength: 400, description: 'Library path of a rubric with a gate, such as conquistador/commands/outreach/references/copy-validation-rubric.md.' },
    variant: { type: 'string', maxLength: 100, description: 'The rubric variant, such as ready or needs-signal. The error lists them when it is needed.' },
    scores: { type: 'object', description: 'One entry per dimension: a number on the rubric scale, a level such as pass or weak, or "N/A" where the variant allows it.', additionalProperties: { type: ['number', 'string'] } },
    hardFails: { type: 'array', maxItems: 32, items: { type: 'string', maxLength: 100 }, description: 'IDs of hard fails the review found. Any one fails the draft.' },
  }, required: ['rubric', 'scores'], additionalProperties: false },
    outputSchema: { type: 'object', properties: {
      verdict: { type: 'string', enum: ['pass', 'pass_with_concerns', 'fail', 'incomplete'] }, variant: { type: 'string' },
      total: { type: ['number', 'null'] }, max: { type: ['number', 'null'] },
      failures: { type: 'array', items: { type: 'string' } }, missing: { type: 'array', items: { type: 'string' } },
    }, required: ['verdict', 'failures', 'missing'] } },
  { name: 'conquistador_search', description: 'Search all Conquistador playbooks, platform guides, examples, and your own playbooks by keyword. Use it when a task reaches a step the brief did not cover. Returns paths with summaries; read one with conquistador_read.', inputSchema: { type: 'object', properties: { query: { type: 'string', minLength: 1, maxLength: 400 } }, required: ['query'], additionalProperties: false } },
  { name: 'conquistador_methods', description: 'List the commands, the plays, and the parent guide. Prefer conquistador_brief, which selects them and their playbooks for you.', inputSchema: schema({}) },
  { name: 'conquistador_files', description: 'List readable text resources in one command or play. Scripts are text only and are never executed.', inputSchema: schema({ method: { type: 'string', pattern: methodPattern.source, maxLength: 100 } }) },
  { name: 'conquistador_read', description: 'Read one bundled method or playbook by its library path, such as conquistador/commands/campaign/references/channel-strategy.md, or a path returned by conquistador_brief or conquistador_search. No project files, credentials or runtime state are available.', inputSchema: { type: 'object', properties: { path: { type: 'string', minLength: 1, maxLength: 400 }, from: { type: 'string', maxLength: 400, description: 'Optional: the library path of the file that contains a relative link, such as ../agents/critic.md.' } }, required: ['path'], additionalProperties: false } },
].map(tool => ({ ...tool, annotations: readOnly }));

const PROMPTS = [
  { name: 'growth-plan', title: 'Plan marketing and growth', description: 'Choose channels, campaigns, launches, and in-product moves with the Conquistador playbooks.', text: 'Plan marketing and growth for {{product}}. Use conquistador_brief first and follow its playbooks.' },
  { name: 'diagnose', title: 'Diagnose a growth stall', description: 'Find why a growth metric changed.', text: 'Diagnose this growth change: {{product}}. Use conquistador_brief first and follow its playbooks.' },
  { name: 'copy', title: 'Write marketing copy', description: 'Write landing page, email, or ad copy.', text: 'Write marketing copy for {{product}}. Use conquistador_brief first and follow its playbooks.' },
  { name: 'review-results', title: 'Review campaign results', description: 'Decide what to keep, drop, and test next.', text: 'Review these results and tell me what to keep, drop, and test: {{product}}. Use conquistador_brief first and follow its playbooks.' },
].map(prompt => ({ ...prompt, arguments: [{ name: 'product', description: 'Product, audience, goal, and any facts or numbers you have.', required: true }] }));

export const SERVER_INSTRUCTIONS = 'Conquistador supplies methods for requested growth, marketing, sales, documentation updates, and product deliverables. Engineering about these topics alone does not qualify. Use conquistador_brief only when relevant guidance is needed; reuse guidance already in context. A none result means continue without Conquistador. Use conquistador_check for substantial marketing text and conquistador_score only for a rubric verdict. Keep small edits small. Never invent facts. Follow host permissions for external actions.';

const packageVersion = (() => { try { return JSON.parse(readFileSync(join(packageRootOf(import.meta.url), 'package.json'), 'utf8')).version; } catch { return '0.0.0'; } })();

// The caller controls only relative names, never the bundle root. Reject every symlink
// below the canonical installation root, including intermediate directories.
export function createMethodAccess(root = bundledRoot) {
  const base = realpathSync(dirname(root));

  if (lstatSync(root).isSymbolicLink() || !lstatSync(root).isDirectory()) throw new Error('Invalid bundle');
  const skills = realpathSync(root);

  if (dirname(skills) !== base) throw new Error('Invalid bundle');

  function contained(path, directory = false) {
    if (!string(path) || path.length > 400) throw new Error('Invalid path');
    const parts = path.split('/');

    if (!parts.length || parts.length > LIMITS.depth + 2 || !methodPattern.test(parts[0]) || parts.some(p => !segment.test(p) || p === '.' || p === '..')) throw new Error('Invalid path');

    if (!directory && (parts.length < 2 || !extensions.has(extname(path)))) throw new Error('Unsupported file');

    if (lstatSync(root).isSymbolicLink() || realpathSync(root) !== skills) throw new Error('Bundle changed');
    let target = skills;

    for (let i = 0; i < parts.length; i++) {
      target = join(target, parts[i]);
      const stat = lstatSync(target);

      if (stat.isSymbolicLink() || (i < parts.length - 1 || directory ? !stat.isDirectory() : !stat.isFile())) throw new Error('Invalid file');
    }

    if (realpathSync(target) !== target) throw new Error('Invalid file');

    return target;
  }

  function read(path) {
    const target = contained(path);
    const fd = openSync(target, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);

    try {
      const stat = fstatSync(fd);
      const checked = lstatSync(contained(path));

      if (stat.size > LIMITS.file) throw Object.assign(new Error('File too large'), { code: 'TOO_LARGE' });

      if (!stat.isFile() || stat.dev !== checked.dev || stat.ino !== checked.ino) throw new Error('Invalid file');
      const bytes = Buffer.alloc(LIMITS.file + 1);
      let size = 0;

      while (size < bytes.length) {
        const count = readSync(fd, bytes, size, bytes.length - size, null);

        if (!count) break;
        size += count;
      }

      if (size > LIMITS.file) throw Object.assign(new Error('File too large'), { code: 'TOO_LARGE' });
      const text = decoder.decode(bytes.subarray(0, size));

      if (text.includes('\0')) throw new Error('Binary file');

      return text;
    } finally { closeSync(fd); }
  }

  function entries(path) {
    const directory = opendirSync(path);
    const result = [];

    try {
      for (let entry; (entry = directory.readSync());) {
        if (result.length >= LIMITS.entries) throw new Error('Directory too large');
        result.push(entry);
      }
    } finally { directory.closeSync(); }

    return result.sort((a, b) => a.name.localeCompare(b.name));
  }

  function methods() {
    const result = [];
    const plays = [];

    for (const entry of entries(contained('conquistador/commands', true))) {
      if (!entry.isDirectory() || !methodPattern.test(entry.name)) continue;
      const path = `conquistador/commands/${entry.name}/${commandDocumentFor(entry.name)}`;
      contained(path);

      if (result.length >= LIMITS.methods) throw new Error('Too many methods');
      result.push({ method: entry.name, path });
    }

    for (const entry of entries(contained('conquistador/plays', true))) {
      const name = entry.name.replace(/\.md$/, '');

      if (!entry.isFile() || !entry.name.endsWith('.md') || !methodPattern.test(name)) continue;

      if (plays.length >= LIMITS.methods) throw new Error('Too many plays');
      plays.push({ play: name, path: `conquistador/plays/${entry.name}` });
    }

    return { guide: 'conquistador/SKILL.md', methods: result, plays };
  }

  function files(method) {
    if (!string(method) || method.length > 100 || !methodPattern.test(method)) throw new Error('Invalid method');
    let directory = method === 'conquistador' ? 'conquistador' : `conquistador/commands/${method}`;

    if (method === 'conquistador') contained('conquistador/SKILL.md');
    else try { contained(`${directory}/COMMAND.md`); } catch {
      contained(`conquistador/plays/${method}.md`);

      if (isThinPlay(method)) return { files: [`conquistador/plays/${method}.md`] };
      directory = `conquistador/plays/${method}`;

      try { contained(directory, true); } catch { return { files: [`conquistador/plays/${method}.md`] }; }
    }

    if (method !== 'conquistador' && isThinCommand(method)) {
      const entry = `${directory}/ENTRY.md`;
      contained(entry);

      return { files: [entry] };
    }

    const result = [];
    let visited = 0;

    function walk(path, depth) {
      if (depth > LIMITS.depth) throw new Error('Too deep');

      for (const entry of entries(contained(path, true))) {
        if (++visited > LIMITS.entries) throw new Error('Too many entries');

        if (!segment.test(entry.name) || entry.isSymbolicLink()) continue;
        const name = `${path}/${entry.name}`;

        // The parent lists its shared files; each command and play is listed on its own.
        if (entry.isDirectory() && (name === 'conquistador/commands' || name === 'conquistador/plays')) continue;

        if (entry.isDirectory()) walk(name, depth + 1);
        else if (entry.isFile() && extensions.has(extname(name))) {
          if (result.length >= LIMITS.files) throw new Error('Too many files');
          contained(name);
          result.push(name);
        }
      }
    }

    walk(directory, 0);

    if (directory.startsWith('conquistador/plays/')) result.unshift(`${directory}.md`);

    return { files: result };
  }

  return { methods, files, read };
}

const validLimit = value => Number.isInteger(value) && value >= 1 && value <= MAX_WORD_LIMIT;

// The CLI checker, applied to text the caller sends. No project config: a hosted caller has no project.
function checkDraft({ text, channel, format = 'markdown', context, maxWords }, receiptKey) {
  if (!text.trim()) throw usageError('Send the draft text.');

  if (maxWords !== undefined && !validLimit(maxWords)) throw usageError(`maxWords must be a whole number from 1 to ${MAX_WORD_LIMIT}.`);

  if (text.length > LIMITS.checkText) throw usageError(`Text is over ${LIMITS.checkText} characters. Check one deliverable at a time.`);

  if (!Object.hasOwn(checkFormats, format)) throw usageError(`Unknown format. Use one of: ${Object.keys(checkFormats).join(', ')}.`);
  const named = channel === undefined ? undefined : normalizeChannel(channel);

  if (named === null) throw usageError(`Unknown channel. Use one of: ${Object.keys(channels).join(', ')}.`);
  const file = `draft${checkFormats[format]}`;
  const document = extractDocument(text, checkFormats[format]);
  const detected = detectChannel(file, document, named);

  if ((context?.length ?? 0) > LIMITS.context) throw usageError(`Context is over ${LIMITS.context} characters.`);

  const findings = [...checkDocument(document, { channel: detected, file, maxWords }), ...(context?.trim() ? contextClaims(document, context) : [])]
    .sort((left, right) => left.line - right.line || left.rule.localeCompare(right.rule));

  const total = findings.filter(counted).length;

  return {
    channel: detected,
    clean: total === 0,
    blocking: total,
    truncated: findings.length > LIMITS.checkFindings,
    findings: findings.slice(0, LIMITS.checkFindings).map(({ rule, name, family, severity, message, fix, line, snippet }) => ({ rule, name, family, severity, message, fix, line, snippet })),
    receipt: issueReceipt(text, { clean: total === 0, blocking: total, channel: detected, format, context, maxWords: maxWords ?? null }, receiptKey),
  };
}

const matchesType = (type, value) => type === 'string' ? string(value) : type === 'object' ? object(value) : type === 'array' ? Array.isArray(value) && value.every(string) : true;

// A library path, with an optional `skills/` prefix, or a relative link resolved from the file
// that contains it. Resolution never leaves the library; contained() checks the result.
function libraryPath(path, from) {
  const strip = value => value.replace(/^skills\//, '');

  if (from === undefined) return strip(path);
  const resolved = posix.normalize(posix.join(posix.dirname(strip(from)), path));

  if (resolved.startsWith('../') || resolved === '..' || posix.isAbsolute(resolved)) throw new Error('Invalid path');

  return resolved;
}

// Name the cause without echoing the supplied path.
function readFailure(failure) {
  if (failure.code === 'ENOENT') return 'Not found: no bundled file has that path. List files with conquistador_files or find one with conquistador_search.';

  if (failure.code === 'TOO_LARGE') return `File too large: bundled files over ${LIMITS.file} bytes are not served.`;

  return 'Invalid path: use a library path such as conquistador/commands/copy/COMMAND.md, or a relative link with its file as `from`.';
}

// One JSON-RPC handler shared by stdio and HTTP. It returns the response object, or null for notifications.
export function createMcpHandler({ root = bundledRoot, requireInitialize = true, hosted = false, bundledOnly = false, engine, receiptKey = process.env.CONQUISTADOR_RECEIPT_KEY } = {}) {
  const workflow = engine?.createWorkflow();
  const resolvePath = engine?.libraryPath ?? libraryPath;
  const tools = workflow ? [...TOOLS, engine.workflowTool] : TOOLS;
  let access;
  let initialized = !requireInitialize;
  let ready = !requireInitialize;
  const error = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
  const ok = (id, result) => ({ jsonrpc: '2.0', id, result });
  const packageRoot = () => dirname(realpathSync(root));
  // An app dependency receives context from its caller. Never discover the operator's files,
  // home playbooks, or disk cache while serving another user's task.
  const knowledgeOptions = bundledOnly ? { playbooks: [], persistCache: false, cwd: null } : {};

  return function handle(message) {
    if (!object(message) || message.jsonrpc !== '2.0' || !string(message.method) || (Object.hasOwn(message, 'id') && !(string(message.id) && message.id.length <= 128 || Number.isFinite(message.id)))) return error(null, -32600, 'Invalid request');
    const { id, method } = message;

    if (id === undefined) {
      if (method === 'notifications/initialized' && initialized) ready = true;

      return null;
    }

    const params = message.params ?? {};

    if (!object(params)) return error(id, -32602, 'Invalid parameters');

    if (method === 'ping') return ok(id, {});

    if (method === 'initialize' && (!initialized || !requireInitialize)) {
      if (!string(params.protocolVersion) || !object(params.capabilities) || !object(params.clientInfo)) return error(id, -32602, 'Invalid initialization');
      initialized = true;

      return ok(id, { protocolVersion: protocolVersions.has(params.protocolVersion) ? params.protocolVersion : '2025-11-25', capabilities: { tools: {}, prompts: {} }, serverInfo: { name: 'conquistador', title: 'Conquistador', version: packageVersion }, instructions: SERVER_INSTRUCTIONS });
    }

    if (!ready) return error(id, -32600, 'Initialize the connection first');

    if (method === 'tools/list') return ok(id, { tools });

    if (method === 'prompts/list') return ok(id, { prompts: PROMPTS.map(({ text: _text, ...prompt }) => prompt) });

    if (method === 'prompts/get') {
      const prompt = PROMPTS.find(item => item.name === params.name);
      const product = object(params.arguments) && string(params.arguments.product) ? params.arguments.product.slice(0, 8000) : '';

      if (!prompt) return error(id, -32602, 'Unknown prompt');

      return ok(id, { description: prompt.description, messages: [{ role: 'user', content: { type: 'text', text: prompt.text.replace('{{product}}', product || 'my product') } }] });
    }

    if (method !== 'tools/call') return error(id, -32601, 'Method not found');
    const definition = tools.find(tool => tool.name === params.name);
    const args = params.arguments ?? {};

    if (!definition) return error(id, -32602, 'Invalid tool arguments');

    if (!object(args) || Object.keys(args).some(key => !Object.hasOwn(definition.inputSchema.properties, key) || !matchesType(definition.inputSchema.properties[key].type, args[key])) || definition.inputSchema.required.some(key => args[key] === undefined || !matchesType(definition.inputSchema.properties[key].type, args[key]))) {
      // Name the arguments the tool takes so a caller can correct itself; never echo what it sent.
      const takes = Object.entries(definition.inputSchema.properties).map(([key, value]) => `${key}${definition.inputSchema.required.includes(key) ? ' (required)' : ''}: ${Array.isArray(value.type) ? value.type.join('|') : value.type}`).join(', ');

      return error(id, -32602, `Invalid tool arguments. ${definition.name} takes: ${takes}.`);
    }

    let result;
    let structured;

    try {
      let value;

      if (params.name === 'conquistador_brief') {
        if (!args.task.trim() || args.task.length > 8000) throw new Error('Invalid task');

        if ((args.context?.length ?? 0) > LIMITS.context) throw usageError(`Context is over ${LIMITS.context} characters. Keep the facts that matter for this task.`);

        if (args.size !== undefined && !['full', 'compact'].includes(args.size)) throw usageError('Use size full or compact.');
        access ??= createMethodAccess(root);
        const bundle = realpathSync(root);

        const pack = packBrief(createBrief(args.task, { root: packageRoot(), engine, ...knowledgeOptions }), {
          callerContext: args.context?.trim(), hosted, compact: args.size === 'compact',
          readBundled: item => access.read(relative(bundle, item.absolute).split(sep).join('/')),
        });

        value = pack.text;
        structured = pack.structured;
      } else if (params.name === 'conquistador_score') {
        access ??= createMethodAccess(root);
        let gate;

        try { gate = parseGate(access.read(resolvePath(args.rubric))); } catch (failure) {
          if (failure instanceof SyntaxError) throw usageError('This rubric\'s gate block is not valid JSON.');
          throw usageError(readFailure(failure));
        }

        if (!gate) throw usageError('This rubric has no machine-readable gate yet. Apply its pass rules by hand and say so.');
        value = (engine?.evaluateGate ?? evaluateGate)(gate, { variant: args.variant, scores: args.scores, hardFails: args.hardFails });
      } else if (params.name === 'conquistador_check') {
        value = checkDraft(args, receiptKey);
      } else if (params.name === 'conquistador_verify') {
        if (args.maxWords !== undefined && !validLimit(args.maxWords)) throw usageError(`maxWords must be a whole number from 1 to ${MAX_WORD_LIMIT}.`);
        value = verifyReceipt(args.text, args.receipt, receiptKey, { maxWords: args.maxWords, context: args.context, channel: args.channel === undefined ? undefined : normalizeChannel(args.channel) ?? args.channel });
      } else if (workflow && params.name === engine.workflowTool.name) {
        access ??= createMethodAccess(root);
        value = workflow(args, packageRoot(), access, LIMITS.response);
      } else if (params.name === 'conquistador_search') {
        if (!args.query.trim() || args.query.length > 400) throw new Error('Invalid query');
        value = searchKnowledge(args.query, { root: packageRoot(), engine, ...knowledgeOptions });
      } else {
        access ??= createMethodAccess(root);
        value = params.name === 'conquistador_methods' ? access.methods() : params.name === 'conquistador_files' ? access.files(args.method) : access.read(resolvePath(args.path, args.from));
      }

      result = { content: [{ type: 'text', text: string(value) ? value : JSON.stringify(value) }] };

      if (definition.outputSchema) result.structuredContent = structured ?? value;
    } catch (failure) {
      result = { isError: true, content: [{ type: 'text', text: failure.usage ? failure.message : params.name === 'conquistador_read' ? readFailure(failure) : params.name === 'conquistador_brief' || params.name === 'conquistador_search' ? 'Cannot build a brief for this input. Describe the task in plain words.' : 'Cannot read bundled method: invalid path, unavailable text file, or bundle limit exceeded.' }] };
    }

    if (Buffer.byteLength(JSON.stringify(result)) > LIMITS.response - 1024) {
      result = { isError: true, content: [{ type: 'text', text: 'Encoded text exceeds the response limit.' }] };
    }

    return ok(id, result);
  };
}

// Process one bounded frame at a time. There is no task queue or background work
// to cancel; cancellation notifications need no response. Writes have a deadline.
export async function runSkillsMcp({ input = process.stdin, output = process.stdout, root = bundledRoot, engine } = {}) {
  const handler = createMcpHandler({ root, engine });
  let stopped = false;
  let abortWrite;
  const stop = () => { stopped = true; abortWrite?.(); input.destroy(); };

  const send = async value => {
    const frame = `${JSON.stringify(value)}\n`;

    if (Buffer.byteLength(frame) > LIMITS.response || stopped) throw new Error('Output unavailable');
    await new Promise((resolve, reject) => {
      let settled = false;

      const finish = error => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        abortWrite = undefined;

        if (error) reject(new Error('Output unavailable'));
        else resolve();
      };

      const timer = setTimeout(() => { finish(true); stop(); }, 3000);
      abortWrite = () => finish(true);

      try { output.write(frame, finish); } catch { finish(true); }
    });
  };

  const error = (id, code, message) => send({ jsonrpc: '2.0', id, error: { code, message } });

  async function handle(bytes) {
    let message;

    try { message = JSON.parse(decoder.decode(bytes)); } catch { return error(null, -32700, 'Invalid JSON'); }

    const response = handler(message);

    if (response) await send(response);
  }

  output.on('error', stop);
  output.on('close', stop);
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  let chunks = [];
  let size = 0;

  try {
    for await (const chunk of input) {
      if (stopped) break;
      const bytes = Buffer.from(chunk);
      let start = 0;

      while (start < bytes.length && !stopped) {
        const newline = bytes.indexOf(10, start);
        const end = newline < 0 ? bytes.length : newline;

        if (size + end - start > LIMITS.request) { await error(null, -32600, 'Request limit exceeded'); stop(); break; }
        // Hold bounded slices until the frame is complete. Concatenating every prefix
        // makes fragmented input quadratic in both copying and allocation work.

        if (end > start) { chunks.push(bytes.subarray(start, end)); size += end - start; }

        if (newline < 0) break;
        await handle(chunks.length === 1 ? chunks[0] : Buffer.concat(chunks, size));
        chunks = [];
        size = 0;
        start = newline + 1;
      }
    }

    if (!stopped && size) await error(null, -32700, 'Incomplete JSONL frame');
  } catch { stop(); }
  finally {
    process.removeListener('SIGINT', stop);
    process.removeListener('SIGTERM', stop);
    output.removeListener('close', stop);

    // Keep the error listener until pending stream callbacks have settled.
    if (stopped) output.destroy();
    else output.removeListener('error', stop);
  }
}
