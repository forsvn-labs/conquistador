---
name: prioritize
description: "Rank competing opportunities into proceed, park, and stop."
metadata:
  version: 1.1.0
---

# Prioritize opportunities

Choose a cut line that reflects the actual constraint, not a decorative scorecard.

<!-- playbooks:start -->
## Playbooks for this method

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Anti-Patterns — `prioritize`. 8 named anti-patterns that kill initiative quality + ranking validity. Each…
- [force-rank-method](references/force-rank-method.md): Force-Rank Method — Why Prioritize Opportunities Exists. Load this when you want to teach the skill to a…
- [ice-scoring-rubric](references/ice-scoring-rubric.md): ICE Scoring Rubric. Calibration guide for scoring initiatives on Impact, Confidence, and Ease.
- [idea-ranking-core](references/idea-ranking-core.md): Idea-Ranking Core. Portable ranking invariants for any skill that scores or ranks a candidate set —…

By step: [churn-cancel-flow-templates](references/churn-cancel-flow-templates.md), [churn-health-score-guide](references/churn-health-score-guide.md), [churn-playbook](references/churn-playbook.md), [hypothesis-framework](references/hypothesis-framework.md), [initiative-planning](references/initiative-planning.md), [initiative-types](references/initiative-types.md).

Specialist roles: [critic-agent](agents/critic-agent.md), [cut-line-agent](agents/cut-line-agent.md), [ice-scoring-agent](agents/ice-scoring-agent.md), [initiative-generator-agent](agents/initiative-generator-agent.md), [ranking-agent](agents/ranking-agent.md), [research-agent](agents/research-agent.md), [unconventional-agent](agents/unconventional-agent.md).

Worked examples: [prioritize-walkthrough](references/examples/prioritize-walkthrough.md).

Output formats and fallbacks: [sequential](fallbacks/sequential.md), [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

## Establish the decision

Name the desired outcome, diagnosed cause, time horizon, available capacity, hard constraints, current
commitments, and decision owner. Generate a broad option set, including unconventional bets, stopping
existing work, removing friction, and doing nothing.

Tie every opportunity to a causal mechanism and observable outcome. Separate evidence from estimate.
Use a lightweight score such as impact, confidence, and effort only when its inputs are visible and
comparable; never let arithmetic override a prerequisite, veto, strategic obligation, or capacity fact.

Before delivery, load the recovered method instead of paraphrasing it:

- [research](agents/research-agent.md) to anchor the cause or ranking frame;
- [initiative generator](agents/initiative-generator-agent.md) and
  [unconventional](agents/unconventional-agent.md) for the option set;
- [ranking](agents/ranking-agent.md) before [ICE scoring](agents/ice-scoring-agent.md);
- [cut line](agents/cut-line-agent.md) and [critic](agents/critic-agent.md) to force proceed / park /
  stop;
- [force-rank method](references/force-rank-method.md),
  [hypothesis framework](references/hypothesis-framework.md),
  [idea ranking core](references/idea-ranking-core.md),
  [ICE rubric](references/ice-scoring-rubric.md),
  [initiative types](references/initiative-types.md),
  [initiative planning](references/initiative-planning.md),
  [format conventions](references/format-conventions.md), and
  [anti-patterns](references/anti-patterns.md);
- churn special case:
  [churn playbook](references/churn-playbook.md),
  [cancel-flow templates](references/churn-cancel-flow-templates.md),
  [health-score guide](references/churn-health-score-guide.md).

If the host cannot run those as separate agents, use [sequential fallback](fallbacks/sequential.md).

## Force the portfolio decision

Rank every option before selecting. Check dependencies, minimum useful commitment, opportunity cost,
team fit, reversibility, and downside. Draw a cut line at real capacity and classify each option as
proceed, park, or stop. Prefer ≤3 active proceeds when attention is the binding constraint.

For each selected bet, define the owner, next move, leading signal, guardrail, kill criterion, and
reversal evidence that would change its rank. Parked work needs a concrete revisit trigger, not a
backlog-shaped promise.

## Deliver

Return:

1. outcome, constraint, evidence boundary, and decision rule;
2. forced ranking with mechanism, evidence, estimates, and dependencies;
3. explicit cut line and proceed, park, or stop classification;
4. capacity allocation and sequencing;
5. owner, signal, kill criterion, reversal evidence, and revisit trigger for each live bet;
6. rejected options and the condition that could restore them.

Prefer `.forsvn/artifacts/mkt/prioritize-opportunities/` for durable ranking artifacts. Keep spending,
staffing, publishing, and external system changes behind explicit human approval.
