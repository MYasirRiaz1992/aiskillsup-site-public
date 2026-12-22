---
id: AIT-2222
title: GreyNoise
slug: greynoise
description: "GreyNoise classifies internet wide scanning noise, separating benign scanners from malicious IPs, with a free tier, alerts, blocklists and API access."
category: ai-security-tools
subcategory: Threat Intelligence Platforms
topics: [threat intelligence, ip reputation, internet scanning]
entities: [greynoise]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What does GreyNoise do?"
    a: "GreyNoise classifies internet wide scanning noise, telling benign scanners and known business services apart from malicious IP addresses."
  - q: "Is GreyNoise free?"
    a: "Yes, there is a free tier. It refreshes data every 8 hours, recalls up to 10 days, allows 3 alerts, 1 blocklist and up to 50 searches a week, with Community API access."
  - q: "What do paid GreyNoise plans cost?"
    a: "Prices are not published on the official plans page checked on 13 December 2026. Paid use is one platform licence plus at least one module, by sales quote."
  - q: "What are the GreyNoise paid tiers?"
    a: "The paid tiers read on 13 December 2026 are Standard, Advanced and Elite. They mainly differ in data freshness, recall period, alerts, blocklists, feeds and API access."
  - q: "Does GreyNoise charge per user?"
    a: "The official plans page says there is no per user licensing on paid plans. Standard also lists unlimited users, so the licence is for the platform and chosen modules."
  - q: "What is RIOT in GreyNoise readings?"
    a: "RIOT is the part of GreyNoise readings that gives context on known benign business services. It helps you avoid treating a known service address like an unknown scanner."
  - q: "What is GNQL?"
    a: "GNQL is the GreyNoise query language used to search its data. The plans page lists Enterprise and GNQL API access from the Standard tier upward."
  - q: "If an IP is not in GreyNoise, is it safe?"
    a: "No. Absence is not proof an IP address is safe. A targeted attacker may never scan broadly, so use other evidence too."
  - q: "Should I block an IP on one GreyNoise signal?"
    a: "No. Do not block on one signal alone. Check what the address did to your own systems, whether it is a known service, and whether blocking it could break real work."
  - q: "Who should use GreyNoise?"
    a: "Security teams and network defenders who face many scanning alerts and need fast benign or malicious context."
vendor: GreyNoise Intelligence
officialUrl: https://www.greynoise.io/plans
pricing:
  free: true
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-13
alternatives: [virustotal, shodan, censys]
kind: tool
---

## Summary

GreyNoise classifies internet wide scanning noise. Some scanner traffic comes from benign research and known business services. Some comes from malicious addresses looking for weak systems. GreyNoise helps security teams tell those apart and focus on real threats. A free tier covers occasional lookups. Paid tiers add fresher data, longer recall, more alerts and blocklists, feeds and wider API access, but prices are not published.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Classifies internet wide scanning noise as benign, malicious or known business service traffic |
| Vendor | GreyNoise Intelligence |
| Price | Free tier available. Paid prices are not published, contact sales |
| Free tier limits | Data every 8 hours, recall up to 10 days, 3 alerts, 1 blocklist, up to 50 searches a week |
| Paid tiers | Standard, Advanced and Elite |
| Paid licence model | One platform licence plus at least one intelligence module, no per user licensing |
| Intelligence modules | Triage, Investigate or Hunt |
| API | Community API on free, Enterprise and GNQL API on paid tiers |
| Platforms | Web and API |
| Official site | https://www.greynoise.io/plans |
| Facts checked on | 13 December 2026 |

## What is GreyNoise?

GreyNoise watches internet scanning and builds context about the addresses doing it. When your firewall reports a suspicious address, is it background noise, a known service, or malicious? GreyNoise answers that fast.

Alert volume is the problem. A public server can be scanned many times a day. Treating every scan as an attack drowns the team. Ignoring all scanning may miss a real attack. Good classification lets you close known noise and focus on malicious behaviour.

Readings also describe RIOT, which gives context on known benign business services. Blocking a known service can break mail flow, updates or a partner connection. A plain blocklist cannot tell you that.

Absence from GreyNoise is not proof an IP address is safe. A targeted attacker may never scan broadly, so that address may not appear. Use GreyNoise beside your own logs and other intelligence.

A note on older readings. Some older pages mention a Hunter plan at 299 dollars a month and a free limit of 50 lookups a day. Those conflict with the current official plans page checked on 13 December 2026, which lists Free, Standard, Advanced and Elite, up to 50 free searches a week, and no published paid prices. This page trusts the current official page and treats the older figures as stale.

## Features

1. **Scanning noise classification.** Labels addresses seen scanning widely, so you can separate background noise from activity that needs a closer look.
2. **Benign and malicious context.** You learn whether an address looks like a benign scanner, a known business service or a malicious actor, which changes what you do next.
3. **Search and GNQL queries.** Search the data directly. Paid tiers add GNQL, the GreyNoise query language, through the Enterprise and GNQL API.
4. **Alerts.** The free tier allows 3 alerts, Standard 10, Advanced 25 and Elite unlimited alerts.
5. **Blocklists and feeds.** Blocklists run from 1 on free to 3 on Standard, 10 on Advanced and unlimited on Elite. Advanced and Elite also add feeds.
6. **API and integrations.** Free includes the Community API and a Slack channel, with no service level agreement. Standard and above list all integrations.

## Use cases

1. **Triage a firewall alert.** Check a scanning address before opening a full investigation, and close known benign noise in minutes.
2. **Clean up a noisy alert queue.** Filter out known benign scanners so remaining alerts deserve human attention.
3. **Check a suspicious login source.** Before blocking an address, check whether it is a known service or a malicious scanner.
4. **Build a careful blocklist.** Build from malicious scanning data, then review so known business services stay reachable.
5. **Enrich security alerts.** Connect the API so every new address arrives with GreyNoise context already attached.
6. **Hunt for related activity.** Use GNQL on a paid tier to find addresses with similar scanning behaviour.
7. **Watch a new vulnerability.** When a serious flaw is published, watch for scanning that targets it.
8. **Teach new analysts.** Use real scanning examples to show noise, benign services and malicious behaviour apart.

## Best for

1. **Security operations teams.** High alert volume teams gain most, because fast classification cuts wasted investigations daily.
2. **Small teams with public servers.** A small team cannot chase every scan and needs help focusing on malicious addresses.
3. **Network defenders.** Firewall and blocklist owners get context that reduces the risk of blocking a known service.
4. **Analysts who automate.** The API, GNQL, feeds and integrations suit teams that enrich alerts automatically.

## How to use GreyNoise

1. **Start on the official plans page.** Go to https://www.greynoise.io/plans and read the current tiers. Begin free for occasional lookups.
2. **Look up an address from a real alert.** Search an IP address from your firewall or server logs and read the context, not only the label.
3. **Check for known business services.** If it is a known benign service, ask what would break if you blocked it.
4. **Compare with your own logs.** See what the address did, which ports it touched and whether anything succeeded.
5. **Decide and record the reason.** Close, watch or block, and write down why. On paid tiers, use alerts, blocklists, feeds and the API to repeat that decision.

## How to get the best results

1. **Never block on one signal.** Confirm with your logs and check for known services before a block that could break real work.
2. **Treat absence with care.** No record does not mean safe. Targeted attacks may not scan broadly.
3. **Mind data freshness.** Free data refreshes every 8 hours. If minutes matter, fresher paid tiers exist for that reason.
4. **Use recall on purpose.** Free and Standard recall up to 10 days, Advanced 30 days and Elite 90 days. Match the tier to your investigations.
5. **Automate the boring part.** Connect the API or integrations so context arrives with the alert.

## Prompts to try

GreyNoise is a lookup and query platform, not a chat assistant. These are four lookup tasks for the interface or GNQL on a paid tier. Replace the bracketed parts with your own values.

1. **Single address check.** "Look up [IP address] from last night's firewall alert. Is it benign, a known service or malicious, and when was it last seen?"
2. **Known service check.** "Check whether [IP address] belongs to a known business service before we block it, and note what might break."
3. **Similar scanners.** "Find addresses scanning for the same service as [IP address] in the last [7 days], grouped by classification."
4. **Blocklist review.** "Review our blocklist against GreyNoise context and flag any address that now looks like a known benign service."

## Pros and cons

**Pros:** context rather than a bare score, a real free tier with Community API access, and clear paid steps from data every 4 hours on Standard to hourly on Elite, with recall from 10 to 90 days. No per user licensing on paid plans. Alerts, blocklists, feeds, GNQL and integrations fit existing tools.

**Cons:** paid prices are not published, so budgeting needs a sales quote. Free data refreshes every 8 hours, with up to 50 searches a week and no service level agreement. Paid use needs a platform licence plus a module. A targeted attacker may not appear, and absence is not proof of safety.

## Pricing

Free and three paid tiers were read on the official plans page on 13 December 2026. Paid prices are not published. Paid use is one platform licence plus at least one module, from Triage, Investigate or Hunt, with no per user licensing.

| Plan | Price in USD | Data freshness | Recall | Alerts and blocklists | Searches and access |
|---|---|---|---|---|---|
| Free | 0 | Every 8 hours | Up to 10 days | 3 alerts, 1 blocklist | Up to 50 searches a week, Community API, Slack channel, no SLA |
| Standard | Contact sales | Every 4 hours | 10 days | 10 alerts, 3 blocklists | Unlimited searches and users, Enterprise and GNQL API, all integrations |
| Advanced | Contact sales | Every 2 hours | 30 days | 25 alerts, 10 blocklists, feeds | Platform licence plus at least one module |
| Elite | Contact sales | Hourly | 90 days | Unlimited alerts and blocklists, feeds | Platform licence plus at least one module |

Prices checked on 13 December 2026. Older Hunter readings at 299 dollars a month with 50 free lookups a day conflict with this page and are stale.

## Responsible use

Blocking an address can cut off mail, updates, payments or a partner service, so check context and your own logs first. Never block on one signal, and never treat absence as proof of safety. Keep investigations lawful, follow your organisation rules, and share evidence with its check date, because classifications change.

## GreyNoise vs alternatives

**VirusTotal** checks files, URLs and addresses against many engines. Choose it for known bad files or links. Choose GreyNoise for benign, known service or malicious scanner context.

**Shodan** maps devices and services exposed on the internet. Choose Shodan to understand exposure. Choose GreyNoise to classify the scanners probing that exposure.

**Censys** maps internet exposed assets. Choose Censys for a wide view of exposed systems. Choose GreyNoise when alert triage is the daily pain.

### Compare at a glance

| Feature | GreyNoise | VirusTotal | Shodan | Censys |
|---|---|---|---|---|
| Main job | Classify scanning noise | Check files, URLs and addresses | Map exposed devices and services | Map exposed assets |
| Price | Free tier, paid by quote | Check official site | Check official site | Check official site |
| Best question | Is this scanner benign or malicious? | Is this file or link known bad? | What is exposed here? | What is our attack surface? |
| API access | Community API free, Enterprise and GNQL API paid | Check official site | Check official site | Check official site |
| Best for | Alert triage and blocklist context | Quick reputation checks | Exposure research | Attack surface review |

Check each official site before you choose, because features and prices change.

## Watch: GreyNoise in action

No verified video is listed here. Start with https://www.greynoise.io/plans, then search YouTube for a current GreyNoise triage walkthrough showing a real alert being checked.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what GreyNoise does, the free tier, unpublished paid prices, the paid tiers, per user licensing, RIOT context, GNQL, the limits of absence, blocking with care and who should use it.

## Source

Facts checked on 13 December 2026 against the official GreyNoise plans page. Older Hunter pricing readings conflict with it and are stale. Check again before buying: https://www.greynoise.io/plans
