# RFC: Requirements skills and workflows

| Field | Value |
|---|---|
| Status | Shipped: copy, position. Batch 1 promoted: diagnose, pricing, campaign. Batch 2 promoted: channels (0.16.0). Candidate in `next/`: funnel (re-test passed). |
| Date | 2026-12-04 |
| Starting point | The October 2026 layout in [MIGRATION](../MIGRATION.md): one parent skill, 41 command folders, 21 plays. |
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

## Rules for all skills

- The growth doctrine: the funnel comes first. Every strategy, plan, or diagnosis names its
  funnel stage and metric. Never invent a rate, a benchmark, a quote, or a customer. A
  missing number is `Open`.
- The approval rule: never send, post, publish, spend, upload, or change a live account
  without the user's explicit approval for that exact action.
- Craft that won Hung's blind tests stays word for word: `outreach`, the `outbound` play,
  `social` with its channel notes (X, LinkedIn, Reddit, Hacker News, Product Hunt, Facebook,
  Instagram, email newsletter), and the copy sales-page and sales-letter method.
- The checker (`conquistador check`, `conquistador_check`), the hooks, and the CLI.
- New craft still follows [DISTILL](DISTILL.md). The tie rule below applies to a requirements
  rewrite of an existing method. It does not approve new craft.

## Skill families

Conquistador owns the 22 growth families below. The parent handles setup, menus, hooks,
workflows and legacy routes. Three engineering families belong in a separate package.
The parent is outside the count of 25 families.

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

### Engineering package

| Skill | One line | Old commands |
|---|---|---|
| `flow` | Map a product flow, then turn it into an implementation-ready UI brief. | `flow`, `ui` |
| `build` | Design the architecture and build a requested web or iOS app. | `architect`, `build` (modes `web`, `ios`) |
| `docs` | Write reader-first guides and technical references from verified sources. | `docs` |
Until a compatible engineering package is available, the parent continues to serve the
existing engineering methods. At cutover, verify both the short and legacy routes with and
without that package installed. Workflows such as `spec` can call `flow` through the parent.

## Parent workflows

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
- Take dates and the time left in a period only from the user, never from the agent's own clock.

## Deliverable
- What the user needs to decide or use. Match the requested format. A stated length is a
  hard limit.

## Acceptance checks
- Pass/fail checks the agent runs on its own work before handoff.
  They are not printed in the deliverable.
- When the user states a length, is the deliverable at or below it in the user's unit (words
  or characters)? Count; do not estimate. If it is over, cut what changes no decision and
  count again.

## Approvals
- Never send, post, publish, spend, upload, or change a live account
  without explicit approval for that exact action.

## Recommended tools
Optional. Any tool that meets the requirement is fine.
- <requirement>: <tool A>, <tool B>, or any equivalent.
- A word counter, such as `conquistador check --max-words N`, counts the deliverable before handoff.
```

Rules for authors:

1. Write requirements, not steps. "The deliverable names the first broken stage" is a
   requirement. "First build a logic tree, then run the critic agent" is a step.
2. A requirement must be checkable. State what must be true of the result. A request for a
   button label needs an accurate label. It does not need the rest of a page brief.
3. Recommend tools by the job they do. Never require a tool, an account, or an MCP server.
   Never name a tool in the deliverable.
4. Keep acceptance checks out of the deliverable. PR #108 removed process text (gates, rubric
   scores, readiness labels) from what the user receives; that rule still holds.
5. A skill folder must work alone. It links only to files inside its own folder. A shared
   file (for example the growth doctrine) is a declared byte-identical copy in
   `tools/method-copies.json`, the same mechanism that already keeps command copies in step.

## Distribution

The target Conquistador distribution contains the parent and up to 22 growth skills.
The engineering package exposes its own three skills.

| Surface | Today | After |
|---|---|---|
| Claude Code plugin | Discovers `skills/conquistador/`. Users type `/conquistador <cmd>`. | Discovers each growth skill in the package. Users type `/conquistador:copy`, describe the task, or keep typing `/conquistador copy`. |
| Codex plugin | `"skills": "./skills/"` registers the parent. | The same field registers each growth skill in the package. Users type `$copy` or describe the task. |
| Cursor, Copilot, Gemini, Grok plugins | Parent skill only. | Each growth skill folder. Same layout, no manifest change beyond the file list. |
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

- Blind-test winners, word for word (see [Rules for all skills](#rules-for-all-skills)).
- Dated platform facts with a review date (field limits, crawler names, ad specs). The weekly
  freshness check still reads them.
- Worked examples that show the bar, when the skill is creative.
- The growth doctrine and the writing guide, as declared copies.

## Pilot

The [blind pilot procedure](../next/pilot/README.md) compares eight distinct briefs per
skill. The launch workflow has a separate route and handoff test. The two winning skills
live in the production skills directory. The diagnosis candidate stays in `next/`.

| Unit | Kind | Why this one |
|---|---|---|
| `skills/position/` | Research-heavy skill | The largest method (12 KB procedure, 336 KB folder). Tests the research requirements. |
| `skills/copy/` | Creative skill | Keeps the blind-tested sales-page craft as references. Tests kept craft in a requirements skill. |
| `next/skills/diagnose/` | Analysis skill | Tests the doctrine's funnel rules as acceptance checks. |
| `next/workflows/launch.md` | Workflow | Tests the launch chain and the shorter first-campaign route for `gtm`. |

Byte counts. "Default load" is what the brief inlines today (the thin `ENTRY.md`).

| Unit | Default load before | Full method before | Folder before | `SKILL.md` after | Folder after |
|---|---|---|---|---|---|
| `position` | 578 | 11,936 | 336,350 (38 files) | 2,611 | 10,589 (2 files) |
| `copy` | 648 | 5,094 | 34,484 (8 files) | 2,414 | 23,088 (5 files) |
| `diagnose` | 570 | 4,784 | 62,121 (17 files) | 2,469 | 10,447 (2 files) |
| `launch` | 1,738 (play) | 2,240 | 12,743 | 3,289 (workflow) | n/a |

A requirements skill adds about 1.8–2.0 KB to the thin entry. The
folder shrinks most where procedure was largest. The `copy` folder keeps 20 KB of blind-tested
sales-page craft. The `position` and `diagnose` folders each carry an 8 KB doctrine copy.

### Pilot findings

Astra judged 24 blinded pairs of drafts from Apple's on-device model against the supplied
briefs. This was an advisory AI review of the **original** entries. It produced no human votes.

| Skill | Preferred original candidate | Preferred current entry | Rejected both drafts |
| --- | ---: | ---: | ---: |
| Position | 1 | 2 | 5 |
| Copy | 0 | 5 | 3 |
| Diagnose | 1 | 1 | 6 |

The revised entries narrow the output to the requested decision or asset. They retain the
requirements for evidence, offer terms and comparable measurements. In three fresh on-device
checks, copy returned the requested button label. Position claimed a benefit beyond the facts.
Diagnose missed a price-only revenue decline.

Codex CLI ran the same three briefs in separate read-only sessions with the revised skills.
Position chose the paying audience and bounded the promise. Copy returned a four-word button.
Diagnose correctly attributed the $1,200 decline to price and $0 to volume. Its answer used
66 whitespace-delimited words against a 65-word limit. These were single examples per skill.
These checks led to the matched comparison below.

### Release comparison

At commit `cc942fe`, Codex CLI 0.172.0 generated 48 drafts from 24 new fictional briefs
using `gpt-6.2-astra` at medium reasoning effort. Each pair used the same facts and model,
separate sessions and its version’s applicable references. The current entries matched release
0.13.1. Hung delegated the release decision. Astra judged the shuffled pairs before revealing
which draft each skill produced. A skill needed more wins than losses and no new material
factual or action error. Equally usable answers counted as ties.

| Skill | Revised wins | Current wins | Ties | Decision |
| --- | ---: | ---: | ---: | --- |
| Copy | 3 | 0 | 5 | Ship the revised skill |
| Position | 3 | 2 | 3 | Ship the revised skill |
| Diagnose | 2 | 3 | 3 | Keep the current skill |

All 24 pairs had at least one usable draft. These are delegated AI preferences for the
tested host and supplied facts. They do not measure live conversion or performance on other models.

### Batch 1 comparison

On 2026-12-05, Hung delegated judging to Gemini 4 Neon (Antigravity, high thinking). The
40 briefs (eight per skill) were written and frozen before the candidates. Claude Opus 5.5
drafted both arms in verified isolation at commit `da76121`; both strategy arms got the
doctrine. The judge read only the shuffled ballot. The rule is the release rule above: more
wins than losses and no new material factual or action error.

| Skill | Revised wins | Current wins | Ties | Decision |
| --- | ---: | ---: | ---: | --- |
| Diagnose (decision-first revision) | 5 | 1 | 2 | Promote |
| Pricing | 4 | 1 | 3 | Promote |
| Campaign | 4 | 3 | 1 | Promote |
| Funnel | 3 | 1 | 4 | Keep current: its one loss invented a date |
| Channels | 3 | 4 | 1 | Keep current |

Eight of the ten losses were drafts over the requested word limit, by 5 to 18 words. The next
revision of the template makes the length limit a hard check; funnel and channels are
re-tested with it on new briefs.

### Batch 2: hard length check

The template now treats a stated length as a hard limit: the agent counts in the user's unit
(words or characters) and cuts before handoff. `conquistador check --max-words N` and the `maxWords` argument of
`conquistador_check` count the words a reader sees and fail a draft over the limit. No waiver
removes that finding, and the check receipt records the limit. The funnel and channels
candidates carry the check for their re-test on new briefs. The five promoted skills keep
their tested text until a comparison tests the same change. Promotion also loads dated messaging facts (SMS) before a promoted reference, so
the doctrine cannot push compliance facts out of the brief budget.

### Batch 2 comparison

On 2026-12-06, the same delegated judge (Gemini 4 Neon, high thinking) judged 16 new briefs,
eight per skill, written and frozen before generation. Claude Opus 5.5 drafted both arms in
verified isolation at commit `f0d4a2f`. The rule is the same as batch 1.

| Skill | Revised wins | Current wins | Ties | Decision |
| --- | ---: | ---: | ---: | --- |
| Channels | 6 | 1 | 1 | Promoted |
| Funnel | 5 | 2 | 1 | Keep current: its draft again took a date from the real calendar |

The length check worked. With the counter in `conquistador check`, revised drafts went over the
stated limit 0 times in 16; current drafts went over 3 times. The drafting model had no tools,
so it counted without the checker.

The revised funnel skill fixed three material errors of the current one: a wrong month-by-month
total, a wrong headline count, and a false "largest drop" claim. But one draft told the user to
compare "December 1–6" sessions; the brief gave no date. In batch 1 a revised funnel draft said
"one month left in the year". Both dates came from the real calendar, not the brief. The funnel
candidate and the template now say to take dates and the time left in a period only from
the user. Funnel re-tests on briefs with a time window.

### Funnel date re-test

On 2026-12-07, the same judge compared the current funnel entry with the candidate that takes
dates only from the user, on eight new frozen briefs. Three briefs named a deadline but not
today's date or the time left. Both arms were drafted at commit `4291bc9`. The judge prompt
named an invented date as a material error.

| Skill | Revised wins | Current wins | Ties | Decision |
| --- | ---: | ---: | ---: | --- |
| Funnel | 8 | 0 | 0 | Promote |

The current entry took a date from the real calendar in two drafts ("December 7–24", "about 24
days, to December 31"). The revised drafts used no date the brief did not give: they marked
the answer open and gave the threshold, such as 40 selling days or 4.8 months. No revised draft
went over its word limit.

## Risks

| Risk | Effect | Control |
|---|---|---|
| A requirements skill makes a worse deliverable than the current thin entry. | Users get worse work and spend more context. | Compare the same eight briefs per skill. A loss keeps the current method. A tie passes. |
| The wrong baseline or a visible arm label biases the ballot. | The ballot tests a different decision. | Pin both entries and their applicable references to the same commit. Use the same isolated model. Seal drafts before Hung sees them. |
| A host matches both the parent and a growth skill. | The two paths could give different results. | At cutover, test direct invocation, the parent route and each legacy ID against the same method. |
| Extra descriptions fill the host prompt. | Every session pays the cost. | Limit each description to 200 characters. Only the 22 growth families and the parent belong in this package. Keep workflows in the parent. |
| A user already has a skill named `copy`, `docs` or `build`. | A skill copy could shadow the user's skill. | Use the plugin namespace. Preserve the installer check for unowned folders. |
| A workflow needs an engineering skill before the new package is installed. | A legacy route or a workflow stops midway. | Keep the parent implementation available until the route works in both installation states. |
| Copies of the doctrine or sales craft drift. | Two entry points give different guidance. | Check the pilot copies against their sources. At cutover, register shared copies with the existing method-copy check. |
| Hosted MCP and npm serve different versions. | Users get different methods for the same request. | Verify both surfaces in the release that promotes a passing skill. |

## Rollout

1. Merge this RFC, the candidates in `next/` and the evaluation tools. Production routes still
   resolve to their current methods.
2. Hung judges eight sealed pairs for each of `position`, `copy` and `diagnose`. Count
   preferences per skill. A completed ballot passes when candidate wins equal or exceed
   baseline wins. Eight explicit ties pass. Missing choices keep the result open. Record
   rejected pairs separately. If Hung rejects every pair, keep the current method.
3. Promote passing skills in a separate PR. Keep the current entry for each loss or incomplete
   ballot. Verify legacy IDs, parent routes, direct discovery, the brief, installers and release
   manifests. Check the launch and first-campaign chains before routing either to the workflow.
4. Convert remaining growth skills in small batches. Start with strategy, then creation,
   then review and measurement. Apply the same human gate per skill. Move engineering skills
   to their separate package when their compatibility routes have passed.
5. Move the other workflows into the parent. Route `gtm` to the first-campaign mode of
   `launch`, `report` to the content mode of `measure`, and `qa` to the asset mode of `audit`.
6. Measure routing-contract size at each cutover. Archive the superseded procedure after the
   replacement routes work. Update migration and installation guidance for the release.

## Decisions approved by Hung

| Decision | Agreement |
|---|---|
| Family count and ownership | 25 families across packages. Conquistador owns the 22 growth families. The engineering package owns `build`, `flow` and `docs`. |
| Compatibility | Keep every legacy route, including the engineering aliases and pinned shortcuts. |
| Workflow home | The parent owns the 18 workflows. |
| Conversion threshold | The original pilot allowed a tie in a human comparison. For this release, Hung delegated judging and requested only improvements. The [release comparison](#release-comparison) used a strict win threshold. |
| Folded plays | `gtm` into `launch`, `report` into `measure`, and `qa` into `audit`. |
