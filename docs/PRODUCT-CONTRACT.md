# Product behavior contract

## Make the first task easy

The terminal installs; the agent works. The homepage shows one npm command and links to `/install`.
The setup page presents four visible choices: Skills, CLI, MCP, and Plugins.
Skills installs one Agent Skills folder, through the external Skills CLI or `conquistador skills`.
CLI covers coding-agent setup through `npx conquistador@latest` and production app imports.
MCP covers local stdio and hosted Streamable HTTP with OAuth sign-in or API-key headers.
Plugins covers native clients and a portable bundle for compatible plugin loaders. Client,
transport and package-manager choices belong inside these four methods. Legacy flags and
bot exports stay in the advanced reference. The short npm alias must resolve the exact paired
main package version and must not be advertised before registry verification.
The first `conquistador`
run opens one full-screen installer that is pleasant to use: the detected
coding agents already chosen and the full supported-agent catalog visible. Search and installed
status distinguish support from detection. Agent and MCP client pickers use independent checkboxes,
preserve multiple selections, and fit wide or compact terminals. First run follows Agents →
Review → Install → Done. Detected extra apps never opt themselves in. More options on
Review controls scope, hooks,
MCP clients, Hosted MCP, Executor, chat bots, and a permanent CLI command through npm or Bun.
Lead Review with a plain summary and keep commands behind Details. Keep warnings, unchanged
items, and the exact undo command visible before anything changes. Home groups skills, hooks,
CLI retention, and installed items under Settings; Connect apps owns extra integrations. Then it installs, checks each install, and shows exactly
what to type in each agent: `/conquistador init` in a project without `GROWTH.md`. The terminal
never opens an agent, never asks for a task, and never runs marketing work; the smart model in the
agent does that. The TUI manages skills, MCP servers, hooks, updates, repairs, and each installed
item. Installation and verification leave its progress animation responsive. Enter on Done opens
the manager. A documented npm or Bun install-and-launch command opens the TUI after successful
package installation. Never configure two surfaces for one app, never prompt during `npm install`, and
say so when another copy of the command would run instead. Never add hosts that the user did not
choose. Support every agent whose skill path the agent's own documentation confirms.

Copy Impeccable's interaction model for growth work. Users learn a small vocabulary: one-word
commands such as `position`, `outreach`, `launch`, and `audit`, typed after `/conquistador`, or a
plain request that the router sends to the right command or play. Hosts register exactly one
skill. `/conquistador` with no argument shows a menu that leads with two or three commands that
fit this project. `/conquistador pin outreach` makes a standalone shortcut. Old skill names keep
working as aliases. On the CLI, the user needs `conquistador`, add, update, doctor, and remove.
The CLI's other commands serve the agent: `conquistador "TASK"`, `brief`, `tour`, and `check` print
context and change nothing. Every other route stays behind `help --all` and INSTALL.md.

`/conquistador init` records durable product truth in `PRODUCT.md` (shared with Impeccable) and
growth truth in `GROWTH.md`. Every command reads both through the brief, so the agent does not
learn the product again on each task. Init asks only about real gaps and never overwrites a file
that another tool wrote. `GROWTH.md` leads with the funnel: the motion, each stage and the event
that marks it, current rates with sources, and the bottleneck. Growth work names the funnel stage
and metric it moves, following the parent's growth doctrine; a missing rate stays open. A repository and connected accounts are not prerequisites for a first
draft.

Relevant playbooks guide the requested result. One admission decision distinguishes unrelated work,
small assistance, one deliverable, and a multi-stage workflow. Engineering about a marketing system
alone receives no marketing guidance. Quoted and negated requests cannot reactivate through retrieval.
Off profiles remain off. Manual profiles require an explicit invocation or an explicit project-hook opt-in; project profiles allow relevant
advice. Native and project hooks share the same decision and context reuse policy.

Briefs use short command entries and selected current-stage resources. Core collections are references,
not mandatory reading lists. Total tool context, including provenance, is bounded. Files that do not
fit remain optional until their stage is requested. The host may reject an irrelevant suggestion.
Automatic hooks never block completion. They do not add static start or stop advice. Applied-method
attribution belongs in an answer when it helps the user review a decision or the user asks for it.

The user's own relevant playbooks compete within the same resource budget. Context reuse requires
current digests and verified successful reads after an intact transcript boundary. A disk marker alone
is insufficient. Marketing text checks remain available manually; automatic edit checks require a
channel declaration or an admitted marketing task. A clean check is evidence, not proof of quality.

The public npm package `@forsvn/conquistador` leads acquisition with an install-and-open global command. The run-once installer remains available. Pinned Git tags stay available for exact versions. List the same plugin in the
agent marketplaces. Advertise a version only after its exact package is on the registry and a
clean global lifecycle passes.

Make the first result small enough to review: one complete marketing draft, one growth
experiment brief, or one product specification. Give one focused correction opportunity and
preserve the user's other facts. Synthetic examples demonstrate a contract; they are not host
runs or customer outcome evidence. Specification acceptance does not authorize implementation.

An installed library must contain the methods and resources its parent routes to. Report local
completeness, host discovery, hook trust, actual knowledge use, task success, correction quality,
and human usefulness separately. A passing install or
a cited playbook does not prove that the answer is useful.

The host supplies the model, context, tools, permissions, and worker contexts. Use specialists
within host limits; use a labeled same-context fallback when separate contexts are unavailable.
Specialist roles compose the existing methods, not a second library. Installation starts no
daemon, watcher, or schedule. Hooks are read-only, fast, never block unrelated work, and can be
turned off. Public labels stay visible; prompts, routing scores, and chain-of-thought stay private.

## Serve deployed agents as tools

An app can add Conquistador as a production npm or Bun dependency and call its tools directly
in the app server. Public imports provide the same tool definitions, briefing engine, checks,
and receipts as MCP. The app supplies its existing model, each user's context, and access rules.
Imports and dependency installation start no UI, agent configuration, or listener. App calls
read only the packaged playbooks and supplied context, never the server operator's home or
project files. The app may mount MCP beside its routes on the same port or run it as a separate
service. Package the library with the deployment and keep receipt signing keys server-only.

Agents that run outside a coding repository reach the same library through a hosted MCP server. A
few tools carry the loop, not one tool per command: a brief built from the caller's facts, a
rule-based check, a rubric gate, and verification. The host still supplies the model. Because a
model can skip the check or misreport it, the server signs each check receipt with a key callers
never hold, and the host, not the agent, decides whether a draft is ready to hand over. Access is
self-serve: clients can sign in with OAuth, and deployed agents can use a personal API key.
GitHub confirms identity. The MCP server issues its own resource-bound credentials; it never
passes the GitHub token to a client. OAuth connections and personal API keys have separate lifecycles.

## Connect only what the task needs

Conquistador is provider-agnostic. It names capabilities (`analytics.read`, `crm.read`,
`email.send`, `ads.read`), not providers. The user connects the services they already use in
Executor; at task time the agent finds the tool with Executor's search, reads its schema, and
calls it. `conquistador connect` shows each capability as missing, connected, or verified,
installs Executor after confirmation, and opens the Executor UI to add a source. Adding a provider
is a Markdown recipe, not code. Start with supplied context; connect only what the task needs.

Reads run within host policy. Every send, publish, spend, or other write shows its exact payload
and needs the user's approval each time. Credentials stay in Executor, never in chat. Conquistador
never starts an Executor server as a side effect. V2 uses apps, linked accounts, and MCP
discovery and direct calls. Its managed app updates and removal preserve account custody and
refuse edited source. Legacy v1 calls require an already responding server because its CLI can
otherwise start a folder-scoped daemon. Only an explicit, confirmed `connect` step may start v1.

Eve is for explicitly requested jobs that outlast the coding session. Each job has one coordinating
parent and a named owner. Keep exact dependency pins and review upgrades against the deployed
account, approval, and recovery paths. A release check grants no new operations and starts no job.
Do not duplicate provider credential storage or the method library.

## Preserve evidence and user control

Methods must be original, independently useful, and clear about evidence and limits. Keep private
knowledge, customer records, credentials, and workspace history out of product source. Preserve
required licenses and notices. Distinguish synthetic tests, observed results, operator attestations,
and human acceptance. Passing tests cannot establish model quality or general provider support.

Review happens where the work is. `conquistador review` opens Markdown in the FORSVN Proof fork
(channel previews, check findings as comments, the playbooks applied, and a human-only approval
stamp bound to the SHA-256 of the exact text) and HTML in Lavish, both on loopback with no hosted
sharing. Source files stay canonical. An annotation is a revision request. An approval stamp
records one human decision for one exact text; it never authorizes a send, publication, or spend. Host-event advice is opt-in, must reject invalid input, and must not block completion.
The callable coordinator enforces domain restrictions; other consuming hosts must enforce their
own access boundaries.

Publication, spend, sends, external writes, reusable memory, and feedback disclosure retain their
applicable human decisions. Accepting a draft does not authorize memory or disclosure. Feedback
needs a redacted preview and exact-content consent. No automatic transcript collection, global
learning, or background feedback upload is planned.

## Public alpha, judged by real tasks

The repository and the npm package are public from 0.2.0; the current release is recorded in CHANGELOG.md.
Source changes remain unshipped until their release is recorded. Judge the product through real tasks and
corrections, not install counts. Each release, marketplace listing, and landing change still needs
an explicit decision. Local package records do not grant release authority. See [PROGRESS.md](../.horsemen/PROGRESS.md).
