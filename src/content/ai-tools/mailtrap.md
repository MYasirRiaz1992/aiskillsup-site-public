---
id: AIT-1269
title: Mailtrap
slug: mailtrap
description: "Mailtrap tests email in a sandbox and sends live and marketing email. Free plans cover testing and sending, paid live sending starts at $15 a month."
category: ai-marketing-tools
subcategory: Email Testing and Sending
topics: [email testing, email sending, email marketing, transactional email, deliverability]
entities: [mailtrap, railsware]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Mailtrap free?"
    a: "Yes. Mailtrap has permanent free plans for its three products, and the official pricing page says the live sending free plan needs no credit card."
  - q: "What does the Mailtrap live sending free plan include?"
    a: "It includes up to 4,000 emails a month, at most 150 emails a day, 1 user, 1 sending domain and 3 days of email logs."
  - q: "What does the Mailtrap sandbox free plan include?"
    a: "It includes up to 50 test emails, 1 user, 1 sandbox and 10 emails kept per sandbox, with no sandbox email address."
  - q: "What does the Mailtrap marketing free plan include?"
    a: "It includes up to 500 contacts, 1,500 emails, 1 domain and 1 user, with no dedicated IP address."
  - q: "How much does Mailtrap cost?"
    a: "Paid live sending and paid marketing start at $15 a month on monthly billing, and paid sandbox testing starts at $17 a month. Annual billing lowers those starting prices."
  - q: "Are the three Mailtrap products sold together?"
    a: "No. Mailtrap says Email Live Sending, Email Marketing and Email Sandbox are sold separately, and each one has a free plan and paid options."
  - q: "Can Mailtrap send password reset and receipt emails?"
    a: "Yes. Email Live Sending sends transactional and bulk email through its API or SMTP service, so an app can send password resets, receipts and alerts."
  - q: "Does the sandbox send email to real customers?"
    a: "No. Email Sandbox captures messages from development and staging so your team can inspect and debug them without delivery to real customers."
  - q: "Does Mailtrap work with AI agents?"
    a: "Yes. Mailtrap offers an MCP server, a CLI and agent skills, so a connected AI agent can help test, send and manage email within the access you grant."
  - q: "What must I set up before sending live email?"
    a: "Verify your sending domain and publish the DNS records Mailtrap gives you for SPF, DKIM and DMARC, then send only to people who agreed to hear from you."
vendor: Railsware
officialUrl: https://mailtrap.io
pricing:
  free: true
  from: 15
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [mailjet, resend, brevo]
kind: tool
---

## Summary

Mailtrap tests email safely, sends live email from an app, and sends marketing campaigns. Its three products are Email Sandbox, Email Live Sending and Email Marketing. Each has a permanent free plan and is sold separately. Paid live sending starts at $15 a month. Free live sending allows up to 4,000 emails a month and 150 a day.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Email testing in a sandbox, live transactional and bulk sending, and marketing campaigns |
| Vendor | Railsware |
| Products | Email Sandbox, Email Live Sending and Email Marketing, sold separately |
| Free plan | Yes, a permanent free plan for each product |
| Free live sending | Up to 4,000 emails a month, 150 a day, 1 user, 1 domain, 3 days of logs |
| Free sandbox testing | Up to 50 test emails, 1 user, 1 sandbox, 10 emails kept per sandbox |
| Free marketing | Up to 500 contacts, 1,500 emails, 1 domain and 1 user |
| Paid plans from | $15 a month for live sending or marketing on monthly billing |
| Platforms | Web, with API and SMTP access for sending and testing |
| Official site | https://mailtrap.io |
| Facts checked on | 12 December 2026 |

## What is Mailtrap?

Mailtrap began as a safety net for developers. Railsware engineers built it in 2011 after a staging system sent test emails to real customers. The first tool was a fake SMTP server that caught outgoing mail before it reached a real inbox. That idea is now Email Sandbox, where your team inspects captured messages and fixes faults without troubling customers.

Mailtrap is now a wider platform. Email Live Sending delivers production mail through an API or SMTP, including password resets, receipts, alerts and bulk messages. Email Marketing sends campaigns and automations to contacts stored in Mailtrap. Inbound tools let an app receive mail and react through webhooks and the API.

These are three products, not one bundle. Mailtrap states plainly that they are sold separately, each with a free plan and paid options. Budget only for the products you will use, and confirm current limits before you commit.

## Features

1. **Email Sandbox.** Capture test mail from development and staging. Inspect content, HTML, headers, attachments and spam signals before customers see a message.
2. **Live sending by API or SMTP.** Send transactional and bulk email from your app, with separate streams and templates hosted in Mailtrap.
3. **Email Marketing.** Store contacts, build segments, design templates, schedule campaigns and set up automated flows.
4. **Deliverability tools.** Mailtrap lists SPF, DKIM and DMARC checks, bounce categories, suppression lists and spam complaint tracking across more than 20 mailbox providers on its plans.
5. **Analytics and webhooks.** See delivery, bounce, spam complaint, open and click statistics. Webhooks report events to your system.
6. **AI agent access.** An MCP server, CLI and agent skills let a connected AI agent help test, send and manage email within granted access.

## Use cases

1. **Testing a password reset flow.** A developer sends reset emails to the sandbox, checks the link, layout and wording, and fixes faults before release.
2. **Checking order receipts.** A shop tests receipt and shipping messages and confirms totals and addresses read clearly.
3. **Sending signup and alert mail.** A small app uses live sending for welcome messages, login alerts and account notices within the free daily and monthly limits.
4. **Separating bulk mail from app mail.** Product news uses the bulk stream, away from password resets and receipts.
5. **Running a small newsletter.** A creator stores up to 500 contacts on the free marketing plan and sends up to 1,500 emails while learning what readers open and click.
6. **Debugging a delivery complaint.** A support lead searches logs and checks bounce or spam complaint data.
7. **Receiving replies inside an app.** Inbound addresses plus webhooks route replies into a ticket workflow.
8. **Letting an AI agent test email.** An agent sends a sandbox test and reports spam and rendering problems.

## Best for

1. **Developers and QA teams.** The sandbox is the clearest strength. It catches mail safely and makes email faults visible before customers see them.
2. **Small products and startups.** The free live sending allowance is large enough to launch signup, reset and receipt mail and learn real volumes.
3. **Product teams that also send campaigns.** Live sending and marketing sit in one account, priced separately.
4. **Teams building with AI agents.** The MCP server, CLI and agent skills give an agent a controlled way to test and manage email tasks.

## How to use Mailtrap

1. **Create an account and pick the product.** Sandbox for testing, Live Sending for app mail, or Marketing for campaigns. Each has its own plan.
2. **Test in the sandbox first.** Point your development or staging app at the sandbox settings, trigger the emails your app sends, and inspect each captured message.
3. **Verify your sending domain.** For live sending or marketing, add your domain in Mailtrap and publish the DNS records it gives you. Wait for verification before you send to customers.
4. **Connect your app or build your campaign.** Use API or SMTP credentials for live sending, or import contacts for marketing. Keep API keys secret.
5. **Send a small live batch and read the results.** Check logs, bounces, spam complaints, opens and clicks before raising volume.

## How to get the best results

1. **Keep test mail and live mail apart.** Use sandbox credentials in development and staging, and live credentials only in production. One wrong setting can send test data to customers.
2. **Authenticate every domain.** Publish SPF, DKIM and DMARC records exactly as instructed, and recheck after DNS changes.
3. **Protect your sender reputation.** Send only to people who asked for mail, remove hard bounces, honour unsubscribes, and never buy lists.
4. **Watch the daily cap.** Free live sending allows 150 emails a day, and sending stops at the monthly limit. Upgrade before a busy launch day.
5. **Review logs while they last.** Free live sending keeps logs and message bodies for 3 days. Export records you must keep, or upgrade.

## Prompts to try

Mailtrap has verified AI agent features through its MCP server, CLI and agent skills. The first two prompts suit a connected agent with limited access. The last two are planning prompts for a separate chatbot. Confirm recipients yourself before any live send.

1. **Test before release.** "Send the new password reset email to my Mailtrap sandbox. Report the spam check result, any HTML that may fail in Outlook, and whether the reset link is present." Good for a safe prelaunch check.
2. **Check a delivery problem.** "Search my Mailtrap logs for messages to this domain in the last two days. Summarise bounces and spam complaints, and list the likely causes." Good for a fast first diagnosis.
3. **Plan a launch send.** "My free plan allows 150 live emails a day. Help me split a launch announcement to 900 willing subscribers across several days, with the most active readers first." Good for planning around the daily cap.
4. **Draft a welcome email.** "Write a short welcome email for a bookkeeping app for freelancers. One clear next step, plain words, under 120 words, with three subject line options." Good for a first draft you then edit and test in the sandbox.

## Pros and cons

**Pros:** a permanent free plan for each product, a generous free live sending allowance of 4,000 emails a month, a mature sandbox for safe testing, API and SMTP sending, marketing tools in the same account, deliverability checks and analytics, and official AI agent access through an MCP server and CLI.

**Cons:** the three products are sold separately, so costs can stack if you need all three. Free live sending caps you at 150 emails a day, 1 domain and 1 user, with only 3 days of logs. Free sandbox testing is small at 50 test emails and 1 sandbox. Support on free and entry plans is email support on weekdays, with round the clock email and live chat reserved for higher plans. Dedicated IP addresses sit on higher tiers, not on the free plans.

## Pricing

Prices are in US dollars from the official pricing page, checked 12 December 2026. Annual billing lowers the price per month. Confirm your product and volume before you pay.

Email Live Sending is free for up to 4,000 emails a month, at most 150 a day, with 1 user, 1 domain and 3 days of logs. No credit card is needed, and sending stops at the monthly limit. Basic starts at $15 a month, or $12 billed annually, for 10,000 emails. Business starts at $85 a month for 100,000 emails with a dedicated IP address. Enterprise starts at $750 a month for 1,500,000 emails.

Email Sandbox is free for up to 50 test emails, with 1 user and 1 sandbox. Basic starts at $17 a month, or $14 billed annually, for 500 test emails. Team is $42, Business is $123, and Enterprise is $498 a month for unlimited test emails.

Email Marketing is free for up to 500 contacts and 1,500 emails. Essential starts at $15 a month, or $12 billed annually, for 10,000 contacts and 30,000 emails. Pro starts at $59 a month for 25,000 contacts and 125,000 emails.

Monthly price in US dollars, checked 12 December 2026. Free plans cost $0. Live sending and marketing paid plans start at $15 a month, and sandbox paid plans start at $17 a month, on monthly billing.

## Responsible use

Send marketing mail only to people who gave clear consent, include a working unsubscribe link, honour opt outs promptly, and keep records of how contacts joined. Never buy, rent or scrape lists. Send transactional mail only when a recipient action calls for it, and do not hide marketing inside receipts or security alerts.

Use strong passwords and two factor authentication, keep API keys out of code repositories, and grant agents and team members the least access they need. Use invented data in sandbox tests where you can. Set up SPF, DKIM and DMARC, watch bounces and spam complaints, and act on suppression lists. Deliverability is earned by consent, authentication and steady habits.

## Mailtrap vs alternatives

**Mailjet** combines marketing and transactional email on one plan. Official pricing shows free sending of 6,000 emails a month capped at 200 a day, with Starter at $9 a month for 8,000 emails. Mailtrap is stronger when sandbox testing matters.

**Resend** is a developer focused email API. Official documents show free transactional sending of 3,000 emails a month capped at 100 a day, with Pro at $20 a month for 50,000 emails. Mailtrap adds a dedicated sandbox.

**Brevo** is a broad marketing platform with transactional email included. Official pages show a free plan of 300 emails a day after account approval, with Starter from $9 a month for 5,000 emails. Mailtrap suits teams focused on testing and app email.

### Compare at a glance

| Feature | Mailtrap | Mailjet | Resend | Brevo |
| --- | --- | --- | --- | --- |
| Free plan | Yes, for each product | Yes | Yes | Yes, after account approval |
| Free sending limit | 4,000 a month, 150 a day for live sending | 6,000 a month, 200 a day | 3,000 a month, 100 a day | 300 a day |
| Paid plans from | $15 a month for live sending | $9 a month | $20 a month for transactional Pro | $9 a month |
| Email sandbox testing | Yes, a separate product with a free plan | Not the main focus | Not the main focus | Not the main focus |
| Marketing campaigns | Yes, a separate product | Yes | Yes, priced by contacts | Yes |
| Best for | Testing plus live sending | Marketing and transactional mail on one plan | A lean developer email API | Wider marketing in one platform |

Prices checked 12 December 2026 on official vendor pages. Check the official site before you pay, because prices and limits change.

## Watch

No video is embedded on this page. For current product tours, setup guides and pricing, use the official Mailtrap site: https://mailtrap.io

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plans and their limits, paid starting prices, the three separate products, transactional sending, sandbox safety, AI agent access and domain setup.

## Source

Facts and prices checked 12 December 2026 against the official Mailtrap pricing page and official Mailtrap product and company pages, with rival prices checked on official Mailjet, Resend and Brevo pages. Check again on the official site before you buy: https://mailtrap.io/pricing/
