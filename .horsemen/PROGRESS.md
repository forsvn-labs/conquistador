# Progress

## 2026-12-26

**Shipped:** [0.17.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.17.1) ships a native MCP executable for Apple silicon Macs and Linux on x86-64 and arm64. The desktop app is retired.

**For people:** Connect the executable to your agent. You can search the library, run 21 plays step by step, and check a draft without installing Node. Save your results before reconnecting. A person still decides what can go out.

**Next:** Test open-ended briefs and representative drafts with users.

**Blocked:** The Eve maintainer needs a new adapter and a plan for active sessions before upgrading. Existing hosted and npm clients still use earlier releases. The native server supports local connections. Hosted accounts and active sessions have not moved.

**Proof:** The [x86-64 and arm64 Linux jobs](https://github.com/forsvn-labs/conquistador/actions/runs/51938200383) passed. The Mac job stayed queued, so we built the tag on Apple silicon with the pinned compiler. A second build matched byte for byte. We canceled the pending workflows after manual publication. All nine assets matched their digests. The public Mac install passed eight protocol tests. [Try it](FEATURES.md#install-for-a-coding-agent) · [Install](../INSTALL.md) · [Native server](../blood/README.md) · [End-to-end checks](../tests/native.py) · [Installer checks](../tests/distribution.py) · [Release workflow](../.github/workflows/native.yml) · [Migration](../MIGRATION.md) · [Work list](#work-list)

## 2026-12-13

**Shipped:** Nothing shipped today.
The owner approved the [vision](VISION.md#our-mission): we connect each piece of marketing work to the step that brings a customer closer to paying.
The owner also decided to keep the tested wording for `copy`, `position`, `diagnose`, `pricing` and `campaign` until a blind comparison supports adding the hard word limit.

**For people:** You can already check a draft against a word limit. The first five skills still use the wording that won their comparisons.

**Next:** Reviewers will compare growth advice on real tasks without knowing which version wrote each answer.

**Blocked:** The Eve maintainer needs a new adapter and a plan for active sessions before upgrading.

**Proof:** [Length check decision](../docs/RFC-REQUIREMENTS-SKILLS.md#batch-2-hard-length-check) · [Eve compatibility](https://github.com/forsvn-labs/conquistador/blob/d4ec1815ee423670a4835777d082999c92390f2e/hosts/eve/runtime/README.md#eve-190-compatibility) · [Work list](#work-list)

### Work list

- [Executor beta.79](https://github.com/forsvn-labs/conquistador/blob/d4ec1815ee423670a4835777d082999c92390f2e/hosts/executor/README.md#explicit-native-smoke) passed local native checks.
  [Eve stays at 0.80.1](https://github.com/forsvn-labs/conquistador/blob/d4ec1815ee423670a4835777d082999c92390f2e/hosts/eve/runtime/README.md#eve-190-compatibility) pending an adapter and session migration.

### Next

- Make room in the parent skill before adding guidance. Its limit is 6,500 bytes.
- Use the same funnel stages for diagnosis, priorities, campaigns and measurement.
- Native-client OAuth, ARM, and linked-provider acceptance. Extend claims only after
  observed checks. See [installation acceptance](../docs/INSTALLATION-ACCEPTANCE.md).
- Real-task evaluations and corrections across methods. See the [public-alpha checklist](../docs/PUBLIC-ALPHA.md).
- Human blind tests for distilled craft candidates. No craft change before verdicts. See [DISTILL](../docs/DISTILL.md).
- Free space before changing the routing rules. Only 24 bytes remain below the 90% threshold.
- Use one Durable Object per user to prevent a sign-in from overwriting a key change.
- Fix two existing [docs checks](https://github.com/forsvn-labs/conquistador/blob/d4ec1815ee423670a4835777d082999c92390f2e/tools/e2e/docs-site.mjs): document `maxWords` for both MCP tools and reconcile `over-word-limit` with the rule list.

### Backlog

- Scheduled draft-only routines that call hosted MCP, and limits for research agents.
- Marketplace listing checks after distribution approval.
- Gemini CLI hooks, consent-bound memory, and wider method-quality evaluations.
- Open lint diagnostics and optional Promptfoo and node-forge findings.

## 2026-12-07

**Shipped:**
- 0.16.1 ships the standalone funnel skill (date re-test winner, 8 to 0) on npm and the hosted MCP.
- 0.16.0 ships the standalone channels skill (batch 2 winner, 6 to 1) and the `--max-words` / `maxWords` word-limit check on npm and the hosted MCP.

**For people:** You can check whether a target is realistic, choose a channel and enforce a draft length.

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [0.16.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.16.1) · [Try it](FEATURES.md#test-a-growth-target) · [0.16.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.16.0) · [Try it](FEATURES.md#choose-a-channel) · [Try it](FEATURES.md#check-a-draft)

## 2026-12-06

**Shipped:**
- 0.15.1 ships the cold email playbook in outreach (offer first, first touch under 75 words, new offers and email operations references) on npm and the hosted MCP. Approved without a blind test.
- 0.15.0 ships standalone diagnose, pricing, and campaign skills on npm and the hosted MCP.

**For people:** You can start with the offer in a short email or ask directly for help with a campaign, metric or price.

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [0.15.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.15.1) · [Try it](FEATURES.md#draft-and-review-copy) · [0.15.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.15.0) · [Try it](FEATURES.md#diagnose-a-change-and-plan-a-campaign)

## 2026-12-04

**Shipped:**
- 0.14.0 ships standalone copy and positioning skills, both hosted methods and the Summit plugin icon.
- Internal design work moved to the [Conquistador canvas](BINARY.md#conquistador). The [design guide](DESIGN.md#taste-and-rationale) links to the shared brand rules.

**For people:** You can ask for the buyer, promise and proof before you draft copy.

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [0.14.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.14.0) · [Try it](FEATURES.md#draft-and-review-copy) · [Conquistador](BINARY.md#conquistador)

## 2026-11-19

**Shipped:** 0.13.1: named API keys, one per agent, CI job, or app.

**For people:** Not recorded

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [PR #125](https://github.com/forsvn-labs/conquistador/pull/125) · [0.13.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.13.1) · [Try it](https://github.com/forsvn-labs/conquistador/blob/d4ec1815ee423670a4835777d082999c92390f2e/.horsemen/FEATURES.md#connect-a-hosted-agent)

## 2026-11-13

**Shipped:** Nothing shipped. We kept the X method. Four candidate plays won 4 of 8 blind comparisons, short of two-thirds.

**For people:** Not recorded

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [PR #123](https://github.com/forsvn-labs/conquistador/pull/123)

## 2026-11-11

**Shipped:** Freshness check for dated facts and plays, with a weekly workflow.

**For people:** Not recorded

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [PR #121](https://github.com/forsvn-labs/conquistador/pull/121) · [Try it](https://github.com/forsvn-labs/conquistador/blob/d4ec1815ee423670a4835777d082999c92390f2e/.horsemen/FEATURES.md#check-a-proposed-method)

## 2026-11-10

**Shipped:** 0.13.0: funnel-first growth doctrine; `init` records the funnel first.

**For people:** Not recorded

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [PR #119](https://github.com/forsvn-labs/conquistador/pull/119) · [0.13.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.13.0) · [Try it](FEATURES.md#record-your-funnel)

## 2026-11-06

**Shipped:**
- 0.12.3: the parent skill is the entry point for every command.
- 0.12.2: visual-first docs with screenshots, recordings, and diagrams.

**For people:** Not recorded

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [PR #118](https://github.com/forsvn-labs/conquistador/pull/118) · [0.12.3](https://github.com/forsvn-labs/conquistador/releases/tag/v0.12.3) · [Try it](FEATURES.md#draft-and-review-copy) · [PR #117](https://github.com/forsvn-labs/conquistador/pull/117) · [0.12.2](https://github.com/forsvn-labs/conquistador/releases/tag/v0.12.2) · [Try it](https://conquistador.app/docs)

## 2026-10-29

**Shipped:** 0.12.0: distillation, broader routing, channel facts, and checker rules.

**For people:** Not recorded

**Next:** Not recorded

**Blocked:** Not recorded

**Proof:** [PR #112](https://github.com/forsvn-labs/conquistador/pull/112) · [0.12.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.12.0) · [Try it](https://github.com/forsvn-labs/conquistador/blob/d4ec1815ee423670a4835777d082999c92390f2e/.horsemen/FEATURES.md#check-a-proposed-method) · [Try it](FEATURES.md#check-a-draft)
