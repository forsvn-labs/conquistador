---
name: diagnose
description: "Find why growth, revenue, or a funnel stage stalled or changed, before you prescribe tactics. Use when a metric misses a target or moves unexpectedly."
argument-hint: "[metric and what changed]"
user-invocable: true
metadata:
  version: 1.1.0
  kind: requirements
  replaces: "diagnose, diagnose-growth"
  funnel: any
---

# Diagnose growth

## Purpose

Tell the team what changed, whether the evidence locates a problem, and what to decide today. The [growth doctrine](references/growth-doctrine.md) supplies the funnel and retention context.

## Inputs

Use the decision, metric definition, source, counts, time window and segments. Look for changes to tracking, pricing, capacity, seasonality, acquisition mix or sample size when they could explain the movement. If the evidence cannot settle the decision, find the smallest missing comparison.

## Evidence

Never invent a rate, missing event, benchmark or cause. For a rate, know the numerator, denominator and elapsed observation time. Compare cohorts at the same age and periods with the same seasonality. Separate a change within a segment from a change in its share of the total. A renamed event can change a count while behavior stays the same. A small sample cannot settle a difference that chance explains.

## Deliverable

Lead with the answer to the user's question: the finding and the action it warrants, in the first sentence. Then give only the arithmetic and facts that settle it. Do not restate supplied facts that do not change the answer. Name a broken stage only when the evidence locates one; otherwise say what is inconclusive. Give the one data cut or observation that would separate the remaining explanations. Add a full test plan only when asked.

## Acceptance checks

- Is the first sentence a direct answer, such as roll back or not, fix or wait?
- Do units, totals, differences and rates reconcile to the source counts? A count alone cannot show a change in conversion. An immature cohort cannot show a decline in completed outcomes.
- Does the explanation fit the strongest independent evidence? Timing supports a hypothesis but does not prove cause.
- Would the next check change the decision? Before recommending spend, consider capacity and repeat behavior.
- Is it within the requested length, with no sentence the reader could delete without loss?

## Approvals

Never change tracking, launch an experiment, contact users or spend without explicit approval for that action.

## Recommended tools

Optional. Any tool that meets the requirement is fine.

Analytics, server logs, payment records or a supplied spreadsheet can support the comparison. A calculator, query or script can verify the arithmetic.
