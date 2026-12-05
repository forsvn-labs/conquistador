# Email operations: list, sending setup, and diagnosis

Use with [email](email.md) when the request covers list preparation, sending setup, volume, or why
a campaign underperforms. A draft changes no domain, inbox, list, or sending tool; the operator
runs and approves every step here.

## List

- Enrich from more than one data source, verify every address twice, and clean company names and
  job titles before upload.
- Keep catch-all addresses, but send them in a separate campaign so they cannot hurt the main
  inboxes.
- Score the list: best fits send first; accounts behind strict email security gateways send last.
- Remove role addresses such as info@ by default. For local businesses, test them in a separate
  campaign; they sometimes reply better than personal addresses.
- With fewer than about 1,000 accounts in the market, skip volume recycling and put the work into
  relevance and more touches per account.

## Sending setup

- Buy secondary domains that clearly belong to the brand and redirect them to the main site. Do
  not use domains built to look like another brand.
- Send through Google Workspace or Microsoft 365, not shared SMTP services.
- On a new Microsoft tenant, wait about a week before warm-up. Warm every new inbox for two to four
  weeks and never turn warm-up off.
- Run two sets of domains: one warms while the other sends, so a burned domain is swapped without a
  pause.
- Keep open tracking off and vary wording with spintax so identical templates do not match spam
  fingerprints.
- Stagger send start times in the recipient's time zone. Test weekends and holidays, mainly for
  small businesses, when fewer emails compete.

## Diagnose a weak campaign

Judge only after about 1,000 sends and 48 hours.

| Reading | Likely cause | Next step |
|---|---|---|
| Total replies under 1% and bounces over 3% | Burned domain or inbox | Send neutral copy from the same inbox. If it also fails, replace the sending setup |
| Neutral copy works, the campaign does not | Copy | Rewrite the email |
| Total replies healthy, positive replies under 10% of replies | Offer | Change the offer or the segment, not the wording |

Skip small wording tests: two replies against one proves nothing. Test the segment, the offer,
and the free hook first.

## Answer interest fast

Reply within minutes when you can. If the signature has a phone number, call first, then email
that you called. Answer the question in two sentences and offer two specific times within the
week. No bare calendar link.

These figures are starting points (Dec 2026): verify current provider rules and replace them with
the sender's own data. Microsoft inboxes take far less volume than Google ones; start near three
cold emails per inbox per day.
