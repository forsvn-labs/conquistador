import { mkdtempSync, mkdirSync, writeFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { loadSkillAssets, skillMethodContext } from "../src/skill-assets.ts";

describe("installed method identity", () => {
  it("serves every required file within the exact byte limit or rejects the request", () => {
    for (const [name, task] of [["position", "Position this product"], ["copy", "Write a sales letter"]]) {
      const assets = loadSkillAssets(name);
      const full = skillMethodContext(assets, 24_000, { task });
      const bytes = Buffer.byteLength(full);
      expect(skillMethodContext(assets, bytes, { task })).toBe(full);
      expect(() => skillMethodContext(assets, bytes - 1, { task })).toThrow(/budget/);
      expect(() => skillMethodContext(assets, 4_000, { task })).toThrow(/budget/);
    }
  });

  it("changes when a nested method changes, bounds context, and rejects symlinks", () => {
    const root = mkdtempSync(resolve(tmpdir(), "skill-assets-review-"));
    try {
      mkdirSync(resolve(root, "conquistador/commands/outreach"), { recursive: true });
      writeFileSync(resolve(root, "conquistador/commands/outreach/COMMAND.md"), "# Demo\n[method](method.md)\n");
      writeFileSync(resolve(root, "conquistador/commands/outreach/method.md"), "original method");
      const original = loadSkillAssets("outreach", root);
      expect(skillMethodContext(original)).toContain("original method");
      writeFileSync(resolve(root, "conquistador/commands/outreach/method.md"), "changed method ".repeat(100));
      const changed = loadSkillAssets("outreach", root);
      expect(changed.digest).not.toBe(original.digest);
      expect(Buffer.byteLength(skillMethodContext(changed, 200))).toBeLessThanOrEqual(200);
      expect(() => skillMethodContext(changed, 1)).toThrow(/budget/);
      symlinkSync("COMMAND.md", resolve(root, "conquistador/commands/outreach/symlink.md"));
      expect(() => loadSkillAssets("outreach", root)).toThrow(/symlink/);
    } finally { rmSync(root, { recursive: true, force: true }); }
  });
});
