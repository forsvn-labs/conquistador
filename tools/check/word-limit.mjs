// A stated length is a hard limit. Count the words a reader sees: front matter, comments, code
// fences, Markdown syntax, table rules, link targets, and lone punctuation (— · |) are not words.
// The finding cannot be waived or ignored: the caller set the limit for this one check.

export const MAX_WORD_LIMIT = 10_000;

const word = /[\p{L}\p{N}]/u;
// A footnote marker on its own ([^1]:) is syntax, not a word.
const footnoteMarker = /^\[\^[^\]]+\]:?$/;
const lineWords = text => text.split(/\s+/).filter(token => word.test(token) && !footnoteMarker.test(token)).length;
// Front matter fields (subject, title, cta) are checked as copy, but a length limit is the body's.
// A reference-link definition ([pricing]: https://...) is a link target; a footnote ([^1]: ...) is
// copy. CommonMark lets the destination sit on the next line: one token or <...>, then an optional
// title. Detect definitions on the raw source lines, because extraction drops <...> as a tag.
const referenceDefinition = /^ {0,3}\[(?!\^)[^\]]+\]:\s*\S/;
const referenceLabel = /^ {0,3}\[(?!\^)[^\]]+\]:\s*$/;
const referenceTarget = /^\s*(?:<[^>]*>|\S+)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*$/;

function definitionLines(document) {
  const skip = new Set();

  if (document.kind !== 'markdown') return skip;
  const raw = new Map(document.body.map(line => [line.n, line.raw]));

  for (const [n, text] of raw) {
    if (referenceDefinition.test(text)) skip.add(n);

    if (referenceLabel.test(text) && referenceTarget.test(raw.get(n + 1) ?? '')) skip.add(n).add(n + 1);
  }

  return skip;
}

function bodyLines(document) {
  const skip = definitionLines(document);

  return document.lines.filter(line => !line.field && !skip.has(line.n));
}

export const countWords = document => bodyLines(document).reduce((total, line) => total + lineWords(line.text), 0);

// A whole number from 1 to MAX_WORD_LIMIT, as a number or a digit string (CLI). Anything else is null.
export function parseMaxWords(value) {
  const number = typeof value === 'string' && /^\s*\d+\s*$/.test(value) ? Number(value) : typeof value === 'number' ? value : NaN;

  return Number.isInteger(number) && number >= 1 && number <= MAX_WORD_LIMIT ? number : null;
}

export function wordLimit(document, maxWords) {
  let total = 0;
  let crossed = null;

  for (const line of bodyLines(document)) {
    total += lineWords(line.text);

    if (!crossed && total > maxWords) crossed = line;
  }

  if (!crossed) return [];

  return [{
    rule: 'over-word-limit', name: 'Over the word limit', family: 'length', severity: 'error',
    message: `${total} words; the limit is ${maxWords}. Cut ${total - maxWords}.`,
    fix: 'Cut the words that change no decision until the count fits. Keep every required part.',
    line: crossed.n, snippet: crossed.text.length > 80 ? `${crossed.text.slice(0, 77)}...` : crossed.text,
  }];
}
