---
id: AIT-1847
title: Aqua Security
slug: aqua-security
description: "Aqua Security protects cloud native apps from code to runtime with scanning and enforcement. It is quote only for enterprises, with no free platform plan."
category: ai-security-tools
subcategory: Cloud Native Security
topics: [cloud native security, runtime security, vulnerability scanning]
entities: [aqua-security]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Aqua Security free?"
    a: "No. There is no free platform plan. Aqua Security is an enterprise platform sold by quote, and the sales path is led by a demo. Budget for a paid contract if you want the platform."
  - q: "Is Trivy the free plan for Aqua Security?"
    a: "No. Trivy is a free open source scanner linked to Aqua, but it is a separate tool. It is not a free plan for the Aqua platform and it does not include the full runtime and posture controls."
  - q: "How much does Aqua Security cost?"
    a: "Aqua does not publish a list price on its own site. Pricing is by quote, based on workloads for cloud cover and repositories for code cover. Ask for the full written quote before you budget."
  - q: "What do December 2026 price readings show?"
    a: "AWS Marketplace reseller tiers read at $50,000 a year for Shift Left, $100,000 for Protect and $150,000 for Ultimate. Other analyst readings put a typical start at about $80,000. Those figures conflict, so treat them as rough guides only."
  - q: "What does Aqua Security protect?"
    a: "It protects cloud native applications from code to runtime. That covers code and image scanning, vulnerability management, cloud posture checks, runtime protection, drift prevention and software bills of materials."
  - q: "How do Aqua Enforcers work at runtime?"
    a: "Enforcers run inside the workload and can deny unauthorized actions locally. The official site says this can work in disconnected and air gapped settings, where a control that needs a live cloud link would fail."
  - q: "Does Aqua Security support SBOM formats?"
    a: "Yes. Aqua can produce a software bill of materials in SPDX and CycloneDX formats. That gives teams a record of the parts inside an application for review and audit work."
  - q: "What are Secure AI and Aqua Compass?"
    a: "Secure AI is aimed at AI applications and agents. Aqua Compass is an MCP server, which lets compatible AI tools query Aqua in a structured way. Check the official site for current scope and limits."
  - q: "Is Aqua Security FedRAMP authorized?"
    a: "The official site says Aqua is FedRAMP High authorized. That matters for some public sector buyers, but you should still confirm that the exact service and scope you need are covered."
  - q: "How large is Aqua Security?"
    a: "The company claims more than 1.5 million workloads protected, more than 500 enterprise customers and use by more than 40 percent of the Fortune 100. Those are company claims, so ask for references that match your size and sector."
vendor: Aqua Security
officialUrl: https://www.aquasec.com
pricing:
  free: false
  currency: USD
platforms: [web, linux]
factsCheckedOn: 2026-12-13
alternatives: [wiz, snyk, sysdig]
kind: tool
---

## Summary

Aqua Security is an enterprise platform for protecting cloud native applications from code to runtime. It scans code and images, manages vulnerabilities, checks cloud posture, and places Enforcers inside workloads to block unauthorized actions. It also covers drift prevention, software bills of materials, and controls for AI applications and agents. There is no free platform plan and no public list price. You buy by quote after a demo.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Cloud native and runtime security from code to running workload |
| Vendor | Aqua Security |
| Free plan | No free platform plan. Trivy is a separate free open source scanner |
| Pricing | Quote only. By workload for cloud cover and by repository for code cover |
| Price readings | AWS Marketplace reseller tiers $50,000 to $150,000 a year. Analyst readings from about $80,000 |
| Platforms | Web and Linux |
| Official site | https://www.aquasec.com |
| Facts checked on | 13 December 2026 |

## What is Aqua Security?

Modern applications are built from code, open source parts, container images and cloud services. A flaw can enter in code, sit inside an image, come from a weak cloud setting, or appear when an attacker acts inside a live workload. Aqua aims to cover that whole path in one platform.

Before release, Aqua scans code and images and helps teams manage vulnerabilities. It can produce a software bill of materials, often called an SBOM, in SPDX and CycloneDX formats. That record lists the parts inside an application, which helps when a new flaw is disclosed.

In the cloud, Aqua checks posture through CSPM, meaning the settings and permissions around workloads. Weak settings can expose data even when code is sound.

At runtime, Enforcers run inside the workload and can deny unauthorized actions locally. The official site says this works even in disconnected and air gapped settings. Drift prevention guards running containers that change from the image they started with.

Secure AI is aimed at AI applications and agents, and Aqua Compass is an MCP server that lets compatible AI tools query Aqua. The official site states FedRAMP High authorization. The company claims more than 1.5 million workloads, more than 500 enterprise customers, and use by more than 40 percent of the Fortune 100. Treat those as company claims.

## Features

1. **Code and image scanning.** Scan application code and container images before release, so known flaws and risky parts are found while fixes are still cheap.
2. **Vulnerability management.** Collect findings in one place, judge which ones matter most, and track fixes across teams instead of chasing scattered scan reports.
3. **Cloud posture checks.** CSPM checks review cloud settings and permissions, so weak configuration does not quietly expose otherwise sound applications.
4. **Runtime Enforcers.** Enforcers inside the workload can deny unauthorized actions locally, including in disconnected and air gapped settings.
5. **Drift prevention and SBOM.** Stop or flag changes to running containers, and export software bills of materials in SPDX and CycloneDX formats.
6. **Secure AI and Aqua Compass.** Secure AI covers AI applications and agents, while the Aqua Compass MCP server lets compatible AI tools query Aqua.

## Use cases

1. **Scanning images before release.** Check every container image in the build pipeline and block releases that carry serious known flaws.
2. **Finding affected apps fast.** When a new flaw is disclosed, search your SBOM records to see which applications use the affected part.
3. **Fixing cloud settings.** Review posture findings across cloud accounts and close public exposure, weak permissions and risky defaults.
4. **Blocking runtime attacks.** Let Enforcers deny unauthorized actions inside live workloads, rather than only sending an alert after the fact.
5. **Protecting air gapped systems.** Run local enforcement where workloads cannot reach the public cloud, such as restricted or offline environments.
6. **Stopping container drift.** Detect and prevent changes to running containers that no longer match the approved image.
7. **Governing AI applications.** Apply Secure AI controls to AI applications and agents that call tools, data and external services.
8. **Preparing for audit.** Use SBOM exports, posture records and FedRAMP High authorization evidence to support customer and regulator reviews.

## Best for

1. **Large cloud native estates.** Teams running many containers and clusters gain most from one view across code, images, posture and runtime.
2. **Regulated enterprises.** Buyers who need audit records, SBOM exports and FedRAMP High authorization will value the compliance side.
3. **Restricted environments.** Organisations with disconnected or air gapped workloads need enforcement that still works without a live cloud link.
4. **Teams adding AI agents.** Companies shipping AI applications and agents can review Secure AI and Aqua Compass beside core workload controls.

## How to use Aqua Security

1. **Book a demo and scope the estate.** Count your cloud workloads and code repositories first, since quotes use those measures. Bring your cluster and cloud account list.
2. **Connect code and image sources.** Link repositories and registries so scanning runs where software is built and stored, before it reaches production.
3. **Connect cloud accounts.** Turn on posture checks and review the first findings with cloud owners, starting with public exposure and broad permissions.
4. **Deploy Enforcers in stages.** Start in monitor style where the product allows it, tune rules on a small set of workloads, then enforce more widely.
5. **Set reporting and ownership.** Assign each finding type an owner, export SBOM records for key applications, and review runtime events on a fixed schedule.

## How to get the best results

1. **Fix by risk, not by count.** A flaw in an exposed production workload matters more than ten flaws in a test image. Rank work by exposure and impact.
2. **Keep SBOM records current.** An SBOM helps only if it matches what actually runs. Regenerate it with each release and keep it with the image.
3. **Tune runtime rules with app owners.** Enforcement that blocks real work will be switched off. Test rules with the teams who own each workload.
4. **Treat posture as shared work.** Cloud settings belong to platform and application teams together. Give every serious finding a named owner and a due date.
5. **Confirm scope in writing.** Before signing, confirm which workloads, repositories, clouds and AI controls are included, and what growth will cost.

## Prompts to try

These four prompts are for a separate AI chatbot, never for Aqua Security itself. Never paste secrets, credentials, private code or detailed vulnerability data into any chatbot. Replace the bracketed parts with general details only.

1. **Rollout plan.** "Make a staged rollout plan for cloud native security across [number] clusters, starting with scanning, then posture, then runtime enforcement."
2. **Vendor questions.** "List questions to ask an enterprise security vendor about workload pricing, repository pricing, air gapped use and renewal terms."
3. **SBOM explainer.** "Explain in plain words what an SBOM in SPDX and CycloneDX formats is, and how a team uses it when a new flaw is disclosed."
4. **Risk ranking.** "Draft a simple rule for ranking container vulnerabilities by exposure, severity and whether a fix is available. Keep it to one page."

## Pros and cons

**Pros:** Aqua covers code and image scanning, posture, runtime enforcement, drift prevention and SBOM export in one platform. Local Enforcers suit disconnected and air gapped settings. Secure AI, Aqua Compass and stated FedRAMP High authorization add range.

**Cons:** there is no free platform plan and no public list price, so small teams cannot budget from the website alone. The demo led quote process takes time, and price readings conflict widely. Trivy is free, but it is a separate scanner, not a free route into the platform.

## Pricing

Aqua Security has no free platform plan and no list price on its own site. Pricing is by quote, based on workloads for cloud cover and repositories for code cover, and the sales path is led by a demo.

December 2026 readings outside the official site conflict. AWS Marketplace reseller tiers read at $50,000 a year for Shift Left, $100,000 for Protect and $150,000 for Ultimate. Other analyst readings put a typical start at about $80,000 a year. Those figures may cover different scope, so none is a promise.

Use the readings only to judge range, then budget only on a written quote naming workloads, repositories, modules, term and renewal pricing. Ask what growth mid term will cost.

Trivy is a free open source scanner linked to Aqua. It is not a free platform plan and does not replace runtime Enforcers or posture management.

### Price at a glance

| Plan or reading | Price |
| --- | --- |
| Free platform plan | None |
| Official site list price | Quote only, no public list price |
| AWS Marketplace Shift Left reseller tier | $50,000 a year |
| AWS Marketplace Protect reseller tier | $100,000 a year |
| AWS Marketplace Ultimate reseller tier | $150,000 a year |
| Analyst typical reading | From about $80,000 a year |

Prices are USD readings checked 13 December 2026. The marketplace and analyst figures conflict and may cover different scope. Budget only on a written quote from Aqua or an authorised seller.

## Responsible use

Runtime enforcement can block real work if rules are wrong, so roll it out in stages. Protect vulnerability lists, SBOM records and posture findings, since they show where you are weak. Never paste secrets or detailed findings into public chatbots. Review AI agent permissions like human accounts.

## Aqua Security vs alternatives

**Wiz** is a close rival for cloud security and posture. Compare runtime enforcement depth, disconnected use, pricing basis and AI controls on the official sites before you shortlist.

**Snyk** focuses strongly on developer security, including code and dependency scanning. Compare how far each platform goes into live runtime protection and cloud posture.

**Sysdig** is known for runtime security and container visibility. Compare enforcement inside the workload, air gapped support, SBOM export and total quote for your estate.

### Compare at a glance

| Feature | Aqua Security | Wiz | Snyk | Sysdig |
| --- | --- | --- | --- | --- |
| Free platform plan | No | Check official site | Check official site | Check official site |
| Paid plans from | Quote only, readings from $50,000 a year | Check official site | Check official site | Check official site |
| Best for | Code to runtime cloud native security | Cloud security and posture | Developer and code security | Runtime and container security |
| Main output | Scanning, posture and runtime enforcement | Check official site | Check official site | Check official site |

Rival prices and features change often, so check the official site for each alternative before you decide.

## Watch: Aqua Security in action

No verified video is listed here. Start with the official site and product material at https://www.aquasec.com and book a demo there to see scanning, posture and runtime enforcement on a workload like yours.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan question, Trivy, quote pricing, conflicting price readings, runtime Enforcers, SBOM formats, Secure AI, FedRAMP and company scale claims.

## Source

Facts checked 13 December 2026 against the official site, with December 2026 AWS Marketplace reseller and analyst price readings noted where they conflict. Check again before publishing or paying: https://www.aquasec.com
