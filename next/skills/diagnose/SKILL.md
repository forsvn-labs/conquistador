---
name: diagnose
description: "Find why growth, revenue, or a funnel stage stalled or changed, before you prescribe tactics. Use when a metric misses a target or moves unexpectedly."
argument-hint: "[metric and what changed]"
user-invocable: true
metadata:
  version: 1.0.0
  kind: requirements
  replaces: "diagnose, diagnose-growth"
  funnel: any
---

# Diagnose growth

## Purpose

Explain what changed, whether the evidence locates a problem, and what decision the team can make today. The [growth doctrine](references/growth-doctrine.md) supplies the funnel and retention context.

## Inputs

Use the decision, metric definition, source, counts, time window and relevant segments. Look for changes to tracking, pricing, capacity or acquisition when they could explain the movement. If the available evidence cannot settle the decision, identify the smallest missing comparison.

## Evidence

Never invent a rate, missing event, benchmark or cause. For rates, identify the numerator, denominator and elapsed observation time. Compare cohorts at the same age. Distinguish changes within a segment from changes in its share of the total. Check that arithmetic reconciles to the source counts. A change in an event name can alter the count even if behavior stays steady.

## Deliverable

Answer the user's question in the requested length. State the finding, the evidence that supports it and the action it warrants. Name a broken stage only when the evidence locates one. Otherwise say what is inconclusive. Give the smallest data cut or observation that would distinguish the plausible explanations. Add a full test plan only when requested.

## Acceptance checks

- Do the units, totals, differences and rates agree? A count alone cannot establish a change in conversion. An immature cohort cannot establish a decline in completed outcomes.
- Does the explanation fit the strongest independent evidence? Timing can support a hypothesis, but cannot establish causation.
- Would the next check change the decision? For an acquisition decision, consider capacity and repeat behavior before recommending spend.

## Approvals

Never change tracking, launch an experiment, contact users or spend without explicit approval for that action.

## Recommended tools

Optional. Any tool that meets the requirement is fine.

Analytics, server logs, payment records or a supplied spreadsheet can support the comparison. A calculator, query or script can verify the arithmetic.
