// Blind pairwise judging commands. See "Run a blind judging session" in evals/README.md.
//   generate --pack <dir> --commit <sha> [--arms bare,method] [--runner <cmd>] [--cases a,b] [--force] [--trust-runner] [--repo <dir>] [--requirements-pilot]
//   prepare --pack <dir> --out <dir> --reviewer <name> [--extend <earlier session dir> ...] [--nonce <secret>] [--allow-residual]
//   serve   --session <dir> [--verdicts <file>] [--port <n>] [--open]
//   report  --pack <dir> --session <dir> [--session <extension dir> ...] [--verdicts <file> ...] [--min-decided 6] [--min-win-rate 2/3] [--sequential | --requirements-pilot] [--json <file>]
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { buildJudgingReport, formatJudgingReport, parsePassRule, prepareJudgingSession, readVerdictsFile, requirePrivatePath } from "../src/blind-judging.ts";
import { startJudgingServer } from "../src/blind-judging-server.ts";
import { generateDrafts } from "../src/judge-generate.ts";

const FLAGS = new Set(["requirements-pilot", "allow-residual", "open", "sequential", "force", "trust-runner"]);
/** Options an extended test repeats, one per session, oldest first. */
const REPEATABLE = new Set(["session", "extend", "verdicts"]);
const [command, ...rest] = process.argv.slice(2);
const options: Record<string, string> = {};
const repeated: Record<string, string[]> = {};
for (let index = 0; index < rest.length; index += 1) {
  const arg = rest[index]!;
  if (!arg.startsWith("--")) fail(`unexpected argument: ${arg}`);
  const name = arg.slice(2);
  if (FLAGS.has(name)) options[name] = "true";
  else if (rest[index + 1] === undefined || rest[index + 1]!.startsWith("--")) fail(`--${name} needs a value`);
  else {
    if (name in options && !REPEATABLE.has(name)) fail(`--${name} is given twice`);
    options[name] = rest[++index]!;
    (repeated[name] ??= []).push(options[name]!);
  }
}
const all = (name: string) => repeated[name] ?? [];
function one(name: string): string {
  if (all(name).length > 1) fail(`--${name} takes one value for this command`);
  return need(name);
}

function fail(message: string): never {
  console.error(`blind-judging: ${message.replace(/^\[eval-lab\] /, "")}`);
  process.exit(1);
}
function need(name: string): string {
  return options[name] ?? fail(`--${name} is required`);
}

const list = (value: string | undefined) => value?.split(",").map((entry) => entry.trim()).filter(Boolean);

try {
  if (command === "generate") {
    const { written } = await generateDrafts({
      packDir: need("pack"),
      commit: need("commit"),
      arms: list(options.arms),
      cases: list(options.cases),
      runner: options.runner,
      repoDir: options.repo,
      requirementsPilot: options["requirements-pilot"] === "true",
      force: options.force === "true",
      trustRunner: options["trust-runner"] === "true",
    });
    console.log(`Generated ${written.length} drafts. Generation records: ${join(resolve(need("pack")), ".generation")}`);
    console.log(`Next: npm run judge:prepare -- --pack "${resolve(need("pack"))}" --out "<private session folder>" --reviewer <name>`);
  } else if (command === "prepare") {
    const { sessionDir, session } = prepareJudgingSession({
      packDir: need("pack"),
      outDir: need("out"),
      reviewer: need("reviewer"),
      nonce: options.nonce,
      allowResidual: options["allow-residual"] === "true",
      extend: all("extend"),
    });
    console.log(`Prepared session ${session.sessionId} with ${session.pairs.length} pairs.`);
    if (session.extends) console.log(`  Extends: ${session.extends.map((link) => link.sessionId).join(", ")}. Report with every --session, oldest first, ending with this one.`);
    console.log(`  Judging page:  ${join(sessionDir, "judge.html")}`);
    console.log(`  Sealed key and audit (do not open before judging): ${join(sessionDir, "sealed")}`);
    console.log(`Next: npm run judge:serve -- --session "${sessionDir}" --open`);
  } else if (command === "serve") {
    const server = await startJudgingServer({ sessionDir: one("session"), verdictsPath: all("verdicts").length ? one("verdicts") : undefined, port: options.port ? Number(options.port) : 0 });
    console.log(`Judging page: ${server.url}`);
    console.log(`Verdicts save to: ${server.verdictsPath}`);
    console.log("Each choice is saved at once. Press Ctrl+C when you are finished.");
    if (options.open === "true") {
      const opener = process.platform === "darwin" ? ["open", [server.url]] : process.platform === "win32" ? ["cmd", ["/c", "start", "", server.url]] : ["xdg-open", [server.url]];
      spawn(opener[0] as string, opener[1] as string[], { stdio: "ignore", detached: true }).unref();
    }
    const stop = () => { void server.close().then(() => process.exit(0)); };
    process.on("SIGINT", stop);
    process.on("SIGTERM", stop);
  } else if (command === "report") {
    need("session");
    const sessionDirs = all("session");
    const verdictPaths = all("verdicts");
    if (verdictPaths.length && verdictPaths.length !== sessionDirs.length) fail("give one --verdicts per --session, in the same order, or none to read verdicts.json in each session folder");
    const report = buildJudgingReport({
      packDir: one("pack"),
      sessions: sessionDirs.map((sessionDir, index) => ({ sessionDir, verdicts: readVerdictsFile(resolve(verdictPaths[index] ?? join(sessionDir, "verdicts.json"))) })),
      rule: parsePassRule({ requirementsPilot: options["requirements-pilot"] === "true", minDecided: options["min-decided"], minWinRate: options["min-win-rate"], sequential: options.sequential === "true" }),
    });
    process.stdout.write(formatJudgingReport(report));
    if (options.json) {
      writeFileSync(requirePrivatePath(options.json, "report file"), `${JSON.stringify(report, null, 2)}\n`);
      console.log(`Report JSON: ${resolve(options.json)}`);
    }
  } else {
    fail("use generate, prepare, serve, or report (see evals/README.md)");
  }
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}
