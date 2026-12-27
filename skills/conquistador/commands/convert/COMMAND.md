---
name: convert
description: "Fix one conversion surface and return one test that settles it."
metadata:
  version: 2.2.0
---

# Improve conversion performance

Return a diagnosis, revised work, and one discriminating test—not a decorative scorecard.

<!-- playbooks:start -->
## Playbooks for this method

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): LP-Eval Anti-Patterns. Re-read before any cycle artifact ships. The first 10 patterns are lp-eval-specific…
- [app-onboarding-paywall](references/app-onboarding-paywall.md): App onboarding and paywall. Use this when the conversion surface is the onboarding-to-paywall flow of a…
- [conversion-diagnosis-anti-patterns](references/conversion-diagnosis-anti-patterns.md): Conversion diagnosis review failures. Apply these checks with diagnostic-evidence-method.md and…
- [conversion-diagnosis-method](references/conversion-diagnosis-method.md): Conversion diagnosis workflow. Use diagnostic-evidence-method.md to distinguish a conversion observation…
- [landing-anti-patterns](references/landing-anti-patterns.md): Improve-conversion Anti-Patterns. Re-read before any cycle artifact ships. The first 10 patterns are…
- [landing-eval-method](references/landing-eval-method.md): Improve-conversion Playbook. convert converts a launched landing-page's measurement evidence into a cycle…

By step: [anti-sycophancy](references/anti-sycophancy.md), [diagnostic-evidence-method](references/diagnostic-evidence-method.md), [hypothesis-framework](references/hypothesis-framework.md), [landing-eval-rubric](references/landing-eval-rubric.md), [logic-tree-examples](references/logic-tree-examples.md).

Specialist roles: [conversion-critic-agent](agents/conversion-critic-agent.md), [conversion-data-mapper-agent](agents/conversion-data-mapper-agent.md), [conversion-external-check-agent](agents/conversion-external-check-agent.md), [conversion-hypothesis-agent](agents/conversion-hypothesis-agent.md), [conversion-tree-builder-agent](agents/conversion-tree-builder-agent.md), [conversion-verdict-agent](agents/conversion-verdict-agent.md), [landing-critic-agent](agents/landing-critic-agent.md), [landing-diagnosis-agent](agents/landing-diagnosis-agent.md), [landing-metric-ingest-agent](agents/landing-metric-ingest-agent.md), [landing-recommendation-agent](agents/landing-recommendation-agent.md).

Worked examples: [conversion-diagnosis-walkthrough](references/examples/conversion-diagnosis-walkthrough.md), [landing-page-eval-cycle-walkthrough](references/examples/landing-page-eval-cycle-walkthrough.md).

Output formats and fallbacks: [sequential](fallbacks/sequential.md), [conversion-diagnosis-format-conventions](references/conversion-diagnosis-format-conventions.md), [format-conventions](references/format-conventions.md), [landing-format-conventions](references/landing-format-conventions.md).

<!-- playbooks:end -->

This outcome changes the conversion surface. Use `results`, `results`, or
`results` when the requested result is an evidence-only performance readout, and use
`audit` for a bounded pre-ship audit. Do not collapse their verdicts into a conversion
rewrite.

## Scope and handoffs

One engagement diagnoses and revises one conversion surface with one controlled test.

For a pre-launch surface with no behavior metrics, use `prelaunch-test` mode. Diagnose from supplied
claims, evidence boundaries, message-path logic, and explicit assumptions; do not require current or
target conversion metrics, external scanning, or a causal verdict. Return one discriminating test,
label its baseline/instrumentation needs, and keep activation blocked until those inputs exist.

Include:

- a launched or pre-launch surface underperforming on conversion;
- diagnosis through the Reach→Value break ladder;
- a ready-to-use revision tied to the leading cause;
- exactly one discriminating test with keep / revise / kill rules.

Exclude — route instead:

- paid-media performance readouts → `results`;
- full SEO audits or ranking diagnosis → `seo`;
- brand systems or messaging foundations → `brand`;
- evidence-only outreach or short-form readouts → `results` or `results`;
- a bounded pre-ship audit without revision → `audit`.

## Establish the intended path

Identify:

- intended audience and costly moment;
- promise, mechanism, proof, and objection;
- acquisition source and message expectation;
- primary action and downstream value;
- available exposure, behavior, conversion, revenue, retention, and qualitative evidence.

Separate missing data from zero. Treat vanity engagement as diagnostic, not business performance.

## Locate the first meaningful break

1. **Reach:** the right people did not encounter it.
2. **Attention:** they encountered it but did not stop.
3. **Comprehension:** they stopped but did not understand.
4. **Belief:** they understood but did not trust the promise.
5. **Motivation:** they believed it but did not care enough now.
6. **Friction:** they wanted it but the next step was costly or broken.
7. **Value:** they acted but the product or offer did not deliver.

Inspect audience, channel, device, geography, and customer mix before aggregating. Break the
drop-off down by acquisition source before you blame the surface; the same page can convert very
differently by channel. Treat co-timed
movement as correlation until evidence distinguishes causes. State the mechanism connecting each
proposed cause to the observed behavior.

When qualitative evidence is thin, collect it before you choose a cause:

- Ask one or two open questions on the surface, shown only at a hesitation signal (long dwell,
  exit intent) or right after a completed step.
- Ask people who completed the step what nearly stopped them; they met the same obstacles as
  those who left.
- For each friction step, name the scarce resource it uses: time, money, physical effort,
  thinking, social risk, or a break from routine. Reduce the most-used resource first.
- Consider value before sign-up: let the visitor complete the first useful action, then ask for
  the account.

## Prioritize a discriminating test

Name plausible alternative explanations. Choose the smallest change that produces different
predictions for the leading explanations.

Define:

- hypothesis and causal mechanism;
- one intentional change;
- target segment and surface;
- primary outcome and guardrails;
- observation window;
- keep, revise, or kill rule.

Accept “inconclusive” when evidence cannot discriminate.

## Deliver

Lead with:

- **Keep:** what evidence supports retaining.
- **Drop:** what is weak, harmful, or unnecessary.
- **Change:** the revised message, structure, or experience.
- **Test:** the highest-value uncertainty and controlled experiment.

Include the ready-to-use revision whenever the medium permits. Tie every recommendation to observed
evidence, an explicit inference, or a labeled assumption. Do not claim causality or conversion lift
without evidence.

Write any revised copy in your own judgment from the user's facts, then run only the facts check:
remove claims the facts do not support, keep fair inferences, and add nothing (no hedges, no source text, no disclaimers). A revised sales page or sales letter uses the
`copy` command's long-form method instead.

Keep deployments, experiment activation, spend, publishing, and other external writes behind explicit
approval.

Before delivery, load the recovered method instead of paraphrasing it. Keep conversion diagnosis,
prelaunch testing, and post-launch landing evaluation as distinct lenses. In `prelaunch-test`, do not
dispatch the external-check, metric/data-mapper, causal-verdict, or post-result agents. Use the
front-door Reach→Value logic, supplied evidence, explicit assumptions, and the bounded test contract.

**Conversion diagnosis lens** (locate the break → revise + discriminating test):

- [tree builder](agents/conversion-tree-builder-agent.md),
  [external check](agents/conversion-external-check-agent.md),
  [hypothesis](agents/conversion-hypothesis-agent.md),
  [data mapper](agents/conversion-data-mapper-agent.md),
  [verdict](agents/conversion-verdict-agent.md),
  [conversion critic](agents/conversion-critic-agent.md);
- [conversion diagnosis method](references/conversion-diagnosis-method.md),
  [diagnostic evidence method](references/diagnostic-evidence-method.md),
  [hypothesis framework](../diagnose/references/hypothesis-framework.md),
  [diagnostic examples](references/logic-tree-examples.md).

**App onboarding and paywall** (subscription app first-run flow): add
[app onboarding and paywall](references/app-onboarding-paywall.md) to the conversion diagnosis lens.

**Landing eval lens** (launched surface evidence → keep / discard / watch / blocked):

- [metric ingest](agents/landing-metric-ingest-agent.md),
  [diagnosis](agents/landing-diagnosis-agent.md),
  [recommendation](agents/landing-recommendation-agent.md),
  [landing critic](agents/landing-critic-agent.md);
- [landing eval method](references/landing-eval-method.md),
  [landing eval rubric](references/landing-eval-rubric.md),
  [anti-sycophancy](references/anti-sycophancy.md).

If the host cannot run those as separate agents, use [sequential fallback](fallbacks/sequential.md).
Run [conversion diagnosis anti-patterns](references/conversion-diagnosis-anti-patterns.md) or
[landing anti-patterns](references/landing-anti-patterns.md) before ship.

When the host has a durable artifact store, prefer `.forsvn/artifacts/mkt/improve-conversion/` for artifacts; otherwise return findings and revisions inline.
