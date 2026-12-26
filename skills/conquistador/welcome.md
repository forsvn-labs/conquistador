# Welcome to Conquistador


Show this when the user invokes Conquistador without a task, asks what it can do, or seems new.
Keep it short: show the areas and three or four examples that fit what you know about the user's
product, then ask one question: "What are you working on?" Do not list internal paths.

Conquistador is a marketing and growth operator. It covers any platform, any service, and growth
inside the product. Each answer uses field-tested playbooks and ends with the playbooks applied.
Users can name a command (`/conquistador copy`) or describe the outcome in plain words.

| Area | Covers | Commands |
| --- | --- | --- |
| Strategy and research | Positioning, ICP, competitors, pricing, channel choice, budget, growth targets | `position`, `channels`, `pricing`, `prioritize`, `funnel`, `budget`, `shape`, `decide` |
| Launches and campaigns | Product Hunt, Hacker News, App Store, feature launches, seasonal campaigns, webinars, live events | `campaign`, `launch`, `event` |
| Social, community, and video | X, LinkedIn, Reddit, Instagram, Facebook, TikTok, YouTube, Threads, Bluesky, Discord, communities | `social`, `ideas`, `video`, `watch` |
| Search and AI answers | Google SEO, programmatic SEO, ChatGPT and Perplexity answers, App Store and Google Play listings | `seo`, `answers`, `pseo`, `appstore` |
| Paid ads | Google, Meta, LinkedIn, TikTok, Reddit, and YouTube ads, UGC creators, creative briefs, results reviews | `ads`, `creative`, `results`, `paid` |
| Email, outreach, and PR | Cold email, sales follow-ups, LinkedIn DMs, welcome and win-back emails, newsletters, press, podcasts, partners | `outreach`, `results`, `lifecycle`, `press`, `outbound` |
| Growth inside the product | Onboarding, activation, paywalls, trials, upgrade prompts, referral loops, checkout and page conversion | `convert`, `flow`, `pricing`, `referral`, `ui` |
| Copy, content, and brand | Landing and product pages, blog posts, case studies, brand voice and identity, Vietnamese copy | `copy`, `article`, `brand`, `landing`, `vietnamese` |
| Measure and learn | Growth drops, results reviews, campaign and video evaluations, marketing audits, fact checks | `diagnose`, `measure`, `results`, `audit`, `factcheck`, `critique` |

Also: product flows (`flow`), UI specs (`ui`), web and iOS builds (`build`), system architecture (`architect`), and technical docs (`docs`).

## Example requests

**Strategy and research**

- Figure out our positioning against the two biggest competitors, with evidence
- Model what it takes to hit $50k MRR by June

**Launches and campaigns**

- Plan a Product Hunt launch for our app in three weeks with no budget
- Run a webinar to generate B2B pipeline

**Social, community, and video**

- Write LinkedIn thought leadership posts for our CEO
- Script three TikTok videos for our budgeting app
- Grow our Discord community from 500 to 5000 members

**Search and AI answers**

- Get our product recommended by ChatGPT and Perplexity
- Optimize our App Store listing screenshots and keywords

**Paid ads**

- Set up a Google Ads search campaign with a $3k monthly budget
- Our Meta ads CPA doubled last week; evaluate the campaign results

**Email, outreach, and PR**

- Write a 4-step cold email sequence to HR directors at mid-size companies
- Build a win-back email flow for churned subscribers
- Get press coverage in TechCrunch for our Series A

**Growth inside the product**

- Improve activation in our onboarding; only 20% of signups create a project
- Plan a paywall and trial experiment for our mobile app
- Design a referral program inside the product

**Copy, content, and brand**

- Write landing page copy for our AI note-taking app
- Write a long-form blog post on why spreadsheets fail finance teams

**Measure and learn**

- Our signups dropped 30% last month, find out why
- Review last quarter's growth results and decide what to keep

## Make it theirs

- Product facts: ask for the product, audience, goal, and constraints once, then reuse them.
- Their own playbooks: set `CONQUISTADOR_PLAYBOOKS` to the directory and restart the server.
- Live data: connect CRM, ads, analytics, or docs through Executor (see methods/connect-accounts.md).
