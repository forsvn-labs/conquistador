---
name: copy
description: "Write paste-ready copy for landing pages, sales pages, headlines, calls to action, emails, and launch announcements, in the customer's brand."
argument-hint: "[page, email, or headline]"
user-invocable: true
metadata:
  version: 1.0.0
  kind: requirements
  replaces: "copy, write-copy"
  funnel: conversion
---

# Write product-marketing copy

Deliver finished copy the user can paste. Write it in your own judgment, in the customer's
brand, from the user's facts.

## Purpose

- Copy moves conversion: a visit to a sign-up, trial, reply, or purchase. Results come 40%
  from the audience, 40% from the offer, and 20% from the copy, so copy never hides a weak
  audience or offer. Say so in one line when you see it.
- Scope: page and product copy, sales pages and letters, headlines, calls to action, message
  variants, launch announcements, and single lifecycle emails. Route multi-touch outreach to
  `outreach`, social posts to `social`, long-form articles to `article`, and ad sets to `ads`.

## Inputs

Ask at most one bundled question, and only when a missing fact would change the copy.
Otherwise label the assumption and continue.

Find yourself first: `PRODUCT.md`, `GROWTH.md`, the current page, the brand voice, the offer
terms, the proof, the reader's awareness stage, and the traffic source.

## Evidence

- Every claim, number, name, and quote traces to the user's facts. Keep a sourced number exact.
- Fair inferences that follow directly from the facts are allowed.
- Never invent claims, quotes, metrics, customers, or consent.

## Deliverable

- The copy, ready to paste, in the requested format and length. Nothing else in the copy: no
  hedges, no source notes, no disclaimers, no process.
- A sales page or sales letter (or its opening) uses the blind-tested long-form method:
  the [sales argument](references/sales-argument.md), the
  [headline patterns](references/headline-formulas.md), and the
  [annotated examples](references/examples/direct-response-examples.md). After it, add a short
  operator note under its own heading: each number with its source and period, permissions to
  confirm, facts left out on purpose, and one next action. Skip the note when the user asks for
  the copy only.
- Small edits stay small: return the edit and one sentence on the change.

## Acceptance checks

Run these before handoff. Do not print them.

- Facts check: remove every claim the facts do not support; add nothing in its place.
- The headline starts from the reader's want, pain, or identity, not from the product.
- Competitor swap: a direct competitor could not use the headline unchanged.
- The first screen read alone says who it is for, what changes, and what to do next.
- One primary call to action, and it says what happens after the click.
- Names, numbers, links, and call-to-action strength did not regress from the facts or the
  current version.
- Sales page or letter: [copy review](references/copy-review.md) passes.

## Approvals

Never send, publish, or upload copy, or change a live page, without the user's explicit
approval for that exact action. Approval governs actions; it adds nothing to the copy.

## Recommended tools

Optional. Any tool that meets the requirement is fine.

- Read the current page: Firecrawl, the host's web fetch, or a browser tool.
- Rule check of the draft: `conquistador check` or the `conquistador_check` MCP tool.
- Customer words: reviews, support tickets, or call notes the user shares.
