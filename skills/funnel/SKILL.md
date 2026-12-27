---
name: funnel
description: "Model a growth funnel backward from a target: stages, rates, capacity, and unit economics. Use to test whether a target, plan, or spend is feasible."
argument-hint: "[target and time window]"
user-invocable: true
metadata:
  version: 1.0.0
  kind: requirements
  replaces: "funnel, model-growth-funnel"
  funnel: any
---

# Model a growth funnel

## Purpose

Tell the team whether a target is feasible, what binds it, and which assumption to verify first. This is a decision model, not a forecast. The [growth doctrine](references/growth-doctrine.md) supplies the funnel stages.

## Inputs

Use the target, time window, currency, the outcome it means (bookings, recurring revenue, activation, customers) and the observed rates with their sources. Include capacity: traffic, sales and onboarding throughput, and support. Include price, margin, acquisition cost and retention when the decision depends on them.

## Evidence

Never invent a rate, benchmark or cost. Mark each input as observed, vendor or third-party estimate, or assumption. Keep one unit per transition: do not compute a rate from companies to users or users to seats. If a needed count is missing, say which one and stop that rate there. Never raise an unobserved rate to make the target work. Take dates and the time left in a period only from the user. Do not use today's date from your own clock; when the time left changes the answer, mark it as open.

## Deliverable

Lead with the verdict: feasible, feasible with a named change, or not feasible, with the gap in the target's own unit. Work backward from the target through the fewest stages that decide it, and show each formula with rounded totals. Name the binding constraint: traffic, a conversion rate, sales or onboarding capacity, or unit economics. When the user asks for scenarios, vary only the assumptions that change the decision. Give the assumption with the highest decision sensitivity and the smallest evidence that would replace it. Include payback or margin only when the inputs exist.

## Acceptance checks

- Does every number trace to a supplied fact or a formula on supplied facts?
- Do the units match in each transition, and does the arithmetic reconcile?
- Is capacity checked against the required volume, not only the rates?
- Does every date and every amount of time left come from the user?
- When economics are negative or capacity cannot support the target, does the answer say so plainly instead of offering a rescue rate?
- When the user states a length, is the deliverable at or below it in the user's unit (words or characters)? Count; do not estimate. If it is over, cut what changes no decision and count again.
- Is it in the requested format?

## Approvals

Analysis only. Never spend, change a target in a live system or contact anyone without explicit approval for that action.

## Recommended tools

Optional. Any tool that meets the requirement is fine.

A spreadsheet, calculator or script can verify the arithmetic. Analytics, CRM or billing exports can supply observed rates. A word counter, such as `conquistador_check` with `maxWords`, counts the deliverable before handoff.
