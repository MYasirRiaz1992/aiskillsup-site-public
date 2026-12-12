---
id: AIT-1719
title: SendGrid
slug: sendgrid
description: "SendGrid is Twilio paid email API and marketing platform for app and campaign email. Plans start at $19.95 a month, with a 60 day trial."
category: ai-marketing-tools
subcategory: Email Delivery Tools
topics: [email-api, transactional-email, deliverability, twilio]
entities: [sendgrid, twilio]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is SendGrid free?"
    a: "No. The permanent free plan was retired in 2025. New accounts get a 60 day free trial capped at 100 emails a day, with no card required."
  - q: "How much does SendGrid cost?"
    a: "Email API Essentials starts at $19.95 a month for 50,000 emails. Pro starts at $89.95 a month for 100,000 emails with a dedicated IP, checked 13 December 2026."
  - q: "What happens when the trial ends?"
    a: "Sending stops unless you upgrade to a paid plan. Plan the switch before day 60."
  - q: "What is the difference between Email API and Marketing Campaigns?"
    a: "The Email API sends app driven mail like receipts and resets, priced by volume. Marketing Campaigns sends newsletters to contact lists, priced by contacts."
  - q: "Does SendGrid support SMTP?"
    a: "Yes. You can send through the REST API or a standard SMTP relay."
  - q: "What does Pro add?"
    a: "A dedicated IP, subuser accounts, single sign on, more webhooks, longer activity history and email validation credits."
  - q: "Why authenticate my domain?"
    a: "Authentication proves mail really comes from you, which protects deliverability and your brand from spoofing."
  - q: "Can I track bounces and spam reports?"
    a: "Yes. Event webhooks report bounces, opens, clicks and spam complaints back to your system."
  - q: "Is SendGrid part of Twilio?"
    a: "Yes. SendGrid is Twilio email product, and its pages now live on the Twilio site."
  - q: "How is SendGrid different from MailerLite?"
    a: "MailerLite focuses on newsletters for small teams. SendGrid focuses on API driven transactional email and larger volume sending."
vendor: Twilio
officialUrl: https://www.twilio.com/en-us/products/email-api/pricing
pricing:
  free: false
  from: 19.95
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-13
alternatives: [brevo, mailerlite, kit]
kind: tool
---

## Summary

SendGrid is Twilio email platform for messages your app sends and campaigns your team sends. There is no permanent free plan any more. New accounts get a 60 day free trial capped at 100 emails a day, then Email API plans start at $19.95 a month.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Email API, SMTP relay and marketing campaigns with deliverability tools |
| Vendor | Twilio |
| Free plan | No permanent free plan. A 60 day trial allows 100 emails a day |
| Paid plans from | $19.95 a month for Email API Essentials with 50,000 emails |
| Pro plans from | $89.95 a month with a dedicated IP |
| Platforms | Web dashboard and API |
| Official site | https://www.twilio.com/en-us/products/email-api/pricing |
| Facts checked on | 13 December 2026 |

## What is SendGrid?

SendGrid sends the email software needs to send. Password resets, receipts, order updates and alerts go through its Email API or SMTP relay, while Marketing Campaigns handles newsletters and automation for contact lists. The two products have separate price lists.

Twilio retired the permanent free tier in 2025. That change matters for small apps that once sent a few hundred emails a month free. Today the trial lasts 60 days at 100 emails a day with no card, and sending stops when it ends unless you upgrade.

Deliverability tools are the core value. Authentication help, bounce and spam reporting, event webhooks and dedicated IPs on Pro help legitimate senders reach inboxes and prove what happened to each message.

## Features

1. **Email API and SMTP.** Send from code through a REST API or a standard SMTP relay, with libraries for common languages.
2. **Dynamic templates.** Design reusable templates with variables, so app code sends data and SendGrid renders the email.
3. **Event webhooks.** Opens, clicks, bounces and spam reports stream back to your system for logging and cleanup.
4. **Deliverability tools.** Domain authentication, link branding and reputation guidance help mail pass spam filters.
5. **Marketing Campaigns.** Newsletters, contact lists and automation priced by contacts, separate from API volume.
6. **Dedicated IPs and subusers.** Pro adds a dedicated IP with warm up help, subuser accounts and single sign on.

## Use cases

1. **Password resets.** An app sends secure reset links through the API with delivery events logged.
2. **Order receipts.** A store sends confirmations and shipping updates from its backend.
3. **Account alerts.** A SaaS product warns users about billing failures and security events.
4. **Newsletter sending.** A publisher runs campaigns to a contact list through Marketing Campaigns.
5. **Onboarding sequences.** A product sends welcome and activation emails triggered by sign up events.
6. **Bounce cleanup.** Webhooks remove dead addresses from a list before they hurt reputation.
7. **Multi product sending.** A company splits products into subusers so reputations stay separate on Pro.
8. **High volume notices.** A platform sends millions of notices a month on Pro or Premier volume tiers.

## Best for

1. **App and SaaS teams.** Transactional email with API control, templates and event data.
2. **Ecommerce backends.** Receipts, shipping and account mail at steady volume.
3. **Senders who need proof.** Webhooks and activity history show what happened to each message.
4. **Growing volume programs.** Volume tiers scale from 50,000 emails to millions a month.

## How to use SendGrid

1. **Start the trial.** Create an account with no card. You get 60 days at 100 emails a day to test integration.
2. **Authenticate your domain.** Add the DNS records SendGrid gives you so receivers trust your mail.
3. **Create an API key.** Store the key in your server secrets, never in public code or a mobile app.
4. **Send a test message.** Use the API or SMTP relay, then confirm delivery and webhook events.
5. **Pick a paid plan before day 60.** Choose Essentials for core sending or Pro for a dedicated IP, so sending does not stop.

## How to get the best results

1. **Authenticate before volume.** Unauthenticated mail lands in spam and harms your domain.
2. **Handle bounces fast.** Use webhooks to stop sending to dead or complaining addresses.
3. **Separate mail streams.** Keep marketing and transactional mail apart so one cannot hurt the other.
4. **Warm up dedicated IPs.** Raise volume gradually on a new IP, as Twilio guidance describes.
5. **Watch the trial end.** Set a calendar reminder before day 60, because sending stops without an upgrade.

## Prompts to try

1. **Receipt email copy.** "Write a clear order receipt email with placeholders for order number, items and total."
2. **Reset email copy.** "Write a calm password reset email that warns users never to share the link."
3. **Deliverability checklist.** "Give a pre launch checklist for sending app email from a new domain."
4. **Webhook plan.** "List the email events my app should log and what to do for each one."

## Pros and cons

**Pros:** the API and SMTP options fit almost any stack, templates and webhooks are mature, volume pricing is clear, and Pro adds dedicated IPs and subusers for serious senders.

**Cons:** the free plan is gone, the trial stops sending after 60 days, Essentials history is short, Pro costs much more at the same volume, and marketing is priced separately.

## Pricing

SendGrid has no permanent free plan. Prices checked 13 December 2026 against the official Twilio SendGrid Email API pricing page, in US dollars, billed monthly.

- **Free trial, $0 for 60 days.** Up to 100 emails a day, no credit card required. Sending stops when the trial ends unless you upgrade.

- **Essentials, from $19.95 a month.** Covers 50,000 emails a month on shared IPs. The 100,000 email tier is $34.95 a month.

- **Pro, from $89.95 a month.** Starts at 100,000 emails a month and adds one dedicated IP, subusers, single sign on and longer activity history. Higher tiers reach 2.5 million emails a month.

- **Premier, custom pricing.** For very high volume senders who need custom IP pools and dedicated support.

Marketing Campaigns is priced separately by contacts, with Basic from $15 a month in December 2026 readings of official pages. Confirm current marketing prices on Twilio pages before you buy.

### Price at a glance

| Plan | Price in US dollars |
|---|---|
| Trial 60 days | $0 |
| Essentials 50,000 emails | $19.95 |
| Essentials 100,000 emails | $34.95 |
| Pro 100,000 emails | $89.95 |

Prices checked 13 December 2026. Check the official site before you pay, because prices change.

## Responsible use

Only send email people expect or agreed to receive, and honor unsubscribes and spam complaints at once. Never buy lists or send deceptive subject lines. Protect API keys like passwords, rotate them when staff leave, and keep personal data in templates to the minimum needed.

## SendGrid vs alternatives

**Brevo** joins email, SMS and CRM tools with pricing by sends and a friendlier small business shape. SendGrid is stronger as a developer email API at volume.

**MailerLite** suits newsletters and simple automation for creators and small teams. SendGrid suits app driven transactional mail first.

**Kit** is built for creators selling newsletters and digital products. SendGrid is infrastructure for products and larger sending programs.

### Compare at a glance

| Feature | SendGrid | Brevo | MailerLite | Kit |
|---|---|---|---|
| Free plan | No, 60 day trial at 100 a day | Check official site | Check official site | Check official site |
| Paid plans from | $19.95 a month, 50,000 emails | Check official site | Check official site | Check official site |
| Best for | App and transactional email | Small business marketing | Newsletters and automation | Creator newsletters |
| API sending | Core product | Available | Limited focus | Limited focus |
| Dedicated IP | On Pro plans | Check official site | Check official site | Check official site |

Rival prices change often, so check each official site before you pay.

## Watch: SendGrid in action

Twilio publishes SendGrid setup guides, API references and deliverability advice on its official site. Start from the official pricing page linked in the Source section for current documentation.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, limits, platforms and alternatives.

## Source

Facts and prices checked 13 December 2026 against the official Twilio SendGrid Email API pricing page. Official site: https://www.twilio.com/en-us/products/email-api/pricing
