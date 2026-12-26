// Markdown review runs the local checker. HTML annotations use a loopback Lavish session.
// A check or an annotation never records approval or grants permission to act.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { homedir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnCommand } from './spawn.mjs';
import { counted, formatFindings, scanTargets } from './check/index.mjs';

export const LAVISH_PACKAGE = 'lavish-axi@0.1.80';

const root = fileURLToPath(new URL('../', import.meta.url));

export const KIT_DIR = join(root, 'kit');

const USAGE = `Usage:
  conquistador review <file.md> [--json]            Check the draft for a human reviewer
  conquistador review <file.html> [--no-open]       Start a local Lavish session
  conquistador review poll <file.html>              Wait for annotations
  conquistador review sync <file.html>              Confirm live reload
  conquistador review end <file.html>               End the HTML review
  conquistador review kit [<template> <destination.html>]   List or copy an artifact kit template
`;

const sha256 = text => createHash('sha256').update(text, 'utf8').digest('hex');

const home = () => process.env.CONQUISTADOR_HOME || join(homedir(), '.conquistador');

const out = lines => process.stdout.write(lines.join('\n') + '\n');

function kindOf(file) {
  const extension = extname(file).toLowerCase();

  if (['.md', '.markdown'].includes(extension)) return 'markdown';

  if (['.html', '.htm'].includes(extension)) return 'lavish';
  throw new Error(`Review supports Markdown (.md) and HTML (.html), not ${extension || 'a file without an extension'}.`);
}

// Only HTML uses session files under .conquistador/review/.
function stateDir(project) { return join(project, '.conquistador', 'review'); }

function sessionKey(file) { return sha256(file).slice(0, 16); }

function sessionPath(project, file) { return join(stateDir(project), 'sessions', `${sessionKey(file)}.json`); }

function readJson(path) { try { return JSON.parse(readFileSync(path, 'utf8')); } catch { return null; } }

function writePrivate(path, value) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2) + '\n', { mode: 0o600 });

  try { chmodSync(path, 0o600); } catch { /* Windows keeps default ACLs. */ }
}

function freePort() {
  return new Promise((resolvePort, reject) => {
    const server = createServer();
    server.unref();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolvePort(port));
    });
  });
}

function run(command, args, options = {}) {
  const { file, args: fileArgs, options: extra } = spawnCommand(command, args, options.env ?? process.env);

  return spawnSync(file, fileArgs, { encoding: 'utf8', ...options, ...extra });
}

async function reviewMarkdown(project, file, json) {
  const { findings, failures, scanned } = await scanTargets([file], { root: project });

  if (failures.length) throw new Error(failures[0].error);

  if (!scanned) throw new Error(`${file} was ignored by the project check configuration.`);

  const next = 'Ask a human to review this draft. Ask separately before sending, publishing or spending.';
  const approval = { state: 'pending' };

  if (json) {
    out([JSON.stringify({ file, findings, approval, next })]);
  } else {
    out(['review: markdown', `file: ${file}`, findings.length ? formatFindings(findings) : 'No findings.',
      `approval: ${approval.state}`, `next: ${next}`]);
  }

  return findings.some(counted) ? 2 : 0;
}

function requireSession(project, file, kind) {
  const session = readJson(sessionPath(project, file));

  if (!session || session.kind !== kind) throw new Error(`No open review for ${file}. Run: conquistador review ${file}`);

  return session;
}

// Lavish: one pinned version, telemetry off, a separate state directory and free port per session.
function lavishCommand(args) {
  const bun = run('bun', ['--version']);

  if (!bun.error && bun.status === 0) return ['bunx', [LAVISH_PACKAGE, ...args]];

  return ['npm', ['exec', '--yes', '--ignore-scripts', `--package=${LAVISH_PACKAGE}`, '--', 'lavish-axi', ...args]];
}

function runLavish(session, args, { inherit = false } = {}) {
  // Lavish also binds a Tailscale address when Tailscale runs; an explicit host keeps it on loopback.
  const env = { ...process.env, LAVISH_AXI_TELEMETRY: '0', LAVISH_AXI_HOST: '127.0.0.1', LAVISH_AXI_STATE_DIR: session.stateDir, LAVISH_AXI_PORT: String(session.port) };
  const [command, commandArgs] = lavishCommand(args);
  // A tool directory outside the project keeps a project executable from shadowing the pinned CLI.
  const cwd = join(home(), 'lavish');
  mkdirSync(cwd, { recursive: true });
  const result = run(command, commandArgs, { env, cwd, stdio: inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'], timeout: inherit ? undefined : 180_000 });

  if (result.error) throw result.error;

  if (!inherit) {
    if (result.stdout) process.stdout.write(result.stdout);

    if (result.stderr) process.stderr.write(result.stderr);
  }

  return result.status ?? 1;
}

async function openLavish(project, file, noOpen) {
  const path = sessionPath(project, file);

  const session = readJson(path)?.kind === 'lavish' ? readJson(path)
    : { kind: 'lavish', file, stateDir: join(stateDir(project), 'lavish', sessionKey(file)), port: await freePort(), openedAt: new Date().toISOString() };

  mkdirSync(session.stateDir, { recursive: true });
  writePrivate(path, session);
  out([`review: lavish ${LAVISH_PACKAGE}`, `file: ${file}`, `server: http://127.0.0.1:${session.port}`]);

  return runLavish(session, [file, ...(noOpen ? ['--no-open'] : [])]);
}

function kit(args) {
  const templates = existsSync(KIT_DIR) ? readdirSync(KIT_DIR).filter(name => name.endsWith('.html')).sort() : [];

  if (!args.length) {
    out([`kit: ${KIT_DIR}`, `templates[${templates.length}]:`, ...templates.map(name => `  - ${name.replace(/\.html$/, '')}`),
      'next: conquistador review kit <template> <destination.html>, fill it with the deliverable and brand values, then conquistador review <destination.html>']);

    return 0;
  }

  const name = args[0].replace(/\.html$/, '');

  if (!templates.includes(`${name}.html`) || !args[1]) {
    process.stderr.write(`Choose a template (${templates.map(item => item.replace(/\.html$/, '')).join(', ')}) and a destination.\n`);

    return 2;
  }

  const destination = resolve(args[1]);

  if (existsSync(destination)) {
    process.stderr.write(`${destination} exists. Choose another destination.\n`);

    return 1;
  }

  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(join(KIT_DIR, `${name}.html`), destination);
  out([`kit: copied ${name}`, `file: ${destination}`, `next: conquistador review ${destination}`]);

  return 0;
}

export async function runReview(args, project = process.cwd()) {
  const flags = new Set(args.filter(arg => arg.startsWith('--') || arg === '-h'));
  const positional = args.filter(arg => !flags.has(arg));

  if (flags.has('--help') || flags.has('-h')) {
    process.stdout.write(USAGE);

    return 0;
  }

  if (!positional.length || [...flags].some(flag => !['--no-open', '--json'].includes(flag))) {
    process.stderr.write(USAGE);

    return 2;
  }

  try {
    const [first, target] = positional;

    if (first === 'kit') return kit(positional.slice(1));
    const action = ['poll', 'sync', 'end'].includes(first) && target ? first : 'open';
    const given = action === 'open' ? first : target;

    if (!existsSync(given)) throw new Error(`${given} does not exist.`);
    const file = realpathSync(resolve(given));

    if (!statSync(file).isFile()) throw new Error(`${file} must be a regular file.`);
    const kind = kindOf(file);
    project = resolve(project);

    if (kind === 'markdown') {
      if (action !== 'open') throw new Error('Markdown review has no session. Run conquistador review <file.md> after editing.');

      return await reviewMarkdown(project, file, flags.has('--json'));
    }

    if (action === 'open') return await openLavish(project, file, flags.has('--no-open'));
    const session = requireSession(project, file, 'lavish');

    // Lavish polls by long-poll and applies edits from the file it watches, so sync has nothing to send.
    if (action === 'sync') {
      out(['review: synced', `file: ${file}`, 'help: Lavish reloads the file when it changes.']);

      return 0;
    }

    if (action === 'poll') return runLavish(session, ['poll', file], { inherit: true });
    const status = runLavish(session, ['end', file]);
    runLavish(session, ['stop']);
    rmSync(sessionPath(project, file), { force: true });

    return status;
  } catch (error) {
    process.stderr.write(`${error.message}\n`);

    return 1;
  }
}
