---
id: AIT-2120
title: Panther
slug: panther
description: "Panther is a cloud native SIEM with a security data lake and Python detection rules for mid market and enterprise teams. Quote based pricing."
category: ai-security-tools
subcategory: SIEM Platforms
topics: [siem, security data lake, detection as code]
entities: [panther labs, databricks, aws]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Panther free?"
    a: "No. Readings from October to December 2026 list no free tier for Panther. Access starts through sales, a demo or a marketplace listing."
  - q: "How much does Panther cost?"
    a: "Panther is quote based with no public rate card. Readings report an AWS Marketplace anchor of 50000 dollars per year per 1 TB of monthly ingestion. Treat that figure as reported, not an official list price, and get a written quote."
  - q: "What is Panther?"
    a: "Panther is a cloud native SIEM built around a security data lake. Teams collect logs at scale, write detection rules in Python and manage those rules with version control."
  - q: "What does detection as code mean in Panther?"
    a: "It means detection rules are written as Python code instead of only point and click settings. Rules can be reviewed, tested and versioned like other software."
  - q: "Can Panther run in our own cloud account?"
    a: "Readings describe Panther Cloud and a bring your own AWS and data lake option. Ask sales which parts run in your account, which parts Panther operates and what each model costs."
  - q: "Did Databricks buy Panther?"
    a: "Readings checked on 13 December 2026 say Databricks announced the acquisition in June 2026 and completed it in August 2026. Ask how the deal changes the roadmap and any warehouse plans."
  - q: "Is Panther good for small teams?"
    a: "Usually not as a first SIEM. Panther fits mid market and enterprise teams better. Small teams often lack the log engineering time and budget it needs."
  - q: "What skills does a Panther team need?"
    a: "Plan for log engineering, Python for rules, cloud account skills and analyst time for tuning. Panther rewards teams that treat detections as software."
  - q: "What are the main limits?"
    a: "No free tier listed, no public rate card, quote based pricing, a need for log engineering, and open questions after the Databricks acquisition about roadmap and warehouse direction."
  - q: "What should I check before buying Panther?"
    a: "Price your real log volume, test key detections on your own logs, confirm the deployment model, and get ingestion, retention, support and renewal terms in writing."
vendor: Panther Labs
officialUrl: https://panther.com
pricing:
  free: false
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [splunk, wazuh, graylog]
kind: tool
---

## Summary

Panther is a cloud native SIEM from Panther Labs. It pairs a security data lake with detection as code, so security teams collect logs in one place and write detection rules in Python under version control. It is built for mid market and enterprise teams that have log engineering skill and enough log volume to justify a serious platform. Pricing is quote based, with no public rate card and no free tier listed in readings from October to December 2026.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Cloud native SIEM with a security data lake |
| Vendor | Panther Labs |
| Free plan | No free tier listed in October to December 2026 readings |
| Paid plans from | Quote only. No public rate card |
| Detection model | Python rules managed with version control |
| Deployment | Panther Cloud or bring your own AWS and data lake |
| Platforms | Web console |
| Official site | https://panther.com |
| Facts checked on | 13 December 2026 |

## What is Panther?

Panther is a cloud native SIEM built around a security data lake. A SIEM collects security logs from cloud services, identity systems, endpoints and applications, then helps analysts search those logs and raise alerts when patterns look wrong. Panther stores the logs in a data lake design so teams can keep large volumes and query them for detection and investigation.

The part that sets Panther apart is detection as code. Instead of building every rule only through screens and menus, analysts and engineers write rules in Python. Those rules can sit in version control, go through review, carry tests and roll out in a controlled way. For a team that already works like a software team, that is a real strength. For a team with no Python skill and no one to own log pipelines, it is extra work they may not finish.

Ownership changed during 2026. Readings checked on 13 December 2026 say Databricks announced an acquisition of Panther in June 2026 and completed it in August 2026. A buyer should ask plain questions about that deal. Will Panther stay a standalone SIEM? Will the data lake move toward a Databricks warehouse model? What happens to bring your own AWS deployments, support teams and contract terms at renewal? The product may get stronger with a larger owner, but the roadmap answer belongs in writing before a long contract.

The honest starting point is fit. This page states the free plan, pricing model and main limits plainly, checked 13 December 2026, so you can judge whether Panther matches your team size, budget and engineering skill before a sales call.

## Features

1. **Security data lake.** Logs land in a lake design built for scale, so teams can retain and query large volumes for detection, hunting and investigations.
2. **Detection as code.** Rules are written in Python, reviewed and versioned like software, with tests before changes reach production.
3. **Cloud native collection.** Connectors and pipelines bring in logs from cloud, identity, endpoint and SaaS sources without a room of local servers.
4. **Search and investigation.** Analysts query stored logs to scope an incident, check who touched what and build a timeline.
5. **Alert routing.** Detections can flow to the ticketing and chat tools the team already uses, so alerts land where people work.
6. **Flexible deployment.** Readings describe Panther Cloud and a bring your own AWS and data lake option for teams with strict data control needs.

## Use cases

1. **Replacing a legacy SIEM.** A company paying heavily for log ingestion moves to a lake model and rewrites key detections as Python rules.
2. **Cloud security monitoring.** A platform team watches AWS activity, identity changes and network logs in one place instead of five consoles.
3. **Detection engineering.** Security engineers keep rules in version control, review changes in pull requests and test rules before release.
4. **Incident investigation.** An analyst queries months of stored logs to find when an account first behaved oddly and what it touched.
5. **Compliance evidence.** Retained logs and search results support audit questions about access, changes and monitoring coverage.
6. **Threat hunting.** Hunters run broad queries across the lake to look for patterns that no rule has caught yet.
7. **SaaS log centralisation.** Logs from identity, email and business apps land beside cloud logs for one investigation view.
8. **Data control needs.** A regulated firm uses the bring your own AWS option so security data stays inside its own account boundary.

## Best for

1. **Mid market and enterprise security teams.** Panther fits organisations with real log volume, several log sources and staff to run a SIEM well.
2. **Teams that write Python.** Detection as code pays off when engineers can write, test and review rules like software.
3. **Cloud heavy companies.** The cloud native design suits firms whose main estate already sits in AWS and SaaS tools.
4. **Buyers escaping ingestion pricing pain.** A data lake model can suit teams whose old SIEM bill grew faster than their security value.

## How to use Panther

1. **Talk to sales.** There is no free tier listed and no self serve start in the readings, so begin with a demo and a scoping call.
2. **Pick a deployment model.** Choose Panther Cloud or bring your own AWS and data lake, based on data control, cost and who operates what.
3. **Connect log sources.** Wire in cloud, identity, endpoint and SaaS logs. Check field quality early, because poor logs make poor detections.
4. **Write and test rules.** Start with the detections that matter most, write them in Python and keep them under version control.
5. **Tune and route alerts.** Send alerts to the tools analysts use, watch false positives and refine rules with feedback from real cases.

## How to get the best results

1. **Fix log quality first.** Missing fields, broken timestamps and silent sources weaken every rule. Audit sources before you judge detections.
2. **Name an owner.** Someone must own pipelines, rule quality and tuning. A SIEM with no owner becomes an expensive log store.
3. **Test rules before release.** Use sample events and version control reviews so a bad rule change does not flood analysts or go blind.
4. **Measure alert value.** Track which rules find real issues and which only make noise. Retire or tune the noisy ones.
5. **Plan retention with care.** Decide how long hot search, lake storage and archive copies must last for investigations and audits, then price each tier.

## Prompts to try

These four prompts are ready to paste into your AI assistant. Replace the bracketed parts with your own details.

1. **Rule draft.** "Draft a Python detection rule outline for [suspicious behaviour]. List the log fields it needs, the logic, and test cases for good and bad events."
2. **Log audit.** "List the log sources a cloud company should send to a SIEM, ranked by detection value, and flag common field quality problems."
3. **Cost model.** "Build a simple cost model for a SIEM at [monthly log volume]. Separate ingestion, retention, support and staff time."
4. **Vendor questions.** "Write questions to ask a SIEM vendor about deployment model, data ownership, roadmap after acquisition and renewal price protection."

## Pros and cons

**Pros:** a cloud native design with a security data lake, Python detection rules under version control, deployment choice including bring your own AWS, and a model that suits teams with heavy log volume and engineering skill.

**Cons:** there is no free tier listed and no public rate card, so cost discovery starts with sales. It needs log engineering and Python skill, which small teams may not have. The Databricks acquisition raises roadmap and warehouse questions that a buyer should settle in writing. Quote based pricing also makes quick comparison with rivals hard.

## Pricing

Panther is paid only in the readings checked on 13 December 2026. It is quote based, with no public rate card and no free tier listed in readings from October to December 2026. Readings report an AWS Marketplace anchor of 50,000 dollars per year per 1 TB of monthly ingestion. That figure is reported in readings, not an official list price from Panther, so treat it only as a rough anchor for budget talks. Your quote will depend on log volume, deployment model, retention, support and contract length.

Ask for the full picture in writing: ingestion basis, overage rates, retention tiers, bring your own cloud costs, support level, implementation fees and renewal uplift. A low first year quote can grow fast once log volume rises.

### Price at a glance

| Plan | Price |
|---|---|
| Free plan | None listed |
| Public starting price | Not published. Quote only |
| Reported marketplace anchor | 50,000 dollars per year per 1 TB of monthly ingestion, reported in readings and not an official list price |

Prices checked 13 December 2026. Check the official site before you pay, because prices, regions and taxes change.

## What to check before you buy

Start with your real log volume, not a guess. Count monthly ingestion by source, note seasonal peaks and ask how overages are billed. Then run a proof on your own logs. Connect the sources that matter, write or enable the detections you rely on today and see what fires, what misses and how much tuning each rule needs. Measure analyst time as well as licence cost, because log engineering hours are part of the true price.

Settle the deployment question early. If you choose bring your own AWS and data lake, confirm which costs land on your cloud bill, who patches and operates each part, and how data leaves if you exit. Ask direct questions about the Databricks acquisition: product roadmap, warehouse direction, support continuity, pricing protection and whether Panther Cloud terms change at renewal. Finally, compare total cost against Splunk, Wazuh and Graylog over three years, including staff time. The cheapest licence can be the dearest option once engineering hours are counted.

## Responsible use

A SIEM holds sensitive records about staff, customers and systems. Limit who can search logs, log analyst access, set retention rules and tell staff what monitoring covers. Protect the data lake like any other crown jewel, with strong identity controls and encryption. Treat alerts as leads for review, not proof of wrongdoing on their own.

## Panther vs alternatives

**Splunk** is a long established SIEM and data platform with a huge app ecosystem and deep search power. It suits large teams that want breadth and maturity, though cost control needs care. Panther leans harder into a lake model and Python rules.

**Wazuh** is an open source security platform covering endpoint monitoring, log analysis and compliance checks. It can suit budget led teams with skill to run it. Panther is a managed cloud SIEM play with detection as code at the centre.

**Graylog** is a log management platform with search, alerting and a security offering. It suits teams that want log centralisation with a gentler start. Panther aims higher up the market at detection engineering at scale.

### Compare at a glance

| Feature | Panther | Splunk | Wazuh | Graylog |
|---|---|---|---|---|
| Free plan | None listed | Check official site | Open source option | Check official site |
| Paid plans from | Quote only | Check official site | Check official site | Check official site |
| Best for | Detection as code on a security data lake | Broad SIEM and data platform | Open source endpoint and log security | Log management and alerting |
| Deployment | Panther Cloud or bring your own AWS | Cloud and self managed options | Self managed and cloud options | Self managed and cloud options |

Rival prices change often, so check the official site for each alternative before you buy.

## Watch: Panther in action

Panther publishes product material and demos through its official site. Start from the homepage linked in the Source section and ask sales for a recorded demo that shows rule writing in Python, a live investigation and the deployment model you plan to buy.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main uses, limits and who should use Panther.

## Source

Facts checked 13 December 2026 against the official Panther site and readings from October to December 2026. Pricing is quote based with no public rate card, and the marketplace anchor above is reported in readings rather than an official list price. Official site: https://panther.com
