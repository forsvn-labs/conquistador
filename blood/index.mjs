// The worker supplies normalized Markdown fields and retains display metadata.
// The native session owns term frequencies, postings and query statistics.
export function residentIndex(request) {
  const indexes = new Map();

  function buildIndex(planned, stop, read) {
    indexes.clear();
    request({ op: 'begin', stop: [...stop] });
    const ordered = [];
    const metadata = new Map();
    let documents = [];
    let bytes = 0;

    function flush() {
      if (!documents.length) return;
      const count = request({ op: 'index', documents });

      if (count !== ordered.length) throw new Error('Incomplete native index');
      documents = [];
      bytes = 0;
    }

    // Use the host locale once at ingestion. The native tie break is then the ID.
    for (const item of planned.toSorted((a, b) => a.key.localeCompare(b.key))) {
      const record = read(item);

      if (!record) continue;
      const { doc, fields } = record;
      const size = Buffer.byteLength(JSON.stringify(fields)) + 1;

      if (bytes + size > 384 * 1024) flush();
      documents.push(fields);
      bytes += size;
      ordered.push(doc);
      metadata.set(item, doc);
    }

    flush();
    const all = planned.map(item => metadata.get(item));

    return { ordered, docs: all.filter(doc => doc && doc.source !== 'user'), users: all.filter(doc => doc?.source === 'user') };
  }

  function lookup(index, words, search) {
    const hits = request({
      op: 'lookup', search,
      words: words.map(token => token.word),
      named: words.map(token => token.named),
    });

    return hits.map(({ id, score }) => ({ doc: index.ordered[id], score }));
  }

  return {
    indexes, buildIndex,
    terms: text => request({ op: 'terms', text }),
    search: (index, words) => lookup(index, words, true),
    rank(index, words) {
      const scores = new Map(lookup(index, words, false).map(({ doc, score }) => [doc, score]));

      return doc => scores.get(doc) ?? 0;
    },
  };
}
