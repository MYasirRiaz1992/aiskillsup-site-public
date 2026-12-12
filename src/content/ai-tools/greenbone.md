---
id: AIT-1297
title: Greenbone
slug: greenbone
description: "Greenbone is open source vulnerability scanning software, known through OpenVAS. Free Community Edition to self host, with paid Enterprise options."
category: ai-security-tools
subcategory: Vulnerability Scanning
topics: [vulnerability-scanning, openvas, network-security, open-source]
entities: [greenbone, openvas]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Greenbone free?
    a: "Yes, in part. The Greenbone Community Edition is free to download and self host, and OPENVAS FREE is a free virtual appliance. Both use the free Community Feed. Paid products add the Enterprise Feed and more features."
  - q: What is OpenVAS?
    a: OpenVAS is the open source vulnerability scanner at the heart of Greenbone products. The Community Edition was originally built as a community project named OpenVAS and is now developed mainly by Greenbone.
  - q: Is Greenbone an AI tool?
    a: "No. Greenbone is vulnerability scanning software, not generative AI. It has no prompt box and does not write text or chat with you. It runs security tests against systems and reports what it finds."
  - q: What is the difference between the Community Feed and the Enterprise Feed?
    a: "The Community Feed is free and covers widely used software. The paid Enterprise Feed is updated daily and adds tests for enterprise software from vendors such as Cisco, Microsoft and Palo Alto, plus more compliance checks."
  - q: How much do paid Greenbone products cost?
    a: "On the official site, OPENVAS BASIC costs 2,524 euros per year plus VAT, with a free trial of 14 days. OPENVAS SCAN is priced on request, so there is no single published starting price in US dollars."
  - q: What do I need to run OPENVAS FREE?
    a: "A computer running Windows, Linux or macOS with VMware Workstation Pro or Oracle VirtualBox. Greenbone lists minimum requirements of 2 CPUs and 5 GB of RAM for the virtual machine."
  - q: Does the free version include support?
    a: "No. OPENVAS FREE has no dedicated Greenbone support. Questions go to the Community Forum. Support is part of the larger paid products, such as OPENVAS SCAN."
  - q: Can Greenbone scan cloud and container systems?
    a: "Greenbone products focus on scanning networks, servers and endpoints. Paid products add options such as sensors for larger setups. Check the official product pages for the exact coverage of the product you plan to buy."
  - q: Is it legal to scan a network with Greenbone?
    a: "Only scan systems you own or systems you have clear written permission to test. Scanning other people's systems without permission can break the law and can disrupt their services."
  - q: Who is Greenbone best for?
    a: "Home users and learners can start with the free Community Edition or OPENVAS FREE. Small businesses usually need OPENVAS BASIC for enterprise software coverage. Larger organisations look at OPENVAS SCAN with sensors and support."
vendor: Greenbone AG
officialUrl: https://www.greenbone.net/en/openvasfree/
pricing:
  free: true
  currency: USD
platforms: [web, windows, linux, macos]
factsCheckedOn: 2026-12-12
alternatives: [prowler, kubescape, tracee]
kind: tool
---

## Summary

Greenbone makes vulnerability scanning software. Its best known product line is OpenVAS. You point the scanner at systems you own or are allowed to test. It runs security tests and reports known weaknesses, so you can fix them first.

The Community Edition is free to download and self host. OPENVAS FREE is a free ready made virtual appliance for private use and learning. Both use the free Community Feed. Paid products add the Enterprise Feed, daily updates, automation and support.

Be clear about one thing from the start. Greenbone is not generative AI. It has no prompt box, it does not chat, and it does not write text for you. It is security testing software that runs defined tests and reports results.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Vulnerability scanning for networks, servers and endpoints |
| Vendor | Greenbone AG |
| Free offer | Community Edition to self host, plus OPENVAS FREE virtual appliance, both with the Community Feed |
| Paid products | OPENVAS BASIC and OPENVAS SCAN with the Enterprise Feed |
| Paid price on official site | OPENVAS BASIC 2,524 euros per year plus VAT. OPENVAS SCAN price on request |
| Platforms | Web interface, virtual machine on Windows, Linux and macOS |
| Official site | https://www.greenbone.net/en/openvasfree/ |
| Facts checked on | 12 December 2026 |

## What is Greenbone

Greenbone is a German security company. It develops vulnerability management technology built around the OpenVAS scanner. The Community Edition was originally built as a community project named OpenVAS and is now developed mainly by Greenbone, under open source licences.

The OpenVAS Scanner runs vulnerability tests against target systems. A management service controls the scanner and stores results. A web interface lets you set up targets, start scans and read reports.

The tests come from a feed. The free Community Feed covers widely used software and is updated regularly. The paid Enterprise Feed is updated daily and adds enterprise software, for example Cisco, Microsoft and Palo Alto products, plus more compliance checks.

Today the products carry the OPENVAS brand. OPENVAS FREE is for private use. OPENVAS BASIC is the entry level paid product for small businesses. OPENVAS SCAN covers businesses of any size, with sensors and support.

## Features

1. **Vulnerability scanning.** The OpenVAS Scanner runs tests against hosts you choose and reports the weaknesses it finds.
2. **Community Feed.** The free feed supplies tests for the Community Edition and OPENVAS FREE, with regular updates.
3. **Enterprise Feed on paid products.** Daily updates, enterprise software coverage and extra compliance checks.
4. **Web interface.** Manage targets, scan tasks and reports from a browser.
5. **Ready made virtual appliance.** OPENVAS FREE comes as an OVA file for VMware Workstation Pro and Oracle VirtualBox. Import it and go straight to setup.
6. **Automation and sensors on paid products.** BASIC adds automatic scan starts, alerts and HTTPS certificate management. SCAN adds sensors and support.

## Use cases

1. **Checking a home network.** Find old software and open services on your own computers and router.
2. **Learning security testing.** A student runs the free appliance in a lab and learns how scans and reports work.
3. **Testing a small office network.** Scan servers and workstations on a schedule and fix the highest risks first.
4. **Checking a server before launch.** Scan a new server you own before it goes live and close the gaps.
5. **Verifying patches.** Rescan after patching to confirm weaknesses are gone.
6. **Preparing for an audit.** Use reports as evidence that systems are checked regularly.
7. **Watching certificate expiry.** Paid HTTPS certificate management flags certificates that need attention.
8. **Scanning several sites.** OPENVAS SCAN sensors cover networks in more than one location.

## Best for

1. **Home users and learners.** The free options cost nothing and teach real scanning skills.
2. **Small businesses.** OPENVAS BASIC adds enterprise coverage, automatic scans and alerts.
3. **Security teams that want open source.** Your team can inspect how the scanner core works.
4. **Larger organisations.** OPENVAS SCAN adds sensors, support and daily feed updates.

## How to use Greenbone

1. **Choose your edition.** Free Community Edition, OPENVAS FREE appliance, or a paid product for company systems.
2. **Install it.** Request the OPENVAS FREE download and import the OVA file into VMware Workstation Pro or Oracle VirtualBox. Minimum requirements are 2 CPUs and 5 GB of RAM.
3. **Finish the first setup.** Follow the setup wizard, create the web administrator account and change default passwords.
4. **Add your targets and scan.** Add only systems you own or are authorised to test, then start a scan.
5. **Read the report and fix issues.** Work by severity, patch or reconfigure, then scan again to confirm.

## How to get the best results

1. **Keep the feed updated.** Let the feed update before you scan, and scan on a regular schedule.
2. **Scan with permission and a plan.** Agree targets, timing and a contact person first.
3. **Start small.** Scan one test system before you scan a whole network.
4. **Fix by severity.** Close the most serious findings first.
5. **Rescan after every fix.** A finding is closed only when a new scan says so.

## Prompts to try

Greenbone has no prompt box. These four are planning prompts for a separate chatbot, to help you plan scans and explain results. Never paste passwords or private scan data into a chatbot.

1. **Plan a first scan.** "I run a small office with 20 computers that I own. Write a simple plan for a first vulnerability scan, including timing and who to inform."
2. **Explain a finding.** "Explain in plain words what an expired TLS certificate means and the usual steps to fix it."
3. **Rank the fixes.** "Here are finding types from my scan report with severity levels. Suggest an order to fix them in one working week."
4. **Write a summary for management.** "Turn these scan result counts into a short summary for a non technical manager, under 150 words, with three next steps."

## Pros and cons

**Pros:** the free options are genuinely free, the scanner core is open source, and the appliance is quick to import. Paid products add daily feed updates, enterprise coverage, automation and support. Everything can run inside your own network.

**Cons:** the free Community Feed does not cover enterprise software such as Cisco, Microsoft and Palo Alto products. OPENVAS FREE has no automatic scans, alerts or dedicated support, and the appliance itself cannot be updated. Self hosting takes Linux skills. Paid pricing is in euros, and SCAN is priced on request.

## Pricing

Greenbone pricing checked on the official site on 12 December 2026.

1. **Community Edition, free.** Open source software you self host, with the Community Feed. You provide the computer and upkeep.
2. **OPENVAS FREE, free.** A virtual appliance for private use, with the Community Feed and no dedicated support.
3. **OPENVAS BASIC, 2,524 euros per year plus VAT.** For small businesses, with the daily Enterprise Feed, enterprise coverage, automatic scans and alerts. Free trial of 14 days.
4. **OPENVAS SCAN, price on request.** For businesses of any size, with sensors and support.

The one published paid price is in euros and SCAN is priced on request, so this page states no starting price in US dollars. Check the official site before you buy.

## Responsible use

Scan only systems you own or have clear written permission to test. No exceptions. Scanning a network that is not yours can break the law and disrupt services other people depend on.

Agree the scope in writing first: target systems, dates, times and a contact person. Avoid fragile systems in busy hours, because scan traffic can slow or break weak devices.

Protect scan reports like passwords. A report maps the weaknesses in a network. Change default passwords and keep the scanner itself updated.

## Greenbone vs alternatives

**Prowler** checks cloud accounts and their settings. Greenbone scans networks, servers and endpoints. Choose Prowler for cloud configuration, Greenbone for the machines themselves.

**Kubescape** checks Kubernetes clusters and workloads. Greenbone scans the wider network around them.

**Tracee** watches systems while they run. Greenbone tests systems at scan time. The two answer different questions and can sit side by side.

### Compare at a glance

| Feature | Greenbone | Prowler | Kubescape | Tracee |
| --- | --- | --- | --- | --- |
| Main focus | Network vulnerability scanning | Cloud account checks | Kubernetes security | Runtime security |
| Free option | Yes, Community Edition and OPENVAS FREE | Check official site | Check official site | Check official site |
| Paid plans from | 2,524 euros per year plus VAT for OPENVAS BASIC | Check official site | Check official site | Check official site |
| Runs where | Self hosted, virtual appliance or paid appliance | Check official site | Check official site | Check official site |
| Best for | Scanning networks and servers you own | Cloud configuration reviews | Kubernetes clusters | Watching running systems |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Greenbone in action

No verified video is listed here, because video details could not be confirmed for this page. For official product information, setup instructions and the free download request, use the Greenbone site: [OPENVAS FREE on greenbone.net](https://www.greenbone.net/en/openvasfree/)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free Community Edition, OpenVAS, why Greenbone is not generative AI, the two feeds, paid pricing in euros, system requirements, support, coverage, legal scanning and who it suits best.

## Source

Facts and prices checked 12 December 2026 on the official Greenbone site. OPENVAS FREE product page, including the comparison of OPENVAS FREE, OPENVAS BASIC and OPENVAS SCAN: https://www.greenbone.net/en/openvasfree/ Greenbone documentation on the Community Edition and the OpenVAS Scanner: https://docs.greenbone.net/GSM-Manual/gos-22.04/en/architecture.html
