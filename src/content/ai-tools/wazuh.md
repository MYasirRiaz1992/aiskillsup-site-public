---
id: AIT-0972
title: Wazuh
slug: wazuh
description: "Wazuh is a free open source XDR and SIEM platform for threat detection, incident response and compliance across endpoints, cloud and networks."
category: ai-security-tools
subcategory: Security Monitoring
topics: [security-monitoring, siem, xdr]
entities: [wazuh]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Wazuh?"
    a: "Wazuh is an open source XDR and SIEM platform. It analyses security data from endpoints, cloud services and networks for threat detection, incident response and compliance."
  - q: "Is Wazuh free?"
    a: "Yes. The self hosted edition is free, and your costs are your infrastructure and staff time. Wazuh Cloud is the paid hosted option, from $571 a month."
  - q: "What licence does Wazuh use?"
    a: "The manager and agents are under GPLv2. The indexer and dashboard are under Apache 2.0."
  - q: "Which systems can Wazuh monitor?"
    a: "Agents run on Windows, macOS, Linux and more, and the central components run on Linux. Cloud monitoring covers AWS, Azure, Google Cloud, Microsoft 365 and GitHub."
  - q: "How much does Wazuh Cloud cost?"
    a: "Small is $571 a month for up to 100 active agents. Medium is $923 a month for up to 250 agents, and Large is $1467 a month for up to 500 agents. Custom plans are on request."
  - q: "Is there a Wazuh Cloud trial?"
    a: "Yes. A 14 day trial is listed. Check the official site for current trial terms before you sign up."
  - q: "What is the difference between self hosted Wazuh and Wazuh Cloud?"
    a: "Self hosted means you run the central components on your own Linux infrastructure. Wazuh Cloud is hosted for you, priced by active agents and data retention."
  - q: "How long is data kept in Wazuh Cloud?"
    a: "Small lists 1 month of indexed retention and 3 months of archive. Medium lists 3 months of indexed retention and 1 year of archive."
  - q: "Does Wazuh have a dashboard and an API?"
    a: "Yes. There is a web dashboard for reviewing security data and an API for working with the platform from other tools and scripts."
  - q: "How is Wazuh different from Intruder, Censys and Shodan?"
    a: "Wazuh monitors your own endpoints, cloud services and networks on an ongoing basis. Intruder, Censys and Shodan focus on exposed systems and weaknesses seen from outside."
vendor: Wazuh
officialUrl: https://wazuh.com/
pricing:
  free: true
  from: 571
  currency: USD
platforms: [linux, macos, windows, web]
factsCheckedOn: 2026-12-12
alternatives: [intruder, censys, shodan]
kind: tool
---

## Summary

Wazuh is an open source XDR and SIEM platform for security monitoring. It analyses security data from endpoints, cloud services and networks, and helps teams with threat detection, incident response and compliance. Run the free self hosted edition on your own infrastructure, with agents on Windows, macOS, Linux and more, or use Wazuh Cloud, the hosted service, from $571 a month. A web dashboard and an API complete the picture.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Open source XDR and SIEM platform for security monitoring |
| Vendor | Wazuh |
| Free plan | Yes, a free self hosted edition |
| Paid plans from | Wazuh Cloud from $571 a month |
| Licences | Manager and agents GPLv2, indexer and dashboard Apache 2.0 |
| Central components | Run on Linux |
| Agents | Windows, macOS, Linux and more |
| Cloud monitoring | AWS, Azure, Google Cloud, Microsoft 365 and GitHub |
| Interface | Web dashboard and API |
| Platforms | Linux, macOS, Windows and web |
| Official site | https://wazuh.com/ |
| Facts checked on | 12 December 2026 |

## What is Wazuh?

Wazuh collects and analyses security data from across your systems, looks for signs of threats, and gives your team one place to review what is happening and respond when something looks wrong.

The data comes from endpoints, cloud services and networks. Cloud services include AWS, Azure, Google Cloud, Microsoft 365 and GitHub. Together, these sources tell a clearer story than any one of them alone.

Wazuh is built from central components and agents. The central components run on Linux and include the manager, the indexer and the dashboard. Agents sit on the systems you monitor. You review findings in the web dashboard, and the API lets other tools and scripts work with the platform.

There are two ways to run it. The self hosted edition is free and open source, and you provide the infrastructure and staff time. Wazuh Cloud is hosted for you and priced by active agents and retention, with a 14 day trial listed. Your team still decides what each alert means and what to do about it.

## Features

1. **One view of security data.** Wazuh analyses data from endpoints, cloud services and networks together, so your team reviews one picture.
2. **Agents for common systems.** Agents run on Windows, macOS, Linux and more, covering the mix most organisations have.
3. **Cloud service monitoring.** AWS, Azure, Google Cloud, Microsoft 365 and GitHub activity sits beside endpoint and network data.
4. **Threat detection.** The platform helps teams spot signs of attack or misuse across monitored systems.
5. **Incident response and compliance support.** Retained records help teams investigate incidents and satisfy auditors.
6. **Web dashboard and API.** The dashboard shows security data clearly, and the API connects other tools.

## Use cases

1. **Watching laptops and servers.** An IT team installs agents across its Windows, macOS and Linux machines and reviews it all in one dashboard.
2. **Monitoring cloud accounts.** A company on AWS or Azure reviews cloud activity beside endpoint data.
3. **Watching Microsoft 365 and GitHub.** A small team monitors where its documents and code live.
4. **Responding to an incident.** Collected data shows which systems were involved and what to fix.
5. **Preparing for an audit.** A business keeps monitoring records with retention matched to auditor needs.
6. **Replacing a costly closed platform.** A team with Linux skills spends on infrastructure instead of licence fees.
7. **Starting without running servers.** A team with no spare capacity chooses Wazuh Cloud.
8. **Learning security monitoring.** A student learns monitoring in a lab setup.

## Best for

1. **Security and IT teams with mixed systems.** Agents plus cloud monitoring suit estates spanning offices, homes and cloud.
2. **Organisations that want open source.** The self hosted edition is free under GPLv2 and Apache 2.0.
3. **Teams that need compliance evidence.** Retained records support audits and customer security questions.
4. **Teams that prefer a hosted service.** Wazuh Cloud removes the need to run central components yourself.

## How to use Wazuh

1. **Choose how to run it.** Pick self hosted if you have Linux skills, or Wazuh Cloud, with a 14 day trial listed.
2. **Set up the central components.** Install the manager, indexer and dashboard on Linux, or create a Wazuh Cloud account and choose a plan.
3. **Install agents.** Add agents to Windows, macOS and Linux machines, starting with a small group.
4. **Connect cloud services.** Link AWS, Azure, Google Cloud, Microsoft 365 or GitHub accounts you use.
5. **Review and respond.** Check the dashboard daily, investigate alerts, and use the API for other tools.

## How to get the best results

1. **Start small.** Begin with a few agents and one cloud service before you scale up.
2. **Name an owner for alerts.** Agree who checks the dashboard and how urgent problems are escalated.
3. **Plan retention early.** Match indexed and archive retention to investigation and audit needs.
4. **Keep everything updated.** Schedule updates and test changes on a small group first.
5. **Guard access to the platform.** Limit dashboard and API access to people who need it.

## Prompts to try

Wazuh is not a chatbot, but an AI assistant can help you plan and explain findings. Replace the bracketed parts, remove anything sensitive, and check the output.

1. **Plan a rollout.** "I have [number] Windows laptops, [number] Linux servers and accounts on [cloud services]. Suggest a phased Wazuh rollout starting with a small pilot, with checks for each phase."
2. **Explain an alert.** "Explain this security alert in plain English, say what it might mean and what I should check first: [paste alert with sensitive details removed]."
3. **Write an incident summary.** "Turn these notes into a short incident summary for a manager, covering what happened, what was affected and what happens next: [paste notes]."
4. **Prepare for an audit.** "List questions an auditor might ask about our security monitoring and the evidence we should have ready for each one."

## Pros and cons

**Pros:** the self hosted edition is free and open source. One platform covers endpoints, cloud services and networks, with agents for Windows, macOS, Linux and more. The dashboard and API make data easy to review and connect, and Wazuh Cloud offers a hosted path with a 14 day trial.

**Cons:** self hosted still costs infrastructure and staff time. Wazuh Cloud starts at $571 a month. Agent and retention limits need watching as you grow, and someone must review alerts or the data sits unused.

## Pricing

Prices were checked on 12 December 2026, in US dollars.

The self hosted edition has no licence fee. Your costs are Linux infrastructure, storage and staff time.

Wazuh Cloud is priced by active agents and retention.

- **Small, $571 a month.** Up to 100 active agents, 1 month of indexed retention, 3 months of archive and standard support.
- **Medium, $923 a month.** Up to 250 active agents, 3 months of indexed retention and 1 year of archive.
- **Large, $1467 a month.** Up to 500 active agents.
- **Custom, on request.** For needs beyond the listed plans.

A 14 day trial is listed. Check the official site for current details before you commit.

## Responsible use

Only monitor systems you own or are authorised to monitor, and tell staff what is collected and why. Collect what you need, protect it well and limit who can see it. Treat alerts as leads, not verdicts, and investigate before you act against a person or service. Keep the platform patched and backed up. Monitoring does not replace patching, strong passwords, backups and sensible access control.

## Wazuh vs alternatives

**Intruder** scans for weaknesses from outside. Wazuh watches your own systems from inside, on an ongoing basis. Choose Intruder for the outsider view, and Wazuh for daily monitoring.

**Censys** searches collected data about internet devices and services. Wazuh analyses data from your own systems. Choose Censys for exposure lookup, and Wazuh for detection and compliance records.

**Shodan** searches internet connected devices and services. Wazuh monitors your own systems continuously. Choose Shodan for discovery, and Wazuh for monitoring and records.

### Compare at a glance

| Feature | Wazuh | Intruder | Censys | Shodan |
| --- | --- | --- | --- | --- |
| Main job | Ongoing monitoring of your endpoints, cloud and networks | Scanning for weaknesses from outside | Search of collected internet data | Search of connected devices and services |
| Free option | Yes, free self hosted edition | Check official site | Check official site | Check official site |
| Paid plans from | $571 a month for Wazuh Cloud | Check official site | Check official site | Check official site |
| Agents on your systems | Yes, Windows, macOS, Linux and more | Check official site | Check official site | Check official site |
| Cloud monitoring | AWS, Azure, Google Cloud, Microsoft 365 and GitHub | Check official site | Check official site | Check official site |
| Best for | Threat detection, incident response and compliance | Finding exposed weaknesses | Looking up exposed assets | Seeing what the internet can see |

Wazuh prices checked 12 December 2026. Rival prices are shown as check official site, because this page does not state figures it could not verify.

## Watch: Wazuh in action

No verified video is listed on this page yet. The official site at https://wazuh.com/ is the safest starting point for current product details, documentation and trial information.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what Wazuh is, the free edition, licences, supported systems, cloud pricing, the trial, retention, the dashboard and API, and alternatives.

## Source

Facts and prices checked 12 December 2026 against official Wazuh site readings from October to December 2026. Check the official site before you rely on pricing or plan limits: https://wazuh.com/
