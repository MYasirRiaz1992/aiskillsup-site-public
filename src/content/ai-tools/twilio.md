---
id: AIT-1741
title: Twilio
slug: twilio
description: "Twilio is a communications API platform for SMS, voice, WhatsApp, email and verification. Pay as you go pricing, with a free trial to start."
category: ai-coding-tools
subcategory: "Communication APIs"
topics: [sms, voice, api, messaging]
entities: [twilio]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Twilio free?"
    a: "No. Twilio has a trial with credit for testing, then pay as you go pricing. There is no permanent free plan for messaging or voice."
  - q: "How much does one SMS cost?"
    a: "In the US, $0.0083 per 160 character segment on a long code number, plus carrier fees. Longer messages split into more segments."
  - q: "How much do calls cost?"
    a: "US outbound local calls cost $0.0140 a minute and inbound local calls $0.0085 a minute, checked December 2026."
  - q: "Do I need a phone number?"
    a: "Yes for SMS and voice. A US local number rents for $1.15 a month. Short codes cost more and suit high volume senders."
  - q: "Can Twilio send WhatsApp messages?"
    a: "Yes. WhatsApp messaging runs through the same platform, with Meta template fees added to Twilio per message charges."
  - q: "What is Twilio Verify?"
    a: "Verify sends and checks one time codes for login and signup, priced per successful verification plus the message cost."
  - q: "Is there a monthly minimum?"
    a: "No for core pay as you go products. You pay for usage and number rental. Some products such as email and Flex are subscriptions."
  - q: "Why were my texts filtered?"
    a: "Unregistered US business campaigns are filtered by carriers. Register your brand and campaign, and keep opt out handling in place."
  - q: "Can I receive replies?"
    a: "Yes. Inbound messages and call events arrive at your server through webhooks, so your app can respond."
  - q: "Who should not use Twilio?"
    a: "Teams that want a finished marketing tool with no code. A campaign platform will serve them faster."
vendor: Twilio
officialUrl: https://www.twilio.com
pricing:
  free: false
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-13
alternatives: [sendgrid, mailchimp, hubspot]
kind: tool
---

## Summary

Twilio lets software send text messages, make and receive phone calls, verify users, and message on WhatsApp through APIs. There is no free plan and no monthly platform fee for the core products. You pay per message, per minute, and per phone number, after a trial with credit to test.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Twilio lets software send text messages, make and receive phone calls, verify users, and message on WhatsApp through APIs. |
| Vendor | Twilio |
| Free plan | No |
| Official site | https://www.twilio.com |
| Facts checked on | 13 December 2026 |

## What is Twilio?

Twilio is a cloud communications platform. Instead of buying phone hardware or negotiating with carriers, a developer calls an API and Twilio handles delivery to phone networks around the world. Appointment reminders, delivery updates, login codes, and support calls commonly run on it.

The catalogue is wide. Programmable Messaging covers SMS, MMS, RCS, and WhatsApp. Programmable Voice covers calls and interactive voice menus. Verify handles one time codes, SendGrid covers email, Flex is a contact centre, and Segment holds customer data. Each product bills on its own meter.

Twilio is a building block, not a finished app. Your team writes the logic, handles consent and opt outs, and watches delivery and cost. That control is the point, and it is also the work.

## Features

1. **SMS and MMS.** Send and receive text and picture messages on local, toll free, and short code numbers.
2. **Voice calls.** Make and receive calls, build voice menus, record calls, and transcribe speech.
3. **WhatsApp messaging.** Reach customers on WhatsApp with templates and two way conversations.
4. **Verify.** One time codes by SMS, voice, or email, with fraud checks built in.
5. **Email with SendGrid.** Transactional and marketing email from the same company account family.
6. **Studio and Functions.** Visual flows and small hosted functions for simple communication logic.

## Use cases

1. **Login codes.** A bank sends a one time code before a sensitive action is approved.
2. **Appointment reminders.** A clinic texts patients the day before and accepts replies to confirm or cancel.
3. **Delivery updates.** A courier sends tracking links and arrival windows by SMS.
4. **Support calls.** A retailer routes calls to agents and records them for quality checks.
5. **Order alerts.** A store confirms orders and shipping on WhatsApp where customers already chat.
6. **Two factor setup.** An app verifies phone numbers at signup to cut fake accounts.
7. **Voice menus.** Callers press keys or speak to reach billing, sales, or support.
8. **Outage notices.** A utility texts affected streets during a power cut and updates them as work proceeds.

## Best for

1. **Developers.** Clear APIs, libraries in common languages, and deep documentation.
2. **Products with alerts.** Reminders and codes are the classic, proven use case.
3. **Global services.** One account reaches numbers in many countries with local rules handled.
4. **Teams that want control.** You own the logic and the customer experience end to end.

## How to use Twilio

1. **Create a trial account.** Sign up on the official site. The trial includes credit to test with real numbers.
2. **Buy or verify a number.** Trial accounts can message verified numbers. A paid account rents numbers by the month.
3. **Send a first message.** Use the console or a few lines of code with your account credentials.
4. **Add webhooks.** Receive replies and delivery status at your own server endpoint.
5. **Go live carefully.** Register campaigns where required, add opt out handling, and set spending alerts.

## How to get the best results

1. **Count segments, not messages.** A long text or an emoji can split one message into several billed segments.
2. **Register before you scale.** US business texting needs campaign registration or messages get filtered.
3. **Handle STOP properly.** Opt out handling is a legal duty and a deliverability duty. Test it.
4. **Set balance alerts.** Pay as you go means a bug can spend real money. Alerts and auto recharge limits protect you.
5. **Log delivery status.** Status callbacks tell you what failed and why, which saves support time.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Draft a reminder.** "Write three short appointment reminder texts under 160 characters each, friendly, with a reply option to confirm or reschedule."
2. **Plan verification.** "Design a phone verification flow for a shopping app. Cover code length, expiry, retries, and what happens after three failures."
3. **Cut message cost.** "These customer texts are long and split into segments: [paste]. Rewrite each under 160 characters without losing meaning."
4. **Voice menu script.** "Write a phone menu script for a small clinic with bookings, results, and billing options. Keep each prompt under fifteen seconds."

## Pros and cons

**Pros:** a very wide product catalogue, global reach, published per unit prices, no contract for core products, and strong developer tools.

**Cons:** no free plan, carrier fees sit on top of base rates, each product bills separately, and compliance work such as campaign registration is on you.

## Pricing

Twilio is pay as you go, in US dollars, with no platform subscription for core messaging and voice. US rates checked 13 December 2026.

- **Trial.** A free trial with credit lets you test sending and calling before paying. It is a trial, not a free plan.
- **SMS, $0.0083 per segment.** US long code rate per 160 character segment, inbound and outbound, plus carrier fees of roughly $0.003 to $0.005 a message.
- **Voice, from $0.0085 a minute.** US inbound local calls cost $0.0085 a minute and outbound local calls $0.0140 a minute. Browser and SIP calls cost less.
- **Phone numbers, from $1.15 a month.** A US local number rents for $1.15 a month and a toll free number for $2.15 a month.
- **Verify and email.** Verify costs $0.05 per successful verification plus the message. SendGrid email starts at $19.95 a month on Essentials.

Rates differ by country and product, and Twilio states prices can change. Check the pricing page for your destination before modelling a budget.

## Things to check before you buy

Before you commit, price a realistic month end to end. Count message segments rather than messages, add carrier fees, number rental, and any verification or email volume, then add a margin for retries and failed deliveries. Check the rules for every country you will message, because sender types, registration, and quiet hours differ by market. Finally, decide who watches delivery failures and opt outs after launch. Twilio gives you the pipes and the data. The judgement about when a message is welcome, lawful, and worth its cost stays with your team.

## Responsible use

Only message people who agreed to hear from you, and honour opt outs at once. Never send codes or links that train users to trust unexpected texts. Protect account credentials like passwords, because a leaked key lets strangers spend your balance and impersonate your brand.

## Twilio vs alternatives

**SendGrid.** SendGrid is email only and is now part of Twilio. Choose it for transactional and marketing email. Choose Twilio core products for SMS, voice, and WhatsApp.

**Mailchimp.** Mailchimp is a finished marketing tool with campaigns and audiences built in. Twilio is raw infrastructure for developers who build their own flows.

**HubSpot.** HubSpot is a CRM and marketing suite for business teams. Twilio sits underneath products and sends the actual messages and calls.

### Compare at a glance

| Tool | Paid plans | Best for |
|---|---|---|
| SendGrid | Check official site | SendGrid is email only and is now part of Twilio. |
| Mailchimp | Check official site | Mailchimp is a finished marketing tool with campaigns and audiences built in. |
| HubSpot | Check official site | HubSpot is a CRM and marketing suite for business teams. |

Prices checked 13 December 2026. Check the official site before you pay, because prices change.

## Watch

Start with the official site and its product tour or help centre for current walkthroughs: https://www.twilio.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, limits, and common comparisons.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 readings of its pricing pages. Re-check before publishing: https://www.twilio.com
