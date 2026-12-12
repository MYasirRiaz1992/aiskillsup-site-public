---
id: AIT-1271
title: MISP
slug: misp
description: "MISP is a free open source threat intelligence platform for collecting, storing and sharing security indicators with trusted teams."
category: ai-security-tools
subcategory: Threat Intelligence
topics: [threat-intelligence, security, sharing]
entities: [misp, circl]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is MISP free?"
    a: "Yes. MISP is open source under the AGPL-3.0 licence, and the project does not sell a subscription. You still pay for your own servers, staff time, and any support or hosting you buy from others."
  - q: "What does MISP do?"
    a: "MISP collects, stores, distributes and shares cyber security indicators and threat information about incidents and malware analysis, so trusted teams can act on the same facts."
  - q: "Who is MISP built for?"
    a: "It was designed by and for incident analysts, security and ICT professionals, and malware reversers who need to record what they found and share it in a controlled way."
  - q: "Is MISP an AI chatbot?"
    a: "No. The official site mentioned AI assisted workflows in recent release notes in December 2026, but the core of MISP is structured sharing and correlation. There is no general prompt box."
  - q: "What formats can MISP import?"
    a: "MISP can import free text, URLs, bulk data, STIX 1.x and 2.0, CSV and other formats, which helps teams bring in indicators from reports, feeds and other tools."
  - q: "How does sharing work in MISP?"
    a: "You set distribution rules and sharing groups, so an event can stay inside your organisation or go only to named trusted partners. Set these rules carefully before you share."
  - q: "What can use MISP output?"
    a: "MISP output can be consumed by network intrusion detection systems, host based detection tools, log analysis tools and SIEMs, so shared indicators can feed detection and investigation work."
  - q: "Does MISP have an API?"
    a: "Yes. PyMISP is the Python library for working with MISP through its REST API, which helps teams automate import, search and export tasks."
  - q: "Where can I run MISP?"
    a: "You can deploy MISP on your own servers or in the cloud, and other providers also offer it as a hosted service. Training materials are open source and include a preconfigured virtual machine."
  - q: "What is the main cost of running MISP?"
    a: "The software is free, so the main cost is people and operations. You run, patch, back up and secure the system yourself unless you pay a third party for support or hosting."
vendor: "MISP Project (CIRCL)"
officialUrl: https://www.misp.software/
pricing:
  free: true
  currency: USD
platforms: [web, linux, docker]
factsCheckedOn: 2026-12-12
alternatives: [wazuh, zeek, suricata]
kind: tool
---

## Summary

MISP is a free open source threat intelligence platform for collecting, storing, distributing and sharing cyber security indicators. Teams record incidents and malware findings in a structured way, then share the right parts with trusted partners. You run and secure it yourself.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Collects, stores, distributes and shares threat indicators and incident information |
| Vendor | MISP Project (CIRCL) |
| Licence | AGPL-3.0 |
| Free plan | Yes, the full open source platform |
| Paid plans from | No project subscription price |
| Platforms | Web, Linux, Docker |
| Official site | https://www.misp.software/ |
| Facts checked on | 12 December 2026 |

## What is MISP?

MISP is a threat intelligence platform built for people who investigate real incidents. The official site describes it as a tool for collecting, storing, distributing and sharing cyber security indicators and threats about incidents and malware analysis. It was designed by and for incident analysts, security and ICT professionals, and malware reversers.

That focus matters. MISP is not a general chatbot and it is not a scanner that watches your network by itself. Its core job is structured sharing and correlation. An analyst records an event, adds indicators such as malicious domains, file hashes, IP addresses or URLs, sets who may see it, and lets the platform link it to related events. Other teams can then use that shared knowledge in their own detection and investigation tools.

The official site mentioned AI assisted workflows in recent release notes in December 2026. Read that plainly. MISP may gain helpful assistance around analyst work, but the heart of the product is still careful records, trust rules and correlation. There is no general prompt box where you ask open questions and get written answers.

Because MISP is open source, you can run it on your own servers or in the cloud, or buy hosting and support from other providers. The operational work sits with you unless you pay someone else to carry it.

## Features

1. **Structured events.** Analysts record incidents and malware findings as events with indicators and context, instead of leaving key facts scattered across email, chat and loose documents.
2. **Flexible import.** MISP imports free text, URLs, bulk data, STIX 1.x and 2.0, CSV and other formats, so reports and feeds can enter one shared store.
3. **Controlled sharing.** Sharing groups and distribution rules decide who sees each event. Information can stay local, go to named partners, or move wider when trust allows.
4. **Automatic correlation.** The platform links related indicators and events, helping analysts spot that separate reports may describe the same campaign, malware family or attacker infrastructure.
5. **Useful output.** MISP output can be consumed by network intrusion detection systems, host based detection tools, log analysis tools and SIEMs for detection and hunting.
6. **Automation and training.** PyMISP gives Python access through the REST API, and open source training materials with a preconfigured virtual machine help new analysts learn safely.

## Use cases

1. **Incident sharing.** A response team records indicators from one intrusion and shares them with partner organisations that may face the same attacker.
2. **Malware analysis.** A reverser stores hashes, domains and behaviour notes in one event, so colleagues can reuse the findings without repeating the work.
3. **Threat hunting.** Analysts export fresh indicators to detection and log tools, then search old logs for signs that the threat was present earlier.
4. **Community defence.** A sector group shares warnings through agreed sharing groups, with each member keeping control over sensitive details from its own incidents.
5. **Feed management.** A security team imports indicators from several sources, reviews them in one place, and passes only trusted items to blocking and alerting tools.
6. **Investigation memory.** Months later, an analyst searches past events to see whether a domain or hash appeared before, who reported it, and what action followed.
7. **Proposal review.** Partners can propose changes or additions to shared events, which keeps corrections visible instead of letting copies drift apart in private notes.
8. **Training.** New analysts practise on the preconfigured virtual machine and open training materials before they touch live incident data or real sharing partners.

## Best for

1. **Incident response teams.** Teams that handle intrusions need a shared record of indicators, decisions and partner warnings. MISP gives that record structure and controlled distribution.
2. **Security operations centres.** Analysts can bring outside intelligence into daily work and send selected indicators onward to detection, log analysis and SIEM tools.
3. **Trusted sharing communities.** Groups with clear trust rules benefit most, because MISP was built around sharing groups, distribution choices and proposals between organisations.
4. **Teams that need control.** Organisations that cannot send sensitive incident data to a vendor cloud can run MISP themselves and decide exactly where the data lives.

## How to use MISP

1. **Start with training.** Use the open source training materials and preconfigured virtual machine first. Learn events, attributes, sharing groups and distribution rules on practice data before using live cases.
2. **Choose where it runs.** Deploy on your own servers, in your cloud, or through a hosted provider. Decide who patches it, who backs it up, and who controls administrator access.
3. **Set trust rules early.** Create organisations, users and sharing groups that match real trust. Test distribution settings with harmless sample events before any sensitive incident is entered.
4. **Import and record.** Bring in indicators from free text, URLs, bulk files, STIX or CSV, and create events for your own incidents with clear context and dates.
5. **Share and feed tools.** Review each event, set its distribution, share with the right partners, and export selected output to detection, log analysis or SIEM tools.

## How to get the best results

1. **Write context, not just indicators.** A hash alone helps little. Add what happened, when it was seen, how confident you are, and what action partners should consider.
2. **Keep distribution narrow by default.** Share widely only when the value is clear and the risk is understood. It is easier to widen access later than to recall sensitive data.
3. **Review imported feeds.** Automatic import saves time, but poor indicators create false alerts and bad blocks. Sample new sources, check quality, and remove stale items.
4. **Use correlation with care.** A link between events is a clue, not proof. Check dates, sources and context before you tell partners that two incidents are connected.
5. **Automate the routine parts.** Use PyMISP and the REST API for repeat import, search and export work, while keeping human review for sharing decisions and sensitive events.

## Prompts to try

MISP has no general prompt box, so these are planning prompts. Use them with your team, or paste them into a separate assistant you already trust, and replace the bracketed parts with your own details.

1. **Sharing plan.** "Draft a sharing plan for a [sector] threat group. List what we share at once, what needs approval, and what never leaves our organisation."
2. **Event checklist.** "Make a checklist for a good MISP event about [incident type], covering indicators, context, confidence, dates, distribution and follow up actions."
3. **Feed review.** "Give me questions to test a new indicator feed for [use case], covering source quality, update speed, false positives and removal of stale items."
4. **Rollout plan.** "Plan a 30 day MISP rollout for a team of [size], covering training, hosting choice, sharing groups, backups, patching and first partner connections."

## Pros and cons

**Pros:** the platform is free and open source under AGPL-3.0, sharing controls are central rather than added later, import covers common formats including STIX and CSV, correlation helps connect related events, output feeds common detection and SIEM tools, and PyMISP supports automation. Training materials and a preconfigured virtual machine lower the cost of learning.

**Cons:** you run, patch, back up and secure it yourself unless you pay for hosting or support. Sharing needs trust, clear rules and steady analyst discipline, or the store fills with weak indicators. It is not a chatbot, not a scanner, and not a replacement for detection tools. Poor distribution choices can expose sensitive incident details to the wrong audience.

## Pricing

MISP itself is free. It is open source under the AGPL-3.0 licence, and the project does not publish a subscription price. There is no paid tier from the project to compare against the free version.

Your real costs are operational. Budget for servers or cloud hosting, administrator and analyst time, backups, monitoring, updates and security hardening. Third parties may sell support, hosting or a managed service, and those prices vary by provider. Check the official site and any provider quote before you commit, because the project price and a provider price are different things.

## Responsible use

Threat intelligence can contain sensitive facts about victims, investigations and weaknesses that are still open. Share only what partners need, set distribution rules carefully, and remove personal data that does not help defence. Check indicators before you block traffic or accuse a third party, because a wrong domain or address can harm innocent services.

Protect the MISP server like any other security system. Patch it, back it up, limit administrator access, review users and sharing groups, and watch audit logs. Trust is the product here as much as software. One careless share can damage partner confidence for a long time.

## MISP vs alternatives

**Wazuh** is closer to security monitoring and response on hosts and logs. Choose it when your main need is watching systems and raising alerts. MISP is stronger when the main need is recording and sharing threat intelligence between trusted teams.

**Zeek** watches network traffic and produces rich logs for analysis. It helps you see what happened on your network. MISP helps you store what the wider community knows and share indicators that tools like Zeek based workflows can use.

**Suricata** is a network threat detection engine that inspects traffic against rules and raises alerts. It acts on traffic in near real time. MISP does not inspect your traffic. It manages the intelligence that can inform rules, hunts and investigations.

### Compare at a glance

| Feature | MISP | Wazuh | Zeek | Suricata |
| --- | --- | --- | --- | --- |
| Main job | Threat intelligence sharing | Security monitoring | Network traffic analysis | Network threat detection |
| Free option | Yes, open source | Yes | Yes | Yes |
| Paid plans from | No project price | Check official site | Check official site | Check official site |
| Sharing focus | Sharing groups and distribution rules | Team monitoring | Local network logs | Local detection rules |
| Best for | Trusted indicator sharing | Host and log alerts | Deep network visibility | Traffic inspection and alerts |

Prices checked 12 December 2026. Check the official site before you pay, because provider prices change.

## Watch: MISP in action

Start with the official project site for documentation, training materials and release notes, checked 12 December 2026: [MISP official site](https://www.misp.software/)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, purpose, audience, AI claims, import formats, sharing, output, the API, hosting and running costs.

## Source

Facts checked 12 December 2026 against the official MISP site and the MISP GitHub project. Re-check on the official site before publishing: https://www.misp.software/
