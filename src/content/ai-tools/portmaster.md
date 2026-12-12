---
id: AIT-1546
title: Portmaster
slug: portmaster
description: "Portmaster is a free open source application firewall for Windows and Linux. It blocks trackers, secures DNS and shows every app connection."
category: ai-security-tools
subcategory: Application Firewall
topics: [firewall, privacy, network monitor, dns, tracker blocking]
entities: [portmaster, safing, ivpn]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Portmaster free?"
    a: "Yes. The core privacy features are free forever and there is no trial clock. The free plan includes the Privacy Filter, Secure DNS, the Network Monitor and per app firewall rules."
  - q: "How much does Portmaster Plus cost?"
    a: "Portmaster Plus costs 40 EUR per year. It adds Network History, Bandwidth Visibility and Weekly Reports, and it covers up to 5 devices."
  - q: "How much does Portmaster Pro cost?"
    a: "Portmaster Pro costs 8 EUR per month or 80 EUR per year. It adds the SPN, the Safing Privacy Network, and it covers up to 5 devices. There is no free SPN trial."
  - q: "Which systems does Portmaster run on?"
    a: "Portmaster runs on Windows and Linux. There is no macOS version and no mobile version yet, although both are planned."
  - q: "Is Portmaster open source?"
    a: "Yes. Portmaster is free and open source software, so anyone can read the code and check what it does."
  - q: "What is the SPN?"
    a: "The SPN is the Safing Privacy Network. It routes each connection through multiple hops, lets you choose the exit country, and supports multiple identities. It is part of the Pro plan."
  - q: "Does Portmaster block ads and trackers?"
    a: "Yes. The Privacy Filter uses filter lists to block ads, trackers and malware domains for every app on the computer, not only for the web browser."
  - q: "How can I pay for Portmaster?"
    a: "Safing accepts card payments, PayPal, cash, BTC and XMR. Cash and crypto payments help if you do not want your name on the payment."
  - q: "Who makes Portmaster?"
    a: "Portmaster is made by Safing. Safing was acquired by IVPN in December 2024."
  - q: "Is Portmaster an AI tool with a prompt box?"
    a: "No. Portmaster is not generative AI and it has no prompt box. It is a firewall and privacy tool that watches and controls the network connections your apps make."
vendor: Safing
officialUrl: https://safing.io/
pricing:
  free: true
  currency: EUR
platforms: [windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [pi-hole, crowdsec, fail2ban]
kind: tool
---

## Summary

Portmaster is a free open source application firewall for Windows and Linux. It shows every connection your apps make, blocks ads, trackers and malware domains with filter lists, and encrypts your DNS lookups. The core privacy features are free forever with no trial. Paid plans add history and reports, or the SPN privacy network on Pro.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Application firewall, tracker blocker, Secure DNS and network monitor |
| Vendor | Safing, acquired by IVPN in December 2024 |
| Free plan | Yes, core privacy features free forever, no trial |
| Paid plans | Plus 40 EUR per year, Pro 8 EUR per month or 80 EUR per year |
| Platforms | Windows and Linux, macOS and mobile planned |
| Licence | Open source |
| Official site | https://safing.io/ |
| Facts checked on | 12 December 2026 |

## What is Portmaster?

Portmaster is a privacy tool made by Safing. Most computers talk to the internet far more than their owners expect. Apps check for updates, send usage data, load ads and contact tracking servers in the background, often without asking.

Portmaster sits on your Windows or Linux computer and watches network traffic app by app. You can see which program opened a connection, which domain it contacted, and how much data moved. You can then allow or block connections for a single app, or block whole groups of domains with the built in filter lists.

Three ideas sit at the centre of the free plan. The Privacy Filter blocks ads, trackers and malware domains across the whole system. Secure DNS encrypts your DNS lookups, so your internet provider cannot easily read them. The Network Monitor shows live connections in plain language.

Portmaster is not generative AI. It has no prompt box and does not write text or answer questions. It is a security and privacy tool that helps you control what software on your own machine shares. Safing was acquired by IVPN in December 2024. There is no macOS or mobile version yet, although both are planned. That limit matters if your household mixes systems, because one Portmaster licence plan can cover up to 5 devices only where the app can run. A Windows desktop and a Linux laptop in the same home can share the paid plan, while a Mac or a phone in that home needs a different tool for now.

## Features

1. **Privacy Filter.** Filter lists block ads, trackers and malware domains for every app, including apps that ignore browser extensions.
2. **Secure DNS.** DNS lookups are encrypted, hiding site names from your local network and internet provider.
3. **Network Monitor.** A live view shows each app, its connections, the domains it contacts and the data it sends.
4. **Per app firewall rules.** Allow one program online, block another completely, or block only certain domains for a single app.
5. **Network History and reports on Plus.** Plus keeps a history of past connections, adds Bandwidth Visibility, and sends Weekly Reports.
6. **SPN on Pro.** The Safing Privacy Network routes each connection through multiple hops, with a choice of exit country and multiple identities.

## Use cases

1. **Stopping trackers in desktop apps.** Block tracking domains once and every installed app stops reporting to them, not only the browser.
2. **Seeing what a new app does.** Watch a new download in the Network Monitor for a day and block silent data collection.
3. **Cutting background data use.** On a limited connection, find which apps sync in the background and block them for now.
4. **Protecting DNS on public WiFi.** In a cafe or hotel, Secure DNS keeps site lookups encrypted from others on the network.
5. **Keeping a work app offline.** Block a writing app that pushes cloud features, while browser and mail stay online.
6. **Checking a suspicious program.** The monitor shows whether an unknown program contacts unusual domains.
7. **Reviewing a week of activity.** A Plus user reads the Weekly Report, then tightens rules where needed.
8. **Hiding location per app with the SPN.** A Pro user routes one app through a chosen exit country while others stay normal.

## Best for

1. **Privacy minded Windows and Linux users.** The free plan covers the essentials with no trial clock.
2. **People who distrust background traffic.** The Network Monitor shows exactly which apps contact which servers.
3. **Users on public or shared networks.** Secure DNS and tracker blocking help on cafe, hotel and campus networks.
4. **Pro users who want more than a VPN.** The SPN routes connections one by one through multiple hops, beyond a single tunnel.

## How to use Portmaster

1. **Download it from safing.io.** Choose the Windows or Linux version and install it. Core features need no payment.
2. **Let it watch for a while.** Open your usual apps and study the Network Monitor.
3. **Turn on the Privacy Filter lists.** Enable lists for ads, trackers and malware, then check important sites still work.
4. **Set rules for individual apps.** Block apps with no reason to be online, or block only their tracking domains.
5. **Review and refine.** Check the monitor after installing new software. On Plus, read the Weekly Report.

## How to get the best results

1. **Start with watching, not blocking.** A day of observation teaches you what normal looks like. Later rules break less.
2. **Change one thing at a time.** If an app stops working, you will know which rule caused it.
3. **Use filter lists first.** They cover common trackers and malware domains. Save your own rules for odd cases.
4. **Keep Secure DNS on.** Encrypted lookups protect you on every network, including at home.
5. **Check again after big installs.** New software often brings new background services.

## Prompts to try

Portmaster has no prompt box, so there is nothing to type a prompt into. These four plain language tasks are the closest equivalent.

1. **Show me what phones home.** Open the Network Monitor, leave your usual apps running for an hour, and list every domain you do not recognise. Good for a first privacy audit.
2. **Block trackers everywhere.** Turn on the Privacy Filter lists for ads and trackers, then visit your usual sites and confirm they still load. Good for system wide blocking.
3. **Take one app offline.** Pick an app that works fine without the internet and block its connections completely. Good for stopping update nags and silent syncing.
4. **Protect my lookups on public WiFi.** Turn on Secure DNS before joining a cafe or hotel network and confirm it stays on. Good for travel and shared housing.

## Pros and cons

**Pros:** core privacy features are free forever with no trial, the code is open source, and the monitor explains traffic app by app. Tracker blocking covers the whole system, Secure DNS is included, and payment options include cash, BTC and XMR. Plus and Pro cover up to 5 devices.

**Cons:** there is no macOS or mobile version yet. History, Bandwidth Visibility and Weekly Reports need Plus. The SPN needs Pro with no free trial. Strict rules can break an app until you loosen the right setting.

## Pricing

Prices checked 12 December 2026 on the official site, in euros.

- **Free, 0 EUR.** The core privacy features are free forever with no trial. This includes the Privacy Filter with ad, tracker and malware filter lists, Secure DNS, the Network Monitor and per app firewall rules.
- **Plus, 40 EUR per year.** Everything in Free, plus Network History, Bandwidth Visibility and Weekly Reports. Covers up to 5 devices.
- **Pro, 8 EUR per month or 80 EUR per year.** Everything in Plus, plus the SPN, the Safing Privacy Network, with multi hop routing per connection, a choice of exit country and multiple identities. Covers up to 5 devices. There is no free SPN trial.

Safing accepts card payments, PayPal, cash, BTC and XMR, so you can pay without linking the purchase to your name.

### Yearly price at a glance

| Plan | Price |
|---|---|
| Free | 0 EUR |
| Plus | 40 EUR per year |
| Pro | 80 EUR per year, or 8 EUR per month |

Yearly prices in euros, checked 12 December 2026. Check the official site before you pay, because prices can change.

## Responsible use

Blocking connections can break updates, licence checks and safety features in other software, so test important apps after you tighten rules. Keep your operating system and security software updated through channels you trust.

A firewall is one layer, not the whole defence. Portmaster does not replace careful downloads, strong passwords or backups. The SPN can hide your location from sites you visit, but it does not make you anonymous in every way. Respect the rules of the networks and services you use.

## Portmaster vs alternatives

**Pi-hole** blocks ads and trackers for a whole home network, answering DNS for every device including phones and smart TVs. Portmaster works on one Windows or Linux machine, but it sees traffic app by app and can block a single program.

**CrowdSec** is a security engine for servers. It watches logs, detects attacks such as password guessing, and shares signals so known bad addresses get blocked. Portmaster protects your own desktop instead.

**Fail2ban** also guards servers, banning addresses that fail to log in too many times. It does nothing about trackers, DNS privacy or desktop apps, where Portmaster is the right tool.

### Compare at a glance

| Feature | Portmaster | Pi-hole | CrowdSec | Fail2ban |
|---|---|---|---|---|
| Main job | Application firewall and privacy | Network wide ad and tracker blocking | Server intrusion prevention | Banning addresses after failed logins |
| Runs on | Windows and Linux desktops | A device on your home network | Servers | Servers |
| Free plan | Yes, core features free forever | Check official site | Check official site | Check official site |
| Paid plans | Plus 40 EUR per year, Pro 80 EUR per year | Check official site | Check official site | Check official site |
| Per app rules | Yes | No | No | No |
| Best for | Desktop privacy and control | Whole home blocking | Protecting public servers | Stopping login attacks |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Portmaster in action

No verified video is listed here yet. Check the official site at https://safing.io/ for current guides and walkthroughs from Safing.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Plus and Pro pricing, platforms, open source status, the SPN, tracker blocking, payment options, ownership and the lack of a prompt box.

## Source

Facts and prices checked 12 December 2026 against the official Safing site. Check again on the official site before publishing: https://safing.io/
