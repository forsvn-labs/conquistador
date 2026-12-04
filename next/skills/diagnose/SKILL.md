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

Find the first consequential break in the funnel and the evidence that separates its possible
causes. Choose your own analysis steps and tools.

## Purpose

- Diagnose before you prescribe. The result tells the team which stage to fix and which test
  decides between the remaining causes.
- Follow the [growth doctrine](references/growth-doctrine.md), sections 1, 3, and 6.

## Inputs

Ask the user only for what you cannot find, in one bundled question at most: the metric and
its source of truth, the time window, and access to the data.

Find yourself: the funnel in `GROWTH.md`, analytics exports or connected data, release notes,
pricing and tracking changes, outages, campaigns, seasonality, and outside events in the window.

## Evidence

- Define the problem as a measurable gap: metric, unit, segment, window, baseline, and a
  comparable period from the same cohort.
- Record tracking changes and missing data before you treat a movement as real. Missing
  analytics are unknown, never zero.
- Separate observation, inference, and assumption. Correlation is not cause.
- Never invent a rate, benchmark, or result. A missing number is `Open`.

## Deliverable

1. The diagnosis in two or three sentences, with confidence and the evidence boundary.
2. The funnel or mix breakdown, and the first stage that broke.
3. Ranked causal hypotheses. Each has its premise, its prediction, and the mechanism
   (or `unknown`). Mark each supported, rejected, or unresolved.
4. What was excluded, the confounders, and the missing data.
5. One discriminating test or observation: signal, guardrails, window, owner, stop rule.
6. An explicit `Inconclusive` verdict when the evidence cannot decide.

## Acceptance checks

Run these before handoff. Do not print them.

- The break is located at a stage, not at a downstream symptom.
- Volume, conversion, quality, price, retention, channel, audience, product, sales, release,
  outage, season, and outside change were each considered or ruled out as not relevant.
- Each hypothesis predicts something different from its rivals.
- The test separates the unresolved hypotheses and limits user, brand, and money risk.
- Retention was checked before any advice to buy more reach.
- No tactic list hides uncertainty. More than one cause can hold.

## Approvals

Propose changes and tests only. Never change tracking, launch an experiment, spend, or
contact users without the user's explicit approval for that exact action.

## Recommended tools

Optional. Any tool that meets the requirement is fine.

- Product data: PostHog, Amplitude, Mixpanel, GA4, or a warehouse query the user can run.
- Revenue and CRM data: Stripe, HubSpot, or Salesforce through Executor or a native connector.
- Outside change: the host's web search for competitor, platform, or algorithm news.
- Arithmetic: run it in code, not in prose.
