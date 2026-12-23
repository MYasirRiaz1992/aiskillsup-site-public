---
id: AIT-2246
title: Corelight
slug: corelight
description: "Corelight is an open network detection and response platform built on Zeek and Suricata, turning traffic into logs, files and evidence for security teams."
category: ai-security-tools
subcategory: Network Detection and Response
topics: [network detection and response, zeek, suricata, threat hunting]
entities: [corelight, zeek, suricata]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What is Corelight?"
    a: "Corelight is an open network detection and response platform. Its sensors transform network and cloud traffic into logs, extracted files, insights and evidence that security teams can hunt and investigate with."
  - q: "Is Corelight built on Zeek?"
    a: "Yes. Corelight was founded by the creators of Zeek, and its platform is built on Zeek with Suricata also named in official material checked in December 2026."
  - q: "Is Corelight free?"
    a: "No. There is no free plan in the readings checked on 13 December 2026. Corelight is sold by subscription and quote, while Zeek itself is the free alternative underneath it."
  - q: "How much does Corelight cost?"
    a: "There is no public list price. Pricing is quoted by sensor, throughput and deployment. Partner catalogue readings listed a 1 Gbps software sensor from 9,200 dollars a year, but other readings put an entry appliance near 19,000 dollars a year, so treat both as readings and get a written quote."
  - q: "What sensor types does Corelight offer?"
    a: "Readings checked in December 2026 list physical, virtual and cloud sensors. Official material also describes a cloud sensor software as a service option for Amazon Web Services."
  - q: "What is Corelight Investigator?"
    a: "Investigator is the Corelight application where analysts work with the evidence its sensors produce. Sensor output can also go to a security information and event management system or another analysis tool."
  - q: "Is Corelight an AI tool?"
    a: "Not at its core. The core is network evidence from Zeek and Suricata. The official home page carries customer wording about machine learning, AI functionality and AI generated summaries, so read any AI claim in the current product material before you rely on it."
  - q: "Does Corelight replace a SIEM?"
    a: "No. Corelight produces network evidence and can send it to Investigator, a SIEM, a data tool or storage. Downstream ingestion and storage in those systems cost extra and must be budgeted."
  - q: "Who should use Corelight?"
    a: "Security teams with skilled analysts who need deep network evidence across offices, data centres or cloud estates, and who want vendor sensors, updates and support rather than building everything on Zeek alone."
  - q: "What is the main alternative to Corelight?"
    a: "Zeek itself is the free alternative, and Suricata and Security Onion are also worth comparing. You trade vendor sensors, support and packaging for your own build and care work."
vendor: Corelight
officialUrl: https://corelight.com
pricing:
  free: false
  currency: USD
platforms: [web, cloud]
factsCheckedOn: 2026-12-13
alternatives: [zeek, suricata, security-onion]
kind: tool
---

## Summary

Corelight is an open network detection and response platform built on Zeek, with Suricata also part of the platform in official material. It was founded by the creators of Zeek. Sensors transform traffic into logs, extracted files, insights and evidence for Corelight Investigator or a SIEM. There is no free plan and no public list price, and published readings conflict, so a written quote matters. It is not AI at its core, although the official home page carries customer wording about machine learning and AI generated summaries.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Open network detection and response from network and cloud traffic |
| Vendor | Corelight |
| Founded by | The creators of Zeek |
| Built on | Zeek, with Suricata also named in official material |
| Sensors | Physical, virtual and cloud sensors in readings checked |
| Cloud option | Cloud sensor software as a service for Amazon Web Services in official material |
| Output | Logs, extracted files, insights and evidence |
| Investigation | Corelight Investigator, a SIEM, a data tool or storage |
| Price | No free plan, no public list price, quote by sensor and throughput |
| AI position | Not AI at the core, with machine learning and AI summary wording on the official home page |
| Official site | https://corelight.com |
| Facts checked on | 13 December 2026 |

## What is Corelight?

Corelight answers a hard question. When an alert fires, what really happened on the network? Firewall and endpoint logs rarely show the full conversation between machines, the files that moved, or the pattern over weeks.

The company was founded by the creators of Zeek, the network security technology that turns traffic into detailed structured records. Corelight packages that foundation into supported sensors and investigation tools. Official material also names Suricata, known for signature based intrusion detection, so analysts get deep records plus known pattern alerts.

Sensors are the collection layer. Readings list physical, virtual and cloud sensors. Official material describes a cloud sensor software as a service option for Amazon Web Services, giving cloud visibility without the customer managing the monitoring infrastructure alone.

Output can stream to Investigator, a SIEM, another data tool, or storage. That choice matters for cost, because the receiving system charges for ingestion and storage.

Corelight is a subscription with updates and support. Zeek itself is free, so with Corelight you pay for sensors, packaging, fleet care and vendor help. Value depends on scale and staffing.

Judge a trial on evidence quality, not on a feature list. Pick known incidents, busy periods and cloud workloads, then ask whether analysts can rebuild each story from the records alone. If the timeline has gaps, fix sensor placement before you sign a long term.

## Features

1. **Zeek based network evidence.** Traffic becomes detailed searchable logs. Good records turn a vague alert into a timeline.
2. **Suricata detection.** Official material names Suricata alongside Zeek. An alert plus surrounding Zeek evidence is easier to judge than an alert alone.
3. **Physical, virtual and cloud sensors.** Place collection where traffic flows, from site networks to cloud estates, with consistent evidence across locations.
4. **Extracted files and insights.** Sensors can extract files and produce custom insights, not only raw logs. Files often decide whether a connection was harmless.
5. **Corelight Investigator.** Work with evidence in Investigator, or stream output to a SIEM, data tool or storage.
6. **Subscription updates and support.** Updates and vendor support cover the sensor estate, saving staff time against a home built fleet.

## Use cases

1. **Threat hunting.** Hunters search network records for rare destinations, odd timing, new services or unusual volumes that no single alert would catch.
2. **Incident response.** Responders rebuild what a compromised machine talked to and which files moved.
3. **Cloud visibility.** A cloud sensor brings Amazon Web Services traffic evidence into normal investigation habits.
4. **Command channel checks.** Analysts look for repeated small connections to unfamiliar destinations that could signal control traffic from malware.
5. **Data movement review.** Teams measure large or unusual outbound transfers and tie them to hosts, users and times before they decide what happened.
6. **Alert enrichment.** A Suricata alert is checked against Zeek records and extracted files, so analysts can close noise faster and escalate real risk with proof.
7. **Long term forensics.** Stored evidence lets a team ask new questions months later.
8. **Coverage gap finding.** Sensor placement and traffic records show which network paths are watched and which paths still have no visibility.

## Best for

1. **Security teams with skilled analysts.** Rich evidence rewards people who know how to hunt and investigate. Without that skill, volume can become noise.
2. **Large or spread out estates.** Physical, virtual and cloud sensors suit organisations that need one evidence style across many locations.
3. **Teams that want Zeek with support.** You keep the Zeek foundation and pay for sensors, updates and vendor help instead of building the fleet alone.
4. **Organisations with a SIEM already.** Corelight can feed evidence into existing analysis and storage, as long as ingestion and retention costs are planned.

## How to use Corelight

1. **Map your traffic first.** List sites, data centres and cloud accounts, and mark where traffic can reach a sensor.
2. **Ask for a written quote.** State sensor count, throughput, deployment and term. The quote is the only price you can budget from.
3. **Deploy sensors in a trial area.** Start where traffic is representative and analysts can judge the evidence quality against real alerts and known activity.
4. **Choose the analysis home.** Decide what goes to Investigator, your SIEM and cheaper storage. Model ingestion cost first.
5. **Build hunt and response habits.** Give analysts named hunts, escalation rules and case notes standards, so evidence turns into decisions rather than a larger pile of logs.

## How to get the best results

1. **Size throughput honestly.** Measure busy hour traffic. Undersized sensors lose evidence.
2. **Budget the downstream cost.** SIEM ingestion and storage are extra and can cost more than the sensors.
3. **Keep Zeek skills in the team.** Analysts who understand Zeek records ask better questions and spot blind spots.
4. **Tune with real cases.** Review which alerts and insights led to action, then adjust collection and forwarding so useful evidence stays easy to find.
5. **Test cloud and site coverage together.** Run one exercise that crosses a site network and a cloud account, and confirm the evidence joins up in one timeline.

## Prompts to try

Corelight is not an AI chat tool, so these are hunt tasks, not chat prompts. Replace the bracketed parts with your own values.

1. **Rare destination hunt.** "List external destinations contacted by [one host] in the last [7 days], sorted by how few hosts contacted them, and note any extracted files." Good for finding quiet control channels.
2. **Alert with evidence.** "Take alert [alert name] from [date], pull the Zeek records around it, and write what happened in plain words with hosts and times." Good for faster triage.
3. **Large transfer review.** "Show the largest outbound transfers from [network range] this week, group by destination, and flag any owner you cannot name." Good for data movement checks.
4. **New service check.** "List services seen for the first time on [network range] in the last [14 days], with the first host and first time for each." Good for spotting change and shadow systems.

## Pros and cons

**Pros:** Founded by the creators of Zeek, with a deep record foundation. Physical, virtual and cloud sensors cover mixed estates. Logs, extracted files and insights support real investigation. Output can go to Investigator or your SIEM. Updates and support reduce fleet care.

**Cons:** No free plan, no public list price, and readings conflict. Downstream SIEM ingestion and storage cost extra. Skilled analysts are needed. Zeek itself is free, so a capable team may build cheaper and accept more care work. AI is not the core.

## Pricing

Corelight has no free plan and no public list price. Pricing is quoted by sensor, throughput and deployment, with subscription updates and support. No starting price is listed because readings conflict.

One partner catalogue reading listed a 1 Gbps software sensor from 9,200 dollars a year, or 23,500 dollars for three years, and AP200 hardware from 8,500 dollars plus subscription. Other readings put an entry appliance near 19,000 dollars a year. Bundles, terms or dates may differ. Get a written quote naming sensor type, throughput, term, updates, support and hardware.

Budget beyond the quote. SIEM ingestion, storage, traffic mirroring, cloud costs and analyst time are extra. Ask how price changes when throughput grows, when a new site or cloud account is added, and when retention rises. Those growth lines often decide the real three year cost.

| Plan | Price in USD | What you get |
|---|---|---|
| Free plan | None | No free plan in readings checked |
| Software sensor reading | From 9,200 a year for 1 Gbps | Partner catalogue, quote required |
| Three year reading | 23,500 for three years | Same catalogue, confirm bundle |
| AP200 hardware reading | From 8,500 plus subscription | Hardware only reading, subscription extra |
| Entry appliance reading | Near 19,000 a year | Other readings, conflicts above |
| SIEM and storage | Your cost | Ingestion, retention and analysis in downstream systems |

Prices checked on 13 December 2026. Confirm the current quote, bundle and term with Corelight or a partner before you commit.

## Responsible use

Monitor only networks you own or have written permission to watch. Evidence can reveal who talked to whom and which files moved, so limit access and set lawful retention.

Treat detections as leads to verify, not proof against a person. Check current official material before repeating any AI claim. Record blind network paths as risks.

## Corelight vs alternatives

**Zeek** is the free foundation. A skilled team can run it and keep control, while owning hardware, scaling and updates. Corelight adds vendor sensors and help.

**Suricata** is known for signature based detection and is named inside Corelight. Alone it suits a focused need. Corelight adds Zeek evidence and supported sensors.

**Security Onion** is a free and open monitoring platform with detection, logs, honeypots and cases on your hardware. Corelight suits larger estates wanting supported site and cloud sensors.

### Compare at a glance

| Feature | Corelight | Zeek | Suricata | Security Onion |
|---|---|---|---|---|
| Main job | Open network detection and response | Network traffic records | Intrusion detection | Network security monitoring platform |
| Price | Quote only, no free plan | Check official site | Check official site | Community edition free, Pro by quote |
| Sensors | Physical, virtual and cloud | You build and run them | You build and run them | You provide hardware and sensors |
| Investigation | Investigator or your SIEM | Your own tools | Your own tools | Built in cases and log search |
| Best for | Supported evidence at scale | Skilled teams building their own stack | Focused signature detection | Free platform on your hardware |

Check the official site for each tool before you choose, because features, licences and prices change.

## Watch: Corelight in action

No verified video is listed here. Start at https://corelight.com for current sensor, Investigator and cloud material, and check any AI claim there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions covering the Zeek foundation, pricing conflict, sensors, Investigator, AI position and alternatives.

## Source

Facts checked on 13 December 2026 against the official Corelight site, with sensor and pricing detail from December 2026 readings. Price readings conflict, so confirm a written quote before buying: https://corelight.com
