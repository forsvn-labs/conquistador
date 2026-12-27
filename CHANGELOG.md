# Conquistador changelog

Verified product releases are listed below. [PROGRESS.md](.horsemen/PROGRESS.md) owns
current acceptance gaps and planned work. [VERSIONS.md](VERSIONS.md)
distinguishes product versions from method versions.

## Unreleased

None.

## [0.17.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.17.1) — 2026-12-26

[Install the native MCP server](INSTALL.md) on Apple silicon Macs or Linux on
x86-64 or arm64. The installer verifies the checksum and version. One executable
includes 21 plays, local search and draft checks. It runs without Node.js.

The desktop app is retired. [Move your agent](MIGRATION.md) to the local stdio
server. The hosted service stays on its existing version.

## Releases through 0.16.1 — 2026-12-07

Start with [funnel targets](.horsemen/FEATURES.md#test-a-growth-target),
[channel selection](.horsemen/FEATURES.md#choose-a-channel) or [draft checks](.horsemen/FEATURES.md#check-a-draft).

| Date | Release | Delivered change |
| --- | --- | --- |
| 2026-12-07 | [0.16.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.16.1) | Use `funnel` to test whether a target is feasible: it works backward from the target, names the binding constraint, and gives the assumption to verify first. It takes dates and the time left only from you. It works as a standalone skill and through the existing CLI, plugins, and hosted MCP. [Blind comparison](docs/RFC-REQUIREMENTS-SKILLS.md#funnel-date-re-test) · [Release verification](docs/release-0.16.1-verification.json) |
| 2026-12-07 | [0.16.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.16.0) | Use `channels` to choose the next channel to test, with its first test, signal, and stop rule. It works as a standalone skill and through the existing CLI, plugins, and hosted MCP. `conquistador check --max-words N` and the `maxWords` argument of `conquistador_check` fail a draft over a word limit. [Blind comparison](docs/RFC-REQUIREMENTS-SKILLS.md#batch-2-comparison) · [Release verification](docs/release-0.16.0-verification.json) |
| 2026-12-06 | [0.15.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.15.1) | Cold email drafts lead with the offer: first touches under 75 words, short lowercase subjects, an asset ask instead of a meeting, and follow-ups with a new reason. New `offers` and `email operations` references. The opt-out footer and brand-owned sending domains stay. From one operator's recent work; approved without a blind comparison. [PR #149](https://github.com/forsvn-labs/conquistador/pull/149) · [Release verification](docs/release-0.15.1-verification.json) |
| 2026-12-06 | [0.15.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.15.0) | Use `diagnose` to find why a metric moved, `pricing` to set prices and packages, and `campaign` to plan a launch, growth push, win-back, or offer. All three work as standalone skills and through the existing CLI, plugins, and hosted MCP. The current funnel and channel methods stay in use. [Blind comparison](docs/RFC-REQUIREMENTS-SKILLS.md#batch-1-comparison) · [Release verification](docs/release-0.15.0-verification.json) |
| 2026-12-04 | [0.14.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.14.0) | Use `copy` for paste-ready marketing copy and `position` for a buyer, promise, and proof. Both work as standalone skills and through the existing CLI, plugins, and hosted MCP. The current diagnosis method won its trial. [Blind comparison](docs/RFC-REQUIREMENTS-SKILLS.md#release-comparison) · [Release verification](docs/release-0.14.0-verification.json) |
| 2026-11-19 | [0.13.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.13.1) | Named API keys for the hosted MCP server: `conquistador keys list`, `create <name>`, and `revoke <name>` give each agent, CI job, or app its own key, revoked one at a time; logout also revokes named keys. The hosted server at `mcp.forsvn.com` was redeployed the same day with the 0.13.0 methods and these keys; 13 of 13 live checks pass ([evidence](docs/hosted-0.13.0-verification.json)). Both npm packages verified as latest with matching release bytes and provenance ([evidence](docs/release-0.13.1-verification.json)). [PR #125](https://github.com/forsvn-labs/conquistador/pull/125), [release PR #126](https://github.com/forsvn-labs/conquistador/pull/126), `c488f7a`. |
| 2026-11-10 | [0.13.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.13.0) | The funnel-first growth doctrine. `init` records a Funnel section first in GROWTH.md, growth work names the funnel stage and metric it moves, strategy briefs name the doctrine for MCP, CLI, and app clients, and VISION is rewritten as the manifesto. Both npm packages verified as latest with matching release bytes and provenance. [PR #119](https://github.com/forsvn-labs/conquistador/pull/119), `682d6a9`. |
| 2026-11-06 | [0.12.3](https://github.com/forsvn-labs/conquistador/releases/tag/v0.12.3) | The parent skill became the entry point for every included command, workflow, and installation-management task; natural documentation revisions select docs first. npm publish recorded 2026-11-06. [PR #118](https://github.com/forsvn-labs/conquistador/pull/118), `93da6ed`. |
| 2026-11-06 | [0.12.2](https://github.com/forsvn-labs/conquistador/releases/tag/v0.12.2) | Visual-first documentation: real screenshots, short recordings, and Pele diagrams for flows. CI was skipped at the owner's request. [PR #117](https://github.com/forsvn-labs/conquistador/pull/117), `71a6860`. |
| 2026-11-06 | [0.12.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.12.1) | Reader-first documentation, local Mermaid rendering with Pele, and less default context. [PR #116](https://github.com/forsvn-labs/conquistador/pull/116), `8881f49`. |
| 2026-10-29 | [0.12.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.12.0) | Distillation workflow, growth playbook, broader routing for everyday marketing, sales, and search requests, a facts-only SMS and WhatsApp channel file, corrected search facts, and eleven post-draft checker rules. Both npm packages verified as latest with matching release bytes and provenance. [PR #112](https://github.com/forsvn-labs/conquistador/pull/112), [release PR #113](https://github.com/forsvn-labs/conquistador/pull/113), `794c5d4`. |
| 2026-10-27 | [0.11.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.11.0) | Thin guidance across app prompts, skills, plugins, installs, specialist teams, MCP, and bot packs. Deliverable and decision routing, shared method files, and human blind-test tools. Both npm packages verified with matching release bytes, signatures, and attestations. [PR #110](https://github.com/forsvn-labs/conquistador/pull/110), `2dfa2a6`. |
| 2026-10-23 | [0.10.2](https://github.com/forsvn-labs/conquistador/releases/tag/v0.10.2) | Four-step installer, opt-in extras, plain review with command details, found agents first, and grouped management controls. Both npm packages have verified release bytes and provenance. [PR #92](https://github.com/forsvn-labs/conquistador/pull/92), `bd0f4c2`. |
| 2026-10-23 | [0.10.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.10.1) | Short npm setup, standalone MCP instructions, Executor-only installation, and a documented Composio setup example. Both npm packages published with verified provenance and bytes. Hosted Worker updated; real Executor calls verify task-scoped routing. [PR #90](https://github.com/forsvn-labs/conquistador/pull/90), `95aca7f`. |
| 2026-10-23 | [0.10.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.10.0) | Task-scoped selection, bounded guidance, advisory hooks, verified context reuse, and installed-template correction. Both npm packages published with provenance and verified archive bytes. [PR #86](https://github.com/forsvn-labs/conquistador/pull/86), `ba4d078`. |
| 2026-10-23 | [0.9.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.9.1) | Bounded brief reads, linear stdio frame assembly, streamed-upload recovery, and development dependency fixes. Both npm packages published with provenance. [PR #84](https://github.com/forsvn-labs/conquistador/pull/84), tag commit `d812ca5`. |
| 2026-10-19 | [0.9.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.9.0) | Managed Executor v2 source/capability support, reviewed integration pins, and paired npm publication. [PR #83](https://github.com/forsvn-labs/conquistador/pull/83), `e918104`. |
| 2026-10-17 | [0.8.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.8.0) | Skills, CLI, MCP, and Plugins installation routes; paired CLI package. Hosted OAuth and API-key support deployed separately. [PR #80](https://github.com/forsvn-labs/conquistador/pull/80), `ac79282`. |
| 2026-10-14 | [0.7.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.7.0) | Public server-app dependency and MCP mounts. [PR #79](https://github.com/forsvn-labs/conquistador/pull/79), `d4e401c`. |
| 2026-10-14 | [0.6.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.6.1) | Public alpha patch through [PR #78](https://github.com/forsvn-labs/conquistador/pull/78). |
| 2026-10-13 | [0.6.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.6.0) | Control center, supported-agent selection, and writing-check corrections. [PR #77](https://github.com/forsvn-labs/conquistador/pull/77). |
| 2026-10-10 | [0.5.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.5.1) | Correct host-specific start instructions. [PR #71](https://github.com/forsvn-labs/conquistador/pull/71), `738b5c7`. |
| 2026-10-10 | [0.5.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.5.0) | Full-screen installer, additional agent support, and host hooks. [PR #69](https://github.com/forsvn-labs/conquistador/pull/69), `bdf2c06`. |
| 2026-10-08 | [0.4.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.4.0) | Packaged hosted-MCP changes. [PR #61](https://github.com/forsvn-labs/conquistador/pull/61), `e8a1ba7`. Hosted sign-up and the docs site were also deployed on this date. |
| 2026-10-03 | [0.3.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.3.0) | Public alpha release through [PR #36](https://github.com/forsvn-labs/conquistador/pull/36). Hosted MCP first deployed on 2026-10-07. |
| 2026-09-30 | [0.2.2](https://github.com/forsvn-labs/conquistador/releases/tag/v0.2.2) | Public alpha patch. |
| 2026-09-30 | [0.2.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.2.1) | Public alpha patch and trusted npm publication. |
| 2026-09-29 | [0.2.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.2.0) | First public alpha. |

Earlier `0.0.5` through `0.0.17` and `0.1.0-dogfood` prereleases
record private-alpha deliveries in the retained Git history. They are not
the public-alpha milestone. Source integration and passing checks alone
are not recorded as new releases here.
