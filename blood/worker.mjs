// Private synchronous application channel. Blood owns the client connection.
// Every write is followed by exactly one read, including nested operations.
import { readSync, writeSync } from 'node:fs';
import { createMcpHandler } from '../tools/skills-mcp.mjs';
import { residentIndex } from './index.mjs';
import { createEngine } from './native.mjs';

const buffer = Buffer.alloc(1048576);

function read() {
  let end = 0;

  while (end < buffer.length) {
    const count = readSync(0, buffer, end, buffer.length - end, null);

    if (!count) return null;
    end += count;

    if (buffer[end - 1] === 10) return JSON.parse(buffer.toString('utf8', 0, end));
  }

  throw new Error('Internal response too large');
}

function write(line) {
  const bytes = Buffer.from(line + '\n');
  let offset = 0;

  while (offset < bytes.length) offset += writeSync(1, bytes, offset, bytes.length - offset);
}

function call(operation) {
  write('!' + JSON.stringify(operation));
  const response = read();

  if (response?.error) throw Object.assign(new Error(response.error), { usage: true });

  return response;
}

const handle = createMcpHandler({ requireInitialize: false, engine: { ...createEngine(call), ...residentIndex(call) } });

for (;;) {
  const message = read();

  if (!message) break;
  const [method, params] = message;
  const { error, result } = handle({ jsonrpc: '2.0', id: 0, method, params });

  write(error ? '"error":' + JSON.stringify(error) : '"result":' + JSON.stringify(result));
}
