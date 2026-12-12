---
id: AIT-1949
title: Linode
slug: linode
description: "Linode, now Akamai Cloud, rents self managed Linux servers from 5 dollars a month for a 1GB Nanode, with hourly billing and no free plan."
category: ai-industry-tools
subcategory: Cloud Platforms
topics: [cloud servers, linux hosting, virtual servers, cloud platforms]
entities: [linode, akamai, akamai cloud, nanode]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What is Linode now?"
    a: "Akamai bought Linode in March 2022 and now sells it as Akamai Cloud. Servers are still called Linodes and Nanodes, and linode.com redirects to Akamai cloud pages."
  - q: "Does Linode have a free plan?"
    a: "No. There is no free plan. The cheapest server, the Nanode 1GB, costs 5 dollars a month in most regions, with taxes extra."
  - q: "How much does a Nanode cost?"
    a: "The Nanode 1GB costs 5 dollars a month with 1 vCPU, 25GB of storage and 1TB of transfer. It costs 6 dollars in Jakarta and 7 dollars in Sao Paulo."
  - q: "How does hourly billing work?"
    a: "Shared CPU plans bill by the hour up to a monthly cap. Since 1 July 2026, G8 dedicated plans, GPU plans and extra IPv4 addresses bill every hour with no monthly cap."
  - q: "What shared CPU plans are available?"
    a: "Checked on 2026-12-13: 1GB at 5 dollars, 2GB at 12 dollars, 4GB at 24 dollars with 2 vCPUs, 80GB storage and 4TB transfer, and 8GB at 48 dollars a month."
  - q: "How much does extra transfer cost?"
    a: "Transfer is pooled across your account, so a busy server can use spare transfer from quieter ones. Overage costs 0.005 dollars per GB in most regions."
  - q: "Are backups included?"
    a: "No. Backups cost extra, at 2 dollars a month for a Nanode and 5 dollars a month for the 4GB shared plan."
  - q: "How much do dedicated CPU plans cost?"
    a: "Dedicated CPU plans start at 36 dollars a month for 4GB, for steady heavy work where shared CPU is not predictable enough."
  - q: "Is Linode managed hosting?"
    a: "No. These are self managed Linux servers. Updates, security and backups are your job."
  - q: "Who should use Linode?"
    a: "People who need full control of a Linux server and can run it safely. If you want updates handled for you, choose managed hosting."
vendor: Akamai
officialUrl: https://www.linode.com
pricing:
  free: false
  from: 5
  currency: USD
platforms: [web, linux]
factsCheckedOn: 2026-12-13
alternatives: [digitalocean, vultr, oracle-cloud]
kind: tool
---

## Summary

Linode rents self managed Linux servers. Akamai bought it in March 2022 and now sells it as Akamai Cloud. Servers are still called Linodes, the smallest plan is still the Nanode, and linode.com redirects to Akamai cloud pages. No free plan. The Nanode 1GB costs 5 dollars a month in most regions, with 1 vCPU, 25GB storage and 1TB transfer. Shared plans bill hourly up to a monthly cap. Backups and taxes are extra.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Rents self managed Linux cloud servers |
| Vendor | Akamai, which bought Linode in March 2022 |
| Current name | Akamai Cloud, servers still called Linodes and Nanodes |
| Free plan | No free plan |
| Cheapest plan | Nanode 1GB at 5 dollars a month in most regions |
| Nanode details | 1 vCPU, 25GB storage, 1TB transfer |
| Regional prices | Nanode 6 dollars in Jakarta, 7 dollars in Sao Paulo |
| Billing | Hourly, capped monthly for shared CPU plans |
| No cap warning | Since 1 July 2026, G8 dedicated, GPU plans and extra IPv4 bill hourly with no monthly cap |
| Transfer | Pooled across the account, overage 0.005 dollars per GB in most regions |
| Backups | Extra, 2 dollars a month for a Nanode, 5 dollars for 4GB |
| Dedicated CPU | From 36 dollars a month for 4GB |
| Platforms | Web dashboard, Linux servers |
| Official site | https://www.linode.com |

## What is Linode?

Linode sold simple Linux virtual servers to developers for years. Akamai bought it in March 2022 and now sells it as Akamai Cloud. Search for Linode and you land on Akamai pages. That is the right place. linode.com redirects there, servers are still called Linodes, and the smallest plan is still a Nanode. Older guides mostly apply, but check prices and billing afresh.

A Linode is a virtual Linux server under your full control. Choose size and region, pick a Linux system, get root access, then install a web server, database or your own tools.

That control is the point and the cost. Updates, security, firewalls and backups are your job. With Linux skills the trade is fair. Without them, managed hosting is safer.

## Features

1. **Cheap starting point.** Nanode 1GB at 5 dollars a month in most regions, with 1 vCPU, 25GB storage and 1TB transfer. It costs 6 dollars in Jakarta and 7 dollars in Sao Paulo.
2. **Hourly billing, monthly cap.** Shared plans bill hourly and stop at the monthly price. Test for a weekend, delete, pay for hours used.
3. **Pooled transfer.** A busy server can use spare transfer from quieter ones. Overage is 0.005 dollars per GB in most regions.
4. **Shared and dedicated CPU.** Shared runs to 2GB at 12 dollars, 4GB at 24 dollars and 8GB at 48 dollars. Dedicated starts at 36 dollars for 4GB.
5. **Optional paid backups.** 2 dollars a month for a Nanode, 5 dollars for the 4GB plan.
6. **Full root control.** Install what you need, with no shared hosting limits. Updates and security stay your job.

## Use cases

1. Host a small website or blog on a 5 dollar Nanode.
2. Run a personal app, dashboard or automation tool.
3. Test new software on a server billed by the hour.
4. Host a small database for an app or team tool.
5. Run a game server or voice server for a small group.
6. Learn Linux server skills on a machine you control.
7. Host an API or background worker for a side project.
8. Run steady heavy work on dedicated CPU plans.

## Best for

1. Developers who want a cheap Linux server with full control.
2. Small sites that have outgrown shared hosting.
3. People learning server skills on a real machine.
4. Teams that want predictable small servers with pooled transfer.

## How to use Linode

1. Go to https://www.linode.com and follow the redirect to Akamai Cloud. Create an account and add a payment method. There is no free plan, so billing starts with your first server.
2. Choose a plan and region. Start with the Nanode 1GB at 5 dollars a month, near your users. Check the regional price first.
3. Pick a Linux image and add your SSH key. Keys are safer than a root password. Name the server clearly.
4. Log in over SSH and secure it at once. Update packages, create a normal user, and turn on the firewall.
5. Install your software, add backups, and check the billing page after the first day.

## How to get the best results

1. Start small and grow only when real usage shows the need, from 5 dollars to 12 or 24 dollars a month.
2. Delete test servers the same day. A forgotten server bills all month up to its cap.
3. Watch the uncapped lines. Since 1 July 2026, G8 dedicated, GPU plans and extra IPv4 bill hourly with no cap.
4. Keep busy and quiet servers on one account so pooled transfer covers the busy one.
5. Schedule updates and test a backup restore. A cheap server with no care plan becomes an expensive problem.

## Prompts to try

Linode is not an AI chatbot, so you cannot type prompts into it. These prompts are for a separate AI chatbot. Never paste passwords or SSH keys into any chatbot.

1. "I run a small website on a 1GB Linux server. Write a weekly checklist for updates, backups and security, in plain words."
2. "Explain shared CPU versus dedicated CPU cloud servers, and which suits a busy small shop site."
3. "My cloud bill has hourly charges with no monthly cap. List what I should check to control the cost."
4. "Write a simple backup plan for a small Linux server, including how to test a restore."

## Pros and cons

| Pros | Cons |
| --- | --- |
| Cheap start at 5 dollars a month | No free plan |
| Hourly billing capped monthly on shared plans | G8 dedicated, GPU and extra IPv4 uncapped since 1 July 2026 |
| Transfer pooled across the account | Backups cost extra |
| Full root control of a Linux server | Self managed, updates and security are your job |
| Clear price steps to 8GB at 48 dollars | Higher prices in Jakarta and Sao Paulo |
| Backed by Akamai | Taxes extra |

## Pricing

No free plan. Shared CPU is the core offer: Nanode 1GB at 5 dollars a month in most regions (1 vCPU, 25GB, 1TB transfer), 2GB at 12 dollars, 4GB at 24 dollars (2 vCPUs, 80GB, 4TB transfer) and 8GB at 48 dollars. From November and December 2026 readings of Akamai pricing, checked 2026-12-13. Taxes extra. The Nanode costs 6 dollars in Jakarta and 7 dollars in Sao Paulo, so check your region.

Shared plans bill hourly, capped at the monthly price. Delete after a few hours and pay for a few hours. Run all month and pay the monthly rate.

Since 1 July 2026, G8 dedicated plans, GPU plans and extra IPv4 addresses bill every hour with no monthly cap. The meter does not stop. Check billing often and delete what you no longer use.

Transfer is pooled, overage 0.005 dollars per GB in most regions. Backups are 2 dollars a month for a Nanode, 5 dollars for 4GB. Dedicated CPU starts at 36 dollars for 4GB.

### Price at a glance

| Item | Detail |
| --- | --- |
| Free plan | None |
| Nanode 1GB | 5 dollars a month, 1 vCPU, 25GB storage, 1TB transfer |
| Nanode in Jakarta | 6 dollars a month |
| Nanode in Sao Paulo | 7 dollars a month |
| Shared 2GB | 12 dollars a month |
| Shared 4GB | 24 dollars a month, 2 vCPUs, 80GB storage, 4TB transfer |
| Shared 8GB | 48 dollars a month |
| Dedicated CPU 4GB | From 36 dollars a month |
| Backups | 2 dollars a month for Nanode, 5 dollars for 4GB |
| Transfer overage | 0.005 dollars per GB in most regions, pooled |
| Billing cap | Shared capped monthly, G8 dedicated, GPU and extra IPv4 uncapped since 1 July 2026 |
| Taxes | Extra |

## Responsible use

Keep the server updated, use SSH keys, run a firewall and limit access. An unpatched server can be taken over and used to attack others. Back up and test a restore. Watch uncapped hourly lines and delete unused servers.

## Linode vs alternatives

DigitalOcean is the closest rival, with small developer servers and a polished dashboard. Linode answers with pooled transfer and Akamai backing. Both are self managed. Check the official site for current DigitalOcean plans.

Vultr competes on many locations and server types. Linode is simpler, from 5 dollars shared to dedicated CPU from 36 dollars. Check the official Vultr site for pricing.

Oracle Cloud offers a broad catalogue beyond simple servers, suiting larger teams. Linode is plainer for one small server. Check the official Oracle Cloud site for pricing.

### Compare at a glance

| Point | Linode | DigitalOcean | Vultr | Oracle Cloud |
| --- | --- | --- | --- | --- |
| Cheapest server | Nanode 1GB at 5 dollars a month | Check official site | Check official site | Check official site |
| Free plan | No | Check official site | Check official site | Check official site |
| Management | Self managed Linux | Check official site | Check official site | Check official site |
| Transfer | Pooled, overage 0.005 dollars per GB in most regions | Check official site | Check official site | Check official site |
| Backups | Extra, from 2 dollars a month | Check official site | Check official site | Check official site |
| Vendor | Akamai | Check official site | Check official site | Check official site |

## Watch: Linode in action

No verified video is listed for this page. See https://www.linode.com for current Akamai Cloud pricing and plans.

## Frequently asked questions

The questions and answers for this page are stored in the page data and shown below this section.

## Source

Facts were checked against Akamai pricing pages reached from https://www.linode.com on 2026-12-13, using November and December 2026 readings. Prices exclude taxes and vary by region.
