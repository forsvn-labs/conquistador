# RFC: Requirements skills and workflows

| Field | Value |
|---|---|
| Status | Draft. Hung reviews before more commands convert. |
| Date | 2026-12-04 |
| Replaces | The October 2026 layout in [MIGRATION](../MIGRATION.md): one parent skill, 41 command folders, 21 plays. |
| Pilot | `position`, `copy`, `diagnose` skills and the `launch` workflow. See [Pilot](#pilot). |

## Summary

Split Conquistador into small standalone skills again. Each skill states **requirements**:
what to gather, what the deliverable must contain, and how to judge it. A skill does not
script the steps. The model chooses the steps and the tools.

Workflows chain skills for a multi-step outcome. They state the order, the hand-off between
skills, and the conditions that skip a step.

The parent skill `conquistador` stays. It keeps setup, the menu, the workflows, and every
legacy route, so `/conquistador copy` and `write-copy` still work.

## Why

1. **Hosts load many small skills well.** Claude Code, Codex, Cursor, Copilot, and Gemini
   discover skills by description and load only the one that matches. One parent skill with
   41 commands makes every task pass through a router first. The router needs a 235 KB
   contract that sits 24 bytes below its 90% budget.
2. **Skills now ship over MCP.** The hosted `conquistador_brief` tool sends method text to any
   agent. A requirement list travels well. A 12 KB procedure with 20 linked agent roles does not.
3. **Procedure ages fast.** Current models plan research, drafting, and review without help.
   Step lists, specialist-agent graphs, and sequential fallbacks were written for weaker
   models. They also tie the method to tools that change every quarter.
4. **The owner already chose judgment over procedure.** PR #108 (27 Oct 2026) made every
   method without a blind-test win a pass-through: "do the work in your own judgment, load no
   other file." That entry is 600 bytes. It has no deliverable spec and no acceptance checks.
   Requirements skills fill that gap without bringing the procedure back.

## What does not change

- The growth doctrine: the funnel comes first. Every strategy, plan, or diagnosis names its
  funnel stage and metric. Never invent a rate, a benchmark, a quote, or a customer. A
  missing number is `Open`.
- The approval rule: never send, post, publish, spend, upload, or change a live account
  without the user's explicit approval for that exact action.
- Craft that won Hung's blind tests stays word for word: `outreach`, the `outbound` play,
  `social` with its channel notes (X, LinkedIn, Reddit, Hacker News, Product Hunt, Facebook,
  Instagram, email newsletter), and the copy sales-page and sales-letter method.
- The checker (`conquistador check`, `conquistador_check`), the hooks, and the CLI.
- The distill rules in [DISTILL](DISTILL.md): own words, no source names, and no new craft in a
  default method before a human blind test prefers it.

## Proposed skills

25 standalone skills plus the parent. Names are one short word. Merged commands become a
mode of the new skill, not a separate skill.

| Skill | One line | Old commands |
|---|---|---|
| `position` | Find the paying audience, the promise, and the proof that make the product the clear choice. | `position` |
| `brand` | Set the point of view, voice, messaging, and visual direction. | `brand` |
| `pricing` | Design prices, packages, and upgrade paths, and test a price change safely. | `pricing` |
| `channels` | Choose the next channel to test and split the budget across channels and reserves. | `channels`, `budget` |
| `funnel` | Model the funnel backward from a target: stages, rates, capacity, unit economics. | `funnel` |
| `diagnose` | Find why growth, revenue, or a funnel stage stalled, before any tactic. | `diagnose` |
| `decide` | Rank opportunities, bound one bet, or settle a hard decision with explicit criteria. | `prioritize`, `shape`, `decide` |
| `campaign` | Plan a launch or growth campaign, or a minute-by-minute run of show. | `campaign`, `event` |
| `copy` | Write paste-ready copy for pages, headlines, calls to action, emails, and launches. | `copy` |
| `social` | Write channel-native posts for X, LinkedIn, Reddit, Product Hunt, and communities. | `social` (blind-test winner, kept) |
| `outreach` | Write signal-led outreach sequences, follow-ups, and reply handling. | `outreach` (blind-test winner, kept) |
| `article` | Write a long-form article, essay, guide, or report with a defensible thesis. | `article` |
| `ideas` | Find and rank content ideas from current audience signals. | `ideas` |
| `video` | Script short-form video, or analyze a local video with timestamped evidence. | `video`, `watch` |
| `ads` | Build a paid-media test: audience, offer, finished ads, budget, kill rules. | `ads` |
| `creative` | Write a creative brief for pages, graphics, previews, and video. | `creative` |
| `vietnamese` | Write, translate, or polish Vietnamese marketing and product language. | `vietnamese` (unchanged utility) |
| `seo` | Improve visibility in search, AI answers, and app stores. | `seo` |
| `convert` | Fix one conversion surface and return one test that settles it. | `convert` |
| `audit` | Review a finished package or rendered asset with fresh eyes and rank the fixes. | `audit`, `critique` |
| `factcheck` | Check the sources behind a claim for authority, freshness, and conflicts. | `factcheck` (unchanged utility) |
| `measure` | Plan measurement, or read real results into a keep, change, or stop decision. | `measure`, `results` (modes `ads`, `outreach`, `video`) |
| `flow` | Map a product flow, then turn it into an implementation-ready UI brief. | `flow`, `ui` |
| `build` | Design the architecture and build a requested web or iOS app. | `architect`, `build` (modes `web`, `ios`) |
| `docs` | Write reader-first guides and technical references from verified sources. | `docs` |
| `conquistador` | Parent: setup, menu, workflows, hooks, and every legacy route. | `init`, `connect`, `doctor`, `pin`, `check`, `review`, `feedback` |

`build`, `flow`, and `docs` are
engineering work. They stay because users run them today, but they are the first candidates to
move to a separate package if the skill list grows too long.

## Proposed workflows

Workflows replace plays. A workflow is one file in the parent:
`skills/conquistador/workflows/<name>.md`. Users type `/conquistador <name>`, the same as a play
today. Workflows are not separate discoverable skills. This keeps the host's skill list short
(see [Risks](#risks)).

| Workflow | One line | Old play | Chain (skills) |
|---|---|---|---|
| `launch` | Launch a product or feature on named channels. | `launch`, `gtm` | position?, campaign, social, copy, creative?, campaign (run of show)?, audit, measure |
| `plan` | Turn a growth target into a plan. | `plan` | funnel, decide, channels, campaign |
| `landing` | Create a landing page. | `landing` | position?, copy, creative, convert, audit |
| `lifecycle` | Run a lifecycle campaign. | `lifecycle` | campaign, copy, audit, measure |
| `referral` | Build a referral loop. | `referral` | measure, campaign, copy, audit |
| `outbound` | Run an outbound sequence (blind-test winner, kept). | `outbound` | position?, outreach, audit, measure |
| `press` | Earn press and media coverage. | `press` | channels, position, outreach, audit, measure |
| `content` | Run a content learning loop. | `content` | ideas, social, audit, measure |
| `series` | Run a short-form video series. | `series` | ideas, video, audit, measure |
| `paid` | Run and evaluate a paid campaign. | `paid` | position?, ads, channels (budget), creative, audit, measure |
| `expand` | Open a new channel. | `expand` | channels, campaign, social |
| `experiment` | Run a measured growth experiment. | `experiment` | campaign, outreach, measure |
| `answers` | Check and improve visibility in AI answers. | `answers` | seo, factcheck, measure |
| `pseo` | Build programmatic search pages. | `pseo` | seo, copy, audit |
| `appstore` | Optimize an app store listing. | `appstore` | seo, copy, creative, convert, audit |
| `trailer` | Create an app preview video. | `trailer` | flow, creative, audit |
| `interactive` | Create an interactive campaign. | `interactive` | campaign, creative, flow, audit, measure |
| `spec` | Specify a product experience (kept). | `spec` | flow (both modes) |

`?` marks a conditional step. Two plays become skill modes, not workflows:

| Old play | New route | Reason |
|---|---|---|
| `report` | `measure` skill | After the merge, `measure` and `results` are one skill. The play added one `convert` step. |
| `qa` | `audit` skill | Two steps (`creative`, `convert`) on one rendered asset. `audit` owns asset review. |

## Full mapping

Every old name keeps a route. Legacy IDs from [MIGRATION](../MIGRATION.md) map through the
command name.

| Old command or play | Legacy ID | New skill or workflow | Mode |
|---|---|---|---|
| `position` | `research-positioning` | `position` | |
| `brand` | `create-brand` | `brand` | |
| `pricing` | `design-pricing-and-packaging` | `pricing` | |
| `channels` | `research-channel` | `channels` | |
| `budget` | `allocate-marketing-budget` | `channels` | `budget` |
| `funnel` | `model-growth-funnel` | `funnel` | |
| `diagnose` | `diagnose-growth` | `diagnose` | |
| `prioritize` | `prioritize-opportunities` | `decide` | `rank` |
| `shape` | `shape-initiative` | `decide` | `shape` |
| `decide` | `decision-panel` | `decide` | `panel` |
| `campaign` | `plan-campaign` | `campaign` | |
| `event` | `create-run-of-show` | `campaign` | `run-of-show` |
| `copy` | `write-copy` | `copy` | |
| `social` | `write-social` | `social` | |
| `outreach` | `write-outreach` | `outreach` | |
| `article` | `write-longform` | `article` | |
| `ideas` | `research-content-ideas` | `ideas` | |
| `video` | `create-shortform` | `video` | |
| `watch` | `analyze-video` | `video` | `watch` |
| `ads` | `create-paid-campaign` | `ads` | |
| `creative` | `brief-creative` | `creative` | |
| `vietnamese` | `polish-vietnamese` | `vietnamese` | |
| `seo` | `optimize-search` | `seo` | |
| `convert` | `improve-conversion` | `convert` | |
| `audit` | `audit-marketing` | `audit` | |
| `critique` | `fresh-eyes-review` | `audit` | `fresh-eyes` |
| `factcheck` | `knowledge-review` | `factcheck` | |
| `measure` | `measure-growth` | `measure` | |
| `results` | `evaluate-paid-campaign`, `evaluate-outreach`, `evaluate-shortform` | `measure` | `results` |
| `flow` | `map-user-flow` | `flow` | |
| `ui` | `brief-product-ui` | `flow` | `ui-brief` |
| `architect` | `architect-software-system` | `build` | `architect` |
| `build` | `build-web-app`, `build-ios-app` | `build` | `web`, `ios` |
| `docs` | `write-technical-docs` | `docs` | |
| `init`, `connect`, `doctor`, `pin`, `check`, `review` | | `conquistador` (parent) | |
| `feedback` | `submit-feedback` | `conquistador` (parent) | |
| play `launch` | `launch-product` | workflow `launch` | |
| play `gtm` | `position-to-campaign` | workflow `launch` | `first-campaign` |
| play `plan` | `target-to-growth-plan` | workflow `plan` | |
| play `landing` | `create-landing-page` | workflow `landing` | |
| play `lifecycle` | `lifecycle-campaign` | workflow `lifecycle` | |
| play `referral` | `referral-loop` | workflow `referral` | |
| play `outbound` | `outreach-sequence` | workflow `outbound` | |
| play `press` | `earned-media-outreach` | workflow `press` | |
| play `content` | `content-intelligence-loop` | workflow `content` | |
| play `series` | `shortform-campaign` | workflow `series` | |
| play `paid` | `paid-campaign-loop` | workflow `paid` | |
| play `expand` | `channel-to-campaign` | workflow `expand` | |
| play `answers` | `answer-visibility-monitor` | workflow `answers` | |
| play `pseo` | `build-programmatic-search` | workflow `pseo` | |
| play `report` | `content-performance-review` | `measure` skill | `content` |
| play `trailer` | `create-app-preview` | workflow `trailer` | |
| play `appstore` | `optimize-app-store-listing` | workflow `appstore` | |
| play `qa` | `creative-asset-review` | `audit` skill | `asset` |
| play `interactive` | `interactive-campaign` | workflow `interactive` | |
| play `experiment` | `measured-initiative-loop` | workflow `experiment` | |
| play `spec` | `specify-product-experience` | workflow `spec` | |

## Requirements-skill template

Every converted skill uses this outline. The body budget is 3,500 bytes. Craft that won a blind
test goes in `references/` and does not count against the body.

```markdown
---
name: <one word>
description: "<what it delivers and when to use it, 200 characters or fewer>"
metadata:
  version: 1.0.0
  kind: requirements
  replaces: [<old command>, <legacy ID>]
  funnel: <attention | conversion | engagement | sales | any>
---

# <Title>

<One sentence: the result and who uses it.>

## Purpose
- Funnel stage and the metric this work moves. Record it as `Open` when unknown.

## Inputs
Ask the user (only what changes the result; at most one bundled question):
- ...
Find yourself (product files, GROWTH.md, public sources, connected data):
- ...

## Evidence
- What counts as evidence, how fresh it must be, and how to label inference.
- Never invent numbers, quotes, customers, or results.

## Deliverable
- The parts the deliverable must contain, in reading order.

## Acceptance checks
- Pass/fail checks the agent runs on its own work before handoff.
  They are not printed in the deliverable.

## Approvals
- Never send, post, publish, spend, upload, or change a live account
  without explicit approval for that exact action.

## Recommended tools
Optional. Any tool that meets the requirement is fine.
- <requirement>: <tool A>, <tool B>, or any equivalent.
```

Rules for authors:

1. Write requirements, not steps. "The deliverable names the first broken stage" is a
   requirement. "First build a logic tree, then run the critic agent" is a step.
2. A requirement must be checkable. If a reviewer cannot say pass or fail, rewrite it.
3. Recommend tools by the job they do. Never require a tool, an account, or an MCP server.
   Never name a tool in the deliverable.
4. Keep acceptance checks out of the deliverable. PR #108 removed process text (gates, rubric
   scores, readiness labels) from what the user receives; that rule still holds.
5. A skill folder must work alone. It links only to files inside its own folder. A shared
   file (for example the growth doctrine) is a declared byte-identical copy in
   `tools/method-copies.json`, the same mechanism that already keeps command copies in step.

## Distribution

| Surface | Today | After |
|---|---|---|
| Claude Code plugin | Discovers `skills/conquistador/`. Users type `/conquistador <cmd>`. | Discovers every `skills/<name>/`. Users type `/conquistador:copy`, describe the task, or keep typing `/conquistador copy`. |
| Codex plugin | `"skills": "./skills/"` registers the parent. | The same field registers every skill. Users type `$copy` or describe the task. |
| Cursor, Copilot, Gemini, Grok plugins | Parent skill only. | Every skill folder. Same layout; no manifest change beyond the file list. |
| Skill copies (`install skill:<name>`, `pin`) | Builds `SKILL.md` from `COMMAND.md` metadata plus `ENTRY.md`. `pin` writes a shortcut that calls the parent. | Copies `skills/<name>/` as is. `pin` is no longer needed for converted skills; it stays for workflows and unconverted commands. |
| Hosted MCP `conquistador_brief` | Routes through the contract and inlines the entry. | Routes the same way. For a converted skill it inlines that skill's `SKILL.md`. Old IDs resolve through the alias table. No new tool. |
| Local MCP, app API | Same engine as the hosted brief. | Same change, same release. |

### Backward compatibility

- `/conquistador <old command>`, legacy IDs, and plain "use write-copy" keep working. The
  parent routes them to the new skill (or the new skill's mode) through the alias table.
- During the conversion, both the old command folder and the new skill exist. The parent
  keeps the old route until the new skill passes its blind test. Then the old folder becomes a
  one-line redirect and its detailed files move to the private archive.
- Shortcuts written by `pin` keep calling `/conquistador <command>`, which keeps working.

### Routing-contract budget

The contract (235 KB) and the overlay (164 KB) exist because one skill must route 41
commands and their resources. After conversion:

- Hosts route by each skill's `description`. The contract keeps only what MCP and the CLI need:
  name, description, intents, legacy IDs, aliases, channel locks, and workflow chains.
- Requirements skills declare almost no conditional resources, so the overlay shrinks.
- Expected size: under 120 KB. Measure it at each step; the 90% read-limit test stays.

## What to delete

Delete these at cutover, per skill, after its blind test passes. Keep them in Git history.

- Specialist agent graphs (`agents/*-agent.md`) and `fallbacks/sequential.md`. A current model
  plans its own parallel work.
- Step-by-step procedures in `COMMAND.md` and the generated "Playbooks for this method" maps.
- Format-convention files that dictate headings or table layouts the user did not ask for.
- Anti-pattern lists that restate an acceptance check. Keep one line per real failure.
- Scripts that wrap one search provider (for example `position/scripts/search-platforms.sh`).
  Name the job in "Recommended tools" instead.

Keep:

- Blind-test winners, word for word (see [What does not change](#what-does-not-change)).
- Dated platform facts with a review date (field limits, crawler names, ad specs). The weekly
  freshness check still reads them.
- Worked examples that show the bar, when the skill is creative.
- The growth doctrine and the writing guide, as declared copies.

## Pilot

Branch `rfc/requirements-skills`. The pilot is additive: nothing old is removed or rerouted.
It lives in `next/`, outside the npm package and the plugin payload, so nothing ships to users
before this RFC is accepted. The plugin installer stages only `skills/conquistador`, and a test
requires exactly one discoverable skill in the plugin. Changing that is rollout step 3.
To try a pilot skill, copy its folder into a host's skill folder (for example
`cp -R next/skills/copy ~/.claude/skills/copy`).

| Unit | Kind | Why this one |
|---|---|---|
| `next/skills/position/` | Research-heavy skill | The largest method (12 KB procedure, 336 KB folder). Tests the research requirements. |
| `next/skills/copy/` | Creative skill | Keeps the blind-tested sales-page craft as references. Tests kept craft in a requirements skill. |
| `next/skills/diagnose/` | Analysis skill | Tests the doctrine's funnel rules as acceptance checks. |
| `next/workflows/launch.md` | Workflow | Chains two pilot skills and six unconverted commands. Tests mixed routing. |

Byte counts. "Default load" is what the brief inlines today (the thin `ENTRY.md`).

| Unit | Default load before | Full method before | Folder before | `SKILL.md` after | Folder after |
|---|---|---|---|---|---|
| `position` | 578 | 11,936 | 336,350 (38 files) | 3,895 | 11,873 (2 files) |
| `copy` | 648 | 5,094 | 34,484 (8 files) | 3,494 | 24,168 (5 files) |
| `diagnose` | 570 | 4,784 | 62,121 (17 files) | 3,228 | 11,206 (2 files) |
| `launch` | 1,738 (play) | 2,240 | 12,743 | 2,808 (workflow) | n/a |

A requirements skill is about 6 times the thin entry and a third of the full method. The
folder shrinks most where procedure was largest. The `copy` folder keeps 20 KB of blind-tested
sales-page craft. The `position` and `diagnose` folders each carry an 8 KB doctrine copy.

The test output is in the pull request.

## Risks

| Risk | Effect | Mitigation |
|---|---|---|
| Requirements text loses to the 600-byte thin entry in a blind test. `copy` is the highest risk: across 32 blind pairs, every copy method lost 9 to 22 against the same model with no method, except sales-page openings. | Longer context, worse copy. | Blind-test each pilot skill against its current entry before any further conversion. Convert only on a win or a tie with better acceptance pass rate. |
| Two skills match one request (parent and `copy`). | The host picks either. | Both lead to the same method during the pilot. At cutover the parent description drops the converted commands. |
| Skill-list size in the host prompt. | 25 descriptions cost about 5 KB in every session. | Descriptions of 200 characters or fewer; workflows stay inside the parent; move `build`, `flow`, `docs` out if needed. |
| Name collisions with user skills (`copy`, `docs`, `build`). | A skill-copy install refuses or shadows. | Plugins namespace names (`conquistador:copy`). The installer already refuses to overwrite unowned folders. |
| Declared copies drift. | Two doctrines disagree. | `node tools/method-copies.mjs --check` runs in `npm test`. The pilot checks its own copies in `tools/requirements-skills.test.mjs`. |
| Hosted MCP and npm drift. | Hosted agents get old text. | Deploy the Worker in the same release as the package. Record both in the release evidence. |

## Rollout

1. Hung reviews this RFC and decides the open questions below.
2. Hung blind-tests the three pilot skills against their current entries (8 sealed pairs each,
   the PR #123 method). Pass is two thirds or better.
3. Move the pilot from `next/` into `skills/`. Wire it into the parent routes, the brief, the
   installers (`tools/install.mjs` plugin mode, `stageMethodLibrary`), the release manifests,
   and the one-skill plugin test. Release as a minor version. Deploy hosted MCP in the same release.
4. Convert the rest in batches of about six, strategy first (`brand`, `pricing`, `channels`,
   `funnel`, `decide`, `campaign`), then create, then review and learn, then product.
   Each batch: blind test, release, measure.
5. Convert the remaining plays to workflows with their skills.
6. Shrink the routing contract and the overlay. Delete the archived procedures.
7. Update MIGRATION, the docs site, README, and the plugin descriptions.

## Decisions for Hung

1. **Skill count.** 25 standalone skills, or merge further (for example `brand` into
   `position`, `ideas` into `article`)?
2. **Engineering skills.** Keep `build`, `flow`, `docs` in Conquistador, or move them to a
   separate package?
3. **Workflow home.** Workflows inside the parent (recommended), or each workflow as its own
   discoverable skill?
4. **Blind-test gate.** Must every converted skill beat its thin entry, or is a tie enough?
5. **Plays folded into skills.** Accept `report` into `measure` and `qa` into `audit`, and `gtm`
   into `launch`?
