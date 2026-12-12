---
id: AIT-1494
title: Novu
slug: novu
description: "Novu is open source notification infrastructure for email, in app, SMS, push and chat workflows. Free plan available, paid plans from $30 a month."
category: ai-marketing-tools
subcategory: Customer Messaging Infrastructure
topics: [notifications, customer messaging, workflow api]
entities: [novu]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Novu free?"
    a: "Yes. The Free plan costs $0 with no card needed. It includes 10,000 workflow runs a month, every channel, unlimited subscribers, 5 workflows, 2 environments and 3 team members."
  - q: "How much does Novu cost?"
    a: "Pro starts from $30 a month with 30,000 workflow runs. Team starts from $250 a month with 250,000 runs. Enterprise is custom priced for 5 million or more runs."
  - q: "What channels does Novu support?"
    a: "Novu supports email, in app notifications, SMS, push and chat through one unified workflow API. You still connect delivery providers for channels such as email and SMS."
  - q: "Does Novu send email and SMS by itself?"
    a: "No. Novu orchestrates the workflow, the content, the timing and the preferences. You still need delivery providers for email, SMS and other channels, and those providers handle the actual sending."
  - q: "Is Novu an AI tool?"
    a: "Novu is not generative AI at its core. It is notification infrastructure. It is useful for product notifications and for agent notifications, such as telling a user when an AI task finishes."
  - q: "What is a workflow run in Novu?"
    a: "A workflow run is one execution of a notification workflow for a subscriber. Plan limits are counted in workflow runs a month, from 10,000 on Free to 250,000 on Team."
  - q: "Can I self host Novu?"
    a: "Yes. Novu is open source, and the Enterprise plan includes a self hosted enterprise edition for teams that need to run the system in their own environment."
  - q: "What is the Novu inbox component?"
    a: "It is a ready made in app inbox you add to your product. Users see their notifications inside your app, and you control the look so it matches your product."
  - q: "Can users control their notification preferences?"
    a: "Yes. Novu includes subscriber preferences, so users can choose which channels they want for each kind of notification. This helps reduce unwanted messages and unsubscribes."
  - q: "Which regions does Novu offer?"
    a: "Novu offers US and EU regions. Choosing a region helps teams keep notification data closer to their users and meet data location needs."
vendor: Novu
officialUrl: https://novu.co
pricing:
  free: true
  from: 30
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [onesignal, chatwoot, smartsupp]
kind: tool
---

## Summary

Novu is open source notification infrastructure for product teams. One workflow API sends notifications by email, in app, SMS, push and chat, with an inbox component, subscriber preferences, digests and delays built in. There is a free plan with 10,000 workflow runs a month and no card needed. Paid plans start from $30 a month.

Two points need to be plain from the start. Novu orchestrates notifications, but you still need delivery providers for email, SMS and other channels. And Novu is not generative AI at its core. It is infrastructure that is useful for product notifications and for agent notifications, such as telling a user when an AI task is done.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Open source notification infrastructure with one workflow API |
| Vendor | Novu |
| Channels | Email, in app, SMS, push and chat |
| Free plan | Yes, $0, no card, 10,000 workflow runs a month |
| Paid plans from | $30 a month (Pro), Team from $250 a month |
| Regions | US and EU |
| Delivery providers | Still needed for email, SMS and other channels |
| Official site | https://novu.co |
| Facts checked on | 12 December 2026 |

## What is Novu?

Novu is a system for building and running product notifications without writing the same logic again and again for each channel. In most products, notifications start small. A welcome email here, a password reset there. Then the list grows. Order updates, payment receipts, comment mentions, weekly summaries, security alerts. Each one needs content, timing, user preferences and a record of what was sent. Doing this by hand inside your own code gets messy fast.

Novu gives that work one home. You define a workflow once. A workflow is a sequence of steps, such as send an in app message now, wait a day, then send an email if the user has not seen it. Your application triggers the workflow through the API with the subscriber and the data for that event. Novu then runs the steps, checks the subscriber preferences, applies digests or delays, and passes each message to the delivery provider you connected.

The open source base matters to many teams. You can read the code, and larger organisations can run a self hosted enterprise edition. Smaller teams usually start on the hosted cloud, where Novu runs the service for them in the US or EU region.

Novu is not a writing tool and it does not invent message content for you. Your team writes the templates and decides the rules. Think of Novu as the control room for notifications. It decides who gets what, on which channel, and when. The delivery providers do the final sending.

## Features

1. **Unified workflow API.** One API triggers email, in app, SMS, push and chat steps in a single workflow. Your code sends one event, and Novu handles the channel logic, the order of steps and the conditions between them.
2. **Inbox component.** A ready made in app inbox that you place inside your product. Users read notifications without leaving your app, and you style the component to match your brand.
3. **Subscriber preferences.** Users choose which channels they want for each kind of notification. A user might want security alerts by SMS but product news only in app. Respecting that choice keeps trust and cuts unsubscribes.
4. **Digests and delays.** Group many events into one summary message, or wait before sending. A digest can turn twenty comment alerts into one daily email. A delay can give the user time to act in the app before an email goes out.
5. **Topics and subscriptions.** Send to groups of subscribers who follow a topic, not only to one user at a time. This fits announcements, community updates and product news for a defined audience.
6. **Block email editor and HTTP step.** Build email content with blocks instead of raw code, with an advanced editor on paid plans. The HTTP step calls your own systems during a workflow, so a notification can fetch fresh data or record an event elsewhere.

## Use cases

1. **Welcome and onboarding messages.** A new user signs up and gets an in app welcome, then a helpful email a day later if they have not finished setup.
2. **Order and payment updates.** A shop sends an in app notice and an email receipt when an order ships, and an SMS only for urgent delivery problems.
3. **Comment and mention alerts.** A community product groups mentions into a daily digest email, while keeping instant in app alerts for users who want them.
4. **Security alerts.** A finance app sends an SMS and an email when a new device signs in, because that message must be seen fast.
5. **Agent task completion.** An AI agent finishes a long research or report task and Novu tells the user by in app message and email, with a link to the result.
6. **Approval requests.** A manager gets a push and an in app notice when a document needs approval, with a reminder after a delay if nothing happens.
7. **Product announcements.** A team sends a topic based update to subscribers who follow a feature area, and users who opted out of email still see it in app.
8. **Trial and billing reminders.** A software product warns users before a trial ends, then sends a receipt and a failed payment alert through the channels each user chose.

## Best for

1. **Product and engineering teams.** Teams that send many kinds of notifications and want one workflow system instead of scattered code for each channel.
2. **Software products with an in app inbox.** Products that want users to read alerts inside the app, with preferences and digests handled for them.
3. **Teams building AI agents.** Agent products need to tell users when work starts, finishes or needs input. Novu covers that messaging layer across channels.
4. **Organisations with data location needs.** US and EU regions, plus a self hosted enterprise edition, suit teams with strict rules about where data lives.

## How to use Novu

1. **Create an account and pick a region.** Sign up on the free plan with no card. Choose the US or EU region based on where your users and data should be.
2. **Connect your delivery providers.** Add the providers you use for email, SMS, push or chat. Novu will orchestrate through them, so this step is required before real messages can go out.
3. **Build your first workflow.** Add steps for each channel, write the content in the block email editor, and set any digest or delay rules. Keep the first workflow simple, such as a welcome message.
4. **Add subscribers and trigger the workflow.** Send subscriber details to Novu, then trigger the workflow from your application through the API with the event data your template needs.
5. **Check the activity feed.** Watch runs in the activity feed to confirm messages were sent as expected. The free plan keeps 24 hours of activity, so check early while testing.

## How to get the best results

1. **Plan channels by urgency.** Security and payment alerts deserve SMS or push. News and summaries belong in app or in a digest email. Matching channel to urgency stops users from switching everything off.
2. **Turn on preferences early.** Give users channel choices from the start. It is easier than adding preferences later, after users have already complained about too many messages.
3. **Use digests for busy events.** If an event can happen many times a day, group it. One clear summary beats twenty separate emails that users learn to ignore.
4. **Write templates for scanning.** Put the key fact in the first line, keep one clear action per message, and test how the message reads on a phone screen.
5. **Watch your run count.** Plan limits count workflow runs. Track usage as you grow, so a busy month does not surprise you. Pro overage is $1.20 per 1,000 extra runs.

## Prompts to try

Novu itself is not a chatbot, so these prompts are for planning your notification system with an AI assistant before you build the workflows. Replace the bracketed parts with your own details.

1. **Map my notifications.** "List the notifications a [type of product] should send, grouped by urgency, and suggest a channel for each one." Good for a first plan.
2. **Draft a welcome workflow.** "Write a three step welcome workflow for [product], with an in app message, a delay, then an email for users who have not finished setup." Good for onboarding.
3. **Write template copy.** "Write short notification text for [event], one version for in app, one for email and one for SMS, each with one clear action." Good for consistent wording.
4. **Design a digest.** "Design a daily digest email for [product] that groups [events] into sections, with a subject line and a plain summary format." Good for busy products.

## Pros and cons

**Pros:** one workflow API covers email, in app, SMS, push and chat. The free plan is generous, with 10,000 runs a month, every channel, unlimited subscribers and no card. The inbox component, preferences, digests and delays save real building time. It is open source, with US and EU regions and a self hosted enterprise edition for larger teams.

**Cons:** Novu does not replace your delivery providers, so email and SMS sending still depends on services you connect and pay for. The free plan limits you to 5 workflows, 3 team members and a 24 hour activity feed, which is tight for debugging older sends. It is developer focused infrastructure, so a non technical team will need engineering help to set it up. It is also not generative AI, so it will not write your message content for you.

## Pricing

Prices checked on the official pricing page on 12 December 2026, in US dollars.

**Free, $0.** No card needed. 10,000 workflow runs a month, every channel, unlimited subscribers, 5 workflows, 2 environments, 3 team members and a 24 hour activity feed. The pricing page reading showed a 99 percent SLA on this plan.

**Pro, from $30 a month.** 30,000 workflow runs, 20 workflows, a 7 day activity feed, removal of Novu branding, the advanced editor and higher limits. Extra runs cost $1.20 per 1,000.

**Team, from $250 a month.** 250,000 workflow runs and a 90 day activity feed. The pricing page reading showed role based access control on this plan, which suits larger teams with stricter permissions.

**Enterprise, custom price.** Built for 5 million or more workflow runs, with a self hosted enterprise edition for organisations that must run the system themselves.

Remember that delivery provider costs sit on top of these prices. Your email and SMS providers charge for their own sending, and Novu pricing covers the workflow layer.

## Responsible use

Notifications reach people on personal devices, so restraint matters. Send only messages users expect, honour their channel preferences, and make it easy to opt out of anything that is not essential. Never use urgency tricks, such as fake security alerts, to get attention for marketing.

Protect subscriber data. Notification payloads can carry names, order details and account events. Limit who on your team can see that data, choose the region that fits your obligations, and avoid putting passwords, full payment details or other secrets inside a notification. For agent notifications, be clear about what the agent did and give the user a way to review or undo the result.

## Novu vs alternatives

**OneSignal** is best known for push notifications and customer engagement messaging. It suits teams whose main need is push and marketing style campaigns. Novu is stronger when one product workflow must span email, in app, SMS, push and chat with preferences and digests, and when open source or self hosting matters.

**Chatwoot** is a customer support inbox where agents talk with customers. It answers a different need. Choose Chatwoot for support conversations, and Novu for automated product notifications that your system triggers.

**Smartsupp** focuses on live chat and customer messaging for websites, helping sales and support teams talk to visitors. Novu does not staff a chat desk. It runs notification workflows behind the scenes across many channels.

### Compare at a glance

| Feature | Novu | OneSignal | Chatwoot | Smartsupp |
|---|---|---|---|---|
| Main job | Notification workflows | Push and engagement messaging | Customer support inbox | Live chat for websites |
| Free plan | Yes, 10,000 runs a month | Check official site | Check official site | Check official site |
| Paid plans from | $30 a month | Check official site | Check official site | Check official site |
| Channels | Email, in app, SMS, push, chat | Check official site | Check official site | Check official site |
| Open source | Yes | Check official site | Check official site | Check official site |
| Best for | Product and agent notifications | Push led campaigns | Support conversations | Visitor chat and sales help |

Novu prices checked 12 December 2026. Check the official site of each rival before you pay, because prices change.

## Watch: Novu in action

No verified video is listed here. Check the official Novu site and its documentation for current product tours and setup guides before you rely on any video walkthrough.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, channels, delivery providers, whether Novu is AI, workflow runs, self hosting, the inbox component, preferences and regions.

## Source

Facts and prices checked 12 December 2026 against the official Novu pricing page at https://novu.co/pricing and the official site at https://novu.co . Re-check on the official site before publishing, because plans and limits change.
