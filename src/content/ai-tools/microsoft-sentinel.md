---
id: AIT-2421
title: Microsoft Sentinel
slug: microsoft-sentinel
description: "Microsoft Sentinel is a cloud SIEM and SOAR platform on Azure. It collects security logs, detects threats and automates response. Pricing is by volume."
category: ai-security-tools
subcategory: SIEM and SOAR
topics: [siem, soar, security operations, threat detection, log analytics, azure security]
entities: [microsoft sentinel, azure sentinel, microsoft defender, log analytics]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Microsoft Sentinel free?"
    a: "No. There is no free plan. Microsoft offers a 31 day trial with the first 10 GB a day free on the Analytics logs plan, and some data sources are free to ingest. Normal use is paid by volume."
  - q: "How much does Microsoft Sentinel cost?"
    a: "By data volume ingested, stored and queried. East US list prices checked in December 2026 put analytics pay as you go at $4.30 per GB, with commitment tiers lowering the effective rate."
  - q: "What is Microsoft Sentinel?"
    a: "Microsoft's cloud native SIEM with built in SOAR. It collects security logs, detects threats, groups alerts into incidents and helps analysts investigate and respond."
  - q: "Does Microsoft Sentinel need Azure?"
    a: "Yes. It runs on Azure, stores analytics data in a Log Analytics workspace and needs an Azure subscription. Other Azure services you use are charged at their own prices."
  - q: "Which data sources are free in Microsoft Sentinel?"
    a: "Azure Activity Logs, Sentinel Health, Office 365 audit logs and security alerts from several Defender products. Raw logs behind some free alerts are still paid."
  - q: "What is a commitment tier?"
    a: "A fixed daily fee for reserved daily ingestion in one workspace. Standard tiers start at 100 GB a day, overage bills at the same effective rate, and lowering a tier is allowed only every 31 days."
  - q: "How long does Microsoft Sentinel keep data?"
    a: "The first 90 days of retention are included. Keeping analytics data longer costs extra, and the data lake tier is built for lower cost long term retention."
  - q: "Can it collect data outside Microsoft products?"
    a: "Yes. Microsoft says Sentinel integrates with more than 500 solutions through Microsoft and partner connectors, across multicloud and multiplatform estates."
  - q: "What is the Microsoft Sentinel data lake?"
    a: "A lower cost storage tier for high volume logs such as network, firewall and proxy data, used for long term retention, forensics and historical analysis."
  - q: "Is Microsoft Sentinel good for a small business?"
    a: "It can be if the business uses Microsoft 365 and Azure and controls log volume. Without security staff, a managed provider may be needed to run it well."
vendor: Microsoft
officialUrl: https://www.microsoft.com/en-ca/security/business/siem-and-xdr/microsoft-sentinel
pricing:
  free: false
platforms: [web, azure]
factsCheckedOn: 2026-12-13
alternatives: [splunk, exabeam, crowdstrike]
kind: tool
---

## Summary

Microsoft Sentinel is Microsoft's cloud native SIEM and SOAR platform. SIEM means security information and event management. SOAR means security orchestration, automation and response. Sentinel collects security logs from many systems, looks for signs of attack, groups related alerts into incidents and helps analysts respond, with automation for repeat work. It runs on Azure, works in the Microsoft Defender portal and connects to Microsoft and non Microsoft sources. There is no free plan. Pricing is based on data volume, so the bill depends on how much log data you send, where you store it and how long you keep it.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Collects logs, detects threats, investigates incidents, automates response |
| Type | Cloud native SIEM with built in SOAR, behaviour analytics and threat intelligence |
| Vendor | Microsoft |
| Free plan | No. A 31 day trial covers the first 10 GB a day on the Analytics logs plan |
| Pricing model | Paid by data volume, through your Azure subscription |
| Analytics pay as you go | $4.30 per GB at East US list price, checked December 2026 |
| Commitment tiers | Fixed daily fee, standard tiers from 100 GB a day |
| Retention | First 90 days included, longer retention costs extra |
| Platforms | Web, on Microsoft Azure and in the Microsoft Defender portal |
| Official site | https://www.microsoft.com/en-ca/security/business/siem-and-xdr/microsoft-sentinel |
| Facts checked on | 13 December 2026 |

## What is Microsoft Sentinel?

Microsoft Sentinel is a security platform for teams that run a security operations centre, often shortened to SOC. A SOC watches for attacks across computers, identities, email, cloud apps, servers and networks. No analyst can read every log by hand. Sentinel gathers those logs in one place, applies detection rules and presents incidents a person can investigate.

Sentinel was formerly called Azure Sentinel. It still depends on Azure. Its analytics data sits in an Azure Monitor Log Analytics workspace, and analysts query it with Kusto Query Language, known as KQL. Microsoft now presents Sentinel in the Microsoft Defender portal, alongside Defender tools for endpoints, identity, email and cloud apps, so one attack can be worked as one incident.

Two storage tiers matter for use and cost. The analytics tier holds high value data for real time detection, such as identity logs, threat intelligence and endpoint alerts. The data lake tier holds high volume logs at lower cost for long term retention and forensics, such as network, firewall and proxy logs. Putting each log source in the right tier is a core skill in running Sentinel well.

Sentinel is not an antivirus app. It does not replace endpoint protection, email filtering or good identity controls. It sits above those tools, takes their signals, adds signals from other clouds and products, and helps the team see one attack story instead of many separate alerts.

## Features

1. **Data connectors.** Microsoft says Sentinel integrates with more than 500 solutions through Microsoft and partner connectors, covering Microsoft 365, Defender, Azure, Entra ID, other clouds and security devices.
2. **Analytics rules and incidents.** Detection rules run over the analytics tier and create alerts. Related alerts group into incidents, so analysts work one case instead of chasing duplicates.
3. **SOAR automation.** Playbooks can enrich an incident, open a ticket, notify the right people or trigger a response action, cutting manual triage time.
4. **Behaviour analytics and threat intelligence.** User and entity behaviour analytics spots unusual activity. Threat intelligence adds known bad addresses, domains and file hashes to detection and hunting.
5. **Hunting and investigation.** Analysts query with KQL, follow users and hosts, and use graph views to see how an incident connects. The data lake keeps older logs for hunting and forensics.
6. **Defender portal experience.** Sentinel works with Defender products in one portal, giving one incident workflow across SIEM and extended detection and response.

## Use cases

1. **Watching a Microsoft 365 estate.** Identity, email and endpoint signals land in one queue for risky sign ins, mailbox abuse and malware.
2. **Covering several clouds.** Logs from Azure, AWS and Google Cloud feed one set of detections and reports.
3. **Replacing an older SIEM.** Detection rules are converted and coverage is rebuilt with connectors and playbooks in the cloud.
4. **Hunting hidden attacks.** Analysts search months of data lake logs for an intruder no alert caught at the time.
5. **Automating first response.** A playbook adds user and device context and opens a ticket for every new incident.
6. **Meeting retention needs.** Compliance logs stay in the data lake long term, while high value data stays in the analytics tier.
7. **Running a managed SOC.** A provider monitors many clients with separate workspaces and shared detection content.
8. **Investigating identity attacks.** One compromised account is traced across sign ins, email rules, file access and endpoint alerts.

## Best for

1. **Microsoft centred organisations.** Sentinel fits estates already running Microsoft 365, Defender and Azure.
2. **Teams that need cloud scale.** There is no SIEM server to size and patch. Capacity follows data volume and tier choice.
3. **SOCs that will automate.** Playbooks pay off when incident volume is high and first steps are repeatable.
4. **Organisations with cost discipline.** Sentinel rewards teams that classify logs, use free sources and place noisy data in the data lake.

## How to use Microsoft Sentinel

1. **Start with the trial.** You need an Azure subscription. Enable Sentinel on a Log Analytics workspace and use the 31 day trial, with the first 10 GB a day free on the Analytics logs plan, to measure real volume.
2. **Connect high value sources first.** Begin with identity, email, endpoint and Azure activity data. Turn on free sources, and check which raw logs behind free alerts are paid.
3. **Enable detections in stages.** Turn on analytics rules for connected sources, review alerts and tune noisy rules before adding more.
4. **Build the incident workflow.** Decide ownership, severity and which steps playbooks automate. Test playbooks on harmless cases first.
5. **Watch volume and cost weekly.** Review ingestion by table, move noisy logs to the data lake and set retention by data type.

## How to get the best results

1. **Classify every log source.** Data with no detection or audit use should not enter the analytics tier at full price.
2. **Use free sources fully.** Azure Activity Logs, Office 365 audit logs and Defender alerts add coverage without ingestion charge.
3. **Tune with analyst feedback.** Track real incidents against noise. A smaller set of trusted detections beats many ignored ones.
4. **Automate enrichment before action.** Start with context and tickets. Add account or device actions only with approval and testing.
5. **Review the bill by meter.** Logic Apps, Azure Functions, retention and data lake queries add cost beyond ingestion.

## Prompts to try

Sentinel is a security platform, not a general chatbot, although Microsoft offers AI help through Security Copilot. These prompts work in an AI assistant you already use, or as a brief for your team.

1. **Plan log sources.** "We use Microsoft 365, Defender for Endpoint and Azure, with 300 staff. List the Sentinel sources to connect first, mark which are free to ingest, and flag paid raw logs."
2. **Estimate the bill.** "Assume 20 GB a day of billable analytics data at $4.30 per GB. Show daily and 30 day cost, then explain commitment tier and data lake effects."
3. **Design a playbook.** "Design a safe Sentinel playbook for a risky sign in. Include enrichment, approval before account action, and ticket fields."
4. **Tune detections.** "Our incidents are mostly noise from one rule. Give a tuning checklist that keeps coverage and measures false positives."

## Pros and cons

**Pros:** strong fit with Microsoft 365, Defender and Azure; more than 500 connectors; built in SOAR, behaviour analytics and threat intelligence; a data lake for cheaper long term retention; free ingestion for several Microsoft sources; no SIEM infrastructure to run.

**Cons:** no free plan, and the bill grows fast if noisy logs enter the analytics tier. Pricing has many meters, so forecasting needs care. It needs Azure and KQL skills. Some raw logs behind free alerts are paid, and extra Azure services add charges. Small teams may need a managed provider.

## Pricing

Microsoft Sentinel has no free plan. Microsoft offers a 31 day free trial. Enable Sentinel on a Log Analytics workspace and the first 10 GB a day on the Analytics logs plan is free, covering Log Analytics ingestion and Sentinel analysis up to that limit. The trial allows 20 workspaces per Azure tenant, and automation, bring your own machine learning and data lake charges can still apply.

After the trial, you pay by volume. On simplified pricing tiers, Log Analytics ingestion and Sentinel analysis combine into one Sentinel price for the analytics tier, so they do not stack as two per GB charges. Older classic tier workspaces can still show them as separate line items. Other Azure costs do stack: retention beyond 90 days, data lake ingestion, processing, storage and queries, plus Logic Apps and Azure Functions used by some connectors and playbooks.

East US list prices checked in December 2026 put analytics pay as you go at $4.30 per GB. Commitment tiers reserve daily volume for a fixed daily fee at a lower effective rate. Standard tiers start at 100 GB a day for $296 a day, an effective $2.96 per GB, with larger tiers cheaper per GB. Overage bills at the same effective rate. Tiers apply per workspace, can be raised at any time and lowered only every 31 days. Microsoft also announced a 50 GB tier in public preview, sign up from 1 October 2025 through 31 December 2026, promotional price kept until 31 March 2027. Treat that as a promotion, not the standard floor.

The data lake tier suits high volume logs. December 2026 East US list prices put lake only ingestion at $0.05 per GB plus $0.10 per GB processing, with storage and query charges on top. Analytics retention is included for 90 days, then charged per GB per month.

Some data is free to ingest: Azure Activity Logs, Sentinel Health, Office 365 audit logs including SharePoint, Exchange admin activity and Teams, and security alerts from Defender XDR, Defender for Cloud, Defender for Office 365, Defender for Identity, Defender for Cloud Apps and Defender for Endpoint. Free alerts do not make every raw log free. Microsoft warns raw logs for some Defender and Entra ID data types are paid. Microsoft 365 E5, A5, F5 and G5 customers have a Sentinel ingestion benefit, and Defender for Servers P2 includes a data allowance. Both cut billable volume. Neither makes Sentinel free.

Prices vary by region and agreement, and Microsoft's pricing page uses a calculator. Use the cost estimator with your region and measured volume before committing. Rival prices change and are often quoted privately, so check the official site for Sentinel and any rival.

## Responsible use

Sentinel holds sensitive logs that can reveal user behaviour and business activity. Limit workspace access to people with a real need, review roles often and protect admin accounts. Collect only data your security and legal duties require, and set retention with privacy advice.

Automation needs guardrails. A playbook that disables accounts or isolates devices can cause harm on a false alert. Test playbooks, require approval for high impact actions and log every automated step. Detection is not proof, so verify incidents before acting against a person, and keep human judgement in charge of AI assisted triage.

## Microsoft Sentinel vs alternatives

**Splunk** is a long established SIEM and data platform with deep search and a large app ecosystem. Sentinel fits Microsoft centred estates more naturally. Splunk may suit teams already invested in its platform and skills.

**Exabeam** focuses on behaviour analytics and automated investigation. Sentinel offers behaviour analytics inside a broader Microsoft platform, with native Defender integration.

**CrowdStrike** is best known for endpoint protection, with SIEM capability around its platform. Sentinel is a broader log centric SIEM across many sources.

### Compare at a glance

| Feature | Microsoft Sentinel | Splunk | Exabeam | CrowdStrike |
| --- | --- | --- | --- | --- |
| Main strength | Microsoft centred cloud SIEM and SOAR | Search led SIEM platform | Behaviour analytics | Endpoint led platform |
| Free plan | No. 31 day trial, 10 GB a day | Check official site | Check official site | Check official site |
| Pricing model | By data volume | Check official site | Check official site | Check official site |
| Analytics pay as you go | $4.30 per GB, East US, December 2026 | Check official site | Check official site | Check official site |
| Built in SOAR | Yes | Check official site | Check official site | Check official site |
| Best for | Microsoft 365, Defender and Azure estates | Splunk invested teams | Behaviour led detection | CrowdStrike estates |

Prices and features change. Check each official site before you buy.

## Watch: Microsoft Sentinel in action

No video is embedded here, because no video length and content were verified for this page. Start from the official page: https://www.microsoft.com/en-ca/security/business/siem-and-xdr/microsoft-sentinel

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers on the trial, volume pricing, free sources, commitment tiers, retention, connectors and the data lake.

## Source

Facts and prices checked on 13 December 2026 against official Microsoft Sentinel product, pricing and billing pages, with East US list figures cross checked against December 2026 reporting of Microsoft list prices. Official URL: https://www.microsoft.com/en-ca/security/business/siem-and-xdr/microsoft-sentinel
