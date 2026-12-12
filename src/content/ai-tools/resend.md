---
id: AIT-0894
title: Resend
slug: resend
description: "Resend is a developer email API for transactional and marketing email, with AI writing help. Free for 3,000 emails a month, Pro from $20."
category: ai-marketing-tools
subcategory: Email Marketing
topics: [email api, transactional email, broadcasts]
entities: [resend]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Resend free?"
    a: "Yes. Free covers 3,000 emails a month capped at 100 a day, with 3 domains, and it does not expire."
  - q: "How much is Resend Pro?"
    a: "Pro is $20 a month for 50,000 emails or $35 for 100,000, with overage at $0.90 per 1,000."
  - q: "How is marketing email priced?"
    a: "By contacts stored. Free includes 1,000 contacts and marketing Pro is $40 a month for 5,000."
  - q: "What AI features does Resend have?"
    a: "AI writing help in the dashboard runs on credits, five a month free, 100 on Pro and 500 on Scale. Sending never pauses when credits run out."
  - q: "Can AI agents send with Resend?"
    a: "Yes. A CLI and MCP server let agents send and manage email under your API keys."
  - q: "Does Resend support SMTP?"
    a: "Yes. You can send through the REST API, SDKs or SMTP relay."
  - q: "What is React Email?"
    a: "A way to build email templates as React components, with preview, instead of hand writing table HTML."
  - q: "How long is data kept?"
    a: "30 days on every plan, so export records you need before they age out."
  - q: "Can Resend receive email?"
    a: "Yes. Inbound email and webhooks are included, with extra inboxes available on paid plans."
  - q: "How is Resend different from Mailchimp?"
    a: "Mailchimp is a broad marketing suite. Resend is developer first email infrastructure with broadcasts included."
vendor: Resend
officialUrl: https://resend.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [loops, mailchimp, emailoctopus]
kind: tool
---

## Summary

Resend is an email platform built for developers. Send password resets, receipts and invites through a clean API or SMTP, and run marketing broadcasts to your contacts from the same account. The free plan covers 3,000 emails a month and does not expire.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Resend is an email platform built for developers |
| Vendor | Resend |
| Free plan | Yes, 3,000 emails a month capped at 100 a day, 3 domains |
| Paid plans | Pro $20 a month for 50,000 emails, Scale from $90 |
| Platforms | web, api |
| Official site | https://resend.com |
| Facts checked on | 12 December 2026 |

## What is Resend?

Resend treats email as a developer product first. A REST API, official SDKs, SMTP relay, webhooks and inbound email cover the sending your product needs, while React Email lets you build templates as components instead of wrestling table based HTML. Test addresses simulate delivered, bounced and complained events so you can build safely before real sends.

Marketing email is a second meter. Broadcasts are priced by contacts stored, not by sends, with 1,000 contacts free and Pro marketing from $40 a month for 5,000 contacts. Automations, audiences and AI writing help in the dashboard sit on top. AI credits are small on free, five a month, rising to 100 on Pro and 500 on Scale, and running out pauses AI features, never sending.

A CLI and MCP server let AI agents send and manage email directly, which makes Resend popular in agent workflows. Idempotent sends protect against duplicate emails when a request retries. The main limits to plan around are the free daily cap of 100 emails and 30 day data retention on every plan.

Deliverability is the quiet work behind every send. Resend handles domain authentication records, bounce and complaint processing, and sending infrastructure so your messages reach inboxes instead of spam folders. Your part still matters: a verified domain, honest subject lines, a real reply address and a list that asked to hear from you. Teams moving from older email tools usually notice the dashboard first, with clear event timelines for each message and search that answers support questions quickly. When a customer says an email never arrived, you can check delivery, bounce or deferral in seconds and reply with facts. That visibility, plus predictable volume pricing, is why small products often stay on Resend as they grow.

## Features

1. **Transactional API.** Send receipts, resets and invites by REST API or SMTP, with SDKs for major languages.
2. **React Email templates.** Build email layouts as React components with preview and consistent styling.
3. **Broadcasts and audiences.** Marketing sends priced by contacts, with segments and automation runs included.
4. **Inbound email and webhooks.** Receive mail, track opens and clicks, and react to bounces through signed webhooks.
5. **AI writing help.** Dashboard AI features run on monthly credits, five free and more on paid plans.
6. **Agent ready access.** CLI and MCP server let AI agents send email and manage domains under your keys.

## Use cases

1. **Password resets.** Reliable, fast delivery for the email users wait on most.
2. **Receipts and invoices.** Branded transactional mail generated from your app data.
3. **Product launch broadcast.** Announce a release to your contact list from the same platform.
4. **Onboarding sequence.** Automation runs welcome new users over their first week.
5. **Agent notifications.** An AI agent emails a summary when a long task finishes.
6. **Inbound support routing.** Replies land as webhooks your system can triage.
7. **Testing email flows.** Simulated addresses prove bounce and complaint handling in staging.
8. **Startup sending.** Free volume covers early signups until growth justifies Pro.

## Best for

1. **Developers.** Clean API, SDKs, React Email and test tooling fit modern stacks.
2. **Startups.** Free sending that does not expire, then simple volume pricing.
3. **AI agent builders.** MCP and CLI access make email a tool agents can call.
4. **Small marketing teams.** Broadcasts beside transactional mail, priced by contacts.

## How to use Resend

1. **Create a free account.** The free plan does not expire and needs no trial clock.
2. **Verify your domain.** Add the DNS records Resend gives you so mail authenticates properly.
3. **Create an API key.** Use a sending access key with the narrowest scope that works, stored in secrets, never in code.
4. **Send a test.** Use test addresses first, then a real send to yourself and check the dashboard events.
5. **Add broadcasts when ready.** Import contacts with consent, segment them, and schedule your first campaign.

## How to get the best results

1. **Respect the daily cap.** Free allows 100 emails a day. A launch spike will hit it, so upgrade before announcement day.
2. **Separate transactional and marketing.** Different subdomains protect password resets from campaign reputation problems.
3. **Handle webhooks.** Process bounces and complaints automatically. Sending to dead addresses hurts deliverability fast.
4. **Write plain subject lines.** AI can draft, but clear beats clever for opens and trust.
5. **Watch retention.** Data is kept 30 days. Export what you need for records before it ages out.

## Prompts to try

These four prompts are ready to paste or adapt. Replace the bracketed parts with your own details.

1. **Draft a reset email.** "Write a short password reset email. Calm tone, one button, expiry warning, no marketing."
2. **Launch broadcast.** "Draft a launch email for [product] to waitlist users. Three short paragraphs and one clear call to action."
3. **Win back series.** "Outline three win back emails for users inactive 60 days, each with a different angle."
4. **Agent summary.** "Email me a summary when the report is ready, with the three key numbers first."

## Pros and cons

**Pros:** a free plan that does not expire, clean developer experience, React Email, inbound and webhooks included, and agent access through MCP and CLI.

**Cons:** the free daily cap is tight, data retention is only 30 days, marketing contacts are a second bill, and AI credits on free are only five a month.

## Pricing

Resend prices in US dollars, monthly billing only. Figures below were read from the official pricing page in December 2026.

**Free, $0.** 3,000 transactional emails a month capped at 100 a day, 3 domains, 1 webhook, 10,000 automation runs, 5 AI credits a month and 30 day retention. Marketing includes 1,000 contacts.

**Pro, $20 a month for 50,000 emails or $35 for 100,000.** No daily cap, 10 domains, 5 webhooks, 100 AI credits, overage $0.90 per 1,000 emails. Marketing Pro is $40 a month for 5,000 contacts.

**Scale, from $90 a month for 100,000 emails.** Up to 1,000 domains, 10 webhooks, 500 AI credits and dedicated IP options, with volume tiers to 2.5 million emails.

Transactional and marketing are separate meters. Budget both before you commit.

## Responsible use

Email only people who agreed to hear from you, honour unsubscribes at once, and never buy lists. Protect API keys like passwords, especially when agents can send. AI drafted copy still needs a human read for accuracy, tone and legal claims. Keep personal data in emails to the minimum the message needs.

## Resend vs alternatives

**Loops** Loops is built for software marketing email, with campaigns, workflows and transactional mail in a friendly dashboard. Resend is more developer first, with a stronger API and React Email story. Marketers may prefer Loops, builders may prefer Resend.

**Mailchimp** Mailchimp is a broad marketing suite for non technical teams, with landing pages and automations. Resend is leaner and code led, better when email is part of your product rather than a separate campaign tool.

**EmailOctopus** EmailOctopus focuses on affordable campaigns for creators, priced by subscribers. Resend covers transactional sending and broadcasts together, which suits products that need both.

### Compare at a glance

| Feature | Resend | loops | mailchimp | emailoctopus |
|---|---|---|---|---|
| Free plan | Yes, 3,000 emails a month | Yes | Yes | Yes |
| Paid plans from | $20 a month | Check official site | Check official site | Check official site |
| Transactional API | Yes, core product | Yes | Limited | No |
| Marketing broadcasts | Yes, by contacts | Yes | Yes | Yes |
| Best for | Developers and agents | Software marketing | General marketing | Creator campaigns |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Resend in action

No verified video is listed here, because video lengths could not be confirmed. Start with the official site and its documentation or product tour: https://resend.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main features, limits and alternatives.

## Source

Facts and prices checked 12 December 2026 against the Resend official pricing page as read in December 2026. Re-check before you pay: https://resend.com
