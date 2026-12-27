# Anatomy

The native stdio server runs the same embedded method library for each agent.
The agent supplies the model, approved facts, and access to external tools.

## Stack

| ID | Version | Job | Source |
| --- | --- | --- | --- |
| `cli:blood` | 0.0.19 | Compile the server. | [Package](../blood/package.blood) |
| `cli:make` | managed | Build, test and install. | [Makefile](../Makefile) |
| `cli:head` | managed | Choose a compiler path. | [Source](../.github/workflows/native.yml) |
| `cli:dirname` | managed | Locate the compiler directory. | [Source](../.github/workflows/native.yml) |
| `cli:mkdir` | managed | Create the destination directory. | [Source](../install.sh) |
| `cli:chmod` | managed | Set executable permissions. | [Source](../install.sh) |
| `cli:conquistador-mcp` | managed | Run the server. | [Source](../mcp.json) |
| `cli:bash` | managed | Execute platform helpers. | [Source](../skills/conquistador/commands/position/scripts/search-platforms.sh) |
| `cli:grep` | managed | Find the iOS project settings. | [Source](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh) |
| `cli:git` | managed | Select tracked resources and run local checks. | [Hook](../.githooks/pre-commit) |
| `cli:python3` | 3 | Prepare the library and test the installed file. | [Packer](../blood/pack.py) |
| `cli:sh` | managed | Install a release. | [Installer](../install.sh) |
| `cli:curl` | managed | Fetch binary files. | [Installer](../install.sh) |
| `cli:shasum` | managed | Verify compiler archives. | [Workflow](../.github/workflows/native.yml) |
| `cli:sha256sum` | managed | Verify Linux releases. | [Workflow](../.github/workflows/native.yml) |
| `cli:gh` | managed | Prepare the release draft. | [Workflow](../.github/workflows/native.yml) |
| `cli:tar` | managed | Extract the compiler. | [Workflow](../.github/workflows/native.yml) |
| `action:actions/checkout` | 4 | Check out each revision. | [Workflow](../.github/workflows/native.yml) |
| `action:actions/upload-artifact` | 4 | Collect verified executables. | [Workflow](../.github/workflows/native.yml) |
| `action:actions/download-artifact` | 4 | Gather platform artifacts. | [Workflow](../.github/workflows/native.yml) |
| `service:github` | managed | Host code, checks and releases. | [Repository](https://github.com/forsvn-labs/conquistador) |
| `service:doop` | managed | Keep editable brand originals. | [Canvas](BINARY.md#conquistador) |
| `service:mintlify` | managed | Host product documentation. | [Site](../docs-site/README.md) |
| `mcp:conquistador` | managed | Serve nine tools over local stdio. | [Config](../mcp.json) |
| `runtime:python` | 3 | Generate Mermaid diagrams from JSON. | [Flow helper](../skills/conquistador/commands/flow/scripts/generate_flow.py) |
| `cli:sed` | managed | Substitute iOS app names. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L109) |
| `cli:cp` | managed | Copy the iOS template. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L169) |
| `cli:mv` | managed | Rename the project and tests. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L173) |
| `cli:find` | managed | Select files for substitution. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L215) |
| `cli:cat` | managed | Write the app manifest. | [Bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L221) |

## Map

- [Parent skill](../skills/conquistador/) and [routing data](../skills/conquistador/routing-contract.json) supply the methods and steps.
- The [packer](../blood/pack.py) checks [declared copies](../blood/copies.json) and embeds the library, schemas and [rules](../blood/policy.json).
- [Transport](../blood/src/transport.blood) validates frames and sessions. [Tools](../blood/src/tools.blood) dispatch requests.
- [Search](../blood/src/index.blood), [briefs](../blood/src/brief.blood), [plays](../blood/src/workflow.blood), [draft checks](../blood/src/checks.blood), [receipts](../blood/src/receipt.blood) and [rubrics](../blood/src/score.blood) run in Blood.
- [Release packaging](../blood/release.py) stages the host binary and checksum. [Distribution tests](../tests/distribution.py) verify the installed executable.

## How it connects

```mermaid
flowchart LR
  Agent -->|stdio| Server[Blood MCP]
  Server --> Library[Embedded methods]
  Server -->|read| Notes[Configured local playbooks]
  Server -->|guidance and checks| Agent
  Agent -->|draft| Person
```

| Caller | Destination | Data or action | Account |
| --- | --- | --- | --- |
| Local client | `mcp:conquistador` | Exchange requests over stdio. | `none` |
| Tagged build | `service:github` | Create a draft with checked assets. | `release` |
| Brand maintainer | `service:doop` | Compare brand frames. | `design` |

## Run

1. From a Git checkout run `make check`. The [acceptance suite](../tests/native.py) needs no agent account.
2. Run `make install`. Register the printed absolute path in the host as the stdio command with no arguments.
3. Call `conquistador_methods`, then ask for the launch play. The native executable needs no runtime installation.
4. Use the [release guide](../VERSIONS.md) for an approved tag. Test the draft before publishing.

## Accounts

| Alias | Service ID | Environment | Owner and role | Access route | Credential name |
| --- | --- | --- | --- | --- | --- |
| `design` | `service:doop` | Brand | Brand maintainer, reader | Doop through Executor | Managed session |
| `release` | `service:github` | Actions | Release job, writer | Tagged GitHub Actions run | `GH_TOKEN` |
| `docs` | `service:mintlify` | Public site | Docs reader | Public docs URL | `none` |

## Sources

- [Conquistador canvas](BINARY.md#conquistador) holds editable artwork and palettes.
- [Source repository](https://github.com/forsvn-labs/conquistador) holds releases, code and pull requests.
- [Migration](../MIGRATION.md) identifies the prior source for the hosted service and JavaScript adapters.

## Gotchas

- Build from a Git checkout. Add new library files to Git before building.
- The server indexes local notes on demand. Save workflow results before restarting.
- For signed checks, configure `CONQUISTADOR_RECEIPT_KEY` in the server environment. Never commit keys or customer notes.
- Build success does not establish a release or a change to the live hosted service.

## Detection notes

| Source | Token | Mapped ID or non-tool | Reason |
| --- | --- | --- | --- |
| [iOS bootstrap](../skills/conquistador/commands/build/references/modes/ios/scripts/bootstrap.sh#L69) | `no` | `non-tool` | Shell case label for declining Git setup. |
| [Compiler lookup](../.github/workflows/native.yml#L43) | `compiler` | `cli:blood` | Local path to the pinned Blood compiler. |
| [Host selection](../install.sh#L18) | `Linux-arm64` | `non-tool` | Platform name in a shell case label. |
| [Digest selection](../install.sh#L34) | `command` | `non-tool` | Shell builtin that checks for a program. |
