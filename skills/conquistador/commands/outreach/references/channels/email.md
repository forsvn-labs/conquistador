# Email

Write cold email as plain text from one person: no images, no HTML layout, no links, no
attachments, and no tracking pixel. Craft rules are in [the craft reference](../frameworks/cold-email-frameworks.md).
List preparation, sending setup, and diagnosis are in [email operations](email-operations.md).

## Subject, preview, and footer

- In plain text the inbox preview is the first body line. Make that line carry the fact; a greeting
  alone wastes it.
- Keep the subject true to the body. Never type "Re:" or "Fwd:" on a new message.
- Sign with a first name: no logo, title, phone, or links. Under it put the company, a postal
  address, and a plain opt-out line, such as: Reply "unsubscribe" and I won't email you again.

## Inbox and list basics

Copy cannot fix a bad list or a burned domain. Check these before the first send.

- Send cold email from secondary domains that clearly belong to the brand, never the main company
  domain. Authenticate each with SPF, DKIM, and DMARC, and confirm with a test send.
- Warm new inboxes before campaign volume, keep warm-up on, and spread volume across inboxes.
- Verify every address twice. Put catch-all addresses in their own campaign.
- Suppress unsubscribes, bounces, and complaints across every inbox and channel.

### Starting points (Dec 2026)

Verify current provider rules before use, and replace these with the sender's own data.

| Item | Starting point |
|---|---|
| Warm-up for a new inbox | 2–4 weeks before campaign volume |
| Cold emails per inbox per day | About 15 per Google inbox, 45 per domain |
| Bounce rate | Under 2%; pause the inbox above it |
| Spam complaint rate | Under 0.1%; the largest mailbox providers treat 0.3% as a hard limit |
| Unsubscribe | Honor at once; bulk senders also need one-click unsubscribe headers |

## Operator checks before any send

The operator verifies sender identity, address source, regional rules, suppression, unsubscribe
handling, domain setup, and the approved batch and cadence. A draft cannot verify deliverability,
and drafting changes no domain, inbox, list, or sending tool.
