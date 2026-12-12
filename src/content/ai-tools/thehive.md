---
id: AIT-1270
title: TheHive
slug: thehive
description: "TheHive is a security incident response platform for SOC and CSIRT teams. Free Community Edition for non-commercial use, paid plans by contact."
category: ai-security-tools
subcategory: Incident Response
topics: [incident response, soc, case management]
entities: [thehive, strangebee, cortex, misp]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is TheHive free?"
    a: "Yes, in a limited way. The Community Edition is free and self-hosted for non-commercial use such as learning, academic research and personal home labs. It includes core incident response features. You must request and activate a license."
  - q: "Is TheHive open source?"
    a: "Not like the old versions. The current TheHive 5 line is freemium and private source, with a small non-commercial free tier. Cortex, the companion tool, is fully open source and needs no license."
  - q: "How much do Gold and Platinum cost?"
    a: "StrangeBee publishes no starting price for Gold or Platinum. Both are paid by contacting StrangeBee for a quote based on your team and support needs."
  - q: "Who is TheHive for?"
    a: "Security operations centers, computer security incident response teams and computer emergency response teams. In short, teams that handle alerts and incidents together."
  - q: "Does every plan need a license?"
    a: "Yes, including free Community. A first install on your own servers or in the Cloud includes a 14-day Platinum trial. After the trial it is read-only without a valid license."
  - q: "What is Cortex?"
    a: "Cortex is the companion tool. It runs analyzers that check observables and responders that take actions. TheHive connects to Cortex so analysts can run checks from inside a case."
  - q: "Can TheHive work with MISP?"
    a: "Yes. TheHive integrates with MISP for threat intelligence sharing, so teams can bring shared indicators into cases and share findings with trusted communities."
  - q: "Is TheHive an AI chatbot?"
    a: "No. It is case management and coordination software, with no prompt box. The prompts on this page are planning prompts for a separate chatbot."
  - q: "Where does TheHive run?"
    a: "Community and Gold run on your own servers. Platinum runs on your own servers or in the Cloud. You use it through a web browser."
  - q: "What are the free tier limits?"
    a: "Limits are set by the license and can change. This page states no user numbers as fact. Check the current official StrangeBee license page."
vendor: StrangeBee
officialUrl: https://docs.strangebee.com/thehive/installation/licenses/about-licenses/
pricing:
  free: true
  currency: USD
platforms: [web, linux, docker]
factsCheckedOn: 2026-12-12
alternatives: [wazuh, graylog, velociraptor]
kind: tool
---

## Summary

TheHive is a Security Incident Response Platform from StrangeBee. It helps security teams turn alerts into cases, assign tasks, track evidence and work together in one place. It is made for SOCs, CSIRTs and CERTs. A free Community Edition exists for non-commercial use. Paid Gold and Platinum plans are sold by contacting StrangeBee, with no public starting price.

State this plainly. The current TheHive 5 line is freemium and private source. It is not fully open source like old versions. The free tier is small and non-commercial. TheHive is case management and coordination, not an AI chatbot. It has no prompt box.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Incident response platform for alerts, cases, tasks and collaboration |
| Vendor | StrangeBee |
| Free plan | Community Edition, self-hosted, non-commercial, license required |
| Paid plans | Gold and Platinum, by contact, no public starting price |
| License | Every plan needs an activated license, including Community |
| Trial | First install includes 14-day Platinum trial, then read-only without a valid license |
| Companion | Cortex, fully open source, no license needed |
| Platforms | Web, Linux, Docker |
| Official site | https://docs.strangebee.com/thehive/installation/licenses/about-licenses/ |
| Facts checked on | 12 December 2026 |

## What is TheHive?

TheHive manages the human side of an incident. Detection tools raise alerts. People must decide which alerts matter, who owns the work, what evidence was checked and what happens next. TheHive gives that work structure. An alert can become a case. A case holds tasks, observables, notes and decisions.

Observables are the clues in a case, such as IP addresses, domains, file hashes and other indicators of compromise. Analysts attach them to a case, check them with connected tools and record the result. Later, a manager or auditor can see why a decision was made.

StrangeBee offers three editions. Community is free and self-hosted on your own servers, for non-commercial use such as learning, academic research and personal home labs. It includes core incident response features. Gold runs on your own servers for internal response teams. Platinum runs on your own servers or in the Cloud, for large teams, with clustering and dedicated support.

Every plan requires activating a license, including Community. A first install on your own servers or in the Cloud includes a 14-day Platinum trial. After the trial, the platform is read-only without a valid license. Note that date before you put real work into a trial.

Cortex is the companion tool. It runs analyzers that check observables and responders that take actions. Cortex is fully open source, with no license needed. TheHive itself, in the current 5 line, is not. TheHive also does not detect attacks by itself and does not chat with you. It coordinates the response after detection. Think of it as the shared case file and task board.

## Features

1. **Alerts triage into cases.** Alerts land in one queue for review. A real problem becomes a case with an owner and severity. Noise closes with a reason. Serious work stops getting lost in inboxes and chat threads.
2. **Observables and indicators.** Analysts add IP addresses, domains, file hashes and other indicators to a case. Evidence and notes stay linked, so the record of what was seen and checked stays clear.
3. **Tasks and assignment.** Cases hold tasks such as isolate a host or reset a password. Each task gets one owner. Leads can see what is done, what waits and who is overloaded.
4. **Collaboration.** Team members add notes and hand work over between shifts inside the case. A new analyst can read the case and understand the story so far.
5. **Cortex analyzers and responders.** TheHive connects to Cortex. Analyzers check observables. Responders take defined actions. Analysts run both from the case, instead of copying indicators into separate tools.
6. **MISP, templates and metrics.** MISP integration supports threat intelligence sharing. Templates start common case types the same way each time. Metrics show case volumes, response times and workload.

## Use cases

1. **Learning incident response.** A student installs Community, creates practice cases and learns triage, tasks and observables within the non-commercial terms.
2. **Daily SOC triage.** Analysts promote real incidents to cases and close false alarms with reasons. Shift handover means reading open cases.
3. **A ransomware case.** The lead opens a case from a template, assigns containment tasks, tracks affected hosts and records decisions for the final report.
4. **Academic research.** A university group uses the free edition for research and shares selected indicators through MISP with trusted partners.
5. **Standard playbooks.** Templates turn a written playbook into tasks in every new case. New hires follow the same steps as senior analysts.
6. **Fast indicator checks.** An analyst sends a domain or hash to Cortex analyzers from the case and keeps results attached to the decision.
7. **Large team response.** A big team chooses Platinum for clustering, Cloud or on-prem choice and dedicated support during major incidents.
8. **Management reporting.** Case metrics show incident volumes, handling speed and where work waited, supporting staffing requests and honest reviews.

## Best for

1. **Security operations centers.** One queue, clear ownership and clean shift handover for daily alerts.
2. **CSIRT and CERT teams.** Structured cases, tasks and evidence records for serious incidents.
3. **Learners and researchers.** Free Community suits learning, academic research and home labs, within non-commercial terms.
4. **Cortex and MISP users.** Built-in links make TheHive a natural coordination layer for those tools.

## How to use TheHive

1. **Check the license first.** Confirm which edition fits your use. Community is non-commercial. Every plan needs a license. Limits are set by the license, so check the current official page.
2. **Install and activate.** Install on your own servers, or choose Platinum in the Cloud. Activate your license early and note when the 14-day Platinum trial ends.
3. **Set up team and templates.** Add analysts, define severities and build templates for common cases such as phishing or malware.
4. **Connect Cortex and MISP.** Link Cortex for analyzers and responders. Connect MISP if you share threat intelligence. Test with harmless sample indicators first.
5. **Work alerts daily.** Triage alerts, promote real incidents, assign tasks and keep notes current. Close cases with a short summary. Review metrics weekly.

## How to get the best results

1. **Write templates in calm weeks.** Include first tasks, evidence to collect and who to notify for each common incident type.
2. **Keep observables clean.** Use a consistent format. Mark indicators confirmed bad, benign or unknown. Clean data makes Cortex and MISP far more useful.
3. **Give each task one owner.** A task owned by everyone is owned by no one. One name keeps work moving.
4. **Record decisions, not just actions.** Write why you isolated a host or closed an alert, in plain sentences.
5. **Respect the license.** Do not run commercial work on free Community. If use or team size grows, talk to StrangeBee about Gold or Platinum.

## Prompts to try

TheHive has no prompt box. These are planning prompts for a separate chatbot, to design process and templates. Replace bracketed parts with your details. Brackets are variables.

1. **Design a template.** "Design an incident response case template for [incident type] for a team of [team size]. List first tasks, evidence to collect and who to notify."
2. **Write a triage checklist.** "Write a short triage checklist for an alert about [alert type], with questions to answer before promoting it to a case."
3. **Plan a home lab.** "Plan a personal home lab to learn incident response. Suggest five practice incidents from easy to hard, with observables for each."
4. **Draft a summary.** "Turn these case notes into a one page incident summary for managers: [paste notes]. Include timeline, impact, actions and lessons learned."

## Pros and cons

**Pros:** clear structure for alerts, cases, tasks and observables. Strong collaboration and handover. Direct Cortex and MISP links. Templates and metrics help teams improve. Free Community exists for learning, research and home labs. Cortex is fully open source.

**Cons:** TheHive 5 is freemium and private source, not fully open source like old versions. The free tier is small and non-commercial. Every plan needs a license. Gold and Platinum have no public starting price. After the trial it is read-only without a valid license. It does not detect attacks by itself.

## Pricing

Checked 12 December 2026 on the official StrangeBee license page. StrangeBee publishes no starting price for paid plans, so no honest starting price is shown here.

- **Community Edition, free.** Self-hosted on your own servers. Non-commercial use such as learning, academic research and personal home labs. Core incident response features. Request and activate a license. Limits are set by the license. Check the official page.
- **Gold, paid by contact.** On your own servers, for internal response teams. Contact StrangeBee for a quote.
- **Platinum, paid by contact.** On your own servers or in the Cloud, for large teams, with clustering and dedicated support. Contact StrangeBee for a quote.
- **Trial.** First install includes a 14-day Platinum trial. After it, read-only without a valid license.

Cortex is fully open source and needs no license. That does not change TheHive pricing.

## Responsible use

Use TheHive only for security work you are authorised to do. Cases may hold personal data and details of live incidents. Limit access, protect the server and backups, and follow retention and sharing rules. Share indicators through MISP only with trusted communities and only when you have the right to share them.

Respect the license. Free Community is non-commercial. Do not run a paid service or company response team on it. Cortex responders can take real actions on real systems. Test carefully, require human approval for destructive steps and keep an audit trail in the case.

## TheHive vs alternatives

**Wazuh** is a security monitoring platform for detection across endpoints and logs. TheHive does not watch systems that way. Many teams detect with one tool and manage the human response in TheHive. Choose Wazuh when detection is the gap. Choose TheHive when case coordination is the gap.

**Graylog** is a log management platform. It collects, searches and alerts on logs, helping analysts find evidence. TheHive manages the case around that evidence, with tasks, observables and ownership. They solve different problems and can sit side by side.

**Velociraptor** is a forensics and incident response tool for collecting evidence from endpoints and hunting across machines. TheHive is the case file and task board above that work, coordinating people and recording decisions for the whole incident.

### Compare at a glance

| Feature | TheHive | Wazuh | Graylog | Velociraptor |
|---|---|---|---|---|
| Main job | Case management and coordination | Monitoring and detection | Log management and search | Endpoint forensics and hunting |
| Free option | Community, non-commercial, license required | Check official site | Check official site | Check official site |
| Paid plans from | By contact, no public starting price | Check official site | Check official site | Check official site |
| Best for | SOC, CSIRT and CERT case work | Detection across endpoints and logs | Finding evidence in logs | Collecting endpoint evidence |

Prices checked 12 December 2026. Rival prices say check official site, because only TheHive facts were verified here.

## Watch: TheHive in action

No verified video is listed here. Read the official StrangeBee documentation, starting with the license page and its linked install and user guides: https://docs.strangebee.com/thehive/installation/licenses/about-licenses/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions covering free Community, open source status, pricing, audience, licenses, Cortex, MISP, chatbot status, hosting and free tier limits.

## Source

Checked 12 December 2026, official StrangeBee documentation: https://docs.strangebee.com/thehive/installation/licenses/about-licenses/
