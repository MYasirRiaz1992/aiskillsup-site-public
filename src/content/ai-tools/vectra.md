---
id: AIT-2097
title: Vectra AI
slug: vectra
description: "Vectra AI is an enterprise detection platform for network, identity and cloud attacks. Paid only, priced by quote with no free plan."
category: ai-security-tools
subcategory: Network Detection and Response
topics: [network detection, identity security, cloud security]
entities: [vectra ai, attack signal intelligence, mitre att&ck]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Vectra AI free?"
    a: "No. Vectra AI has no free plan and no self serve signup. Evaluation starts through sales."
  - q: "How much does Vectra AI cost?"
    a: "Vectra does not publish a price list on its official site. Quotes depend on coverage, sensors, cloud scope and services."
  - q: "What does Vectra AI detect?"
    a: "Attacker behavior across network, identity, SaaS and cloud, including lateral movement and account abuse."
  - q: "Is Vectra an endpoint tool?"
    a: "No. It is mainly network, identity and cloud detection. Most teams pair it with EDR."
  - q: "Does Vectra need agents?"
    a: "Network coverage is agentless through sensors and integrations. Cloud and identity sources connect by API and logs."
  - q: "Can Vectra see encrypted traffic?"
    a: "It analyses metadata and behavior patterns, so it can flag suspicious encrypted sessions without decrypting payloads."
  - q: "Who is Vectra built for?"
    a: "Enterprise security teams with hybrid networks, cloud estates and a SOC or managed detection service."
  - q: "What is Attack Signal Intelligence?"
    a: "Vectra name for its detection, triage and prioritisation engine across attack surfaces."
  - q: "What are the main limits?"
    a: "Quote only pricing, enterprise cost and effort, sensor placement work, and no host level blocking on its own."
  - q: "What should I check before buying?"
    a: "Run a proof of concept, map blind segments, confirm licence sizing and agree response authority."
vendor: Vectra AI
officialUrl: https://www.vectra.ai/platform/ai-cybersecurity-platform
pricing:
  free: false
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [darktrace, crowdstrike, sentinelone]
kind: tool
---

## Summary

Vectra AI is an enterprise security platform that watches network, identity, SaaS and cloud activity for attacker behavior. It scores and prioritises detections so a security team can see which hosts and accounts need action first. Vectra calls this Attack Signal Intelligence.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Network, identity and cloud threat detection |
| Vendor | Vectra AI |
| Free plan | No free plan. Demo and evaluation through sales |
| Paid plans from | Quote only on the official site |
| Covers | Network, identity, Microsoft 365, cloud, IoT and OT |
| Platforms | Web console with sensors and cloud integrations |
| Official site | https://www.vectra.ai/platform/ai-cybersecurity-platform |
| Facts checked on | 13 December 2026 |

## What is Vectra AI?

Vectra AI is an enterprise security platform that watches network, identity, SaaS and cloud activity for attacker behavior. It scores and prioritises detections so a security team can see which hosts and accounts need action first. Vectra calls this Attack Signal Intelligence.

The honest starting point is fit. This page states the free plan, pricing model and main limits plainly, checked 13 December 2026, so you can judge whether the tool matches your team size, budget and workflow before a sales call or purchase.

## Features

1. **Attacker behavior detection.** Looks for reconnaissance, lateral movement, command and control and exfiltration patterns rather than only known malware.
2. **Entity scoring.** Hosts, accounts and workloads get risk scores so analysts start with the most urgent cases.
3. **Hybrid coverage.** Network sensors and cloud integrations cover data centre, campus, branch, SaaS and public cloud activity.
4. **Identity detection.** Watches directory and identity signals for misuse, privilege abuse and suspicious authentication.
5. **Investigation context.** Detections are stitched into an attack story with timeline and related entities.
6. **Response integrations.** Works with SIEM, SOAR, EDR and firewall tools so teams can contain hosts and accounts.

## Use cases

1. **Finding lateral movement.** An attacker moves from a workstation to a server. Vectra links the behavior to one entity story.
2. **Watching encrypted traffic.** Metadata analysis can flag suspicious sessions without decrypting every payload.
3. **Protecting cloud workloads.** Security staff monitor AWS, Azure and Google Cloud control plane activity beside network traffic.
4. **Spotting account abuse.** A service account behaves in a new way at an odd hour. Identity detection raises it for review.
5. **Prioritising a busy SOC.** Analysts work the highest scored entities first instead of reading every low level alert.
6. **Covering IoT and OT.** Devices that cannot run endpoint agents still appear through network behavior.
7. **Hunting AI agent misuse.** Newer platform features aim to discover AI agents and flag abuse of their access.
8. **Proving resilience.** Reports show coverage and exposure trends for leadership and auditors.

## Best for

1. **Enterprise security teams.** The platform is built for large hybrid estates and a staffed SOC or managed service.
2. **Hybrid cloud organisations.** Network, identity and cloud signals sit in one investigation view.
3. **Teams drowning in alerts.** Scoring and stitching help separate real attacks from background noise.
4. **Sites with IoT or OT.** Agentless network visibility covers devices that cannot take endpoint software.

## How to use Vectra AI

1. **Book a demo.** Talk to sales about network size, cloud accounts, identity sources and sensor placement.
2. **Deploy sensors and integrations.** Place physical or virtual sensors and connect cloud, identity and Microsoft 365 sources.
3. **Baseline the estate.** Let the platform learn normal entities, services and traffic patterns.
4. **Work prioritised detections.** Investigate scored hosts and accounts, then contain through connected tools.
5. **Tune and report.** Adjust coverage, review exposure trends and feed signal into SIEM or SOAR.

## How to get the best results

1. **Size coverage honestly.** Price and value depend on protected IPs, sensors and cloud scope. Count them before the quote.
2. **Pair with EDR.** Vectra watches behavior across the network. Endpoint tools still matter for host level blocking.
3. **Plan sensor placement.** Blind network segments stay blind. Map traffic paths with network engineers first.
4. **Define response authority.** Decide who can isolate a host or disable an account before the first real incident.
5. **Ask for a proof of concept.** Test detections, false positives and analyst workflow in your own estate.

## Prompts to try

These four prompts are ready to paste into your AI assistant. Replace the bracketed parts with your own details.

1. **Incident brief.** "Turn these detections into a brief with timeline, affected entities, unknowns and next actions: [paste details]."
2. **Coverage review.** "List network segments, cloud accounts and identity sources with no detection coverage and rank the gaps."
3. **SOC runbook.** "Write a runbook for a high scoring host that covers triage, containment, evidence and escalation."
4. **Board summary.** "Summarise this month of detections for leadership in plain words, with exposure trends and decisions needed."

## Pros and cons

**Pros:** strong focus on attacker behavior, one view across network, identity and cloud, entity scoring that helps busy teams, agentless coverage for IoT and OT, and integrations with the wider security stack.

**Cons:** there is no free plan, no self serve signup and no public price list on the official site. It is enterprise software, so cost and deployment effort put it out of reach for small teams. Sensors and coverage sizing matter, and it is not endpoint protection or a log archive on its own.

## Pricing

Vectra AI is paid only and quote based. The official site does not publish a price list. December 2026 readings point to an AWS Marketplace listing with Base and Pro package units, but the unit scope is not a whole company price, so this page does not list a starting price. Expect the quote to depend on protected IPs, sensors, cloud and identity scope, support and any managed service.

### Price at a glance

| Plan | Price |
|---|---|
| Free plan | 0 |
| Public starting price | 0 |

Prices checked 13 December 2026. Check the official site before you pay, because prices, regions and taxes change.

## What to check before you buy

Before buying Vectra, map the estate you actually need to watch: network segments, cloud accounts, identity providers, SaaS tools and OT or IoT areas. Blind spots in sensor placement become blind spots in detection. Run a proof of concept and judge detection quality, false positive rate and how clearly the console explains an incident to a junior analyst. Confirm licence sizing in writing, including protected IPs, sensors, cloud scope, support level and managed service boundaries. Agree response authority before go live, so containment does not wait for a meeting. Compare total cost with the staff time saved and the risk reduced, not with a single marketplace unit price.

## Responsible use

Network detection sees sensitive metadata about staff and systems. Limit console access, document monitoring in policy, and set retention rules. Use detections to investigate, not to accuse. Keep patching, MFA, backups and endpoint protection in place, because detection after entry is only one layer.

## Vectra AI vs alternatives

**Darktrace** is uses self learning AI for network and email threat detection. It suits teams that want anomaly led detection. Vectra puts more weight on attacker behavior models and entity scoring.

**CrowdStrike** is starts from endpoint protection and expands into identity and cloud security. It can block on the host. Vectra watches network and identity behavior across the estate.

**SentinelOne** is an endpoint platform with autonomous response. It protects devices directly. Vectra adds network level visibility for devices and traffic endpoints cannot see.

### Compare at a glance

| Feature | Vectra AI | Alternative 1 | Alternative 2 | Alternative 3 |
|---|---|---|---|---|
| Free plan | No | Check official site | Check official site | Check official site |
| Paid plans from | Quote only | Check official site | Check official site | Check official site |
| Best for | Network, identity and cloud detection | Self learning threat detection | Endpoint led security | Endpoint response |
| Agentless network view | Yes | Check official site | Check official site | Check official site |

Rival prices change often, so check the official site for each alternative before you buy.

## Watch: Vectra AI in action

Vectra publishes platform tours and demos on vectra.ai. Start from the platform page linked in the Source section and ask for a demo using a hybrid network scenario.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main uses, limits and who should use Vectra AI.

## Source

Facts checked 13 December 2026 against the official Vectra AI platform page. Pricing is quote only there, so no starting price is listed. Official site: https://www.vectra.ai/platform/ai-cybersecurity-platform
