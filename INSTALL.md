# Install Conquistador

To use Conquistador as a production dependency in an app, see
[App integration](docs/APP-INTEGRATION.md). That path adds no agent skill or hook. The app can
call the marketing tools directly and mount MCP on its own server. Run `conquistador app` or
choose **Use in an app** in the TUI manager for the setup commands.

The docs site has this guide with more detail: <https://conquistador.app/docs/install/overview>.
This file is the full install reference that ships in the npm package.

## Before you start

Choose one of four methods at [the installation page](https://conquistador.app/install).
Client and transport variants stay inside these methods:

| Method | Command or connection | Use it for |
|---|---|---|
| Skills | `npx conquistador@latest skills` | A single project Agent Skills folder |
| CLI | `npx conquistador@latest install` | The reviewed coding-agent installer; apps can use [direct imports](docs/APP-INTEGRATION.md) |
| MCP | `npx conquistador@latest mcp` or `https://mcp.forsvn.com/mcp` | Local stdio or remote Streamable HTTP with OAuth/API keys |
| Plugins | `npx conquistador@latest plugins` | Native plugin clients or the prepared portable plugin bundle |

`conquistador skills` installs project skills only. `conquistador skills --list` retains the old
project-operator browser. `conquistador install --project PATH` retains the old operator route;
prefer `conquistador operator install --project PATH` for that workflow.
`conquistador mcp install --apps=zed,vscode` previews desktop client setup. A bridge such as
mcporter is optional; the server already speaks MCP over stdio.

The short `npx conquistador@latest ...` CLI alias pins the matching main package from 0.8.0.
The scoped `npx @forsvn/conquistador@latest ...` name remains available. Hosted OAuth needs
the matching Worker deployment; [ROADMAP.md](https://github.com/forsvn-labs/conquistador/blob/main/ROADMAP.md) records rollout state.

- Node 22.18 or later: `node --version`
- A coding agent from the table below, logged in through its own instructions

You do not need a marketing-service account to draft from facts you supply.

## Install

In your project folder, install and open Conquistador with npm or Bun:

```sh
npx conquistador@latest
```

The installer detects available clients and lets you review the selected changes.
It can configure coding agents and standalone MCP clients. No global install is required.
Bun and pnpm users can run `bunx conquistador@latest` or `pnpm dlx conquistador@latest`.

To keep the CLI available for later management:

```sh
npm i -g conquistador
# Or: bun add --global conquistador
conquistador
```

The installer opens the TUI directly. Choose **Keep the CLI installed** there to keep the command
with npm or Bun. You can also run `conquistador install-cli --package-manager=bun`.
Package installation runs no interactive lifecycle script, so CI and dependency installs finish normally.

The terminal installs Conquistador into your coding agents. The work happens inside the agent.
The CLI never opens an agent and never runs a task.

`npx conquistador@latest` opens a full-screen installer with four steps. Agent
configuration changes only after you confirm the review. Plugin-manager speed varies.

1. **Agents.** Detected agents appear first and start selected. The full catalog remains
   available below **Not on this computer**. Space selects an agent, Enter continues,
   `/` searches, and `?` shows all keys.
2. **Review.** A plain summary explains the selected agents and scope. **Unchanged** and
   **Undo** remain visible; `d` shows commands. Press `o` for **More options**: project
   scope, hooks, MCP clients, Executor, chat bot files, Hosted MCP, or keeping the CLI
   with npm or Bun. New installations default to all projects, hooks on, and extras off.
   Existing project installations keep their scope. Explicit flags override defaults.
3. **Install.** Each step reports progress. A failed step does not stop the others.
   Verification runs doctor checks for each surface and one MCP handshake.
4. **Done.** Follow the command shown for your agent. Enter opens the manager; `q` exits
   and leaves the summary in your terminal. Detected extra apps are optional: `m` opens
   **Connect apps** without changing their settings.

The manager has **Add or change agents**, **Connect apps**, **Check and repair**,
**Update**, **Settings**, **Remove**, and **Quit**. Settings contains project skills,
hooks, the permanent CLI command, and installed items.
Escape, `q`, or Ctrl-C before the install changes nothing. Ctrl-C during the install does not stop a
step half way. Run `conquistador` again to manage agents, project skills, MCP connections, hooks, and
the CLI. **Installed items** shows each scope and path, with update and removal controls for one
item. Shared skill folders name every affected agent before removal. Update, repair, and removal
show their result inside the TUI. `conquistador add` opens the installer again. `--plain` (or
`TERM=dumb`) gives line prompts instead of the full screen.

Wide terminals show details and the selected agents beside the list. Compact terminals keep
one column with a selection count. Search, Back, and resizing preserve your choices. The TUI
chooses where Conquistador installs; choose your AI model inside your coding agent.

### Surfaces

| Surface | `--surface` | What it installs | Found by |
|---|---|---|---|
| Coding agents (recommended) | `agents` | The plugin (skill, hooks, local MCP server) for Claude Code, Codex, Cursor, Copilot CLI, and Grok CLI. A skill copy for the other agents in the table below | The agent's command on PATH or its home folder |
| MCP clients | `mcp-apps` | An entry named `conquistador` in the app's MCP config: Claude Desktop, VS Code, Windsurf, Zed, Cursor. It runs `~/.conquistador/plugin/mcp/server.mjs` with the Node that ran the installer | The app's config folder |
| Hosted MCP | `hosted` | Sign in with GitHub, then print the client config for deployed agents and remote apps | Shown only when this version can sign in, and only online |
| Executor | `executor` | A source in [Executor](https://executor.sh), so every agent connected to Executor gets the playbook tools | `executor` on PATH |
| Chat bots | `bot` | A system prompt and knowledge files for GPTs, Claude Projects, Grok projects, and Gems (`conquistador bot`) | Never chosen for you |
| CLI command | `cli` | A permanent `conquistador` command, installed globally with npm or Bun | Choose the package manager in Options |

An app is never set up twice. An agent with the plugin already has the MCP server, so the MCP clients
step leaves out Cursor when Cursor gets the plugin.

MCP clients: before Conquistador changes a config file, it saves a copy next to it
(`FILE.conquistador-backup`) and keeps every other server and setting. It never rewrites a file that
is not plain JSON, for example a Zed `settings.json` with comments. It shows the entry to add by
hand instead.

Executor 2 uses apps and one MCP endpoint. Add your apps and connect accounts in Executor, then
use its **Connect an agent** page. Provider credentials stay in Executor. See
[client setup](https://executor.sh/docs/mcp-clients) and [tool discovery](https://executor.sh/docs/mcp).
The v2 adapter needs a configured Executor API connection. Without it, the installer shows
a setup handoff and records no successful connection. See [standalone MCP](#standalone-mcp).

Executor 1: the installer runs `executor call executor mcp addServer`. Executor asks to approve the
change, and the installer says yes for that one change, because you approved it in the review. When
Executor is installed but not running, the review says so and the step starts it
(`executor daemon run`). An Executor version without `mcp.addServer` gets the steps to add the
source by hand. Executor 1.5.40 can add a source but cannot remove or replace one from the command
line: `conquistador remove` then tells you to remove it in the Executor app (`executor web`).

### Options

| Option | Does |
|---|---|
| `--surface=NAME[,NAME]` | Install these surfaces: `agents`, `mcp-apps`, `hosted`, `executor`, `bot`, `cli`. Skips the surfaces question |
| `--providers=NAME[,NAME]` | Install for these agents. Names: `claude` (or `claude-code`), `codex`, `cursor`, `copilot`, `grok`, `gemini`, `opencode`, `pi`, `hermes`, `antigravity`, `kiro`, `vibe`, `qoder`, `rovodev`, `trae`, `trae-cn` |
| `--scope=global` | Install for all projects. Agents with a plugin manager get the plugin: the skill, hooks, and the MCP server |
| `--scope=project` | Copy the one skill into this project's skill folder. Commit it to share it with your team. No hooks or MCP server |
| `--apps=NAME[,NAME]` | MCP clients: `claude-desktop`, `vscode`, `windsurf`, `zed`, `cursor` |
| `--executor-name=NAME` | The source name in Executor. Default: `conquistador` |
| `--bot-out=DIR` | The folder for the chat bot files. Default: `./conquistador-bot` |
| `--package-manager=npm\|bun` | Package manager for `--surface=cli`. Default: `npm`. The review shows the exact package command. Scripts stay disabled |
| `-y`, `--yes` | Accept the defaults: the detected agents and the default scope (global, or project when this project already has a copy). Without `--surface`, only coding agents. In a terminal, the installer goes straight to the install and closes by itself |
| `--no-hooks` | Install without prompt hooks. Writes `{"hooks": false}` to `~/.conquistador/config.json` |
| `--dry-run` | Show the plan. Change nothing |
| `--json` | Print the plan as JSON (schema `conquistador.onboarding-plan/v1`). Change nothing |
| `--plain` | Line prompts with no color and no cursor moves. `TERM=dumb` does the same. `NO_COLOR` turns off color only |
| `--in AGENT` | Install for this agent (the same as `--providers=AGENT`) |

Without a terminal and without `--yes`, the installer prints the plan, changes nothing, and exits
with code 2. With `--yes`, it installs, runs the verify pass, prints the summary, and exits with
code 1 when a step or a check failed.

```sh
npx conquistador@latest --providers=claude,codex --scope=project -y
npx conquistador@latest --surface=agents,mcp-apps --apps=claude-desktop -y
npx conquistador@latest --providers=pi,hermes --scope=global --dry-run
npx conquistador@latest --surface=agents,executor --json
npx conquistador@latest --surface=agents,cli --package-manager=bun --yes
conquistador install-cli --package-manager=npm
conquistador add --surface=mcp-apps --apps=claude-desktop,vscode
conquistador add codex --scope=project --yes
```

`npx` and `bunx` run the package once. The CLI command option keeps `conquistador` installed for
later runs. The installer checks the installed version and PATH. If another copy runs first, or
the global bin folder is missing from PATH, it reports the path and recovery step. It never edits
your shell startup files. Plain `npm install` and `bun add` run no interactive setup script. Use
the install-and-launch commands above to open the TUI as soon as the package installation succeeds.

The old flags still work. `--mcp`, `--plugin`, `--skills`, `--bot`, and `--advanced` open the
installer with that surface chosen and print the new flag. With a route option (`--host`, `--path`,
`--url`, a bot name such as `--bot hermes`, or `--help`), they keep the older per-project route
([docs/INSTALL-PROJECT.md](docs/INSTALL-PROJECT.md)).

### Agents and folders

Folders come from each agent's documentation (checked 2026-10-03; Qoder and Rovo Dev on
2026-10-10). Trae publishes no skills reference we could find; its folders follow Trae's own
`.trae` folder and other installers, such as Impeccable. Agents that share a folder share one copy. "Start with" is what you type in the agent; the installer's last screen
shows the same.

| Agent | `--providers` | Global install | Project folder | Start with |
|---|---|---|---|---|
| Claude Code | `claude` | Plugin: `claude plugin install` | `.claude/skills/conquistador` | `/conquistador` |
| Codex | `codex` | Plugin: `codex plugin add` | `.agents/skills/conquistador` | "Use Conquistador: …" |
| Cursor | `cursor` | Plugin copy in `~/.cursor/plugins/local/conquistador` | `.agents/skills/conquistador` | "Use Conquistador: …" |
| GitHub Copilot CLI | `copilot` | Plugin: `copilot plugin install` | `.agents/skills/conquistador` | "Use Conquistador: …" |
| Grok CLI | `grok` | Plugin: `grok plugin install --trust` | `.grok/skills/conquistador` | "Use Conquistador: …" |
| Gemini CLI | `gemini` | `~/.gemini/skills/conquistador` | `.agents/skills/conquistador` | "Use Conquistador: …" |
| OpenCode | `opencode` | `~/.config/opencode/skills/conquistador` | `.agents/skills/conquistador` | "Use Conquistador: …" |
| Pi | `pi` | `~/.agents/skills/conquistador` | `.agents/skills/conquistador` | `/skill:conquistador` |
| Hermes Agent | `hermes` | `~/.hermes/skills/conquistador` (`$HERMES_HOME` inside your home folder) | `.hermes/skills/conquistador` | `/conquistador` |
| Antigravity CLI | `antigravity` | `~/.gemini/antigravity-cli/skills/conquistador` | `.agents/skills/conquistador` | `/conquistador` |
| Kiro CLI | `kiro` | `~/.kiro/skills/conquistador` | `.kiro/skills/conquistador` | "Use Conquistador: …" |
| Mistral Vibe | `vibe` | `~/.vibe/skills/conquistador` | `.agents/skills/conquistador` | "Use Conquistador: …" |
| Qoder | `qoder` | `~/.qoder/skills/conquistador` | `.qoder/skills/conquistador` | "Use Conquistador: …" |
| Rovo Dev | `rovodev` | `~/.agents/skills/conquistador` (shared with Pi; Rovo Dev reads it) | `.rovodev/skills/conquistador` | "Use Conquistador: …" |
| Trae | `trae` | `~/.trae/skills/conquistador` | `.trae/skills/conquistador` | "Use Conquistador: …" |
| Trae CN | `trae-cn` | `~/.trae-cn/skills/conquistador` | `.trae/skills/conquistador` | "Use Conquistador: …" |

Sources: [Claude Code](https://code.claude.com/docs/en/skills),
[Codex](https://learn.chatgpt.com/docs/build-skills), [Cursor](https://cursor.com/docs/context/skills),
[GitHub Copilot](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-skills),
[Grok](https://docs.x.ai/build/features/skills-plugins-marketplaces),
[Gemini CLI](https://geminicli.com/docs/cli/skills/), [OpenCode](https://opencode.ai/docs/skills/),
[Pi](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/docs/skills.md),
[Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills),
[Antigravity](https://antigravity.google/docs/skills), [Kiro](https://kiro.dev/docs/skills/),
[Mistral Vibe](https://docs.mistral.ai/vibe/code/cli/skills), [Qoder](https://docs.qoder.com/en/cli/Skills),
[Rovo Dev](https://support.atlassian.com/rovo/docs/extend-rovo-dev-cli-with-agent-skills/).

Notes:

- Codex asks once to trust the hooks. Type `/hooks` to trust them.
- Pi, Hermes, and Mistral Vibe load project skills only after you trust the project folder.
- The global plugin copy is `~/.conquistador/plugin` (`CONQUISTADOR_HOME/plugin` when set). Agents
  with a plugin manager read it. Do not save your own work in it.

### Install from inside Claude Code

```text
/plugin marketplace add forsvn-labs/conquistador
/plugin install conquistador@conquistador
```

### Exact version

```sh
npm install -g @forsvn/conquistador@0.16.1
npm install -g --ignore-scripts --install-links git+https://github.com/forsvn-labs/conquistador.git#v0.16.1
```

`--ignore-scripts` skips npm lifecycle scripts. `--install-links` copies the checkout out of npm's
temporary storage.
Both commands select the published 0.16.1 release.

## Update, check, and remove

```sh
conquistador update               # Update the CLI, plugin installs, and skill copies
conquistador update --dry-run     # Show the update; change nothing
conquistador doctor               # Report drift in installs, hooks, and project context
conquistador doctor --fix         # Repair what a copy can repair
conquistador agents               # Show agents and install state
conquistador remove               # Remove every install: agents, MCP client entries, the Executor source
conquistador remove codex         # Remove one agent
conquistador remove --scope=project
npm uninstall -g @forsvn/conquistador
```

Without a global CLI, put `npx conquistador@latest` in front of each command.

`remove` keeps your playbooks, `~/.conquistador/config.json`, bot exports, project deliverables,
`PRODUCT.md`, and `GROWTH.md`. It deletes only folders that hold `.conquistador-owned.json`.

`doctor` checks:

- **Install**: the plugin copy, each global install, each project skill copy, each MCP client entry,
  and the Executor source match this version. It warns when one agent loads both the global plugin
  and a project copy.
- **Hooks**: each plugin manifest names a hook file that exists, and each script that file runs
  exists. It also reports when hooks are off.
- **Project**: `PRODUCT.md` and `GROWTH.md` exist, `GROWTH.md` covers its sections, and
  `.gitignore` has an entry for `.conquistador/`. Run `/conquistador init` to fix these.

## What the plugin contains

- The `conquistador` skill with its commands and plays.
- An MCP server named `conquistador` with the tools `conquistador_brief`, `conquistador_search`,
  and `conquistador_read`. It only reads playbooks.
- Hooks. What each agent gets depends on what its hook system can do:

  | Agent | Playbook list on marketing prompts | Copy check after each edit | Read check before the answer ends |
  |---|---|---|---|
  | Claude Code, Codex | Yes | Yes | Yes |
  | Cursor | At session start | Yes | Yes |
  | GitHub Copilot CLI | Yes, and at session start | Yes | No |
  | Grok CLI | No (Grok drops prompt-hook output; it gets the `conquistador_brief` MCP tool) | Yes | No |

  The read check is off for Copilot and Grok: it counts only reads it can verify in the agent's
  transcript, and their transcript formats are not verified yet, so it would send a good answer
  back. Grok gets its hooks and MCP server from its own copy in `~/.conquistador/grok-plugin`.

Turn the hooks off or on for every agent with `conquistador hooks off` or `conquistador hooks on`
(in the agent: `/conquistador hooks off`). `conquistador hooks status` shows the state and what set
it. `CONQUISTADOR_HOOKS=off` in the environment also turns them off, and wins over the setting.

## Standalone MCP

Use MCP alone when you want tools without installing skills or activating hooks.
Do not add a second MCP connection if your Conquistador plugin already supplies one.
From a source checkout, run `make -C blood check` and configure the
absolute path of `blood/dist/conquistador-mcp` with no arguments. See
[the native server guide](blood/README.md) for build requirements and
how to replace the old launcher. The native server runs without Node.

The published npm commands below need Node 22.18 or later and npm on the client PATH.

### Coding agents

Register the local server with the host's own command:

```sh
# Codex
codex mcp add conquistador -- npx -y conquistador@latest mcp
# Claude Code (all projects)
claude mcp add --transport stdio --scope user conquistador -- npx -y conquistador@latest mcp
```

Check the connection with `codex mcp list` or `claude mcp list`, then open a new
session and ask the agent to list Conquistador's tools. Remove these registrations
with `codex mcp remove conquistador` or `claude mcp remove --scope user conquistador`.
The `-y` flag accepts npm's package download prompt; host trust settings still apply.
See the [Codex](https://developers.openai.com/codex/mcp) and
[Claude Code](https://code.claude.com/docs/en/mcp) MCP references.

### Desktop clients

Review and install only the selected MCP connections:

```sh
npx conquistador@latest mcp install --apps=zed,vscode
```

The installer stages a stable server copy and preserves other client settings.
It does not register skills or hooks. Run `npx conquistador@latest doctor` to check
managed entries and `npx conquistador@latest remove` to review their removal.

For another stdio client, use its MCP configuration format. A common format is:

```json
{
  "mcpServers": {
    "conquistador": {
      "command": "npx",
      "args": ["-y", "conquistador@latest", "mcp"]
    }
  }
}
```

VS Code uses `servers` instead of `mcpServers`, with `"type": "stdio"` in the entry.
A global npm install alone does not create the installer's stable server copy.
For repeatable deployments, replace `@latest` with a verified release version.

### Remote apps: Executor and Composio

Remote apps need a public HTTPS MCP endpoint. They cannot run a local `npx` command.
Use your own [HTTP deployment](#bots-and-remote-apps), or the hosted endpoint
`https://mcp.forsvn.com/mcp` after verifying its version and authentication.
[PROGRESS.md](.horsemen/PROGRESS.md) owns current hosted acceptance; npm publication does not update it.

In Executor, use **Connect a service** to import the MCP URL, then complete OAuth
and connect the account. The current `tools.executor.apps.importCustom` MCP import
supports OAuth or no-auth servers; API-key-only imports require a separate app setup.
The optional managed route is `npx conquistador@latest mcp install --executor`.
It previews only Executor and uses the existing version-aware adapter. See
[Executor setup](https://conquistador.app/docs/install/executor).

Use the [runnable Composio setup example](https://github.com/forsvn-labs/conquistador/tree/main/examples/composio) for previewed registration,
OAuth or API-key connection, discovery, resync, and a method-catalog read check.
It uses Composio API v3.1 and the pinned SDK; live account acceptance is separate.

For Composio, follow its experimental [Custom MCP toolkit API](https://docs.composio.dev/docs/extending-sessions/custom-mcp):
register the public URL with the matching authentication scheme, connect an account,
sync tools, and enable the returned toolkit slug in your agent session. Keep secrets
in Composio's account settings. A local stdio config is not a Composio toolkit.

After connection, discover the tools and call `conquistador_methods`, then
`conquistador_brief` for a real task. A successful import alone does not establish
that authentication or tool calls work. These instructions do not claim live
Executor or Composio acceptance.

## Hosted server

### OAuth sign-in

Add `https://mcp.forsvn.com/mcp` in your client. In Executor 2, use **Connect a service** and
choose OAuth. The server advertises protected-resource metadata in its 401 challenge. The
client discovers registration and sign-in, requests `mcp:read` with S256 PKCE, then opens a
consent page and GitHub sign-in. No pasted API key is needed.

OAuth uses the maintained Cloudflare provider pinned to 1.2.3. Access tokens last one hour;
refresh credentials last 30 days. Revoke the connection from the client. Each connection is
separate from your personal API key: OAuth sign-in does not rotate that key. GitHub confirms
identity only; its temporary token is revoked and is never passed to the MCP client.

OAuth requires the deployed Worker, both KV bindings and the existing GitHub secrets. Client metadata discovery uses
`global_fetch_strictly_public` to reject private-network destinations. OAuth grant revocation
uses KV and can take up to 60 seconds across locations. The
same GitHub app callback `/signup/callback` serves both flows. When OAuth configuration is
incomplete, discovery fails closed and existing API keys keep their behavior. Check
[ROADMAP.md](https://github.com/forsvn-labs/conquistador/blob/main/ROADMAP.md) before treating source support as live Executor acceptance.

### API key

The hosted server at `https://mcp.forsvn.com/mcp` serves the bundled playbooks, the brief, and the
check over Streamable HTTP. Choose OAuth in your client, or send a personal API key. You
do not need anyone's approval.

In a browser, open <https://mcp.forsvn.com/signup> and sign in with GitHub. The next page shows your
token once, with the configuration for Claude Code, Claude Desktop, Cursor, and other MCP clients.
Copy the token before you leave the page.

In a terminal (Conquistador 0.4.0 and later):

```sh
conquistador login     # sign in with GitHub and save a token
conquistador whoami    # show who the saved token belongs to
conquistador logout    # revoke the token and delete your record
```

`login` shows a code and a GitHub address. Enter the code there. The command saves the token to
`~/.conquistador/mcp-token`, which only you can read, and prints the client configuration. If that
file held another token, for example a server admin token, `login` moves it to `mcp-token.previous`.
To use another deployment, set `CONQUISTADOR_MCP_URL` or pass `--server URL`.

- Each GitHub account has one active sign-in token. When you sign in again, you get a new sign-in
  token and the old one stops working. Named keys keep working.
- Each token can send 60 requests per minute. Over the limit, the server answers 429 and says how
  many seconds to wait (`retry-after`).
- A token that is not used for a year stops working. Sign in again to get a new one.
- After a new sign-in or a logout, the old token can still work for up to 60 seconds in other
  Cloudflare locations.

#### One key for each agent

From 0.13.1. The hosted server supports named keys from 2026-11-19. Give each agent, CI job, or
app its own key, and revoke one without stopping the others. The saved sign-in token from
`conquistador login` manages the keys:

```sh
conquistador keys create ci-bot     # prints the new key once
conquistador keys list              # names, when made, when last used
conquistador keys revoke ci-bot     # stops only this key
```

A name is 1 to 40 lowercase letters, digits, dashes, or underscores; you can have 10 named keys.
A named key can call the MCP server and revoke itself, but cannot manage other keys. Each key has
its own rate limit. The API is `GET /api/keys`, `POST /api/keys` with `{"name": "ci-bot"}`, and
`DELETE /api/keys/<name>`, each with the sign-in token.

### Privacy

The server stores this for each person who signs in:

- the GitHub user id and login;
- a SHA-256 hash of the token and of each named key, not the keys themselves, and each key's name;
- when the token was made, when it was last used, and its status (active or blocked).

The server does not store your GitHub access token, email address, or repositories. It asks GitHub
only for your public profile, and it revokes the GitHub access token as soon as it reads your user
id. The Worker does not log the text of your requests.

To delete your record, run `conquistador logout`, or send:

```sh
curl -X POST https://mcp.forsvn.com/api/logout -H "Authorization: Bearer YOUR_TOKEN"
```

With the sign-in token, both revoke it, every named key, and the user record. OAuth grants are separate; revoke
the connection in your MCP client. If you lost the token, sign in again, then
log out. To remove the app from your GitHub account too, open GitHub, Settings, Applications,
Authorized OAuth Apps.

## Bots and remote apps

For apps with MCP connectors, host the HTTP server and add its URL:

```sh
CONQUISTADOR_MCP_TOKEN=choose-a-secret conquistador mcp --http --host 0.0.0.0 --port 8787
```

- Endpoint: `POST /mcp`. Health check: `GET /health`.
- Send `Authorization: Bearer <token>` when `CONQUISTADOR_MCP_TOKEN` is set.
- Anyone with the URL and token can read the playbooks.
- The server also serves the playbooks you added on that machine. To serve only the bundled
  library, set `CONQUISTADOR_HOME` to an empty folder.

To host it on Cloudflare Workers, sign in once, set the secrets, create the token store, then
deploy from the repository root:

```sh
npx wrangler@4.148.0 login
openssl rand -hex 32 | npx wrangler@4.148.0 secret put CONQUISTADOR_MCP_TOKEN
openssl rand -hex 32 | npx wrangler@4.148.0 secret put CONQUISTADOR_RECEIPT_KEY
npx wrangler@4.148.0 kv namespace create conquistador-tokens
```

Copy the `id` that the last command prints into `wrangler.toml`, under `[[kv_namespaces]]` with
`binding = "TOKENS"` and `binding = "OAUTH_KV"`. Both use the same namespace with separate
key prefixes. Keep `global_fetch_strictly_public` enabled for public client metadata. Then deploy:

```sh
npx wrangler@4.148.0 deploy
```

`CONQUISTADOR_MCP_TOKEN` is the admin token. Keep it for yourself and for tests. To let other
people sign up and get their own tokens (see [Hosted server](#hosted-server)), connect a GitHub
OAuth App once:

1. Open <https://github.com/organizations/YOUR_ORG/settings/applications/new> (or
   <https://github.com/settings/applications/new> for a personal account).
2. Set **Application name** to `Conquistador MCP`, **Homepage URL** to your site, and
   **Authorization callback URL** to `https://YOUR_HOST/signup/callback`.
3. Select **Enable Device Flow**, then **Register application**.
4. Select **Generate a new client secret**. Set both values on the Worker, then deploy again:

```sh
npx wrangler@4.148.0 secret put GITHUB_CLIENT_ID       # paste the Client ID
npx wrangler@4.148.0 secret put GITHUB_CLIENT_SECRET   # paste the client secret
npx wrangler@4.148.0 deploy
```

The browser sign-in works only on the host in the callback URL. `conquistador login` works on any
host. Without the two GitHub secrets, `/signup` answers 503 and only the admin token works.

The token limit is in `wrangler.toml`: change `limit` under `MCP_LIMITER` and
`RATE_LIMIT_PER_MINUTE` together. `SIGNUP_LIMITER` limits sign-in attempts from one IP address.
To block a GitHub account, set `"status": "blocked"` in its record:
`npx wrangler@4.148.0 kv key get user:GITHUB_ID --binding TOKENS --remote`, edit the JSON, and write
it back with `npx wrangler@4.148.0 kv key put user:GITHUB_ID 'JSON' --binding TOKENS --remote`.

`wrangler.toml` uploads `worker.mjs`, the server modules, `package.json`, and `skills/` unbundled,
so the server reads the library from the Worker bundle with `node:fs`. It never uploads your own
playbooks. The Worker refuses every MCP request with 503 until the admin token or the token store
is set. Run it locally with `npx wrangler@4.148.0 dev --var CONQUISTADOR_MCP_TOKEN:local-test`.

To test sign-up, run `node tools/e2e/signup.mjs`. It starts `wrangler dev` with a local token store
and a local stand-in for GitHub, and writes `dist/e2e/signup/report.md`. With the real OAuth App:

```sh
# Local Worker, real GitHub. You approve a device code in the browser.
GITHUB_CLIENT_ID=... GITHUB_CLIENT_SECRET=... node tools/e2e/signup.mjs --live
# The deployed Worker.
node tools/e2e/signup.mjs --live --url https://mcp.forsvn.com
```

`wrangler.toml` serves the Worker at `mcp.forsvn.com`; replace the route with your own hostname.
On that host a zone configuration rule turns off Cloudflare's browser integrity check, so any HTTP
client works. The `workers.dev` address stays on, but Cloudflare refuses the default
`Python-urllib` User-Agent there with error 1010.

A deployed agent uses two tools in a loop: `conquistador_brief` with the task (and, when the agent
has no `PRODUCT.md`, the product facts in `context`), then `conquistador_check` on each draft with
its channel and the same `context`, which flags numbers and customer names the context lacks. Over
HTTP the brief returns structured lists (`inlined`, `readNow`, `readAtStep`, `situational`), and
`conquistador_read` resolves a relative link when you pass the linking file as `from`. Models with a
small context can ask for `size: "compact"`: the brief then inlines only the command and lists its
core files as required reads. When a rubric declares a gate, `conquistador_score` checks the agent's
self-score against the rubric's floors, totals, and hard fails before the agent reports a verdict.

Do not trust an agent's own report that its draft passed. Each `conquistador_check` result carries a
`receipt` for the exact text it checked. Before the host shows a draft to a person or sends it, it
calls `conquistador_verify` with the final text, that receipt, and the `context` and `channel` the
check had to use. Hand the draft over only when the result is `valid`, `clean`, and `signed`. The
server signs receipts with `CONQUISTADOR_RECEIPT_KEY`, a secret that callers never receive, so an
agent that holds the access token cannot forge or flip one, and a check run without the expected
context does not count. Without that key, receipts are unsigned: an agent can compute the hash
itself, so an unsigned receipt does not prove that a check ran.
[`examples/verify-gate`](examples/verify-gate/README.md) has a gate that any host can use, an MCP
client for it, and a Claude Agent SDK host that accepts drafts only through a `deliver` tool and
keeps the agent working until the gate accepts them.

Choose the model with this in mind. A Sonnet-class or stronger model completed the brief, check,
and revise loop unsupervised in our tests. A Haiku-class model (Haiku 4.5, 2026-10-07) produced a
usable draft from a compact brief but delivered text that failed the check while reporting it clean.
Use smaller models only where the host enforces the loop with signed `conquistador_verify` results.
`node tools/e2e/agent-loop.mjs --url https://HOST/mcp` checks that loop against a deployed server;
set `CONQUISTADOR_MCP_TOKEN` first.

For ChatGPT GPTs, Claude Projects, Grok projects, and Gemini Gems:

```sh
conquistador bot --out ./conquistador-bot --no-private
```

Read `SYSTEM-PROMPT.md` before you paste it. Upload only the knowledge files that the generated
README lists. `--no-private` leaves your own playbooks out.

## Your own playbooks

```sh
conquistador playbooks add ~/notes/growth-playbooks
conquistador playbooks list
```

You can also set `CONQUISTADOR_PLAYBOOKS` to folders separated by `:`, or put Markdown files in
`~/.conquistador/playbooks`. Conquistador reads them in place.

## Repository-only features

The npm package contains what users run: the CLI, the skill, hooks, the MCP server, the checker,
and the connect and review tools. The Eve runtime (`conquistador jobs`), evals, the typed catalog,
and the Docker images stay in the [repository](https://github.com/forsvn-labs/conquistador).
`conquistador project` and the older `--skills`, `--plugin`, `--mcp`, and `--bot` routes (with
`--host`, `--path`, `--url`, or a bot name) still work; see the
[per-project installation guide](https://github.com/forsvn-labs/conquistador/blob/main/docs/INSTALL-PROJECT.md).

## Troubleshooting

| Symptom | Fix |
|---|---|
| No agent is found | Install a supported agent, or name one: `--providers=claude`. You can still install MCP clients, Executor, or chat bots |
| `The conquistador command on your PATH is version …` | An older copy runs instead of the one you installed. Run `npm i -g @forsvn/conquistador@latest`, or remove the old copy with the command the warning prints |
| `npx` opens an older version | An unversioned `npx` can reuse a global install. Run `npx conquistador@latest` to fetch the current release |
| `npm i @forsvn/conquistador` (without `-g`) gives no `conquistador` command | That puts the package in `./node_modules`. Use `npm i -g @forsvn/conquistador`, or run `npx conquistador@latest` |
| An MCP client config `is not plain JSON` | The installer left it unchanged. Add the entry it printed by hand, or remove the comments and run `conquistador add` |
| Executor `cannot add a source from the command line` | Update Executor (`npm i -g executor`), or add the source by hand with the printed steps |
| `Not found on PATH` for a global install | Install that agent's CLI, or use `--scope=project` |
| `… exists and was not created by Conquistador` | Move that folder yourself, then retry. The installer never overwrites a folder it did not create |
| `The Conquistador package at … is incomplete` | Reinstall the package, then retry |
| `Conquistador needs Node 22.18 or later` | Install Node 22.18 or later, open a new terminal, and retry |
| The agent does not list Conquistador | Start a new session. In Cursor, reload the window. Run `conquistador doctor` |
| The agent ignores the playbooks | Run `conquistador brief "TASK"` to see the reading list. Check that hooks are on |
| `Conquistador stopped: …` | Read the `Details:` file. `CONQUISTADOR_DEBUG=1` prints the full error |
