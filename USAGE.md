# Usage

Give your coding or deployed agent funnel-first marketing and growth playbooks, then
ask it for one finished deliverable.

## Start

With Node 22.18 or later, run `npx conquistador@latest` in your project folder. Choose
agents and options, review the changes, then install. Bun users run
`bunx conquistador@latest`. In your agent, run `/conquistador init` first.

Full guides: [usage guide](docs/USAGE.md), [command reference](docs/README-REFERENCE.md),
[install routes](INSTALL.md), and the [docs site](https://conquistador.app/docs).

## Features

### Installer and manager

`npx conquistador@latest` opens a TUI: agents, options, review, install, done. It
supports 16 agents. Run it again to update or remove one install.
`npx conquistador@latest update`, `doctor --fix`, and `remove` keep installs current. For scripts, use `--providers=... --scope=project -y`, `--dry-run`,
or `--json`. Without a terminal and without `-y`, it prints the plan and exits with code 2.

### Four install routes

- Skills: `npx conquistador@latest skills` adds one skill folder, no hooks or MCP.
- CLI: `npx conquistador@latest install` sets up coding agents with review.
- MCP: `npx conquistador@latest mcp` runs a local stdio server.
- Plugins: `npx conquistador@latest plugins` for Claude Code, Codex, Grok, Cursor, and Copilot CLI.

### Commands and plays

In the plugin, use `copy` for paste-ready copy, `position` for a buyer, promise, and proof, `diagnose` for why a metric moved, `pricing` for prices and packages, `campaign` for a launch or growth plan, `channels` for the next channel to test, and `funnel` to test whether a target is feasible. Each also works through `/conquistador <name>`.

`/conquistador <command> [target]` or `/conquistador <plain request>`. `init` records
the funnel, product, and growth context in `PRODUCT.md` and `GROWTH.md`; later commands
read them. Commands include `position`, `outreach`, `audit`, `diagnose`,
`prioritize`, `campaign`, `copy`, `seo`, and `measure`. A play chains commands; `launch`
runs positioning through a measurement plan. The agent drafts; the human decides every
send, publication, and spend.

### Draft checker

`conquistador check` finds unsupported claims, AI-writing tells, vague calls to action,
channel limits, email compliance gaps, and bad links. It needs no model.
`--max-words N` (MCP: `maxWords`) fails a draft over a stated word limit; no waiver removes it.

### Hosted MCP and API keys

Deployed agents connect to `mcp.forsvn.com` with OAuth or an API key.
`conquistador keys list`, `keys create <name>`, and `keys revoke <name>` give each
agent, CI job, or app its own key. Limit: a write that races the key write can be lost.

### App library

`npm i @forsvn/conquistador`. Import `createConquistador` and call tools such as
`conquistador_brief`, or mount MCP with `@forsvn/conquistador/mcp`. See the
[app guide](docs/APP-INTEGRATION.md).
