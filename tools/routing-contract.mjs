import { existsSync, lstatSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { containedPath } from './plugin-contracts.mjs';
import { commandNames, methodDocument, methodLibrary, methodPath, playPath } from './method-library.mjs';
import { isThinCommand, requirementsFiles } from './method-policy.mjs';
import { assertLoadAllowed, loadRestriction } from './domain-package.mjs';
import { packageRootOf } from './module-root.mjs';

export const ROUTING_CONTRACT_SCHEMA = 'conquistador.routing-contract/v1';
export const ROUTING_OVERLAY_SCHEMA = 'conquistador.routing-overlay/v1';
export const KNOWLEDGE_INDEX_SCHEMA = 'conquistador.knowledge-index/v1';
export const ASSIGNMENT_BUDGET_BYTES = 196608;
export const ASSIGNMENT_BUDGET_FILES = 100;
// Read limits: a routing resource (the overlay, a method file) and the generated contract.
export const RESOURCE_READ_LIMIT = 262144;
export const CONTRACT_READ_LIMIT = 512000;
// Most conditional resources share this condition. The contract states it once; an entry without its
// own `when` uses it (see expandResourceConditions).
export const DEFAULT_RESOURCE_CONDITION = 'Load before the corresponding stage or mode required by the method; if inaccessible, report the stage blocked.';
const NAME = /^[a-z][a-z0-9-]{0,63}$/;
const moduleRoot = packageRootOf(import.meta.url);
const fail = message => { throw new Error(message); };

const CONTRACT_CANDIDATES = [
  'library/conquistador/routing-contract.json',
  'skills/conquistador/library/conquistador/routing-contract.json',
  'agent/skills/conquistador/library/conquistador/routing-contract.json',
  'skills/conquistador/routing-contract.json',
];
const OVERLAY_CANDIDATES = [
  'library/conquistador/routing-overlay.json',
  'skills/conquistador/library/conquistador/routing-overlay.json',
  'agent/skills/conquistador/library/conquistador/routing-overlay.json',
  'skills/conquistador/routing-overlay.json',
];
function readContained(root, path, maximum = RESOURCE_READ_LIMIT) {
  if (typeof path !== 'string' || path.startsWith('/') || /[\\\x00-\x1f]/.test(path) || path.split('/').some(part => !part || part === '..' || part === '.')) fail('Invalid contained resource path.');
  let cursor = root;
  for (const part of path.split('/')) {
    cursor = join(cursor, part);
    if (lstatSync(cursor).isSymbolicLink()) fail('Routing resources must not cross symlinks.');
  }
  const absolute = containedPath(root, `./${path}`, 'file');
  const info = lstatSync(absolute);
  if (!info.isFile() || info.isSymbolicLink() || info.size > maximum) fail('Invalid Conquistador routing resource.');
  return readFileSync(absolute, 'utf8');
}

function jsonAt(root, path, maximum = RESOURCE_READ_LIMIT) {
  return JSON.parse(readContained(root, path, maximum));
}

function frontmatter(markdown) {
  const body = /^---\n([\s\S]*?)\n---/.exec(markdown)?.[1] ?? '';
  const field = name => new RegExp(`^${name}:\\s*(.+)$`, 'm').exec(body)?.[1]?.trim() ?? '';
  const decode = value => {
    if (value.startsWith('"')) {
      try { return JSON.parse(value); } catch { return value.slice(1, -1); }
    }
    return value.replace(/^'|'$/g, '');
  };
  return { name: decode(field('name')), description: decode(field('description')) };
}

// Play front matter: scalar fields, a JSON intents array, and one flow mapping per chain step.
export function playFrontmatter(markdown) {
  const body = /^---\n([\s\S]*?)\n---/.exec(markdown)?.[1] ?? '';
  const scalar = name => new RegExp(`^${name}:\\s*(.+)$`, 'm').exec(body)?.[1]?.trim() ?? '';
  const value = raw => raw.startsWith('"') ? JSON.parse(raw) : raw;
  const chain = [];
  for (const match of body.matchAll(/^\s+- \{(.*)\}\s*$/gm)) {
    const step = {};
    for (const pair of match[1].matchAll(/([a-z]+):\s*("(?:[^"\\]|\\.)*"|[a-z][a-z0-9-]*)/g)) step[pair[1]] = value(pair[2]);
    chain.push(step);
  }
  let intents = [];
  try { intents = JSON.parse(scalar('intents') || '[]'); } catch { fail('Invalid play intents.'); }
  return { command: scalar('command'), label: scalar('label'), intents, chain, legacy: scalar('legacy') };
}

function labelsFromMap(markdown) {
  const labels = new Map();
  for (const row of markdown.split('\n')) {
    const match = /^\| ([^|]+) \| `([a-z][a-z0-9-]+)` \|/.exec(row);
    if (match) labels.set(match[2], match[1].trim());
  }
  return labels;
}

function linkedMarkdown(ownerPath, markdown) {
  const owner = posix.dirname(ownerPath);
  const out = [];
  for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)#]+)(?:#[^)]*)?\)/g)) {
    const link = match[1];
    if (/^(?:[a-z]+:|\/)/i.test(link) || !link.endsWith('.md')) continue;
    const path = posix.normalize(posix.join(owner, decodeURIComponent(link)));
    if (!path.startsWith(`${owner}/`) || out.includes(path)) continue;
    out.push(path);
  }
  return out;
}

function overlayPath(root) {
  return OVERLAY_CANDIDATES.find(path => existsSync(join(root, path))) ?? null;
}

function contractPath(root) {
  return CONTRACT_CANDIDATES.find(path => existsSync(join(root, path))) ?? null;
}

export function readOverlay(root = moduleRoot) {
  const path = overlayPath(root);
  if (!path) fail('Missing Conquistador routing overlay.');
  const overlay = jsonAt(root, path);
  if (!overlay || overlay.schemaVersion !== ROUTING_OVERLAY_SCHEMA) fail('Invalid routing overlay.');
  return overlay;
}

function firstPurpose(markdown) {
  const body = markdown.replace(/^# .*\n+/, '').trim();
  return body.split(/\n\s*\n/).find(value => value && !value.startsWith('#'))?.replace(/\s+/g, ' ').trim() ?? '';
}

export function buildRoutingContract(root = moduleRoot) {
  const layouts = methodLibrary(root);
  if (layouts.length !== 1) fail('Ambiguous or missing Conquistador method library.');
  const library = layouts[0];
  const parentPath = posix.join(library.layout, 'conquistador');
  const overlay = readOverlay(root);
  const document = library.internal ? methodDocument : 'SKILL.md';
  const capabilities = readContained(root, posix.join(parentPath, 'capabilities.md'));
  const labels = labelsFromMap(capabilities);
  const methods = {};
  for (const name of commandNames(join(root, library.layout))) {
    if (!NAME.test(name)) continue;
    const path = posix.join(library.layout, methodPath(name));
    const markdown = readContained(root, path);
    const metadata = frontmatter(markdown);
    if (metadata.name !== name || !metadata.description) fail(`Invalid method metadata: ${name}`);
    // A command without a routing declaration is a meta command (init, pin, check, ...): it runs
    // only when named, declares no resources, and its links are its own business.
    const meta = !overlay.methods?.[name];
    const spec = overlay.methods?.[name] ?? { kind: 'meta', explicitOnly: true, intents: [], aliases: [], exclusions: [], requiredResources: [], conditionalResources: [], optionalResources: [] };
    const resourcePath = value => {
      if (typeof value !== 'string' || value.startsWith('/') || value.split('/').some(part => !part || part === '..' || part === '.')) fail(`Invalid resource declaration: ${name}`);
      // Explicit @parent resources reuse shared references without copying a second library.
      // The remaining path is still validated and read through the contained-file boundary.
      const target = value.startsWith('@parent/') ? posix.join(parentPath, value.slice('@parent/'.length)) : posix.join(posix.dirname(path), value);
      readContained(root, target);
      return target;
    };
    const required = spec.requiredResources.map(resourcePath);
    const conditional = spec.conditionalResources.map(item => ({ path: resourcePath(item.path), when: item.when }));
    const optional = spec.optionalResources.map(resourcePath);
    const declared = [...required, ...conditional.map(item => item.path), ...optional];
    // The generated playbook map lists every file on disk; it declares itself.
    const authored = markdown.replace(/<!-- playbooks:start[\s\S]*?<!-- playbooks:end -->/g, '');
    for (const resource of meta ? [] : linkedMarkdown(path, authored)) {
      if (!declared.includes(resource)) fail(`Undeclared resource phase: ${resource}`);
    }
    methods[name] = {
      name,
      label: labels.get(name) ?? name.replaceAll('-', ' '),
      description: metadata.description,
      path,
      kind: spec.kind ?? 'create',
      explicitOnly: spec.explicitOnly === true || overlay.explicitOnly?.includes(name) === true,
      intents: [...(spec.intents ?? [])],
      legacy: [...(spec.legacy ?? [])],
      // Routing-only phrases: practitioner wording that selects the method but does not describe it.
      aliases: [...(spec.aliases ?? [])],
      // Word-slot signals for plain-language requests that name no exact phrase (see context-selection.mjs).
      signals: [...(spec.signals ?? [])],
      // Decision signals: the same word slots, read only in a decision request (should we, which, is it
      // real, design a test). The owner of a decision leads ahead of methods that only share its words.
      // Declared only where present: the contract stays inside the 256 KiB resource limit.
      ...(spec.decisions?.length ? { decisions: [...spec.decisions] } : {}),
      exclusions: [...(spec.exclusions ?? [])],
      requiredResources: required,
      conditionalResources: conditional.map(item => item.path),
      resourceConditions: conditional.map(item => (item.when === DEFAULT_RESOURCE_CONDITION ? { path: item.path } : item)),
      optionalResources: optional,
      plays: [],
      roles: [],
      knowledgeHandles: [...(spec.knowledgeHandles ?? [])],
    };
  }
  const expected = Object.keys(overlay.methods ?? {});
  if (Object.keys(methods).length === expected.length || Object.keys(methods).length === 35) {
    for (const name of expected) {
      if (!methods[name]) fail(`Routing overlay names missing method: ${name}`);
    }
    const extra = Object.keys(methods).filter(name => !expected.includes(name) && methods[name].kind !== 'meta');
    if (extra.length) fail(`Routing overlay omitted methods: ${extra.join(', ')}`);
  }

  const plays = [];
  const playDir = posix.join(parentPath, 'plays');
  if (existsSync(join(root, playDir))) {
    for (const file of readdirSync(join(root, playDir)).sort()) {
      if (!file.endsWith('.md')) continue;
      const name = file.slice(0, -3);
      if (!NAME.test(name)) continue;
      const path = posix.join(library.layout, playPath(name));
      const markdown = readContained(root, path);
      const meta = playFrontmatter(markdown);
      if (meta.command !== name || !meta.label || !meta.chain.length) fail(`Invalid play metadata: ${name}`);
      const dependencies = [...new Set(meta.chain.map(step => step.command).filter(Boolean))];
      if (dependencies.some(value => !overlay.methods[value])) fail(`Play ${name} chains an unknown command.`);
      if (dependencies.some(value => !methods[value])) continue;
      const steps = meta.chain.map(step => step.command
        ? { command: step.command, path: requirementsFiles(step.command)
            ? methods[step.command].path.replace(/COMMAND\.md$/, 'ENTRY.md') : methods[step.command].path, ...(step.mode ? { mode: step.mode } : {}), ...(step.when ? { when: step.when } : {}), ...(step.for ? { for: step.for } : {}) }
        : { method: step.method, path: posix.join(parentPath, 'methods', `${step.method}.md`), ...(step.when ? { when: step.when } : {}), ...(step.for ? { for: step.for } : {}) });
      for (const step of steps) if (step.method) readContained(root, step.path);
      plays.push({
        name,
        label: meta.label,
        description: firstPurpose(markdown.replace(/^---\n[\s\S]*?\n---\n/, '')),
        path,
        intents: meta.intents,
        signals: [...(overlay.plays?.[name]?.signals ?? [])],
        ...(overlay.plays?.[name]?.decisions?.length ? { decisions: [...overlay.plays[name].decisions] } : {}),
        legacy: meta.legacy ? [meta.legacy] : [],
        chain: steps,
        dependencies,
        executableGraph: false,
      });
      for (const dependency of dependencies) {
        if (!methods[dependency].plays.includes(name)) methods[dependency].plays.push(name);
      }
    }
  }

  const roles = [];
  const rosterPath = posix.join(parentPath, 'specialists/roster.md');
  if (existsSync(join(root, rosterPath))) {
    for (const row of readContained(root, rosterPath).split('\n')) {
      const match = /^\| \[([^\]]+)\]\(([^)]+-agent\.md)\) \| ([^|]+) \| ([^|]+) \|/.exec(row);
      if (!match) continue;
      const name = posix.basename(match[2], '-agent.md');
      const rolePath = posix.normalize(posix.join(posix.dirname(rosterPath), match[2]));
      const dependencies = [...readContained(root, rolePath).matchAll(/`([a-z][a-z0-9-]+)`/g)].map(item => item[1])
        .filter((value, index, all) => overlay.methods[value] && all.indexOf(value) === index);
      if (dependencies.some(value => !methods[value])) continue;
      roles.push({
        name,
        label: match[1],
        description: match[3].trim(),
        path: posix.normalize(posix.join(posix.dirname(rosterPath), match[2])),
        dependencies,
      });
      for (const dependency of dependencies) {
        if (!methods[dependency].roles.includes(name)) methods[dependency].roles.push(name);
      }
    }
  }

  const parentMethods = {};
  for (const [name, spec] of Object.entries(overlay.parentMethods ?? {})) {
    const path = posix.join(parentPath, spec.path);
    if (!existsSync(join(root, path))) fail(`Missing parent method: ${name}`);
    parentMethods[name] = {
      name,
      label: spec.label,
      path,
      intents: [...(spec.intents ?? [])],
    };
  }

  return {
    schemaVersion: ROUTING_CONTRACT_SCHEMA,
    parentPath,
    document,
    requiredStandards: ['quality', 'safety', 'context'].map(name => posix.join(parentPath, `standards/${name}.md`)),
    defaultResourceCondition: DEFAULT_RESOURCE_CONDITION,
    channelLocks: overlay.channelLocks ?? {},
    parentMethods,
    methods,
    unavailableMethods: expected.filter(name => !methods[name]).map(name => ({ name, kind: overlay.methods[name].kind,
      intents: overlay.methods[name].intents, aliases: overlay.methods[name].aliases ?? [], signals: overlay.methods[name].signals ?? [], ...(overlay.methods[name].decisions?.length ? { decisions: overlay.methods[name].decisions } : {}), exclusions: overlay.methods[name].exclusions,
      explicitOnly: overlay.methods[name].explicitOnly === true || overlay.explicitOnly.includes(name) })),
    plays,
    roles,
  };
}

export function validateRoutingContract(value) {
  if (!value || value.schemaVersion !== ROUTING_CONTRACT_SCHEMA) fail('Invalid routing contract.');
  if (!value.methods || typeof value.methods !== 'object') fail('Routing contract is missing methods.');
  const names = Object.keys(value.methods);
  if (!names.length) fail('Routing contract must describe at least one method.');
  for (const name of names) {
    if (!NAME.test(name)) fail(`Invalid method id: ${name}`);
    const method = value.methods[name];
    if (method.name !== name || !method.path || !method.label) fail(`Incomplete routing record: ${name}`);
    for (const field of ['requiredResources', 'conditionalResources', 'optionalResources', 'intents', 'exclusions']) {
      if (!Array.isArray(method[field])) fail(`Invalid ${field} for ${name}`);
    }
    if (method.aliases !== undefined && !Array.isArray(method.aliases)) fail(`Invalid aliases for ${name}`);
    for (const field of ['signals', 'decisions']) {
      if (method[field] !== undefined && (!Array.isArray(method[field]) || method[field].some(item => typeof item !== 'string'))) fail(`Invalid ${field} for ${name}`);
    }
    if (method.resourceConditions !== undefined && (!Array.isArray(method.resourceConditions)
      || method.resourceConditions.some(item => typeof item?.path !== 'string' || (item.when === undefined ? typeof value.defaultResourceCondition !== 'string' : typeof item.when !== 'string')))) {
      fail(`Invalid resource condition for ${name}`);
    }
  }
  return value;
}

// An entry without its own condition uses the contract's default, so every loaded entry has a `when`.
export function expandResourceConditions(contract) {
  const fallback = contract.defaultResourceCondition;
  if (typeof fallback !== 'string') return contract;
  const expand = method => (method.resourceConditions ? { ...method, resourceConditions: method.resourceConditions.map(item => ({ path: item.path, when: item.when ?? fallback })) } : method);
  return { ...contract, methods: Object.fromEntries(Object.entries(contract.methods).map(([name, method]) => [name, expand(method)])) };
}

export function loadRoutingContract(root = moduleRoot) {
  const path = contractPath(root);
  if (path) {
    let contract = expandResourceConditions(validateRoutingContract(jsonAt(root, path, CONTRACT_READ_LIMIT)));
    const libraries = methodLibrary(root);
    if (libraries.length !== 1) fail('Missing or ambiguous method library.');
    const [library] = libraries;
    const oldRoot = posix.dirname(contract.parentPath);
    if (oldRoot !== library.layout) {
      const rebase = value => typeof value === 'string' && value.startsWith(`${oldRoot}/`)
        ? `${library.layout}/${value.slice(oldRoot.length + 1)}`
        : Array.isArray(value) ? value.map(rebase)
          : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, rebase(item)])) : value;
      contract = rebase(contract);
    }
    for (const method of Object.values(contract.methods)) containedPath(root, `./${method.path}`, 'file');
    return contract;
  }
  fail('Missing Conquistador routing contract.');
}

export function writeRoutingContract(root = moduleRoot, destination) {
  const contract = buildRoutingContract(root);
  validateRoutingContract(contract);
  const target = destination ?? join(root, contract.parentPath, 'routing-contract.json');
  writeFileSync(target, `${JSON.stringify(contract, null, 2)}\n`);
  return contract;
}

export async function resolveOptionalKnowledge(handle, { resolveKnowledge, index } = {}) {
  const listed = index?.handles?.some(item => item.handle === handle) === true;
  if (typeof resolveKnowledge === 'function') {
    try {
      const body = await resolveKnowledge(handle);
      if (typeof body === 'string' && body.trim()) return { handle, status: 'resolved', body, gap: null };
      return { handle, status: 'missing-source', body: null, gap: `Knowledge ${handle} resolved empty.` };
    } catch {
      return { handle, status: 'missing-source', body: null, gap: `Knowledge ${handle} is configured but unavailable.` };
    }
  }
  if (listed) {
    return { handle, status: 'missing-resolver', body: null, gap: `Knowledge ${handle} is listed but this host has no resolver.` };
  }
  return { handle, status: 'missing-source', body: null, gap: `Optional knowledge ${handle} is not configured.` };
}

function resourceExists(root, path) {
  try {
    readContained(root, path);
    return true;
  } catch {
    return false;
  }
}

export function prepareAssignmentResources(root, methodName, { extra = [], includeConditional = false, task = '', preserveMethod = false } = {}) {
  const contract = loadRoutingContract(root);
  const method = contract.methods[methodName];
  if (!method) fail(`Unknown method: ${methodName}`);
  const requirements = requirementsFiles(methodName, task);
  if (requirements || (!preserveMethod && isThinCommand(methodName, task))) {
    const required = (requirements ?? ['ENTRY.md']).map(file => method.path.replace(/COMMAND\.md$/, file));
    for (const path of required) if (!resourceExists(root, path)) fail(`Required method entry missing: ${path}`);
    if (extra.some(path => !required.includes(path))) fail('Read archived resources explicitly.');
    return { method: methodName, required, deferred: [] };
  }
  const required = [method.path, ...contract.requiredStandards, ...method.requiredResources];
  const deferred = [
    ...method.resourceConditions.map(item => ({ ...item, phase: 'conditional', requiredWhenApplicable: true })),
    ...method.optionalResources.map(path => ({ path, phase: 'optional' })),
  ];
  const extraPaths = extra.filter(path => typeof path === 'string');
  for (const path of extraPaths) {
    if (![...required, ...deferred.map(item => item.path)].includes(path)) fail('Extra context must be a declared method resource.');
    if (!required.includes(path)) required.push(path);
  }
  if (includeConditional) {
    for (const item of deferred.filter(value => value.phase === 'conditional')) {
      if (!required.includes(item.path)) required.push(item.path);
    }
  }
  const missing = required.filter(path => !resourceExists(root, path));
  if (missing.length) fail(`Required method resource missing: ${missing[0]}`);
  return {
    method: methodName,
    required: [...new Set(required)],
    deferred: deferred.filter(item => !required.includes(item.path)),
  };
}

// Hosts can fetch a method stage without expanding the entire link graph into one prompt.
export function loadAssignmentResource(root, methodName, path) {
  const restriction = loadRestriction(root);
  if (restriction) assertLoadAllowed(restriction, { kind: 'skill', name: methodName });
  const contract = loadRoutingContract(root);
  const method = contract.methods[methodName];
  if (!method) fail('Unknown method resource owner.');
  const owner = posix.dirname(method.path);
  if ((!path.startsWith(`${owner}/`) && !method.requiredResources.includes(path)) || path.split('/').includes('..')) fail('Resource is outside the assigned method.');
  return loadBoundedDocuments(root, [path]);
}

export function loadBoundedDocuments(root, paths, { budgetBytes = ASSIGNMENT_BUDGET_BYTES, budgetFiles = ASSIGNMENT_BUDGET_FILES } = {}) {
  const methods = [];
  const seen = new Set();
  let contextBytes = 0;
  for (const path of paths) {
    if (seen.has(path)) continue;
    seen.add(path);
    const body = readContained(root, path);
    contextBytes += Buffer.byteLength(body);
    if (contextBytes > budgetBytes || seen.size > budgetFiles) {
      fail(`Selected method context exceeds budget while loading ${path}. Split the assignment; do not omit required instructions.`);
    }
    methods.push({ path, body });
  }
  return { methods, contextBytes };
}

export function validateContractAgainstInstall(root, restriction) {
  const contract = loadRoutingContract(root);
  const issues = [];
  for (const path of contract.requiredStandards) if (!resourceExists(root, path)) issues.push(`Missing standard: ${path}`);
  if (JSON.stringify(contract) !== JSON.stringify(expandResourceConditions(buildRoutingContract(root)))) issues.push('Routing contract differs from its installed declarations and contents.');
  for (const method of Object.values(contract.methods)) {
    if (restriction) {
      try { assertLoadAllowed(restriction, { kind: 'skill', name: method.name }); }
      catch { issues.push(`Contract includes forbidden method: ${method.name}`); continue; }
    }
    if (!resourceExists(root, method.path)) issues.push(`Missing method: ${method.path}`);
    for (const path of [...method.requiredResources, ...method.conditionalResources, ...method.optionalResources]) {
      if (!resourceExists(root, path)) issues.push(`Missing required resource for ${method.name}: ${path}`);
    }
  }
  for (const play of contract.plays ?? []) {
    if (restriction) {
      try { assertLoadAllowed(restriction, { kind: 'workflow', name: play.name }); }
      catch { continue; }
    }
    if (!resourceExists(root, play.path)) issues.push(`Missing play: ${play.path}`);
    for (const name of play.dependencies) {
      if (restriction) {
        try { assertLoadAllowed(restriction, { kind: 'skill', name }); }
        catch { issues.push(`Play ${play.name} depends on omitted method ${name}`); }
      }
    }
  }
  for (const role of contract.roles ?? []) {
    if (!resourceExists(root, role.path)) issues.push(`Missing role: ${role.path}`);
    if (restriction) {
      try { assertLoadAllowed(restriction, { kind: 'role', name: role.name }); }
      catch { issues.push(`Contract includes forbidden role: ${role.name}`); }
    }
    for (const name of role.dependencies) if (!contract.methods[name]) issues.push(`Role ${role.name} depends on missing method ${name}`);
  }
  for (const method of Object.values(contract.parentMethods)) if (!resourceExists(root, method.path)) issues.push(`Missing parent method: ${method.name}`);
  return { contract, issues };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const action = process.argv[2];
  if (action !== 'write') fail('Usage: node tools/routing-contract.mjs write');
  writeRoutingContract();
}
