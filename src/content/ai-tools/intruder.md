---
id: AIT-0870
title: Intruder
slug: intruder
description: "Intruder scans your websites, servers and cloud accounts for known weaknesses and tells lean teams what to fix first. Free plan available."
category: ai-security-tools
subcategory: Vulnerability Management
topics: [vulnerability scanning, attack surface, cloud security, pentesting]
entities: [intruder, gregai]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Intruder free?"
    a: "Yes. The Free plan is free forever for 5 infrastructure targets and 3 users, with weekly external scans, 1 cloud account and 2 container images."
  - q: "What does Intruder scan?"
    a: "It scans infrastructure, web applications, APIs, cloud accounts and container images. Paid plans add authenticated web app scanning and more targets."
  - q: "What is GregAI?"
    a: "GregAI is Intruder's virtual security analyst. It helps investigate findings and explain what needs attention. Free includes 1 AI investigation credit a month."
  - q: "Does Free include authenticated web app scanning?"
    a: "No. Authenticated web application scanning is not included on Free. The 14 day trial includes Cloud features and authenticated scans for 5 targets."
  - q: "How much does Intruder Cloud cost?"
    a: "Cloud pricing uses a base fee plus a fee per target. Readings conflict, so check the calculator on the official pricing page for your target count."
  - q: "Which cloud providers does Intruder support?"
    a: "Intruder offers agentless scanning across AWS, Azure and Google Cloud, checking for misconfigurations, insecure permissions and exposed secrets."
  - q: "Can Intruder scan internal systems?"
    a: "Yes, on Pro and Enterprise plans. Internal target scanning is not available on Free or Cloud."
  - q: "What is an Intruder AI pentest?"
    a: "It is a separate AI powered web application penetration test. It starts from $3,500 a test for platform subscribers and is sold apart from the scanning plans."
  - q: "Does Intruder help with compliance?"
    a: "Intruder says customers use its reports for standards such as SOC 2, Cyber Essentials and ISO 27001, and for supplier security audits."
  - q: "Who is Intruder best for?"
    a: "It suits lean security, IT and compliance teams that need continuous scanning and clear priorities without running a large scanner setup themselves."
vendor: Intruder
officialUrl: https://www.intruder.io
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [aikido-security, snyk, semgrep]
kind: tool
---

## Summary

Intruder is a vulnerability management platform for lean teams. It scans your websites, servers, cloud accounts and container images for known weaknesses. It then ranks the findings by how likely they are to be exploited, so a small team knows what to fix first. The Free plan covers 5 infrastructure targets forever. Paid plans add authenticated web app scanning, more cloud accounts, internal scanning and more help from GregAI, its virtual security analyst.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Continuous vulnerability scanning and attack surface monitoring |
| Vendor | Intruder |
| Free plan | Yes, free forever for 5 infrastructure targets and 3 users |
| Paid plans | Cloud, Pro and Enterprise, priced by target count |
| AI analyst | GregAI, with 1 investigation credit a month on Free |
| Cloud coverage | AWS, Azure and Google Cloud |
| Platforms | Web |
| Official site | https://www.intruder.io |
| Facts checked on | 12 December 2026 |

## What is Intruder?

Intruder is a cloud based security platform that watches your exposed systems and checks them for known weaknesses. Instead of a scan once a year, it scans on a schedule and reacts when your perimeter changes. When a new port opens or a new cloud service appears, Intruder can detect the change and scan the new asset.
The platform covers several kinds of targets in one place. External infrastructure scanning checks internet facing servers and services. Web application testing checks apps and APIs, including authenticated scanning behind login pages on paid plans. Cloud security checks look inside AWS, Azure and Google Cloud accounts for misconfigurations, insecure permissions and exposed secrets. Container images are checked for known flaws before production.

Findings alone do not fix anything, so Intruder puts weight on triage. Issues are prioritised by real world exploit likelihood, and GregAI acts as a virtual security analyst that helps investigate findings. Emerging threat scans run within hours of a new critical vulnerability going public, which shortens the gap between disclosure and your first check. Integrations push work into Jira, Slack, GitHub and Azure DevOps.

Intruder is not a replacement for secure coding, patching or access control. Your team still has to close the holes, then rescan to prove the fix.

## Features

1. **Continuous vulnerability scanning.** Scheduled scans across infrastructure, applications and cloud environments in one platform, with remediation advice for each finding.
2. **Attack surface monitoring.** Change detection spots new ports, services and assets as they appear, and helps you find shadow IT that should not be exposed.
3. **Emerging threat scans.** When a new critical vulnerability goes public, Intruder runs targeted scans within hours so you can check exposure fast.
4. **GregAI virtual analyst.** GregAI helps investigate and triage findings, cutting noise for stretched teams. Investigation credits vary by plan, starting with 1 a month on Free.
5. **Cloud and container checks.** Agentless scanning for AWS, Azure and Google Cloud covers misconfigurations, insecure permissions and exposed secrets, and container registries can be connected for image scanning.
6. **Authenticated web app testing.** Paid plans test web apps, single page apps and APIs behind login pages, checking for injection flaws, misconfigurations and other application weaknesses.

## Use cases

1. **Watching a small public footprint.** A startup scans its website, a few servers and one cloud account on Free each week and fixes the highest risk findings first.
2. **Reacting to a new critical flaw.** When a serious vulnerability is disclosed, the team checks the emerging threat scan results the same day instead of waiting for the next monthly scan.
3. **Finding forgotten services.** A company discovers an old test server still exposed to the internet and removes it before an attacker finds it.
4. **Preparing for a compliance audit.** A lean team uses Intruder reports as evidence for SOC 2, Cyber Essentials or ISO 27001 work and for customer security questionnaires.
5. **Checking cloud settings.** An IT lead connects an AWS account and finds storage or permissions set wider than intended, then tightens them.
6. **Scanning container images.** Developers connect a registry so images are checked for known flaws before they are deployed.
7. **Testing behind the login.** A SaaS team on a paid plan runs authenticated scans of its app and API to catch flaws only logged in users can reach.
8. **Feeding tickets to engineers.** Findings flow into Jira or Slack with priorities attached, so fixes become tracked work instead of a forgotten PDF report.

## Best for

1. **Lean security and IT teams.** Continuous scanning, clear priorities and GregAI triage suit teams without a large security department.
2. **Small companies getting started.** The Free plan gives weekly external scans for 5 targets with no card and no expiry.
3. **Cloud native companies.** The Cloud plan adds daily cloud checks, web app and API testing and emerging threat scans.
4. **Hybrid environments.** Pro adds internal scanning for office and on premises systems alongside external and cloud coverage.

## How to use Intruder

1. **Create an account.** Start on the Free plan or the 14 day trial. The trial includes Cloud features and 5 licences, including authenticated web app scans.
2. **Add your targets.** Enter your domains, IP addresses and servers, or connect your cloud accounts and container registries so assets are found for you.
3. **Launch the first scan.** Run a scan and let Intruder build the first picture of your exposed services, ports and known weaknesses.
4. **Work the priority list.** Start with the findings ranked most likely to be exploited. Use GregAI investigations on the items you do not understand.
5. **Fix, rescan and schedule.** Apply the fix, run a remediation scan to confirm it worked, and keep scheduled scans running so new issues surface early.

## How to get the best results

1. **Scan everything you own.** A scanner only protects the targets you give it. Connect cloud accounts so new assets are discovered instead of missed.
2. **Fix by exploit likelihood, not by count.** Ten low risk findings matter less than one flaw attackers are actively using. Follow the priority order.
3. **Use authenticated scans for real apps.** Many serious web flaws sit behind the login page. Paid plans test that area, and Free does not.
4. **Route findings into your workflow.** Send issues to Jira, Slack or your DevOps tools so each finding has an owner and a deadline.
5. **Rescan after every fix.** A remediation scan proves the hole is closed and gives you clean evidence for audits and customers.

## Prompts to try

These prompts help you brief your team or question GregAI style findings. Replace the bracketed parts with your own details.

1. **Triage a finding.** "Explain this vulnerability in plain words, how an attacker would use it, and the exact steps to fix it: [paste finding]." Good for a first read of a new issue.
2. **Plan the fix sprint.** "Here are our top 10 scan findings. Order them by risk and group them into one week of work for two engineers: [paste list]." Good for turning a report into a plan.
3. **Explain it to leadership.** "Write a short summary of this scan result for a non technical manager, with the business risk and the fix cost: [paste summary]." Good for getting approval fast.
4. **Prepare audit evidence.** "List what evidence we should keep from our vulnerability scans for a SOC 2 audit, and how often we should scan." Good for compliance planning.

## Pros and cons

**Pros:** a genuine free forever plan with weekly scans, continuous coverage across infrastructure, apps, cloud and containers, emerging threat scans within hours of disclosure, GregAI triage for small teams, and integrations with common DevOps and ticketing tools.

**Cons:** Free is narrow, with 5 targets, 3 users, 1 cloud account, 2 container images and no authenticated web app scanning. Paid pricing depends on target count, so the bill grows as your footprint grows. Internal scanning needs Pro or Enterprise. AI pentests cost extra per test. A scanner cannot fix findings for you.

## Pricing

Intruder has four platform plans, checked 12 December 2026. Cloud and Pro pricing is a base fee plus a small fee per target, and prices are shown exclusive of VAT. Enterprise is quoted separately.

- **Free, $0 forever.** 5 infrastructure targets, 3 users, weekly external scans, 1 cloud account, 2 container images and 1 AI investigation credit a month. No authenticated web app scanning.
- **Cloud, priced by target count.** Adds web app and API testing, daily cloud checks, emerging threat scans, more GregAI credits and unlimited users.
- **Pro, priced by target count.** Adds internal scanning, more cloud accounts and wider port monitoring for hybrid environments.
- **Enterprise, custom quote.** For large attack surfaces, with advanced access control and dedicated support.
- **AI pentests, separate.** AI powered web application pentests start from $3,500 a test for platform subscribers, sold apart from the scanning subscription.

Paid starting figures conflict across readings. One Intruder statement puts Cloud from $153 a month, while the pricing calculator reading at 5 infrastructure targets shows about $239 a month billed annually. Because the readings conflict and the price moves with target count, this page does not list a single starting price. Use the calculator on the official pricing page with your own target count before you budget.

A 14 day free trial includes all Cloud features and 5 licences, and you can scan those 5 targets as often as you like during the trial.

## Responsible use

Only scan systems you own or have written permission to test. Vulnerability scanning sends real probes at real systems, and scanning someone else's infrastructure without permission can break the law and trigger incident response. Keep scan credentials safe, give least access, and treat reports as sensitive because they map your weaknesses.

## Intruder vs alternatives

**Aikido Security** is an all in one security platform aimed at developers, covering code, cloud and containers in one dashboard. Choose Intruder when your main gap is continuous external scanning and attack surface monitoring with a free starting tier. Choose Aikido when you want code scanning and cloud checks bundled for a development team.

**Snyk** focuses on developer security, scanning code, open source dependencies, containers and infrastructure as code inside the development workflow. Choose Intruder when you need to watch live exposed systems and cloud accounts. Choose Snyk when your main risk sits in the code and libraries you ship.

**Semgrep** is a static analysis tool that finds security flaws and bugs in source code with customisable rules. Choose Intruder when you need runtime scanning of deployed systems. Choose Semgrep when you want fast code checks in pull requests and CI pipelines.

### Compare at a glance

| Feature | Intruder | Aikido Security | Snyk | Semgrep |
| --- | --- | --- | --- | --- |
| Main focus | Vulnerability scanning of live systems | All in one code and cloud security | Developer security for code and dependencies | Static code analysis |
| Free plan | Yes, 5 targets forever | Yes | Yes | Yes |
| Scans live infrastructure | Yes | Limited | No | No |
| Cloud account checks | Yes | Yes | Yes | No |
| Code scanning | No | Yes | Yes | Yes |
| AI help | GregAI analyst | AI triage features | AI fix suggestions | AI assisted rules |

Check each official site before you pay, because plans and prices change.

## Watch: Intruder in action

No verified video is listed here yet. Visit the official site to see the platform and current product tours: https://www.intruder.io

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, GregAI, authenticated scanning, pricing, cloud coverage, internal scanning, AI pentests, compliance and who Intruder suits.

## Source

Facts and prices checked 12 December 2026 against the official Intruder site and pricing page. Re-check on the official site before publishing: https://www.intruder.io
