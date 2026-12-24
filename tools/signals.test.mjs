import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { collectSignals } from './signals.mjs';

test('a DESIGN.md link counts as the design context; a broken link does not', async () => {
  const root = mkdtempSync(join(tmpdir(), 'signals-'));
  const design = async () => (await collectSignals(root, { executor: false })).context.design;
  try {
    mkdirSync(join(root, '.git'));
    symlinkSync('.horsemen/DESIGN.md', join(root, 'DESIGN.md'));
    assert.equal(await design(), null);
    mkdirSync(join(root, '.horsemen'));
    writeFileSync(join(root, '.horsemen', 'DESIGN.md'), '# Design\n');
    assert.equal(await design(), 'DESIGN.md');
  } finally { rmSync(root, { recursive: true, force: true }); }
});
