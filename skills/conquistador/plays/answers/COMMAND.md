# Check visibility in AI answers

Use for an on-demand, dated audit of whether a product or source appears or is cited in AI
answer systems.

<!-- playbooks:start -->
## Playbooks for this play

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Anti-Patterns — AEO Monitor. Failure modes specific to AEO measurement. Each pattern: detection rule, why…
- [llms-readiness](references/llms-readiness.md): llms.txt + AI Crawler Readiness. The technical-readiness surface this skill owns. Bing/IndexNow checks…
- [provider-matrix](references/provider-matrix.md): Provider Matrix — AEO Surfaces, Inputs, Crawlers. Canonical list of providers/surfaces the monitor…

Specialist roles: [citation-monitor-agent](agents/citation-monitor-agent.md), [critic-agent](agents/critic-agent.md), [geo-monitor-agent](agents/geo-monitor-agent.md), [provider-readiness-agent](agents/provider-readiness-agent.md), [query-set-agent](agents/query-set-agent.md), [readiness-agent](agents/readiness-agent.md), [report-agent](agents/report-agent.md), [traffic-monitor-agent](agents/traffic-monitor-agent.md).

Worked examples: [aeo-walkthrough](references/examples/aeo-walkthrough.md).

Output formats and fallbacks: [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

1. Use `seo` to define a fixed query set, inspect source eligibility and extractability,
   and diagnose organic versus answer-surface evidence separately.
2. Use `factcheck` to record source authority, contradictions, provider limits, and uncertainty.
3. Use `measure` to compare dated observations, confounders, and keep/revise decisions.

Read the AEO playbooks in [answers/](./) (query set,
provider readiness, citation/geo/traffic monitors, report, provider matrix). Do not paraphrase them.

Record exact query, date, locale/personalization context when knowable, provider/model, answer,
citation, and source URL. Repeat the same ritual across snapshots; record what changed and what remains
unknown. Do not infer citations from organic traffic or claim a content/schema change caused provider
behavior. This is on-demand, never a background monitor.

End with one terminal Review Packet for final human review: dated snapshot, comparison, uncertainty,
bounded recommendation, recheck trigger, and one next action.
