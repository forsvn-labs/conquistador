// Owner decision, 27 Oct 2026. Every default loader uses this policy.
// Detailed files remain available for explicit reads and future blind tests.
export const UNCHANGED_COMMANDS = Object.freeze(['architect', 'build', 'ui', 'init', 'doctor', 'pin',
  'connect', 'review', 'feedback', 'check', 'factcheck', 'vietnamese']);
export const KEPT_PLAYS = Object.freeze(['outbound', 'spec']);
const kept = new Set(['outreach', 'social', ...UNCHANGED_COMMANDS]);
// The pilot compared positioning with the doctrine, sales copy with four references,
// and other copy with its entry alone. Legacy hosts read these same files inside the command.
const SALES_FILES = ['references/sales-argument.md', 'references/headline-formulas.md',
  'references/examples/direct-response-examples.md', 'references/copy-review.md'];
const salesDocument = /\bsales[ -]+(?:pages?|letters?)\b/i;
const pageThatSells = /\b(?:landing|product|offer)[ -]+pages?\s+(?:(?:that|which)\s+sells?|(?:designed\s+)?to\s+sell|selling)\b/i;

export function requirementsFiles(name, task = '') {
  // Batch 1 (2026-12-04): diagnose, campaign, and pricing won their blind comparisons.
  // Batch 2 (2026-12-06): channels won its blind comparison with the hard length check.
  // Funnel date re-test (2026-12-07): funnel won 8 to 0 with dates taken only from the user.
  if (['position', 'diagnose', 'campaign', 'channels', 'funnel'].includes(name)) return ['ENTRY.md', 'references/growth-doctrine.md'];
  if (name === 'pricing') return ['ENTRY.md'];
  if (name === 'copy') return (salesDocument.test(task) || pageThatSells.test(task)) ? ['ENTRY.md', ...SALES_FILES] : ['ENTRY.md'];
  return null;
}

export function isThinCommand(name) {
  return !kept.has(name);
}

export const isThinPlay = name => !KEPT_PLAYS.includes(name);
export const commandDocumentFor = name => isThinCommand(name) ? 'ENTRY.md' : 'COMMAND.md';
