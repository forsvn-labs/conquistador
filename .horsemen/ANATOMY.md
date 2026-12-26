# Anatomy

One method library (skills, commands, plays) that a Node CLI, plugins, an app API,
local MCP, and a hosted Cloudflare Worker MCP all consume.

## Stack

| ID | Version | Job | Source |
| --- | --- | --- | --- |
| `runtime:node` | >=22.18 | Run the CLI. Use Node 24 for development and the self-hosted runtime. | [CLI](../package.json), [runtime](../runtime/package.json) |
| `cli:blood` | 0.0.19 | Build the standalone local MCP server. | [Transport](../blood/src/transport.blood), [index](../blood/src/index.blood), [search](../blood/src/search.blood), [workflows](../blood/src/workflow.blood), [scoring](../blood/src/score.blood) |
| `cli:make` | managed | Build and test the native server without a JavaScript runtime. | [Makefile](../blood/Makefile) |
| `npm:@anomaly/tear` | 0.4.0 | Check request IDs, query results, and rubric scores. | [Tests](../blood/package.json) |
| `manager:npm` | managed | Install locked runtime, catalog and evaluation packages. | [Bootstrap](../tools/dev.mjs) |
| `npm:npm` | ^11.5.1 | Publish with provenance. | [Publish](../.github/workflows/publish.yml) |
| `manager:bun` | 1 | Install the docs, host and example workspaces. | [Install checks](../.github/workflows/installation-methods.yml) |
| `runtime:bun` | 1 | Exercise the app integration with Bun. | [App tests](../.github/workflows/app-e2e.yml) |
| `npm:@forsvn/conquistador` | 0.16.1 | Supply the library and CLI. The short `conquistador` package pins this version. | [Alias](../packages/conquistador/package.json) |
| `mcp:conquistador` | managed | Serve tools over local stdio. | [Plugin server](../mcp.json) |
| `npm:jose` | 6 | Handle signed tokens. | [CLI](../package.json), [runtime](../runtime/package.json) |
| `npm:pele` | 1 | Render Mermaid diagrams locally. | [CLI](../package.json) |
| `npm:ajv` | 8 | Validate runtime and evaluation schemas. | [Runtime](../runtime/package.json), [evals](../evals/package.json) |
| `npm:typescript` | 5 \|\| 7 | Compile with 7. The Eve lock also resolves 5. | [Runtime](../runtime/package.json), [catalog](../catalog/package.json), [Eve](../hosts/eve/runtime/bun.lock) |
| `npm:@types/node` | 22 \|\| 24 \|\| 26 | Supply Node definitions for each workspace. | [Catalog](../catalog/package.json), [runtime](../runtime/package.json), [Eve](../hosts/eve/runtime/package.json) |
| `npm:vitest` | 4 | Run module tests. | [Catalog](../catalog/package.json), [runtime](../runtime/package.json), [evals](../evals/package.json) |
| `npm:oxlint` | 1 | Check staged source. | [Hook](../.githooks/pre-commit), [pin](../package.json) |
| `npm:@oxlint/plugins` | 1 | Supply lint plugins. | [Root](../package.json), [catalog](../catalog/package.json) |
| `npm:playwright` | 1 | Run browser checks. | [Root](../package.json) |
| `npm:promptfoo` | 0.124.1 | Run optional evaluations in isolation. | [Eval tools](../evals/promptfoo-isolated/package.json) |
| `npm:@clack/prompts` | 1 | Ask setup questions. | [Terminal build](../tools/tui/package.json) |
| `npm:ink` | 8 | Render the full-screen installer. | [Terminal build](../tools/tui/package.json) |
| `npm:react` | 19 | Manage installer views. | [Terminal build](../tools/tui/package.json) |
| `npm:esbuild` | 0.28 | Bundle the terminal libraries. | [Terminal build](../tools/tui/package.json), [root lock](../bun.lock) |
| `npm:mint` | 4 | Preview and check the docs. | [Docs scripts](../docs-site/package.json) |
| `service:mintlify` | managed | Serve the [docs](https://conquistador.app/docs). | [Site](../docs-site/README.md) |
| `service:doop` | managed | Keep the editable brand originals. | [Canvas](BINARY.md#conquistador) |
| `service:cloudflare-workers` | managed | Serve `conquistador-mcp` at `mcp.forsvn.com`. | [Worker config](../wrangler.toml) |
| `service:cloudflare-kv` | managed | Store token hashes and OAuth state. | [Bindings](../wrangler.toml#L22) |
| `service:cloudflare-rate-limiting` | managed | Limit MCP and signup requests. | [Bindings](../wrangler.toml#L33) |
| `npm:@cloudflare/workers-oauth-provider` | 1 | Handle OAuth for hosted clients. | [Worker](../worker.mjs), [pin](../package.json) |
| `npm:wrangler` | 4 | Configure and deploy the Worker. | [Setup](../INSTALL.md), [pin](../package.json) |
| `npm:executor` | 2.0.0-beta.79 | Test the optional Executor connection. | [Client](../hosts/executor/package.json) |
| `npm:eve` | 0.80.1 | Run the native Eve adapter. | [Adapter](../hosts/eve/runtime/package.json) |
| `npm:ai` | 7 | Supply model interfaces for Eve. | [Adapter](../hosts/eve/runtime/package.json) |
| `npm:just-bash` | 3 | Supply the Eve shell environment. | [Adapter](../hosts/eve/runtime/package.json) |
| `npm:@modelcontextprotocol/sdk` | 1 | Connect MCP clients. | [Executor](../hosts/executor/package.json), [verification example](../examples/verify-gate/package.json) |
| `npm:@composio/core` | 0.27 | Demonstrate a Composio connection. | [Example](../examples/composio/package.json) |
| `npm:@anthropic-ai/claude-agent-sdk` | 0.3 | Run the verification example. | [Example](../examples/verify-gate/package.json) |
| `npm:zod` | 4 | Define example input schemas. | [Example](../examples/verify-gate/package.json) |
| `image:node` | 24-alpine | Run local MCP. The runtime image uses a separate digest. | [MCP](../mcp/Dockerfile), [runtime](../Dockerfile) |
| `cli:mkdir` | managed | Create the container data directory. | [Runtime](../Dockerfile#L21) |
| `cli:chown` | managed | Give the Node user write access to that directory. | [Runtime](../Dockerfile#L21) |
| `service:github` | managed | Host source, checks, tags and release files. | [Repository](https://github.com/forsvn-labs/conquistador) |
| `service:npm` | managed | Distribute the library and CLI alias. | [Publishing](../CONTRIBUTING.md#release-to-npm) |
| `action:actions/checkout` | 4 | Fetch the revision under test. | [Checks](../.github/workflows/checks.yml) |
| `action:actions/setup-node` | 4 | Select Node in CI. | [Checks](../.github/workflows/checks.yml) |
| `action:actions/cache` | 4 | Reuse dependencies. | [Checks](../.github/workflows/checks.yml) |
| `action:actions/upload-artifact` | 4 | Keep app test reports. | [App tests](../.github/workflows/app-e2e.yml) |
| `action:oven-sh/setup-bun` | 2 | Install the requested Bun version. | [App tests](../.github/workflows/app-e2e.yml) |
| `cli:git` | managed | Install hooks and check build parity. | [Scripts](../package.json), [pre-push](../.githooks/pre-push) |
| `cli:gh` | managed | Download the release files for verification. | [Publish](../.github/workflows/publish.yml#L43) |
| `cli:grep` | managed | Select the package checksum. | [Publish](../.github/workflows/publish.yml#L45) |
| `cli:sha256sum` | managed | Verify the archive before publication. | [Publish](../.github/workflows/publish.yml#L45) |
| `npm:tar` | managed | Scanner label for the runner's `tar` command. It extracts the package manifest. | [Publish](../.github/workflows/publish.yml#L46) |
| `cli:apt-get` | managed | Install Expect on Linux. | [Install tests](../.github/workflows/install-e2e.yml#L48) |
| `cli:expect` | managed | Drive terminal checks. | [Agent test](../tools/e2e/real-agents.exp) |
| `npm:@anthropic-ai/claude-code` | managed | Check installation in Claude Code. | [Install tests](../.github/workflows/install-e2e.yml#L49) |
| `npm:@openai/codex` | managed | Check installation in Codex. | [Install tests](../.github/workflows/install-e2e.yml#L49) |
| `npm:@github/copilot` | managed | Check installation in Copilot CLI. | [Install tests](../.github/workflows/install-e2e.yml#L49) |
| `cli:curl` | managed | Fetch Linux agent installers. | [Install tests](../.github/workflows/install-e2e.yml#L50) |
| `cli:bash` | managed | Run the Cursor and Grok installers. | [Install tests](../.github/workflows/install-e2e.yml#L50) |
| `cli:irm` | managed | Fetch Windows agent installers. | [Install tests](../.github/workflows/install-e2e.yml#L59) |
| `cli:iex` | managed | Run installers in PowerShell. | [Install tests](../.github/workflows/install-e2e.yml#L59) |
| `cli:Get-ChildItem` | managed | Find installed agent executables. | [Install tests](../.github/workflows/install-e2e.yml#L61) |
| `cli:ForEach-Object` | managed | Extract the directory of each executable. | [Install tests](../.github/workflows/install-e2e.yml#L62) |
| `cli:Sort-Object` | managed | Remove duplicate directories. | [Install tests](../.github/workflows/install-e2e.yml#L62) |
| `cli:Where-Object` | managed | Exclude directories with their own Node binary. | [Install tests](../.github/workflows/install-e2e.yml#L63) |
| `cli:Tee-Object` | managed | Keep a copy of the selected paths. | [Install tests](../.github/workflows/install-e2e.yml#L64) |
| `cli:Add-Content` | managed | Append the paths for later steps. | [Install tests](../.github/workflows/install-e2e.yml#L64) |
| `runtime:python` | 3 | Generate Mermaid diagrams from JSON. | [Flow helper](../skills/conquistador/commands/flow/scripts/generate_flow.py) |
| `cli:sed` | managed | Substitute iOS app names. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L109) |
| `cli:cp` | managed | Copy the iOS template. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L169) |
| `cli:mv` | managed | Rename the project and tests. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L173) |
| `cli:find` | managed | Select files for substitution. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L215) |
| `cli:cat` | managed | Write the app manifest. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L221) |

Lock inventories: [root](../bun.lock), [Blood test tools](../blood/bun.lock), [runtime](../runtime/package-lock.json),
[catalog](../catalog/package-lock.json), [evals](../evals/package-lock.json),
[Promptfoo](../evals/promptfoo-isolated/package-lock.json), [docs](../docs-site/bun.lock),
[terminal](../tools/tui/bun.lock), [Eve](../hosts/eve/runtime/bun.lock),
[Executor](../hosts/executor/bun.lock), [Composio](../examples/composio/bun.lock),
[verification example](../examples/verify-gate/bun.lock).

## Map

- [Parent skill](../skills/conquistador/): commands (`ENTRY.md` short, `COMMAND.md` detailed), plays and references.
- [CLI](../runtime/bin/conquistador.js) and [runner source](../runtime/src/): build `runtime/lib/` instead of editing it.
- [App imports](../api/), [local MCP](../mcp/) and [hosted MCP](../worker.mjs) share the tool engine.
- [Tools](../tools/): [briefs](../tools/brief.mjs), [context selection](../tools/context-selection.mjs), installers, checks, packaging and end-to-end tests.
- [Catalog](../catalog/) and [evals](../evals/): provider contracts and evaluation tools.
- [Hosts](../hosts/), [hooks](../hooks/) and [agents](../agents/): integrations, prompt hooks and roles.
- [Release](../release/): generated integrity manifests. [Docs](../docs/): contracts and acceptance evidence.

## How it connects

```mermaid
flowchart LR
  Human["Person"] -->|task| Agent["Agent or app"]
  Agent -->|request| Brief["CLI, plugin, MCP or app API"]
  Brief -->|selects| Skills["Methods"]
  Skills -->|guidance| Agent
  Agent -->|draft| Check["Rule checks"]
  Check -->|findings| Human
```

The router admits only the method files a task needs. The hosted Worker authenticates
with OAuth or a named API key before it routes.

```mermaid
flowchart LR
  Source["Git revision"] -->|build and verify| CI["GitHub Actions"]
  Release["Approved GitHub release"] -->|checked archives| Publish["publish.yml"]
  Publish -->|library then alias| NPM["npm"]
  Source -->|separate deployment| Worker["Cloudflare Worker"]
  Worker -->|authorization state| KV["Cloudflare KV"]
```

| Caller | Destination | Data or action | Account |
| --- | --- | --- | --- |
| Local client | `mcp:conquistador` | Exchange tool calls over stdio. | `none` |
| Remote client | `service:cloudflare-workers` | Submit authenticated MCP requests. | `client` |
| Worker | `service:cloudflare-kv` | Read and write authorization state. | `state` |
| Worker | `service:cloudflare-rate-limiting` | Check signup and tool request limits. | `limits` |
| Release job | `service:github` | Download tagged archives and checksums. | `release` |
| Release job | `service:npm` | Publish verified packages. | `publisher` |
| Brand maintainer | `service:doop` | Compare named frames with shipped assets. | `design` |

## Run

- Setup: use Node 24. Run `npm run bootstrap`, then `npm run build`.
- Check build output: run `git status --porcelain=v1 --untracked-files=all -- runtime/lib`.
  Expect no output on a clean checkout. Review every listed file, including new files marked `??`.
  The [pre-push hook](../.githooks/pre-push#L10) and [CI](../.github/workflows/checks.yml#L42) use `git diff`, which skips untracked files.
- Test: `npm test`. Focused: `npm --prefix runtime test`, `npm --prefix catalog test`, `npm --prefix evals test`.
- For the [native MCP](../blood/README.md), run `make -C blood check` with Blood, Git, Make, and Python 3. Launch `blood/dist/conquistador-mcp` directly. The [packer](../blood/pack.py) bundles tracked resources. The server runs without Node. Use Bun for [comparison tests](../blood/workflows.test.mjs).
- Local CLI: `node runtime/bin/conquistador.js --help` prints usage. For site checks, see the [docs build](../docs-site/README.md#preview-and-check).
- After skill, hook, or README edits: `node tools/update-completeness.mjs`, then review both `release/*.json` files.
- Ship packages: follow the [approved release process](../CONTRIBUTING.md#release-to-npm). Verify both registry versions and archive hashes.
- Ship hosted MCP: deploy the Worker separately with [Wrangler](../INSTALL.md#bots-and-remote-apps).
  [Connect to the live endpoint](../INSTALL.md#hosted-server) and check the release you deployed:
  1. Compare `serverInfo.version` in the MCP `initialize` result with `package.json` at the target tag.
  2. For each changed skill, call `conquistador_read` with its library path.
     Compare `metadata.version` with the matching file under `skills/` at that tag.
     For example, compare `funnel/SKILL.md` with `skills/funnel/SKILL.md`. [Skill versions are independent](../VERSIONS.md).
  3. Test the changed behavior. Record the endpoint, Worker version and results in `docs/release-X.Y.Z-verification.json` for that release.

## Accounts

| Alias | Service ID | Environment | Owner and role | Access route | Credential name |
| --- | --- | --- | --- | --- | --- |
| `design` | `service:doop` | Brand | Brand maintainer, reader | Request canvas access and select Doop in Executor. | Managed session |
| `release` | `service:github` | Actions | Release workflow, reader | GitHub Actions | `GH_TOKEN` |
| `publisher` | `service:npm` | Registry | Release workflow, publisher | Trusted publishing from `publish.yml` | OIDC |
| `operator` | `service:cloudflare-workers` | Production | Worker maintainer, deployer | Wrangler login | OAuth |
| `client` | `service:cloudflare-workers` | Hosted MCP | Client operator, tool user | Client OAuth or CLI login | OAuth or named key |
| `state` | `service:cloudflare-kv` | Production | Worker, read and write | Worker bindings | `TOKENS`, `OAUTH_KV` |
| `limits` | `service:cloudflare-rate-limiting` | Production | Worker, request checks | Worker bindings | `MCP_LIMITER`, `SIGNUP_LIMITER` |
| `docs` | `service:mintlify` | Public site | Docs reader | Public docs URL | `none` |

## Sources

- [Conquistador canvas](BINARY.md#conquistador): editable artwork and palettes. Check the [surface map](DESIGN.md#surface-map) before replacing an export.
- Ask the brand maintainer for archived landing artwork, the launch film or dated site captures. Keep private storage details outside this repository.
- GitHub [forsvn-labs/conquistador](https://github.com/forsvn-labs/conquistador): code, releases, PRs.
- npm: `@forsvn/conquistador` and `conquistador`.
- Cloudflare account that owns the `conquistador-mcp` Worker and its KV namespaces.

## Gotchas

- `README.md` and skill files are hashed in `release/plugin-completeness.json`. Edit them, then regenerate, or tests fail.
- The parent skill body and required standards sit near their byte limits. Make room before you add guidance.
- Passing CI is not a release. npm publication and hosted deployment have separate evidence; see `docs/release-*-verification.json`.
- Read [PRODUCT-CONTRACT](../docs/PRODUCT-CONTRACT.md) before behavior changes and [CONTRIBUTING](../CONTRIBUTING.md) before packaging or installer changes.
- Keep secrets, OAuth settings, and token storage with their owners. Never put them in public source.

## Detection notes

| Source | Token | Mapped ID or non-tool | Reason |
| --- | --- | --- | --- |
| [iOS bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L69) | `no` | `non-tool` | Shell case label for declining Git setup. |
