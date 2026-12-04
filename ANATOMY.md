# Anatomy

One method library (skills, commands, plays) that a Node CLI, plugins, an app API,
local MCP, and a hosted Cloudflare Worker MCP all consume.

## Stack

- CLI and packages: Node 22.18+, ES modules. Two npm packages: `@forsvn/conquistador`
  (library and CLI) and `conquistador` (short alias that pins the exact matching version).
- Self-hosted runtime: Node 24+, TypeScript 7, jose 6, Vitest 4. Authored in `runtime/src/`.
- Hosted MCP: Cloudflare Worker `conquistador-mcp` on `mcp.forsvn.com`, Wrangler 4, Workers
  OAuth Provider 1, KV token storage. Config in `wrangler.toml`.
- Docs site: Mintlify in `docs-site/`, served at conquistador.app/docs.
- Checks: Node test runner, Oxlint 1, Playwright 1, GitHub Actions. Dev tools are pinned to
  exact versions so release manifests and CI stay reproducible.

## Map

- `skills/conquistador/`: parent skill, commands (`ENTRY.md` short, `COMMAND.md` detailed), plays, references.
- `runtime/src/`: CLI and runner source. `runtime/lib/` is build output; do not edit it.
- `api/`, `mcp/`, `worker.mjs`: app imports, local MCP, hosted MCP. App imports reuse the MCP engine.
- `tools/`: briefing and routing (`brief.mjs`, `context-selection.mjs`), installers, checks, packaging, E2E.
- `catalog/`, `evals/`: typed provider contracts and evaluation harness.
- `hosts/`, `hooks/`, `agents/`: host integrations, prompt hooks, portable roles.
- `release/`: generated payload integrity manifests.
- `docs/`: product contract, install architecture and acceptance, contributor guides.

## How it connects

```mermaid
flowchart LR
  CLI["CLI / plugins<br>runtime/src/"] --> Brief
  MCP["Local MCP<br>mcp/"] --> Brief
  Worker["Hosted MCP<br>worker.mjs"] --> Brief
  App["App API<br>api/"] --> Brief
  Brief["Router<br>tools/brief.mjs"] --> Skills["Methods<br>skills/conquistador/"]
  Skills --> Model["Host model drafts<br>with PRODUCT.md, GROWTH.md"]
  Model --> Check["conquistador check<br>rules, no model"]
  Check --> Human["Human decides delivery"]
  Worker --- KV[("KV: OAuth state, hashed API keys")]
```

The router admits only the method files a task needs. The hosted Worker authenticates
with OAuth or a named API key before it routes.

## Run

- Setup: `npm run bootstrap`, then `npm run build`.
- Test: `npm test`. Focused: `npm --prefix runtime test`, `npm --prefix catalog test`, `npm --prefix evals test`.
- Local CLI: `node runtime/bin/conquistador.js --help`.
- After skill, hook, or README edits: `node tools/update-completeness.mjs`, then review both `release/*.json` files.
- Ship packages: publish a GitHub release; `publish.yml` publishes both npm packages. Needs an explicit decision.
- Ship hosted MCP: deploy the Worker with Wrangler. Package publication does not redeploy it.

## Sources

- Doop canvas [Conquistador](https://doop.design/c/YvyR4I2Ae-) (Executor `executor-forsvn`, app `doop-design`): every design, logo and palette version. Rules: [DESIGN.md](DESIGN.md), [TASTE.md](TASTE.md) and the landing records they link.
- Google Drive, project key `forsvn/conquistador`: `Brand/` (design source zip, current logos, the launch film, `2026-10-11-redesign.zip` with the landing art originals, and the design repo bundle) and `Site/` (dated review captures). Access: Hung's private Drive registry.
- GitHub [forsvn-labs/conquistador](https://github.com/forsvn-labs/conquistador): code, releases, PRs.
- npm: `@forsvn/conquistador` and `conquistador`.
- Cloudflare account that owns the `conquistador-mcp` Worker and its KV namespaces.

## Gotchas

- `README.md` and skill files are hashed in `release/plugin-completeness.json`. Edit them, then regenerate, or tests fail.
- The parent skill body and required standards sit near their byte limits. Make room before you add guidance.
- Passing CI is not a release. npm publication and hosted deployment have separate evidence; see `docs/release-*-verification.json`.
- Read [PRODUCT-CONTRACT](docs/PRODUCT-CONTRACT.md) before behavior changes and [CONTRIBUTING](CONTRIBUTING.md) before packaging or installer changes.
- Keep secrets, OAuth settings, and token storage with their owners. Never put them in public source.
