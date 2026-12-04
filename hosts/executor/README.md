# Executor connection client

This optional private package connects to an operator-configured Executor MCP
endpoint using the official `@modelcontextprotocol/sdk` client. The coding agent
remains the entrypoint. This package starts no daemon and registers no host tools.

## Install and check

Use Node 24 and Bun. From this directory:

```sh
bun install --frozen-lockfile --ignore-scripts
npm run check
npm test
```

The reviewed pins are MCP SDK `1.32.1` and Executor `2.0.0-beta.79` (2026-12-04).
The release watcher checks Executor's `beta` tag separately from stable v1.
`bun.lock` records the resolved packages. The Executor CLI is a development
dependency for explicit operator use and version monitoring. The ordinary client never
starts it. The beta.79 launcher downloads the native binary on first use and verifies its digest.
The native smoke command below uses a temporary home for the launcher and service. Root build and tests do not import this optional package.

## Executor v2

V2 uses apps, linked accounts, and MCP `search`, `describe`, `call`, and `resume`.
The local default is port 4312 and the explicit start command is `executor serve`.
The removed v1 `install`, `web`, `tools`, and `call` CLI commands must not run on v2.
`setup` chooses instructions from the installed major version.

Prepare a v2 probe configuration without putting a credential in the command:

```sh
node hosts/executor/cli.mjs prepare --generation 2 \
  --endpoint https://mcp.executor.sh/org/ORGANIZATION/mcp \
  --ui-url https://app.executor.sh/ \
  --auth-env CONQUISTADOR_EXECUTOR_ACCESS
```

V2 accepts `/mcp` and `/org/<id>/mcp`, with one optional `connection=<id>` query.
The official hosted MCP/UI origin pair is allowed; other hosts require the same
origin. A personal access token or local key can retain account-wide authority even
when the URL has a connection parameter. Review the credential's actual scope in
Executor. Interactive OAuth credentials stay in their host; this CLI does not read
browser cookies or borrow a signed-in browser session.

The public `conquistador connect` route uses `tools/executor-capabilities.mjs`.
Configure the API origin with `CONQUISTADOR_EXECUTOR_URL`, name the access-credential
variable with `CONQUISTADOR_EXECUTOR_AUTH_ENV`, and set
`CONQUISTADOR_EXECUTOR_ORGANIZATION` for hosted access. Local native access can use
`EXECUTOR_API_KEY`. Do not put credential values in flags or project files.
No local CLI is required for a configured hosted connection.
The selected organization is also sent with MCP requests using the documented
[organization header](https://executor.sh/docs/api-keys), so a full-account token
cannot silently use a different default organization.

Discovery reports candidate capabilities; names do not establish tool semantics.
An explicitly selected read is described and called once under Executor policy.
A verified record binds the credential identity, API origin, organization, exact
tool description, and input digest. It expires after 24 hours and is invalidated
when discovery or the description changes. The record stores no result or inputs.
An approval/input pause returns its request ID. Continue that request through a
compatible connected agent and `resume`; do not repeat the call or auto-approve it.
Writes remain outside the verification command.

The installer uses `tools/executor-v2.mjs` to create an owned Conquistador app.
It deploys source against the host's exact framework version, keeps the app ID on
update, refuses unowned or edited source, and verifies removal. Connected accounts
remain in Executor. A stored binding prevents silent target or deployment changes.
The standard app connects to `https://mcp.forsvn.com/mcp`; link its Conquistador
account in Executor after deployment. Source-only v2 installation stages no local
plugin and runs no unrelated stdio handshake. Deployment alone does not prove a tool read.

For the host-only GitHub callback, v2 config uses
`schema: conquistador.executor-connection/v2`. The reviewed binding has exactly
`protocol: executor-v2`, the discovered `toolId` ending in `.getRepository`, and
`inputSignature` copied verbatim from `describe`. The operator must confirm that
the tool reads GitHub metadata with `{ owner, repo }` inputs. V2 does not return
the old JSON schema/annotation fields. The callback pins the complete signature,
allows only the host's repository list, and calls that exact operation once.
Changed credentials, Connection snapshots, signatures, expired deadlines, approval
pauses, wrong repositories, and credential echoes fail closed. No generic model
execution API is exposed. Other GitHub argument layouts require a reviewed adapter.

## Shared CLI and legacy v1 contract

The parent can route `conquistador connections` arguments to
`await run(argv, { stdout, stderr, env })` from `cli.mjs`. The optional streams
implement `write(string)`. `run` returns 0 or 1 and does not exit the process.
Direct invocation works too:

```sh
node hosts/executor/cli.mjs --help
node hosts/executor/cli.mjs setup
node hosts/executor/cli.mjs status
node hosts/executor/cli.mjs prepare \
  --endpoint http://127.0.0.1:4788/mcp \
  --ui-url http://127.0.0.1:4788/ \
  --auth-env CONQUISTADOR_EXECUTOR_ACCESS
node hosts/executor/cli.mjs login --config /absolute/operator-owned/connection.json
node hosts/executor/cli.mjs probe --config /absolute/operator-owned/connection.json
```

`setup` and `status` inspect whether an `executor` binary is on PATH. They print
JSON next steps from the official CLI and Cloud docs. They do not run
`npm install`, start the service, or write host MCP config. The parent
Conquistador skill does that through the host when helping a new user get going.

`prepare` prints a non-secret JSON draft. It never writes or overwrites a file.
Save that draft outside Git with operator-only access. Help, preparation, and
login handoff work without the SDK installed. The config has exactly four fields:

| Field | Contract |
| --- | --- |
| `schema` | `conquistador.executor-connection/v1` |
| `endpoint` | HTTPS `/mcp` or `/mcp/toolkits/<slug>`; HTTP allowed only at numeric loopback |
| `uiUrl` | Root UI URL on the same origin as the endpoint |
| `authEnv` | Environment variable name beginning `CONQUISTADOR_EXECUTOR_` |

URL credentials, query strings, fragments, extra config fields, and credential
flags are rejected. Deployment URLs with other paths or cross-origin UI hosts
are currently unsupported. Do not rewrite a Cloud URL to fit this validator.
The operator must confirm that the selected endpoint belongs to Executor.

`login` returns `operator-action-required` and the validated UI URL. It does not
open a browser, claim login success, capture credentials, or implement OAuth.
Use Executor UI to authenticate the provider and configure connection policies.
Supply a scoped Executor access bearer through the named environment variable
using the operator's existing credential tooling. Do not put its value in shell
arguments, config JSON, chat, or committed files. If the deployment only supports
interactive MCP OAuth, complete that through an existing compatible host. This
client does not yet consume that host's OAuth session.

`probe` initializes MCP, reads at most three tool-list pages and 128 total tools,
and rejects any page above 64 tools. A 10-second client lifetime bounds network
waiting and each response body is limited to 256 KiB, including streamed bodies.
It never calls `tools/call`, invokes a provider, accepts elicitation, or runs code.
It reports only known MCP entrypoint names and schema/name fingerprints. Other
names, descriptions, schemas, server errors and cursors are not printed.
`connectionVerified: true` means MCP negotiation and listing succeeded against
the configured endpoint. `providerVerified` always remains false.

## API and authority

`createExecutorClient(config, { env })` from `client.mjs` returns a frozen object
with `probe()` and `close()`. `probe()` closes the client after success or failure.
Call `close()` when abandoning a client before probing. Cleanup attempts MCP
session termination within the same lifetime and then closes local transport.
An unreachable endpoint can leave a server-side session until Executor expires it.
The public client has no generic `callTool`, `execute`, or `invoke` API. The separate host-only callback below owns one fixed invocation.

### Legacy v1 GitHub metadata callback

`createExecutorGithubRepositoryRead(config, { env, connection,
allowedRepositories, binding })` returns `{ readRepository, credential }`.
Pass `readRepository` to the existing catalog
`createExecutorGithubRepositoryAdapter`. The host's Connection resolver must
return the same opaque `credential` object for that exact Connection. The object
contains no secret. Keep the factory and resolver in trusted host code.

The operator supplies and reviews this binding outside model-controlled input:

| Field | Contract |
| --- | --- |
| `integration` | Exactly `github` |
| `owner` | `org` or `user` |
| `connection` | Exact Executor connection name |
| `toolId` | Exact discovered `tools.github.<owner>.<connection>.<tool>` ID |
| `inputSchema` | Exact reviewed schema; an object with only required string `owner` and `repo` properties, and `additionalProperties: false` |

This intentionally supports one argument layout. Other imported OpenAPI or
GraphQL layouts require another audited mapping. The binding is host authority,
not proof that an arbitrary tool is safe. The operator must verify that the tool
really reads GitHub repository metadata before supplying it. Matching annotations
are a required check, not independent evidence of that semantic contract.

The factory binds the Executor bearer identity when created. A changed or missing
bearer fails before network access. After an explicit credential rotation, recreate
the factory and host resolver for the updated Connection.

Each callback checks the Connection snapshot and opaque credential identity,
repository allowlist and deadline before network access. It appends the official
`?mode=passthrough` option internally, runs one bounded `search` for repository
metadata in that exact account, and requires a unique matching tool ID, exact
schema, `readOnlyHint: true`, and `destructiveHint: false`. It then calls `invoke`
with only `{ owner, repo }`. There is no arbitrary argument or execution API.
The response must be a successful Executor `completed` envelope with repository
metadata matching the requested full name. Other envelopes, redirects, schema
drift, policy errors, and mismatched identities fail closed. Errors and logs are
not forwarded. No automatic retries occur.

Use this callback only through the catalog Gateway and existing adapter. The
Gateway still owns approval, connection validation, budgets, receipts and candidate
verification. Direct callback use cannot grant catalog or release authority.
A generic Executor `execute` or `invoke` tool must never become an unrestricted
model tool through this package. No live GitHub binding was supplied or tested.

## Credential custody

Executor owns upstream provider credentials, OAuth registration, refresh and
policy enforcement. This package creates no secret store. It reads only the
operator-selected environment variable, retains that Executor bearer in process
memory for the client lifetime, and sends it only to the exact configured endpoint.
It rejects redirects, excludes ambient cookies, and performs no OAuth discovery.
The bearer is a gateway credential, not a provider token. The operator must scope
it and Executor policies to the intended account and operations. Local process
and environment access remain host security responsibilities.

## Verification and remaining prerequisites

Tests use the genuinely installed official MCP client and server SDK over a
short-lived loopback HTTP server with synthetic credentials. They verify protocol
compatibility, transport limits, cancellation, output filtering, config rejection,
redirect refusal, exact GitHub callback binding, and offline operation. These fixtures are not real Executor
server, provider-account, human-acceptance or release evidence. The default suite does not launch the Executor binary.

Live prerequisites remain an operator-approved Executor endpoint, scoped access
bearer, provider connection and policies configured through Executor UI, a reviewed binding in the supported GitHub argument layout, and authorized catalog verification with observed receipts.
No third-party live account calls or external messages occur in these tests.

## Official sources

Research used the [Executor site](https://executor.sh/), the
[Executor README](https://github.com/UsefulSoftwareCo/executor/blob/6bbb2bb360620c921867a937c3cd731dfebac803/README.md),
[MCP proxy documentation](https://github.com/UsefulSoftwareCo/executor/blob/6bbb2bb360620c921867a937c3cd731dfebac803/apps/docs/mcp-proxy.mdx),
and the [MCP tool server source](https://github.com/UsefulSoftwareCo/executor/blob/6bbb2bb360620c921867a937c3cd731dfebac803/packages/hosts/mcp/src/tool-server.ts).
The installed SDK's `client/index.js`, `client/streamableHttp.js`, and
`server/streamableHttp.js` interfaces were exercised directly. Current upstream
source research does not establish compatibility of every deployed Executor version.

## Explicit native smoke

From the full source checkout, `bun run test:native --out /absolute/evidence-dir`
runs `tools/e2e/executor-v2.mjs`. It starts the pinned actual v2 binary with
temporary native state, uses its newly minted local credential only in memory,
and records source hashes and results outside Git. It tests real bundled
Conquistador reads, managed app lifecycle, and policy approval/cancel/resume.
Add `--public-github` to include one public GitHub repository read without a
linked GitHub account; this separate external check uses the public API quota.
Omitted external checks are recorded as not run. Cleanup stops the
native process and removes task-owned state. No user profile or provider
credentials are copied. This is separate from the default tests and CI; it is
not evidence for a paid Eve job or every hosted Executor deployment.

Historical v1 result, 2026-09-16 on macOS arm64 with Node 24.21.0 and installed Executor 1.6.8: native
startup and authenticated MCP discovery succeeded, listing seven tools. Known
entrypoints were `execute`, `resume`, and `skills`. The process stopped and its
temporary state was removed. This is native local connection evidence, not a
provider-account read, GitHub binding verification, durable-job proof, or release
acceptance. Provider verification remains false.
