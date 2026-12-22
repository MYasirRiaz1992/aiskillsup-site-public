---
id: AIT-2196
title: Expel
slug: expel
description: "Expel is a managed detection and response service with 24x7 SOC analysts watching your existing security tools. Quote based pricing, no free plan."
category: ai-security-tools
subcategory: Managed Detection and Response
topics: [managed-detection-and-response, security-operations, threat-detection]
entities: [expel]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What is Expel?"
    a: "Expel is a managed detection and response service. Its security analysts watch alerts from the security tools you already run, investigate real threats, and help you respond at any hour."
  - q: "Is Expel free?"
    a: "No. Expel has no free plan. Its own site prices the Starter, Select and Premium packages by quote only, so you must talk to its sales team for a figure."
  - q: "How much does Expel cost?"
    a: "Expel does not publish a reliable starting price on its own site. One AWS Marketplace reading showed 88,800 dollars a year per 500 cloud resources paid upfront, while other readings claimed 11,640 dollars a year as an entry price. The readings conflict, so check the official site and ask for a quote."
  - q: "Does Expel install its own agent?"
    a: "No. Expel works over the endpoint, cloud and identity tools you already run. It reads their alerts and telemetry instead of asking you to replace them with its own agent."
  - q: "What is Expel Workbench?"
    a: "Workbench is the Expel platform where you see investigations as they happen. It shows what the analysts found, what evidence they used, and what action they recommend or have taken."
  - q: "What is the difference between Starter, Select and Premium?"
    a: "Starter is the base package. Select adds cloud control plane and SaaS coverage. Premium adds unlimited integrations, API access and an engagement manager. All three are priced by quote."
  - q: "Are threat hunting and phishing response included?"
    a: "Not in the base packages as checked on 13 December 2026. Threat hunting and phishing response are add ons that cost extra, so confirm them in writing before you sign."
  - q: "What is Ruxie?"
    a: "Ruxie is the Expel auto remediation capability. It can take agreed response actions automatically, such as containing a threat, within the authority you set with Expel in advance."
  - q: "What tools do I need before buying Expel?"
    a: "You need security tools worth watching, such as endpoint detection, cloud logging and identity protection, with telemetry of decent quality. Expel watches those tools. It does not replace them."
  - q: "Who should not buy Expel?"
    a: "A very small team with almost no security tools, no logging, and no one who can act on an alert will get poor value. Fix the basics first, then consider a managed service."
vendor: Expel
officialUrl: https://expel.com
pricing:
  free: false
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [arctic-wolf, huntress, crowdstrike]
kind: tool
---

## Summary

Expel is a managed detection and response service, often shortened to MDR. Instead of selling you another security product to run yourself, Expel gives you a team of security analysts who watch your existing tools around the clock. When something looks like a real attack, they investigate it, tell you what they found, and help you respond. There is no free plan, and Expel prices its packages by quote only.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Managed detection and response with 24x7 SOC analysts |
| Vendor | Expel |
| Free plan | No |
| Paid plans | Starter, Select and Premium, priced by quote on the official site |
| Own agent | No, it works over tools you already run |
| Platform | Web, through the Expel Workbench |
| Official site | https://expel.com |
| Facts checked on | 13 December 2026 |

## What is Expel?

Most organisations already own security tools. They have endpoint protection on laptops and servers, logging in their cloud accounts, and controls around user identity and email. The hard part is not buying those tools. The hard part is watching them at 3 in the morning, sorting real attacks from noise, and knowing what to do next.

Expel sells that watching and investigating work as a service. Its analysts sit in a security operations centre, or SOC, and monitor alerts from the tools you already run. That last point matters. Expel does not ask you to rip out your endpoint tool and install its own agent. It connects to what you have, reads the alerts and telemetry those tools produce, and works from there. If your tools are good and well set up, Expel has good material to work with. If your tools are weak or badly tuned, the service inherits those limits.

Transparency is a central part of the offer. Through its Workbench platform you can see investigations as they happen, including the evidence the analysts used and the steps they took. You are not left waiting for a monthly report to learn what happened in your own environment. When a response action is needed, Expel can act within authority you agree in advance, and its Ruxie capability can carry out agreed remediation steps automatically. You must decide carefully, before an incident, what Expel may do without asking first.

Expel is not a replacement for your own security basics. It will not patch your servers, fix weak passwords, or keep your logs for you. Your SIEM retention, meaning how long your security logs are stored and searchable, remains your responsibility and your cost.

## Features

1. **24x7 SOC analysts.** Human analysts watch your alerts day and night, including weekends and holidays, so coverage does not depend on your own team being awake.
2. **Works over your existing tools.** Expel connects to the endpoint, cloud and identity tools you already run. There is no Expel agent to deploy across your estate.
3. **Workbench transparency.** Investigations are visible in the Workbench platform, with evidence, findings and recommended actions shown as the work happens.
4. **Cloud and SaaS coverage on Select.** The Select package adds cloud control plane and SaaS coverage on top of the base service, for teams whose risk sits in cloud accounts and software services.
5. **Auto remediation with Ruxie.** Agreed response actions can run automatically, which shortens the gap between spotting a threat and containing it.
6. **Premium scale and support.** The Premium package adds unlimited integrations, API access and an engagement manager, which suits larger estates with many tools to connect.

## Use cases

1. **Covering nights and weekends.** A mid sized company has two security staff who work office hours. Expel watches alerts overnight and escalates only what matters.
2. **Making sense of alert noise.** A team drowns in endpoint alerts and cannot tell real attacks from harmless oddities. Analysts investigate and close the noise with reasons shown.
3. **Watching cloud accounts.** A company runs production systems in the cloud and worries about stolen keys and odd control plane activity. The Select package adds that coverage.
4. **Guarding SaaS and identity.** A business lives in cloud email and file sharing. Suspicious sign ins and mailbox rule changes get investigated before they become a breach.
5. **Responding faster to ransomware signs.** Early signs of encryption or mass file changes are investigated at once, and agreed containment can run automatically through Ruxie.
6. **Supporting a small security team.** One security lead cannot do strategy, projects and alert triage alone. Expel takes the triage so the lead can fix root causes.
7. **Meeting customer security demands.** A supplier must show customers that threats are monitored around the clock. A managed service gives that coverage without a long hiring process.
8. **Investigating a suspicious alert properly.** Instead of a vague warning, the team receives an investigation with evidence, scope and clear next steps in Workbench.

## Best for

1. **Mid sized and larger organisations.** Teams with real tools in place but no realistic way to staff a SOC at all hours get the clearest value.
2. **Cloud heavy companies.** Organisations with serious cloud and SaaS estates can use the Select and Premium coverage where their risk actually sits.
3. **Teams that value transparency.** If you want to see investigations, evidence and analyst reasoning rather than trust a black box, Workbench fits that need.
4. **Security leads who need leverage.** A small internal team can keep ownership of decisions while Expel supplies the watching, triage and first response.

## How to use Expel

1. **Check your tool coverage first.** List your endpoint, cloud, identity and email tools, and confirm each one produces alerts and logs worth watching. Fix obvious gaps before you buy.
2. **Ask Expel for a quote.** Packages are priced by quote, so share your estate size, tool list and coverage needs, and ask what Starter, Select and Premium would each include for you.
3. **Connect your tools.** Grant Expel access to the alert and telemetry sources in scope. Because there is no Expel agent, this step is about connections and permissions, not software rollouts.
4. **Agree response authority in writing.** Decide which actions Expel and Ruxie may take at once, which need your approval, and who gets called at night. Write it down before the first incident.
5. **Work investigations in Workbench.** Review findings, evidence and recommendations there, act on what needs your hands, and track each case to closure with your team.

## How to get the best results

1. **Feed it good telemetry.** Analysts can only judge what your tools record. Turn on the logging that matters, keep endpoint coverage complete, and fix broken connectors quickly.
2. **Tune your own tools.** A badly tuned endpoint tool floods everyone with noise. Sensible tuning at the source makes every investigation faster and cheaper.
3. **Decide authority before you need it.** The worst time to debate whether a server may be isolated is during an attack. Agree the rules, test them, and review them after each incident.
4. **Name an internal owner.** Someone on your side must read investigations, chase fixes and own the relationship. A managed service with no internal owner slowly drifts.
5. **Review trends, not just incidents.** Use Workbench history to spot repeat weaknesses, such as one team falling for phishing or one system always alerting, then fix the cause.

## Prompts to try

Expel is a human service, not a chatbot, so these prompts are for your own team. Use them when briefing Expel, reviewing an investigation, or writing your internal incident notes. Replace the bracketed parts with your own details.

1. **Brief the analysts.** "Our highest risk systems are [systems], our busiest hours are [hours], and you may isolate a workstation without asking but must call [name] before touching a server." Good for setting clear rules from day one.
2. **Question an investigation.** "For case [case reference], list the evidence, what else you checked, what you ruled out, and what would change your conclusion." Good for testing the quality of the work.
3. **Summarise for leadership.** "Turn this investigation into five plain sentences for executives: what happened, what was affected, what we did, what remains, and what we will change." Good for calm, honest reporting.
4. **Find the root cause.** "From the last [number] investigations, group the causes, count each group, and name the three fixes that would prevent the most repeats." Good for turning incidents into improvement.

## Pros and cons

**Pros:** real analysts watching at all hours, no agent to deploy, works with tools you already own, investigations you can inspect in Workbench, cloud and SaaS coverage available, and automatic remediation for agreed actions.

**Cons:** there is no free plan and no clear public starting price, so budgeting starts with a sales conversation. The service depends on the quality of your existing tools and telemetry. SIEM log retention stays your cost. Threat hunting and phishing response cost extra as add ons. Response authority must be agreed and governed by you, and a quote based model can make comparisons with rivals harder than they should be.

## Pricing

Expel has no free plan. On its own site, the three packages are priced by quote only, as checked on 13 December 2026.

| Package | What it adds | Price |
| --- | --- | --- |
| Starter | Base managed detection and response service | Quote only, check the official site |
| Select | Adds cloud control plane and SaaS coverage | Quote only, check the official site |
| Premium | Adds unlimited integrations, API access and an engagement manager | Quote only, check the official site |
| Threat hunting | Add on service | Extra, quote only |
| Phishing response | Add on service | Extra, quote only |

One published figure does exist outside the Expel site. An AWS Marketplace listing read in November and December 2026 showed 88,800 dollars a year per 500 cloud resources, paid upfront. Other readings claimed an entry price of 11,640 dollars a year. Those figures conflict and neither is confirmed as a general starting price on the Expel site, so this page does not state a starting price. Ask Expel for a written quote and confirm which add ons are included before comparing rivals.

## Responsible use

A managed service sees a great deal of your environment, so treat access as a serious trust decision. Grant only the connections in scope, review who at Expel can see your data, and ask how investigation records are stored and for how long. Agree response authority in writing, including what Ruxie may do automatically, because automatic containment of the wrong system can stop real work. Keep your own logging and retention in order, since investigations often depend on records only you hold. Do not let the service excuse weak patching, sign in controls or staff training.

## Expel vs alternatives

**Arctic Wolf** is another managed security operations provider. The choice often comes down to platform fit, coverage and how each service works with the tools you already own. Expel makes a point of having no agent of its own and showing investigations openly in Workbench, so test both claims against your estate.

**Huntress** is a managed detection service often chosen by smaller organisations and the partners who support them. If your estate is small and your budget tight, compare its scope and price with an Expel quote before assuming the larger service is needed.

**CrowdStrike** is mainly a security platform you run, centred on endpoint protection, rather than analysts watching tools from many vendors. Be clear which problem you are solving.

### Compare at a glance

| Feature | Expel | Arctic Wolf | Huntress | CrowdStrike |
| --- | --- | --- | --- | --- |
| Type | Managed detection and response service | Managed security operations | Managed detection service | Security platform |
| Free plan | No | Check official site | Check official site | Check official site |
| Price | Quote only, check official site | Check official site | Check official site | Check official site |
| Own agent | No | Check official site | Check official site | Platform agent |
| Best for | Teams with tools who need 24x7 analysts | Managed security operations buyers | Smaller organisations and partners | Teams running their own platform |

Prices checked 13 December 2026. Check the official site before you pay, because prices change and quote based pricing depends on your estate.

## Watch: Expel in action

We did not verify a video length for an Expel video, so no video is embedded or linked here as checked. For product tours and official material, start from the official site: https://expel.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what Expel is, the lack of a free plan, the conflicting published prices, the lack of an agent, Workbench, the three packages, paid add ons, Ruxie, what you need first, and who should not buy it.

## Source

Facts and pricing checked 13 December 2026 against the official Expel site and the published AWS Marketplace reading described in the Pricing section. Re-check on the official site before publishing or buying: https://expel.com
