# Progress

Next action: Hung decides whether to release and deploy batch 1 (diagnose, pricing,
campaign). Then convert batch 2 with a hard length check, and re-test funnel and channels.

## Shipping

- [Executor beta.79](hosts/executor/README.md#explicit-native-smoke) passed local native checks.
  [Eve stays at 0.80.1](hosts/eve/runtime/README.md#eve-190-compatibility) pending an adapter and session migration.

## Next

- Requirements-skill conversion, batch 2: the template gets a hard length check (8 of 10
  batch-1 losses were over the word limit); funnel and channels re-test on new briefs. See the
  [RFC](docs/RFC-REQUIREMENTS-SKILLS.md#batch-1-comparison).

- Growth doctrine on real tasks: blind comparisons. The parent skill body is near its
  6,500-byte limit, so deeper wiring needs room first.
- Diagnosis, prioritization, campaigns, and measurement follow the same funnel spine.
- Native-client OAuth, ARM, and linked-provider acceptance. Extend claims only after
  observed checks. See [installation acceptance](docs/INSTALLATION-ACCEPTANCE.md).
- Real-task evaluations and corrections across methods. See the [public-alpha checklist](docs/PUBLIC-ALPHA.md).
- Human blind tests for distilled craft candidates. No craft change before verdicts. See [DISTILL](docs/DISTILL.md).
- Routing-contract headroom (24 bytes below its 90% budget) before the next routing change.
- Per-user Durable Object to close the hosted key-write and sign-in race.
- After the next npm release: delete the `BRAIN.md/` and `STRUCTURE.md/` link-stub folders.

## Backlog

- Scheduled draft-only routines that call hosted MCP, and limits for research agents.
- Marketplace listing checks after distribution approval.
- Gemini CLI hooks, consent-bound memory, and wider method-quality evaluations.
- Open lint diagnostics and optional Promptfoo and node-forge findings.

## Shipped

- 2026-12-05: Batch 1 promoted diagnose, pricing, and campaign as requirements skills after a delegated blind comparison; not yet released. [RFC](docs/RFC-REQUIREMENTS-SKILLS.md#batch-1-comparison)

- 2026-12-04 — 0.14.0 ships standalone copy and positioning skills, both hosted methods and the Summit plugin icon. [Release](https://github.com/forsvn-labs/conquistador/releases/tag/v0.14.0)
- 2026-12-04: Design home moved to the Doop canvas [Conquistador](https://doop.design/c/YvyR4I2Ae-); DESIGN.md and TASTE.md point to the landing brand rules.
- 2026-11-19: 0.13.1: named API keys, one per agent, CI job, or app. [PR #125](https://github.com/forsvn-labs/conquistador/pull/125)
- 2026-11-13: Kept the X method; four candidate plays won 4 of 8 blind comparisons, short of two-thirds. [PR #123](https://github.com/forsvn-labs/conquistador/pull/123)
- 2026-11-11: Freshness check for dated facts and plays, with a weekly workflow. [PR #121](https://github.com/forsvn-labs/conquistador/pull/121)
- 2026-11-10: 0.13.0: funnel-first growth doctrine; `init` records the funnel first. [PR #119](https://github.com/forsvn-labs/conquistador/pull/119)
- 2026-11-06: 0.12.3: the parent skill is the entry point for every command. [PR #118](https://github.com/forsvn-labs/conquistador/pull/118)
- 2026-11-06: 0.12.2: visual-first docs with screenshots, recordings, and diagrams. [PR #117](https://github.com/forsvn-labs/conquistador/pull/117)
- 2026-10-29: 0.12.0: distillation, broader routing, channel facts, and checker rules. [PR #112](https://github.com/forsvn-labs/conquistador/pull/112)
