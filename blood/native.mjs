import { spawnSync } from 'node:child_process';
import { accessSync, constants } from 'node:fs';
import { fileURLToPath } from 'node:url';

export { parseGate } from '../tools/rubric-gate.mjs';

const binary = fileURLToPath(new URL('./dist/score', import.meta.url));

accessSync(binary, constants.X_OK);

// Only the scoring request crosses this boundary. Keep process diagnostics
// and the host environment out of tool responses.
export function evaluateGate(gate, input) {
  const result = spawnSync(binary, [], {
    input: JSON.stringify({ gate, input }),
    encoding: 'utf8',
    env: {},
    timeout: 3000,
    maxBuffer: 524288,
  });

  if (result.status !== 0 || !result.stdout) {
    throw Object.assign(new Error('The Blood evaluator could not score this request.'), { usage: true });
  }

  const report = JSON.parse(result.stdout);

  if (report.error) throw Object.assign(new Error(report.error), { usage: true });

  return report;
}
