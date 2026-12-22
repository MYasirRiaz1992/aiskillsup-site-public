---
id: AIT-2218
title: Listmonk
slug: listmonk
description: "Listmonk is free open source software for newsletters and mailing lists that you host yourself. You pay for your server and mail relay, not per subscriber."
category: ai-marketing-tools
subcategory: "Email Marketing Tools"
topics: [email marketing, newsletters, mailing lists, transactional email, self hosting]
entities: [listmonk]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Listmonk free?"
    a: "Yes. The software is free and open source under the AGPLv3 licence. You still pay for your server and for the mail relay that sends your mail."
  - q: "Does Listmonk offer a hosted plan?"
    a: "No. There is no official hosted service. The official site lists third party hosts, and it says there is no affiliation with them."
  - q: "Does Listmonk send mail by itself?"
    a: "No. Listmonk manages lists and campaigns, but it does not deliver mail itself. You need an SMTP relay such as Amazon SES, Postmark, or Mailgun."
  - q: "What do I need to run Listmonk?"
    a: "You need a server for the single Go binary and a PostgreSQL database. A Docker Compose option is also offered for setup."
  - q: "Is there a fee per subscriber?"
    a: "No. Listmonk has no per subscriber fee. Your costs are your server, your database hosting if separate, and your mail relay charges."
  - q: "Does Listmonk support double opt in?"
    a: "Yes. Lists can use single opt in or double opt in. Double opt in is the safer choice because each subscriber confirms the signup."
  - q: "What analytics does Listmonk show?"
    a: "It shows campaign analytics for opens, clicks, and bounces. Read those numbers with care, because mail apps can block or preload tracking images."
  - q: "Can Listmonk send transactional mail?"
    a: "Yes. It has a transactional API for mail such as receipts and account notices. Your relay still carries the actual delivery."
  - q: "Which version should I install?"
    a: "Use a stable release for real lists. The official site showed v6.2.0 as stable from June 2026 and v7.0.0 beta 3 from 28 November 2026, and a beta is not stable."
  - q: "Is Listmonk an AI tool?"
    a: "No. Listmonk is email list and campaign software. It does not write your mail with AI, and you should not expect AI features from it."
vendor: listmonk project
officialUrl: https://listmonk.app
pricing:
  free: true
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-13
alternatives: [mailchimp, brevo, flodesk]
kind: tool
---

## Summary

Listmonk is free open source software for newsletters, mailing lists, and transactional mail. You host it yourself, so there is no fee per subscriber and no official hosted plan to buy. That freedom comes with work. You run the server, connect a mail relay, and own deliverability. It suits technical users who want control and low software cost.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Newsletter, mailing list, and transactional mail management |
| Vendor | listmonk project |
| Price | Free software under AGPLv3, with no official paid plan |
| Real costs | Your server plus your SMTP relay charges |
| Hosting | Self hosted only, with third party hosts listed without affiliation |
| Needs | Single Go binary plus PostgreSQL, or Docker Compose |
| Official site | https://listmonk.app |
| Facts checked on | 13 December 2026 |

## What is Listmonk?

Listmonk is a manager for email lists and campaigns that has been around since 2018. You install it on your own server, import or collect subscribers, build lists, write campaigns with templates, and send through a mail relay that you choose. It also offers a transactional API, so your own app can ask Listmonk to send notices such as receipts or account mail.

The design is simple on purpose. The project ships Listmonk as a single Go binary, and it stores data in PostgreSQL. There is also a Docker Compose option for people who prefer containers. The project says it can handle lists with millions of subscribers. Treat that as a project claim, not a promise for your server. Your hardware, database, relay limits, and sending pace will decide what your setup can really do.

Listmonk is not an AI tool. It will not write a newsletter for you, design a campaign from a prompt, or fix a weak subject line. It is plain email software with a clear job. That honesty is useful. If you want AI writing help, pair it with a writing tool and keep Listmonk for lists, sending, and records.

Version choice matters. When facts were checked on 13 December 2026, the official site showed v6.2.0 as the stable release from June 2026 and v7.0.0 beta 3 released on 28 November 2026. A beta is for testing. Real subscriber lists belong on a stable release, with backups taken before any upgrade.

## Features

1. **Lists with opt in choice.** Each list can use single opt in or double opt in. Double opt in asks a new subscriber to confirm by mail, which cuts fake signups and protects your sender record.
2. **Campaigns and templates.** You write campaigns and reuse templates for a steady look. Expect fewer design tools than large hosted suites, and check the current feature list before you plan fancy layouts.
3. **Subscriber management.** You keep subscriber records in your own database instead of a vendor cloud. That gives control, and it also makes backup and security your duty.
4. **Analytics for opens and clicks.** Campaign reports cover opens, clicks, and bounces. Use them to spot trends, but remember that mail apps can hide opens or load images early.
5. **Transactional API.** Your app can send transactional mail through Listmonk with an API. Receipts, alerts, and account notices can share the same list system as your newsletter.
6. **No per subscriber fee.** The software does not charge as your list grows. Your bill grows only when your server or relay use grows, which can be far cheaper at large list sizes.

## Use cases

1. **A growing newsletter.** A writer with a large list can avoid monthly fees that rise with subscriber count. The trade is server care and relay setup.
2. **A product update list.** A small software team can mail release notes to users who asked for them. Double opt in keeps the list clean.
3. **A community mailing list.** A club, school, or open source project can run its own list on a modest server. Costs stay low and data stays under local control.
4. **Transactional mail for an app.** Receipts and account notices can go through the transactional API. Keep those streams separate in planning from bulk campaigns.
5. **A store announcement list.** A shop can send offers to people who agreed to hear from it. Consent records and a clear unsubscribe link are still required.
6. **A course or cohort list.** Teachers can mail lessons and reminders to enrolled students. Lists can split by class or start date.
7. **An internal staff list.** A company can run staff notices on its own server. Access control and backups matter because staff data is private.
8. **A test bed for email skills.** Students can learn lists, templates, bounces, and sender records on real software. A small test list is the safe place to learn.

## Best for

1. **Technical owners with large lists.** If per subscriber pricing hurts and you can run a server, Listmonk can cut software cost to zero. You pay for the server and relay instead.
2. **Privacy minded teams.** Subscriber data sits in your PostgreSQL database on your server. That control helps, as long as you secure and back up the server well.
3. **Developers who need an API.** The transactional API fits product mail from your own app. Your relay still does delivery, so pick it with care.
4. **Patient learners.** Listmonk teaches how email really works, from opt in to bounces. It is a poor pick if you want a hosted tool that hides every hard part.

## How to use Listmonk

1. **Pick a stable release and a server.** Choose the stable version, not a beta, and prepare a server you control. Plan backups before the first real subscriber arrives.
2. **Install with the binary or Docker Compose.** Follow the official install guide for the single Go binary plus PostgreSQL, or use Docker Compose. Keep the admin area behind strong access control.
3. **Connect an SMTP relay.** Add a relay such as Amazon SES, Postmark, or Mailgun, and confirm its sending limits. Many hosts block SMTP ports, so test early.
4. **Set up your domain records.** Add SPF, DKIM, and DMARC records for your sending domain. Send test mail and check that each record passes before a real campaign.
5. **Create a list and test the full flow.** Use double opt in, subscribe with your own address, confirm, send a small campaign, and test unsubscribe. Only then invite real subscribers.

## How to get the best results

1. **Warm up slowly.** Start with small sends to people who expect your mail. A sudden huge blast from a new domain invites spam filters and blocks.
2. **Keep lists clean.** Remove hard bounces, watch spam complaints, and never buy or rent lists. Bought lists damage your domain and break trust.
3. **Watch relay limits and costs.** Your relay sets pace and price for delivery. Read its limits before a big send, not during one.
4. **Back up the database.** Your subscriber records and consent history live in PostgreSQL. Test that a backup restores, because an untested backup is only a hope.
5. **Read analytics with doubt.** Opens can be blocked or preloaded by mail apps. Clicks, replies, and unsubscribes often tell a truer story about real interest.

## Prompts to try

Listmonk is not a chatbot and has no AI writing feature. These prompts work in your AI assistant while you plan. Remove subscriber data and keys before you paste anything.

1. **Plan a setup.** "Plan a Listmonk setup for a list of [size] subscribers. Cover server, PostgreSQL, relay choice, domain records, backups, and warm up steps." Good before you install.
2. **Compare true costs.** "Compare Listmonk self hosting with a hosted email service for [list size] and [sends a month]. Include server, relay, and my time." Good for honest budgeting.
3. **Draft a welcome mail.** "Draft a short welcome mail for [newsletter topic]. Say what readers get, how often, and how to unsubscribe. Keep it plain and honest." Good for a first campaign.
4. **Review a sending plan.** "Review this email sending plan for consent, bounce, and spam complaint risks: [paste plan]. Flag each risk and suggest a fix." Good before a large send.

## Pros and cons

**Pros:** The software is free and open source under AGPLv3, with no per subscriber fee and no official paid plan pushing upgrades. A single Go binary plus PostgreSQL keeps the stack small, and Docker Compose is an option. Lists support single and double opt in, templates and analytics cover the basics, and a transactional API serves app mail. Your subscriber data stays on your server.

**Cons:** There is no official hosted service and no official support team, so help comes from the community and GitHub. Listmonk does not deliver mail itself, so you must buy and configure an SMTP relay. Deliverability, domain records, bounce handling, spam complaints, and host SMTP port blocks are your job. It has fewer automations and design tools than hosted suites, and it is not an AI tool.

## Pricing

Listmonk software costs nothing, and there is no official paid plan. That does not make email free. You pay for the server that runs Listmonk and PostgreSQL, and you pay your SMTP relay for delivery. A third party host may charge its own fee if you use one.

| Item | Price | What you get |
| --- | --- | --- |
| Listmonk software | $0 | Full open source software under AGPLv3 |
| Official hosted plan | None | No official hosted service exists |
| Your server | Your cost | Runs the binary and PostgreSQL, or Docker Compose |
| SMTP relay | Your cost | Delivery through a relay such as SES, Postmark, or Mailgun |
| Third party hosting | Check official site | Hosts listed on the official site, with no affiliation |

The saving is real for large lists, because no fee rises with each subscriber. The hidden cost is your time. Updates, backups, security, relay problems, and deliverability fixes land on you or your team. Price that time honestly before you call Listmonk the cheap option.

Also read the licence. AGPLv3 brings duties if you modify the software and offer it to others over a network. Plain use for your own lists is the common case, but a business that builds a service on Listmonk should get proper advice on those duties.

## Responsible use

Only mail people who agreed to hear from you. Use double opt in, keep consent records, and put a working unsubscribe link in every campaign. Never use bought, rented, or scraped lists. Honour unsubscribes fast, handle bounces and spam complaints, and protect subscriber data with access control and backups. Email law differs by country, so check the rules that apply to you and your readers.

## Listmonk vs alternatives

**Mailchimp** is a hosted email marketing suite. It suits users who want hosting, design tools, and support handled for them. Listmonk suits technical users who want free software and full control.

**Brevo** is a hosted service for email campaigns and related marketing work. It suits teams that want a vendor to run delivery. Listmonk leaves delivery to your relay and server.

**Flodesk** is a hosted email tool known for simple campaign design. It suits creators who value ease. Listmonk values control and zero software cost over ease.

### Compare at a glance

| Feature | Listmonk | Mailchimp | Brevo | Flodesk |
| --- | --- | --- | --- | --- |
| Software price | Free, AGPLv3 | Check official site | Check official site | Check official site |
| Official hosted plan | No | Check official site | Check official site | Check official site |
| Per subscriber fee | No | Check official site | Check official site | Check official site |
| You run the server | Yes | Check official site | Check official site | Check official site |
| Best for | Technical owners who want control | Check official site | Check official site | Check official site |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For current setup guides and release news, use the official site at https://listmonk.app and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover price, hosting, mail delivery, setup needs, subscriber fees, opt in, analytics, transactional mail, version choice, and AI features.

## Source

Facts checked on 13 December 2026 against the official Listmonk site. Confirm the current stable release, feature list, and licence terms there before you install. Official site: https://listmonk.app
