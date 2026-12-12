---
id: AIT-1572
title: Wiz
slug: wiz
description: "Wiz is a paid cloud and AI security platform that finds attack paths across code, cloud and runtime. Pricing is by custom quote only."
category: ai-security-tools
subcategory: Cloud Security
topics: [cloud security, cnapp, vulnerability management, attack paths]
entities: [wiz, google cloud]
priority: P1
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Wiz free?"
    a: "No. Wiz has no free plan. It is a paid platform and pricing is by custom quote. Wiz says trial and proof of concept options are available on request so a team can test it in its own cloud."
  - q: "How much does Wiz cost?"
    a: "Wiz does not publish a fixed price list on its pricing page. Cost depends on protected workloads, active developers, sensors and log volume, and on which capabilities you license. Ask Wiz for a quote for your environment."
  - q: "What does Wiz do?"
    a: "Wiz finds security risks across code, cloud accounts and runtime. It links risks together in a Security Graph and shows attack paths, which are chains of weak points an attacker could use to reach important data."
  - q: "Does Wiz need agents on every workload?"
    a: "No. The core platform connects through cloud APIs and scans without an agent on every workload. An optional runtime sensor can be added where a team wants live detection and blocking."
  - q: "Which clouds does Wiz support?"
    a: "Wiz works across the major clouds, including Amazon Web Services, Microsoft Azure, Google Cloud and Oracle Cloud. Google said at the close of its acquisition that Wiz products would keep working across all major clouds."
  - q: "Who owns Wiz now?"
    a: "Google completed its acquisition of Wiz on 11 March 2026 and the Wiz team joined Google Cloud. Google said it would retain the Wiz brand. The deal was first announced in March 2025 at 32 billion dollars in cash."
  - q: "What are Wiz Code, Wiz Cloud and Wiz Defend?"
    a: "They are the three main parts of the platform. Wiz Code covers code and pipelines, Wiz Cloud covers cloud posture and risk, and Wiz Defend covers detection and response. They share one graph and one console."
  - q: "What are the Wiz Red, Blue and Green agents?"
    a: "They are AI agents in the platform. Red looks for exploitable attack paths, Blue investigates threats and alerts, and Green helps turn risks into fixes, including code fixes and tickets for owners."
  - q: "Is Wiz good for small teams?"
    a: "It can be, through Wiz Go, a bundle aimed at startups and smaller teams and sized for up to 300 workloads. It is still paid and priced by quote, so a very small team should compare the cost with simpler tools first."
  - q: "How do I start with Wiz?"
    a: "Request a demo or a quote on wiz.io. Wiz then connects to your cloud accounts through APIs, builds an inventory of what you run, and shows the most serious attack paths first."
vendor: "Wiz, part of Google Cloud"
officialUrl: https://www.wiz.io
pricing:
  free: false
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [snyk, prisma, falco]
kind: tool
---

## Summary

Wiz is a paid cloud and AI security platform. It connects to your cloud accounts, maps everything you run, and shows how an attacker could chain weak points together to reach important data. Security teams use it to fix the risks that matter most first, instead of working through long lists of separate alerts. There is no free plan. Pricing is by custom quote only, checked on the official site on 12 December 2026.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Cloud and AI security across code, cloud and runtime |
| Vendor | Wiz, part of Google Cloud since March 2026 |
| Free plan | No free plan. Trial and proof of concept on request |
| Pricing | Custom quote only. No fixed price list published |
| Plans | Wiz Go for smaller teams, Wiz One for large organisations, Custom |
| Clouds covered | Amazon Web Services, Microsoft Azure, Google Cloud, Oracle Cloud |
| How it connects | Through cloud APIs, with an optional runtime sensor |
| Official site | https://www.wiz.io |
| Facts checked on | 12 December 2026 |

## What is Wiz?

Wiz is a cloud native application protection platform. That long name means one product that covers several jobs which used to need separate tools. It checks cloud settings for mistakes, looks for known flaws in software, reviews who has access to what, finds sensitive data, and watches for attacks while systems run.

The idea at the centre of Wiz is the Security Graph, a map of your workloads, identities, data stores, code and network paths and the links between them. A single weak point may look minor alone. On the map, Wiz can show it sits on a path from the public internet to a database with customer records. That full path is what a team should fix first.

Wiz became part of Google Cloud in 2026. Google announced the deal in March 2025 at 32 billion dollars in cash and completed the acquisition on 11 March 2026. Google said the Wiz team would join Google Cloud, the Wiz brand would stay, and Wiz products would keep working across all major clouds, not only Google Cloud. That status was checked against Google and news reports dated March 2026.

Wiz is built for companies that run real systems in the cloud. It is not a personal antivirus tool or a simple website scanner.

## Features

### Agentless cloud scanning

Wiz connects to cloud accounts through their APIs and builds an inventory of what you run. It can see virtual machines, containers, serverless functions, storage, databases and identities without installing software on each workload. This makes the first scan fast and avoids slowing production systems down.

### Security Graph and attack paths

Findings are not left as a flat list. Wiz links exposure, flaws, permissions and data into attack paths and ranks them. A public workload with a known flaw, a powerful identity and access to sensitive data is one urgent problem, not four medium ones. Teams can see the whole chain and choose the cheapest link to break.

### Posture, identity and data checks

Wiz checks cloud configuration against security baselines, reviews cloud identities for excess permissions, and discovers and classifies sensitive data. It also covers AI services, models and agents run in the cloud.

### Wiz Code

Wiz Code moves checks into development. It scans code, dependencies, secrets and pipeline settings, and it connects a finding in a repository to the live cloud resource that code created.

### Wiz Defend and the runtime sensor

Wiz Defend covers detection and response. With the optional runtime sensor, Wiz can watch live activity, detect exploitation attempts and help block attacks in progress.

### Red, Blue and Green AI agents

Wiz now includes three AI agents. The Red agent looks for exploitable attack paths and tests whether a risk can really be used. The Blue agent investigates alerts and threats and explains what happened. The Green agent turns risks into fixes, assigns owners and can open code changes or tickets.

## Use cases

1. **Finding the worst cloud risk first.** A security lead opens Wiz after connecting three cloud accounts and sees a short list of attack paths that reach customer data. The team fixes those paths before touching thousands of low risk findings.
2. **Cleaning up excess permissions.** A platform team finds identities that can read far more data than their job needs. They cut the permissions and watch the related attack paths disappear from the graph.
3. **Preparing for an audit.** A compliance manager uses posture reports to show auditors how settings match a required standard.
4. **Securing container workloads.** A DevOps team scans container images and running clusters, then fixes the flaws that are exposed to the internet before the ones buried in internal services.
5. **Protecting sensitive data.** A data team discovers copies of customer records in storage nobody remembered. The team locks or deletes the copies.
6. **Checking AI workloads.** A company rolling out AI agents inventories its models, agents and data pipelines in Wiz and checks for exposed endpoints and weak guardrails before launch.
7. **Fixing flaws in code before release.** Developers get Wiz Code findings in their pipeline, with a note on whether the flaw would be reachable once deployed. They fix the reachable ones first.
8. **Responding to a live threat.** When the runtime sensor flags suspicious activity, analysts use the Blue agent and the graph to see what the workload can reach and contain it fast.

## Best for

1. **Security teams in companies with large cloud estates.** The graph view pays off most when there are many accounts, workloads and identities to connect.
2. **Organisations running on more than one cloud.** Wiz gives one view across Amazon Web Services, Microsoft Azure, Google Cloud and Oracle Cloud instead of four separate consoles.
3. **Teams that want code and cloud risk in one place.** Wiz Code and Wiz Cloud share context, so a flaw can be traced from repository to running resource.
4. **Startups with growing cloud use.** Wiz Go bundles the platform for smaller teams, sized for up to 300 workloads, though it is still a paid quote based product.

## How to use Wiz

1. **Request a demo or quote.** Go to wiz.io and ask for a demo, a trial or a proof of concept. Expect a sales conversation, because there is no self serve free plan.
2. **Connect your cloud accounts.** Grant Wiz read access through cloud APIs, following the setup steps for each provider. Wiz then inventories your workloads, identities and data.
3. **Review the top attack paths.** Start with the paths that reach sensitive data or powerful identities. Read the full chain before assigning work, so you fix the right link.
4. **Assign fixes to owners.** Use ownership mapping to send each issue to the team that owns the code or resource. Let the Green agent draft fixes and tickets where it can.
5. **Add runtime protection and keep watching.** Turn on the sensor for important workloads, connect your ticketing and chat tools, and review new paths as your cloud changes.

## How to get the best results

1. **Connect every account, not just production.** Test and forgotten accounts often hold the weakest settings and real data. The graph is only as complete as the accounts you connect.
2. **Fix paths, not single alerts.** Ask which change breaks the most attack paths for the least effort. Removing one excess permission can close many paths at once.
3. **Give every resource an owner.** Tag workloads and repositories with team names. Fixes move faster when Wiz can route an issue to a named owner without a meeting.
4. **Bring developers in early.** Turn on Wiz Code in pipelines so flaws are caught before release. Share the attack path view so developers see why a finding matters.
5. **Review on a schedule.** Clouds change daily. Set a weekly review of new critical paths and track how fast they are closed, so risk does not quietly grow back.

## Prompts to try

Wiz is not a chat tool, so these are example questions for its AI agents during a trial. Replace the bracketed parts with your details.

1. **Find the worst path.** "Show me every attack path that reaches [customer database] and rank them by how easy they are to exploit." Good for the first week of a trial.
2. **Explain an alert.** "Investigate this alert on [workload name]. What happened, what can this workload reach, and what should we do first?" Good for testing the Blue agent.
3. **Plan a fix.** "For this attack path, what is the smallest change that breaks it, who owns that change, and what might break if we apply it?" Good for testing the Green agent.
4. **Check AI exposure.** "List our AI models and agents, which of them are reachable from the internet, and which can access [sensitive data store]." Good before an AI launch.

## Pros and cons

**Pros:** one view across code, cloud and runtime, scanning that needs no agent on every workload, attack paths that rank risk by real reachability, coverage of major clouds in a single console, and AI agents that help find, investigate and fix issues. Wiz says more than 65 percent of Fortune 100 companies use it, which signals mature enterprise support.

**Cons:** there is no free plan and no published price list, so budgeting needs a sales quote. It is aimed at companies, so very small teams may pay for more than they need. Agentless scanning sees configuration and snapshots, while live blocking needs the extra runtime sensor. As part of Google Cloud, buyers on rival clouds should confirm long term roadmap and support terms in their contract.

## Pricing

Wiz is paid only. There is no free plan, and the official pricing page asks you to request a custom quote rather than showing fixed prices. Facts checked on 12 December 2026.

1. **Wiz Go.** A bundle for startups and smaller teams. It includes Cloud, Code, Defend and runtime sensors, sized for up to 300 workloads, with annual pricing by quote.
2. **Wiz One.** One agreement for large organisations that unlocks the full platform and lets usage shift between capabilities as needs change. Priced by quote.
3. **Custom.** Pick specific capabilities and license by protected workloads, active developers, sensors or log volume. Priced to your environment by quote.

Wiz says trial and proof of concept options are available so a team can evaluate the platform in its own environment before buying. Ask about trial length and limits, and get the full quote in writing, including sensor and log costs.

## Responsible use

Wiz will hold a detailed map of your cloud and where sensitive data sits. Limit console access, require strong authentication, and review that access often. Before a trial, agree in writing how your data is stored and deleted if you walk away.

Use Wiz findings to fix your own systems. Do not use attack path detail to probe systems you do not own or have written permission to test. When the AI agents suggest a fix, review the change before applying it to production, just as you would review work from a new team member.

## Wiz vs alternatives

**Snyk** is strongest on the developer side. It scans code, dependencies and containers inside development workflows, and it has plans that small teams can start with more easily. Wiz is broader across live cloud accounts, identities and data, and better at showing full attack paths in production.

**Prisma** is Palo Alto Networks cloud security offering. It covers posture, workload and code security inside a wider network security family, which suits companies already buying from Palo Alto Networks. Wiz is usually chosen for its graph based view and fast agentless setup across clouds.

**Falco** is an open source runtime security tool. It watches system activity and raises alerts, and it costs nothing to license. It does not give the cloud wide inventory, posture checks or attack path ranking that Wiz provides, and your team runs and tunes it yourselves.

### Compare at a glance

| Feature | Wiz | Snyk | Prisma | Falco |
| --- | --- | --- | --- | --- |
| Free plan | No | Yes, limited | No | Yes, open source |
| Pricing | Custom quote | Published tiers | Custom quote | Free to license |
| Main strength | Attack paths across cloud | Developer code security | Cloud security in a wider suite | Runtime detection |
| Agent needed | No for core scanning | No for code scans | Varies by module | Yes, on hosts |
| Best for | Large multi cloud estates | Development teams | Palo Alto Networks customers | Teams that run their own tooling |

Confirm current pricing on each official site before you buy.

## Watch

We could not verify a current official video with a confirmed length for this page, so no video is listed here. See product demos and talks on the official site at https://www.wiz.io and ask Wiz for a guided demo during a trial.

## Frequently asked questions

Ten questions and answers, covering pricing, agentless scanning, supported clouds, Google ownership, the products, the AI agents and how to start.

## Source

Facts checked on 12 December 2026 against the official Wiz site and pricing page at https://www.wiz.io and https://www.wiz.io/pricing. Google acquisition status checked against Google Cloud reporting dated 11 March 2026 at https://cloud.google.com/blog/products/identity-security/google-completes-acquisition-of-wiz. Re-check pricing on the official site before you buy, because Wiz prices by custom quote.
