---
id: AIT-2245
title: ExtraHop
slug: extrahop
description: "ExtraHop RevealX is an enterprise network detection and response platform with packet analysis, asset discovery and investigation. Paid, quote only."
category: ai-security-tools
subcategory: Network Detection and Response
topics: [network detection and response, packet analysis, threat investigation]
entities: [extrahop, revealx, revealx 360]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is ExtraHop free?"
    a: "No. There is no free plan in the readings checked on 13 December 2026. RevealX is a paid enterprise platform, and pricing is by quote with no public full price."
  - q: "What does ExtraHop RevealX do?"
    a: "RevealX is a network detection and response platform. Sensors watch a copy of network traffic, analyse packets and protocols, discover assets and identities, and help analysts investigate detections with transaction and packet evidence."
  - q: "What is the difference between RevealX 360 and RevealX Enterprise?"
    a: "RevealX 360 is the SaaS service with a cloud hosted console and record store. RevealX Enterprise is the self managed form, where your team runs more of the platform itself."
  - q: "Does ExtraHop need agents on every machine?"
    a: "No. The official site describes passive sensors that ingest a copy of traffic from data centres, cloud and virtual environments. You still need sensor coverage where the traffic actually flows."
  - q: "Can ExtraHop read all encrypted traffic?"
    a: "Do not read the claim that way. ExtraHop says it decrypts traffic out of band for analysis, including TLS 1.3 with perfect forward secrecy, and uses encrypted traffic analysis. Coverage still depends on deployment, keys, protocols and where sensors can see traffic."
  - q: "How is RevealX 360 priced?"
    a: "December 2026 readings say SaaS pricing is driven by discovered devices, daily record ingest capacity and record lookback of 30, 90 or 180 days. Ask for a written quote for your estate."
  - q: "How is RevealX Enterprise priced?"
    a: "Readings checked say Enterprise pricing is based on discovered devices and does not include record capacity in the same way. Storage, sensors and running costs need separate planning."
  - q: "Are the AWS Marketplace figures the full price?"
    a: "No. Figures seen include 15,000 dollars for a flow log dimension over 12 months and 100,000 dollars for a RevealX 360 packet dimension, plus hourly sensor figures. They conflict as a total and look like components, not a complete enterprise price."
  - q: "Is ExtraHop an AI tool?"
    a: "Not at its core. It is a network detection and response platform. Machine learning supports detection and analysis, but the product stands or falls on sensors, coverage, records and analyst workflow."
  - q: "Who should skip ExtraHop?"
    a: "Small teams with a small network and no budget for sensors, storage and quote based licensing should look elsewhere first. It is built for enterprise estates with hybrid or cloud traffic to watch."
vendor: ExtraHop
officialUrl: https://www.extrahop.com
pricing:
  free: false
  currency: USD
platforms: [web, cloud, self-hosted]
factsCheckedOn: 2026-12-13
alternatives: [darktrace, vectra, security-onion]
kind: tool
---

## Summary

ExtraHop RevealX is an enterprise network detection and response platform. Sensors watch a copy of your network traffic. They analyse packets and protocols, discover assets and identities, and turn suspicious behaviour into detections an analyst can investigate. RevealX 360 is the SaaS form. RevealX Enterprise is the self managed form. There is no free plan and no public full price. Pricing is by quote, so budget talks start with the vendor, not a price page.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Network detection and response from packet and protocol analysis |
| Vendor | ExtraHop |
| Product | RevealX |
| Forms | RevealX 360 SaaS and RevealX Enterprise self managed |
| Price | Quote only, no free plan and no public full price |
| SaaS pricing drivers | Discovered devices, daily record ingest and lookback |
| Lookback options | 30, 90 or 180 days in December 2026 readings |
| Collection | Passive sensors watching a copy of traffic |
| Investigation | Cases, identities, assets, transactions and packets |
| Encrypted traffic | Out of band decryption claims, with deployment limits |
| Official site | https://www.extrahop.com |
| Facts checked on | 13 December 2026 |

## What is ExtraHop?

ExtraHop is the vendor. RevealX is the platform most buyers mean when they say the name. It sits in the network detection and response category, often shortened to NDR. The job is simple to state and hard to do well. Watch traffic across data centres, cloud accounts, branches and virtual networks. Work out which devices and users are present. Spot behaviour that looks like an attack. Give analysts enough evidence to prove what happened and what to do next.

The official site says ExtraHop passively ingests a copy of traffic across on premises, cloud and virtual environments. Physical and virtual sensors meet traffic where it lives. Endpoint tools only see machines where an agent can run. A printer, camera or rogue workload may never carry an agent. It still talks on the network, and RevealX reads that talk.

Protocol depth is the other half of the pitch. ExtraHop says it decodes layers 2 through 7, across more than 90 protocols in readings checked. It aims to rebuild transactions, not just count bytes. A database query or authentication request carries more meaning than a flow record alone.

There are two main forms. RevealX 360 is delivered as a service, with sensors sending records and metadata to a cloud hosted console and record store. RevealX Enterprise is self managed, for teams that want or need to run the platform themselves. Either way, this is enterprise software. Sensor placement, traffic mirroring, storage and licence sizing are project work, not a five minute install.

Machine learning supports detection. Still, AI is not the core product. Coverage comes first. A sensor that cannot see a segment cannot detect attacks there.

## Features

1. **Packet and protocol analysis.** Sensors process copied traffic and rebuild transactions across many protocols. Analysts can move from a detection to the records and packets behind it, instead of trusting an alert label alone.
2. **Asset and identity discovery.** RevealX continuously discovers and classifies devices and workloads it sees on the wire, including unmanaged systems. Identity context helps link traffic to accounts, which matters during credential abuse cases.
3. **Behaviour based detection.** Detections flag patterns such as lateral movement, privilege escalation and living off the land techniques. The official material also names command and control, ransomware behaviour and abnormal user activity.
4. **Investigation workflow.** Cases gather detections, assets, identities, transactions and packet evidence in one place. Good cases shorten the path from first alert to a decision that a manager can defend.
5. **Encrypted traffic handling.** ExtraHop says it decrypts traffic out of band for analysis, including TLS 1.3 with perfect forward secrecy, and also uses encrypted traffic analysis. Read the limits section below before you repeat any claim in a board paper.
6. **Hybrid and cloud coverage.** Sensors and cloud integrations cover data centres, branches and public cloud traffic, including packet mirroring in AWS and Google Cloud in official material. One console view helps when an incident crosses those boundaries.

## Use cases

1. **Lateral movement hunt.** An analyst follows one compromised account across servers, checking each authentication and file share transaction in time order.
2. **Ransomware early warning.** A team watches for odd encryption behaviour, mass file access and command and control traffic before damage spreads.
3. **Unmanaged device discovery.** Security staff list cameras, printers and rogue workloads that no endpoint tool reports, then assign owners.
4. **Cloud workload investigation.** Responders trace traffic between cloud instances and containers when flow logs show connections but not content.
5. **Credential abuse review.** A hunter checks where one account logged in, from which hosts, and whether the pattern matches normal work.
6. **Incident scope building.** During a breach, analysts use records and lookback to find every asset that talked to a known bad destination.
7. **Network performance checks.** IT teams use transaction records to find slow database queries or failing services. The same wire data serves security and operations.
8. **Audit evidence.** Managers pull case records to show what was detected, who investigated, and how long response took.

## Best for

1. **Large hybrid estates.** Organisations with data centres, cloud accounts and branches gain most from one network view.
2. **Security teams with analyst capacity.** Rich records reward teams that hunt and investigate, not teams that only read alerts.
3. **Regulated industries.** Finance, health and similar sectors often need deep records and defensible investigation evidence.
4. **Teams blind to unmanaged assets.** If endpoint coverage has gaps, wire based discovery fills a real hole.

## How to use ExtraHop

1. **Map the estate first.** List data centres, cloud accounts, branches and the traffic paths between them. Mark segments nobody watches today.
2. **Choose the form.** Pick RevealX 360 SaaS for a hosted console and record store, or RevealX Enterprise if policy demands self management. Confirm data residency and retention needs in writing.
3. **Deploy sensors on real traffic.** Place physical or virtual sensors where copies of traffic can be mirrored without harming production. Test throughput at peak load, not on a quiet afternoon.
4. **Tune detections and cases.** Work early detections, label known safe behaviour, and set case ownership rules. A detection nobody owns is only noise with better graphics.
5. **Hunt on a schedule.** Run weekly hunts for rare destinations, new assets and odd account movement. Record findings in cases so the next analyst starts from evidence.

## How to get the best results

1. **Fund coverage before features.** Extra sensors on busy segments usually beat extra modules watching the same small corner of the network.
2. **Size ingest and lookback honestly.** Measure daily record volume in a pilot. A 30 day lookback that misses a slow attack is false economy, and 180 days costs more.
3. **Connect identity context.** Link accounts to people and roles where you can. Traffic tied to a named owner is far easier to judge.
4. **Test encrypted traffic claims in your estate.** Ask which protocols, key arrangements and cloud paths are covered, then prove it with your own test traffic.
5. **Review cases for quality.** Sample closed cases each month. Check that notes state evidence, decision and follow up, not just a status change.

## Prompts to try

RevealX is not a chat tool, so these are hunt tasks for an analyst. Replace the bracketed parts with your own values.

1. **Rare destination hunt.** "List external destinations contacted by [asset group] in the last [14 days], sorted by how few assets contacted them, and open a case for anything unexplained." Good for quiet command channels.
2. **Account movement trail.** "Show every host that [account name] authenticated to in the last [7 days], in time order, with the protocol used each time." Good for credential abuse checks.
3. **New asset review.** "List assets first seen in the last [30 days] on [network segment], group them by type, and flag any with no owner." Good for shadow IT and rogue devices.
4. **Incident scope check.** "Find every asset that talked to [destination] since [date], then show the transactions and packets for the three busiest assets." Good for breach scoping.

## Pros and cons

**Pros:** packet and protocol depth gives analysts evidence, not just labels. Passive sensors see unmanaged devices that agents miss. One platform covers data centre, branch and cloud traffic. Case workflow ties detections to assets, identities and packets. The SaaS form removes some platform running work.

**Cons:** there is no free plan and no public full price, so budgeting needs a quote. Sensors, mirroring, storage and ingest capacity all cost money and project time. Coverage gaps stay invisible until you map them. Encrypted traffic claims depend on deployment details, so test them. Small teams may find the platform heavy for their estate and staffing.

## Pricing

RevealX pricing is quote only. No free plan and no public full price were found in readings checked on 13 December 2026, so this page lists no starting price. December 2026 readings say RevealX 360 SaaS pricing is driven by discovered devices, daily record ingest capacity and record lookback of 30, 90 or 180 days. The same readings say RevealX Enterprise pricing is based on discovered devices and does not include record capacity in the same way, so storage planning sits with you.

Marketplace figures need care. AWS Marketplace readings show 15,000 dollars for a flow log dimension over 12 months and 100,000 dollars for a RevealX 360 packet dimension, plus hourly sensor figures such as 5.04 dollars. Read as a total, they conflict. They are components with different units, not a complete price. Ask for a written quote stating device count, ingest, lookback, sensors, term and support.

| Plan | Price in USD | What drives the cost |
|---|---|---|
| RevealX 360 SaaS | Quote only, no public full price | Discovered devices, daily record ingest and 30, 90 or 180 day lookback |
| RevealX Enterprise | Quote only, no public full price | Discovered devices, with record capacity planned apart |
| AWS Marketplace components | Component figures only, not a total | Flow log and packet dimensions plus hourly sensor figures |
| Sensors and storage | Your project cost | Coverage design, mirroring, capacity and retention |

Prices checked on 13 December 2026. Confirm every figure with the vendor before you commit.

## Responsible use

Watch only networks you own or have written permission to monitor. Network records can reveal who talked to whom, which services people used, and when. Limit access to staff with a real need, log analyst searches, and set retention rules that match your legal duties.

Treat decryption claims with care. ExtraHop says sensors decrypt traffic out of band, including TLS 1.3 with perfect forward secrecy, while the original connection stays encrypted. That covers supported setups. It is not a promise that every session becomes readable. Keys, protocols, cloud paths and sensor placement set limits, and some traffic stays opaque. State which segments you verified. Treat detections as leads, not proof against a person.

## ExtraHop vs alternatives

**Darktrace** is an AI led cyber defence platform that learns normal behaviour across network, email, cloud and endpoints. ExtraHop leans harder on packet and protocol evidence for investigation. Choose based on whether behaviour ratings or transaction records fit your team.

**Vectra AI** is an enterprise detection platform for network, identity and cloud attacks. It competes in the same broad NDR space. Compare sensor coverage, identity depth and total quote on your own estate, not on brochure claims.

**Security Onion** is a free and open platform for network security monitoring that you run on your own hardware. It suits teams with skills and servers but little licence budget. ExtraHop suits enterprises that want a vendor platform, SaaS option and support.

### Compare at a glance

| Feature | ExtraHop | Darktrace | Vectra AI | Security Onion |
|---|---|---|---|---|
| Main job | Network detection and response | AI cyber defence | Network, identity and cloud detection | Network security monitoring |
| Price | Quote only, no free plan | Check official site | Check official site | Check official site |
| Collection | Passive sensors on copied traffic | Check official site | Check official site | Sensors on your own hardware |
| Packet evidence | Transactions and packets in cases | Check official site | Check official site | Records, alerts and cases |
| Deployment | SaaS or self managed | Check official site | Check official site | Self managed |
| Best for | Large hybrid estates | Behaviour led defence | Enterprise attack detection | Teams owning hardware |

Check each official site before you choose, because features and prices change.

## Watch: ExtraHop in action

No verified video is listed here, because video details change and an unchecked link helps no one. Start with the official site at https://www.extrahop.com for the current RevealX pages, deployment forms and pricing route.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the lack of a free plan, what RevealX does, the SaaS and self managed forms, sensors, encrypted traffic limits, pricing drivers, marketplace component figures, the AI question and who should skip it.

## Source

Facts checked on 13 December 2026 against the official ExtraHop site and December 2026 pricing readings, including AWS Marketplace component figures. Check again before buying: https://www.extrahop.com
