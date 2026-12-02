# Anatomy

One method library (skills, commands, plays) that a Node CLI, plugins, an app API,
local MCP, and a hosted Cloudflare Worker MCP all consume.

## Stack

- CLI and packages: Node 22.18+, ES modules. Two npm packages: `@forsvn/conquistador`
  (library and CLI) and `conquistador` (short alias that pins the exact matching version).
- Self-hosted runtime: Node 24+, TypeScript 7, jose, Vitest. Authored in `runtime/src/`.
- Hosted MCP: Cloudflare Worker `conquistador-mcp` on `mcp.forsvn.com`, with the
  Cloudflare OAuth Provider and KV token storage. Config in `wrangler.toml`.
- Docs site: Mintlify in `docs-site/`, served at conquistador.app/docs.
- Checks: Node test runner, Oxlint, Playwright, GitHub Actions. Lockfiles hold exact versions.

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

1. A host (agent, plugin, MCP client, or app) sends a task.
2. `tools/brief.mjs` routes it to a command and admits only the needed method files.
3. The host's model drafts with that method and the project's `PRODUCT.md` and `GROWTH.md`.
4. `conquistador check` reviews the draft with rules, not a model. The human decides delivery.

## Run

- Setup: `npm run bootstrap`, then `npm run build`.
- Test: `npm test`. Focused: `npm --prefix runtime test`, `npm --prefix catalog test`, `npm --prefix evals test`.
- Local CLI: `node runtime/bin/conquistador.js --help`.
- After skill, hook, or README edits: `node tools/update-completeness.mjs`, then review both `release/*.json` files.
- Ship packages: publish a GitHub release; `publish.yml` publishes both npm packages. Needs an explicit decision.
- Ship hosted MCP: deploy the Worker with Wrangler. Package publication does not redeploy it.

## Sources

- Google Drive, project key `forsvn/conquistador`: business records, research, brand originals, launch media, review captures. Open `OPEN THIS.md` first. Access: Hung's private Drive registry.
- GitHub [forsvn-labs/conquistador](https://github.com/forsvn-labs/conquistador): code, releases, PRs.
- npm: `@forsvn/conquistador` and `conquistador`.
- Cloudflare account that owns the `conquistador-mcp` Worker and its KV namespaces.

## Gotchas

- `README.md` and skill files are hashed in `release/plugin-completeness.json`. Edit them, then regenerate, or tests fail.
- The parent skill body and required standards sit near their byte limits. Make room before you add guidance.
- Passing CI is not a release. npm publication and hosted deployment have separate evidence; see `docs/release-*-verification.json`.
- Read [PRODUCT-CONTRACT](docs/PRODUCT-CONTRACT.md) before behavior changes and [CONTRIBUTING](CONTRIBUTING.md) before packaging or installer changes.
- Keep secrets, OAuth settings, and token storage with their owners. Never put them in public source.
