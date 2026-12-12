---
id: AIT-2043
title: Postmark
slug: postmark
description: "Postmark sends transactional email by API and SMTP with separate streams for receipts and broadcasts. Free 100 a month, paid from 15 dollars."
category: ai-marketing-tools
subcategory: Transactional Email Services
topics: [postmark, ai tools]
entities: [postmark]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Postmark free?"
    a: "Yes, for testing. The free developer plan includes 100 emails a month with no expiry and no overages in December 2026 readings, so sending stops or waits once that small allowance is used."
  - q: "How much does Postmark cost?"
    a: "Basic starts at 15 dollars a month for 10,000 emails in December 2026 readings. Pro starts at 16.50 dollars and Platform at 18 dollars for the same volume."
  - q: "Is there a plan between 100 and 10,000 emails?"
    a: "No. December 2026 readings show no tier between the free 100 emails a month and the first paid level at 10,000 emails a month."
  - q: "Does Postmark offer annual billing?"
    a: "No annual option appears in November and December 2026 readings. Plans are monthly, unused emails do not roll over, and payment is by card with no PayPal or purchase order option in readings."
  - q: "What are message streams?"
    a: "Message streams keep transactional email such as receipts and password resets apart from broadcast email such as newsletters, so each type can be tracked and managed on its own."
  - q: "Can I send through SMTP as well as an API?"
    a: "Yes. Postmark supports sending by API and by SMTP, so an app that already speaks SMTP can often connect with less code change."
  - q: "Does Postmark help with DKIM, SPF and DMARC?"
    a: "Yes. Readings describe help with DKIM, SPF and DMARC setup for your sending domain. Extra DMARC services can cost more as an add on."
  - q: "Does Postmark receive inbound email?"
    a: "Inbound email appears on Pro and Platform in November and December 2026 readings, rather than on every plan, so check your plan before you design around it."
  - q: "How long is email content kept?"
    a: "Paid plans keep full message content for 45 days in readings. Longer retention can cost extra, so export anything you must keep for longer."
  - q: "Postmark or Resend?"
    a: "Both send transactional email for developers. Postmark suits teams that want separate streams and a long focus on delivery, while Resend suits teams that prefer its developer tools. Compare current prices on each official site, because Postmark can cost more than some rivals at volume."
vendor: Postmark
officialUrl: https://postmarkapp.com
pricing:
  free: true
  from: 15
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [resend, loops, customer-io]
kind: tool
---

## Summary

Postmark is a transactional email service that sends receipts, password resets, alerts and similar app email through an API or SMTP. Message streams keep transactional mail apart from broadcast mail. The free developer plan allows 100 emails a month, and paid plans start at 15 dollars a month for 10,000 emails in December 2026 readings.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Transactional email by API and SMTP |
| Vendor | Postmark |
| Free plan | Yes, 100 emails a month for developers |
| Paid plans from | 15 dollars a month for 10,000 emails |
| Best known for | Separate transactional and broadcast streams |
| Platforms | Web |
| Official site | https://postmarkapp.com |
| Facts checked on | 13 December 2026 |

## What is Postmark?

Postmark is an email sending service built for messages your product sends to one person at a time. A receipt after a payment, a link to reset a password, a notice that an export is ready and an alert about a failed job are all transactional email. Your app triggers each message through the Postmark API, or through SMTP if your software already sends mail that way. Postmark then delivers the message and reports what happened to it.

The clearest idea in the product is the message stream. Readings describe separate streams for transactional email and broadcast email, so a newsletter does not share the same lane as password resets. That separation matters because the two kinds of mail behave differently. People expect a receipt at once and may ignore a newsletter, and complaints about bulk mail should not put urgent account mail at risk. Keeping the streams apart also makes reports easier to read, because a spike in bounces points to the right kind of sending.

Around that core sit the tools a sending team needs. Templates let you keep the wording and layout of a message in one place and fill in names, amounts and links from your app. Webhooks can tell your system when a message bounces, is opened or is marked as spam, so your own records stay current. Suppression handling stops mail going again to addresses that have bounced or complained, which protects your sender reputation. Readings also describe help with DKIM, SPF and DMARC, the domain records that prove your mail is really from you and help inbox providers trust it.

Some features depend on the plan. Inbound email, where Postmark receives mail for you and passes it to your app, appears on Pro and Platform in November and December 2026 readings. Paid plans keep full message content for 45 days in readings, which helps when a customer says a receipt never arrived and you need to see exactly what was sent. A dedicated IP address, longer retention and extra DMARC help can cost more as add ons, so the headline price is not always the whole bill.

The honest limits matter as much as the features. Postmark is not a marketing automation platform and it is not a CRM. It will not plan a nurture journey, score leads or manage a sales pipeline for you. Broadcast streams let you send bulk mail through the same account, but the product centre is reliable app email. The free plan is tiny and meant for testing, and the first paid step jumps straight to 10,000 emails a month. At larger volumes the price can be higher than some rivals, so compare the total cost at your real volume before you commit.

## Features

1. **API and SMTP sending.** Send from your app through the API, or connect software that already uses SMTP.
2. **Message streams.** Transactional mail and broadcast mail run in separate streams with separate tracking.
3. **Templates.** Keep message wording and layout in one place and fill in personal details from your app.
4. **Webhooks.** Get told when mail bounces, opens or draws a spam complaint, so your records stay current.
5. **Suppression handling.** Addresses that bounce or complain are held back from future sends to protect reputation.
6. **Domain authentication help.** Guidance for DKIM, SPF and DMARC records so inbox providers can verify your mail.

## Use cases

1. **Receipts and invoices.** Send a clear payment receipt the moment a customer pays.
2. **Password resets.** Deliver reset links fast, in a stream apart from bulk mail.
3. **Account alerts.** Warn users about new sign ins, changed settings or failed payments.
4. **Order updates.** Confirm orders and share delivery news from a shop or booking system.
5. **Product notices.** Tell a user an export, report or file they asked for is ready.
6. **Team invitations.** Send invites and reminders from a software product.
7. **Broadcast updates.** Send a newsletter through its own stream, apart from account mail.
8. **Inbound processing.** On Pro and Platform readings, receive mail and pass it into your app for support or parsing.

## Best for

1. **Software teams.** Developers who need app email to arrive and want clear delivery reports.
2. **Products with urgent mail.** Services where password resets and receipts must not compete with newsletters.
3. **Small teams without mail staff.** Suppression, webhooks and domain help cover common sending chores.
4. **Senders who value separation.** Teams that want transactional and broadcast mail tracked apart from day one.

## How to use Postmark

1. **Create an account.** Start on the free developer plan and confirm your sending domain.
2. **Set up domain records.** Add the DKIM and SPF records Postmark gives you, and set a DMARC record for your domain.
3. **Create your streams.** Keep one stream for transactional mail and a separate stream for any broadcast mail.
4. **Connect your app.** Send a test message through the API, or point your SMTP settings at Postmark.
5. **Watch the reports.** Check bounces, complaints and suppressions, and fix bad addresses in your own system.

## How to get the best results

1. **Keep streams clean.** Never send newsletters through the transactional stream, even for a quick announcement.
2. **Test on the free plan first.** One hundred emails a month is enough to prove templates and domain setup before you pay.
3. **Respect suppressions.** Do not keep retrying addresses that bounced or complained, in Postmark or anywhere else.
4. **Use webhooks.** Feed bounce and complaint events back into your app so users can correct their address.
5. **Plan for the price jump.** There is no tier between 100 and 10,000 emails, so budget for the first paid level before launch.

## Prompts to try

These prompts work in any AI assistant beside Postmark. Replace the bracketed parts with your own details, and check the output before you use it.

1. "Write a short receipt email for [product] with the amount, date and a support link, friendly and plain."
2. "Draft a password reset email under 80 words that explains the link expires in [time]."
3. "Rewrite this alert email so a new user understands the problem and the next step: [paste text]."
4. "Suggest five subject lines for a monthly product update about [topic], each under 50 characters."

## Pros and cons

**Pros:** a clear focus on transactional email, separate streams for transactional and broadcast mail, both API and SMTP sending, templates, webhooks and suppression handling, and help with DKIM, SPF and DMARC. The free developer plan has no expiry, so you can test at your own pace. Paid plans keep full message content for 45 days in readings, which makes support questions easier to answer.

**Cons:** the free plan is only 100 emails a month and there is no tier between that and 10,000 emails, so a small live product pays the full first step. Billing is monthly only in readings, unused emails do not roll over, and payment is by card with no PayPal or purchase order option in readings. Inbound email sits on Pro and Platform readings, and a dedicated IP, longer retention and extra DMARC help cost extra. It is not marketing automation or a CRM, and at volume the price can be higher than some rivals, so compare before you settle.

## Pricing

Prices below are December 2026 readings of official pricing, with November 2026 readings used for plan details. Confirm the current figure on the official site before you pay, because plans and limits change.

- **Free developer plan, 0 dollars.** One hundred emails a month, with no expiry and no overages in readings. It is a testing allowance, not a plan for a live product with real users.
- **Basic, from 15 dollars a month.** Ten thousand emails for 15 dollars, 50,000 for 55 dollars and 125,000 for 115 dollars a month in readings. Overages run at about 1.80 dollars down to 1.70 dollars per 1,000 emails, depending on volume.
- **Pro, from 16.50 dollars a month.** Ten thousand emails for 16.50 dollars, 50,000 for 60.50 dollars and 125,000 for 126.50 dollars a month in readings. Overages run at about 1.30 dollars down to 1.20 dollars per 1,000 emails. Inbound email appears at this level in readings.
- **Platform, from 18 dollars a month.** Ten thousand emails for 18 dollars, 50,000 for 66 dollars and 125,000 for 138 dollars a month in readings. Overages run at about 1.20 dollars down to 1.15 dollars per 1,000 emails, the lowest overage range of the three paid plans.

Readings show monthly billing only, with no annual option, and unused emails do not roll over to the next month. Payment is by card, with no PayPal or purchase order option in readings. A dedicated IP address, longer content retention and extra DMARC services are add ons that cost more. Because there is no tier between 100 and 10,000 emails, a product sending 500 emails a month pays the same starting price as one sending 10,000. Work out your real monthly volume, add any add ons you need, and compare the total with rival services before you choose.

### Monthly price at a glance

| Plan | 10,000 emails | 50,000 emails | 125,000 emails |
|---|---|---|---|
| Free developer | 100 emails only, 0 dollars | Not available | Not available |
| Basic | 15 dollars | 55 dollars | 115 dollars |
| Pro | 16.50 dollars | 60.50 dollars | 126.50 dollars |
| Platform | 18 dollars | 66 dollars | 138 dollars |

## Responsible use

Send only mail people expect from your product, and make broadcast mail easy to leave. Keep API keys secret, give account access only to people who need it, and check template wording before it reaches customers. Receipts and reset links can carry private details, so keep personal data in email to the minimum needed.

Never paste passwords or payment details into AI features. Review automated output before it reaches another person, and treat suppression lists as a safety record rather than a list to work around.

## Postmark vs alternatives

**Resend.** Resend also sends transactional email for developers through an API. It suits teams that prefer its developer tools and pricing shape, while Postmark suits teams that want separate transactional and broadcast streams and a long focus on delivery. Compare current prices on each official site.

**Loops.** Loops leans toward marketing email for software products, with campaigns and audience tools. It suits teams whose main need is product marketing mail, while Postmark suits teams whose main need is dependable receipts, resets and alerts. Check each official site for current plans.

**Customer.io.** Customer.io is a customer engagement platform with journeys and automation across channels. It suits teams that want behaviour based campaigns, while Postmark suits teams that want a focused sending service without automation or CRM features. Compare the total cost on each official site.

### Compare at a glance

| Feature | Postmark | Resend | Loops | Customer.io |
|---|---|---|---|---|
| Free plan | Yes, 100 emails a month | Check official site | Check official site | Check official site |
| Paid plans from | 15 dollars a month | Check official site | Check official site | Check official site |
| Main focus | Transactional email | Check official site | Check official site | Check official site |
| Marketing automation | No | Check official site | Check official site | Check official site |

Rival prices change often, so check the official site for each alternative before you decide.

## Watch: Postmark in action

The official site has product tours and help guides for Postmark. Start there rather than with a random video, because plan names and limits in older videos are often out of date. Official site: https://postmarkapp.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, streams and the main alternatives.

## Source

Facts and prices checked 13 December 2026 against official pricing and November and December 2026 readings. Check again before you pay: https://postmarkapp.com
