---
id: AIT-2422
title: Elastic Security
slug: elastic-security
description: "Elastic Security is a SIEM and endpoint security platform built on Elasticsearch. Run it free self managed, or use Elastic Cloud with usage based pricing."
category: ai-security-tools
subcategory: SIEM and Endpoint Security
topics: [siem, endpoint security, threat detection, elasticsearch, security operations]
entities: [elastic security, elastic, elasticsearch, kibana, elastic defend]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Elastic Security free?"
    a: "Yes, in part. The self managed Free and open tier includes the full Elastic Stack with threat detection, alerting, malware prevention and case management. You still pay for your own servers, storage and staff time, and advanced features need a paid tier."
  - q: "Is there a free trial of Elastic Cloud?"
    a: "Yes. Elastic offers a free 14 day trial of Elastic Cloud. A trial is a short test period. It is not the same as the free self managed tier, which you can keep running on your own infrastructure."
  - q: "How much does Elastic Security on Elastic Cloud Serverless cost?"
    a: "On the official pricing page checked on 13 December 2026, Security Analytics Essentials starts as low as $0.09 per GB ingested and $0.017 per GB retained per month. Complete starts as low as $0.11 per GB ingested and $0.019 per GB retained per month. Your real rate depends on volume, region and usage."
  - q: "What is the difference between self managed and Elastic Cloud?"
    a: "Self managed means you host, patch, scale and back up Elasticsearch and Kibana yourself, on premises or in your own cloud account. Elastic Cloud is the hosted service run by Elastic. Serverless is the most hands off cloud option and bills by data ingested and retained."
  - q: "What is a SIEM?"
    a: "A SIEM collects logs and security events from computers, servers, cloud services and apps. It searches that data with detection rules, raises alerts and helps analysts investigate. Elastic Security adds endpoint protection and case management to that core job."
  - q: "Does Elastic Security include endpoint protection?"
    a: "Yes. Elastic Defend is the endpoint protection part, delivered through Elastic Agent. The free self managed tier lists malware prevention and host data collection. Stronger response actions and advanced endpoint controls sit in higher tiers, so check the tier table before you plan a rollout."
  - q: "What do Platinum and Enterprise add when self managed?"
    a: "Platinum adds machine learning anomaly detection, behavioral ransomware protection, entity analytics and single sign on. Enterprise adds Attack Discovery, endpoint response actions, Elastic Workflows for response automation and searchable snapshots on low cost object storage. Both are paid subscriptions."
  - q: "Does Elastic charge per endpoint on Serverless?"
    a: "Elastic states that as of 23 March 2026 per endpoint fees no longer apply on the Serverless pricing page checked for this article. Ingest and retention charges still apply, so endpoint data volume still affects your bill."
  - q: "Who should not choose Elastic Security?"
    a: "A very small team with no one to tune rules, manage agents or review alerts may struggle. Elastic Security is a platform for security operations. If you only need browser protection for one person, a simpler consumer tool fits better."
  - q: "What support do free users get?"
    a: "Free self managed users rely on community help, forums, webinars and training materials. Paid subscriptions add Elastic support with response targets. On Elastic Cloud, higher support levels cost a percentage of consumption, so include support in your budget."
vendor: Elastic
officialUrl: https://www.elastic.co/security/siem
pricing:
  free: true
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-13
alternatives: [guardio, securedai, splunk]
kind: tool
---
## Summary

Elastic Security is a security operations platform built on Elasticsearch, with Kibana as the main interface. It combines a SIEM, which collects and searches security logs, with endpoint protection through Elastic Defend. You can run it yourself on the free and open tier, pay for Platinum or Enterprise features on your own infrastructure, or use Elastic Cloud and let Elastic run the service.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | SIEM threat detection, investigation, case management and endpoint protection |
| Built on | Elasticsearch for storage and search, Kibana for the security app |
| Vendor | Elastic |
| Free option | Self managed Free and open tier with detection, alerting, malware prevention and cases |
| Free trial | 14 day Elastic Cloud trial |
| Serverless Essentials | As low as $0.09 per GB ingested and $0.017 per GB retained per month |
| Serverless Complete | As low as $0.11 per GB ingested and $0.019 per GB retained per month |
| Paid self managed tiers | Platinum and Enterprise, priced by subscription through Elastic |
| Endpoint agent | Elastic Defend through Elastic Agent, for Windows, macOS and Linux hosts |
| Official site | https://www.elastic.co/security/siem |
| Facts checked on | 13 December 2026 |

## What is Elastic Security?

Elastic Security is the security solution in the Elastic platform. Elasticsearch stores and searches the data. Kibana provides the screens where analysts review alerts, hunt for threats and manage cases. Elastic Agent collects data from hosts and can carry Elastic Defend for endpoint protection.

The SIEM part answers a simple question. What happened across our systems, and does any of it look like an attack? Logs from laptops, servers, identity systems and cloud accounts land in one place. Detection rules search that data. When a rule matches, an alert is created. Analysts then check the host, the user and related events, and record the work in a case.

The endpoint part works closer to the device. Elastic Defend collects host events and helps prevent malware. A log only view can miss what a process did on the machine itself, so putting endpoint events beside cloud and network logs gives a fuller picture in one search.

This is not a small antivirus app for one home computer. It is built for organisations with many systems and people who respond to alerts. A business should plan staffing, retention and support before it treats the platform as its main line of defence.

## Features

1. **Detection engine and prebuilt rules.** Rules search data in Elasticsearch and create alerts when activity matches. Prebuilt rules and threat intelligence integration help a new team start faster.
2. **Investigation workspace and cases.** Analysts triage alerts, follow events and keep notes and actions in built in cases. A small team can show what was checked, what was found and what happens next.
3. **Elastic Defend endpoint protection.** Elastic Agent with Elastic Defend collects host data and provides malware prevention on the free tier. Higher tiers add stronger protection and response, such as behavioral ransomware protection on Platinum and endpoint response actions on Enterprise.
4. **Central agent and data management.** Central management helps teams enrol agents and control which integrations run on which hosts. Data is normalised toward the Elastic Common Schema so searches work across sources.
5. **Machine learning and entity analytics.** Paid tiers add machine learning anomaly detection with prebuilt SIEM jobs, plus entity analytics such as risk scores and watchlists.
6. **AI help and automation on higher tiers.** Serverless Complete and Enterprise level offerings add the Elastic AI Assistant, Attack Discovery and Elastic Workflows. They can speed up alert review and repeatable response steps, but a human should approve important actions.

## Use cases

1. **A first SIEM for a growing company.** Send identity, cloud and endpoint logs into Elastic Security, turn on prebuilt rules and review alerts each morning. The free tier can prove value before a larger subscription.
2. **Hunting after a phishing report.** Search mail, identity and endpoint data for the same sender, link and user in one place.
3. **Watching cloud accounts.** Collect AWS, Azure or Google Cloud activity and alert on risky changes. Optional cloud protection add ons bring posture and workload checks for an extra per asset charge on Serverless.
4. **Endpoint malware prevention.** Deploy Elastic Agent with Elastic Defend to laptops and servers, so host events sit beside SIEM alerts in one case.
5. **Compliance evidence and retention.** Keep security logs for a set period and show who accessed what. Retention length drives storage cost, so policy must match budget.
6. **A security lab for learning.** Build a small self managed cluster, send test logs and practise detection rules without a licence bill.
7. **Replacing scattered log tools.** A company that already runs Elasticsearch for search or observability adds security data to the same platform and shared skills.
8. **Air gapped or private deployment.** Run Elastic on your own infrastructure when logs cannot go to a public cloud, and carry the operating work yourself.

## Best for

1. **Teams that want SIEM and endpoint data together.** Alerts, host events and cloud logs can be searched in one place.
2. **Organisations with Elasticsearch skills.** Existing Elasticsearch and Kibana knowledge shortens the learning curve.
3. **Budget careful teams willing to self manage.** The free tier is real, if you can run servers, upgrades, backups and access control properly.
4. **Data heavy environments.** Fast search at large volume helps when retention is long and investigations cover many sources.

## How to use Elastic Security

1. **Choose the deployment first.** Pick self managed, Elastic Cloud Hosted or Elastic Cloud Serverless. Write down who owns upgrades, backups and support.
2. **Start small.** Use the 14 day Elastic Cloud trial to test the interface, or install the self managed stack in a lab. Connect one identity source, one cloud source and a few test endpoints first.
3. **Send clean, useful data.** Turn on integrations for the sources that matter most. Check fields and timestamps.
4. **Enable a small set of rules and tune them.** Start with prebuilt rules for your main risks, such as malware alerts and cloud admin changes. Review false positives weekly.
5. **Practise the response path.** Create a test case, assign an owner and write the steps your team will follow at 2 a.m. A SIEM without a response plan is only a reporting tool.

## How to get the best results

1. **Measure data volume before you commit.** Count GB per day by source and decide retention by source. On Serverless, ingest and retention are the bill. On self managed, they decide server and disk size.
2. **Protect the platform itself.** Use strong passwords, role based access and TLS from day one. Paid tiers add single sign on, LDAP and field level security.
3. **Tune for signal, not alert count.** Track which rules produce real findings. Suppress known safe activity in a documented way instead of ignoring whole rule families.
4. **Keep agents healthy.** Monitor enrolment, version and last seen time.
5. **Review AI output like junior work.** Let the AI Assistant summarise and suggest queries, then check the evidence yourself before account locks or host isolation.

## Prompts to try

Elastic Security has AI features on higher tiers, and many teams also use a general AI assistant for planning. Never paste real passwords, tokens or personal data into a prompt.

1. **Plan a rollout.** "We have [number] staff, [number] laptops and logs from [sources]. Draft a 30 day Elastic Security rollout plan with sources in priority order, owners and risks."
2. **Estimate data cost.** "We ingest about [GB] per day and keep data for [days]. Explain how ingest and retention charges build up on Elastic Cloud Serverless, and list ways to cut volume safely."
3. **Tune a noisy rule.** "This detection rule fires [number] times a day and most alerts are safe admin work. Suggest tuning options and what evidence to collect first."
4. **Write a response checklist.** "Write a calm incident checklist for a confirmed malware alert on one laptop in Elastic Security, with containment, evidence capture and case notes."

## Pros and cons

**Pros:** a real free self managed tier, SIEM and endpoint protection in one platform, fast search over large volumes, prebuilt rules and integrations, flexible deployment from air gapped servers to Serverless cloud, and no per endpoint fee on Serverless since 23 March 2026 according to Elastic.

**Cons:** free does not mean cost free, because infrastructure and staff time remain. Self managed clusters need upgrades, capacity planning and backups. Machine learning detections, entity analytics, AI help and endpoint response sit in paid tiers. Cloud bills grow with volume and retention, and as low as rates are volume rates. Free support is community based, and the platform takes skill to tune.

## Pricing

Pricing depends first on where you run it. Prices below were checked on official Elastic pricing pages on 13 December 2026.

**Self managed Free and open, $0 licence.** The full Elastic Stack with threat detection and alerting, central agent management, malware prevention, host data collection and case management. You provide servers, storage, backups and people. Support is community based.

**Self managed Platinum and Enterprise, paid subscription.** Platinum adds machine learning anomaly detection, behavioral ransomware protection, entity analytics, single sign on and stronger support. Enterprise adds Attack Discovery, endpoint response actions, Elastic Workflows, searchable snapshots and the highest support level. No simple list price was published on the page checked, so contact Elastic for a quote.

**Elastic Cloud Serverless Security Analytics Essentials.** As low as $0.09 per GB ingested and $0.017 per GB retained per month, with egress at 50 GB free and then $0.05 per GB. It includes prebuilt rules, triage and hunting, threat intelligence integration and endpoint protection with Elastic Defend.

**Elastic Cloud Serverless Security Analytics Complete.** As low as $0.11 per GB ingested and $0.019 per GB retained per month, with the same egress terms. It adds entity analytics, the Elastic AI Assistant, advanced endpoint protection such as response actions and Device Control, and workflow automation. Cloud protection add ons cost extra per billable asset.

**Elastic Cloud Hosted and trial.** Elastic offers a free 14 day Elastic Cloud trial. Hosted deployments are priced by the resources you run, so use the Elastic pricing calculator with your region and cluster size. Higher support levels on Elastic Cloud cost a percentage of consumption, listed as 5 percent for Gold, 10 percent for Platinum and 15 percent for Enterprise on the Serverless page, with limited support included at Standard level.

As low as means the best volume rate shown, not the rate every customer pays. Volume, retention, region, add ons and support decide the final bill.

## Responsible use

Security logs reveal a great deal about people, including where staff worked and which systems they opened. Collect the data you need for defence, tell staff what is monitored under your policy and law, and restrict access to named roles. Review retention so old personal data does not sit forever without a reason.

Treat alerts as leads, not proof. A rule match or an AI summary can be wrong. Check the underlying events before you accuse a user, lock an account or isolate a machine that runs a critical service.

Protect the platform itself with unique admin accounts and strong authentication. Test backups and upgrades on a schedule. If the SIEM goes down during an attack, you lose visibility and evidence, so availability is part of security.

## Elastic Security vs alternatives

**Guardio** protects browsing in Chromium based browsers and helps block phishing pages, scams and harmful downloads for individuals and families. It is far simpler, but it is not a SIEM and does not run detection rules across servers and cloud accounts.

**SecuredAI** protects sensitive data inside AI workflows. It detects personal data in prompts, replaces it with placeholders and restores values locally from a vault. That solves a data leak problem in AI use. It does not replace endpoint protection or log analysis.

**Splunk** is the closest style of rival here, a well known platform for searching machine data and running security operations. Teams compare Splunk and Elastic on data cost, search speed, existing skills and how much they want to self manage. Check the official site for current Splunk pricing.

### Compare at a glance

| Feature | Elastic Security | Guardio | SecuredAI | Splunk |
| --- | --- | --- | --- | --- |
| Main strength | SIEM plus endpoint protection on Elasticsearch | Browser threat blocking | Sensitive data protection in AI prompts | Machine data search and security operations |
| Free option | Yes, self managed Free and open tier | Check official site | Check official site | Check official site |
| Paid pricing basis | Cloud ingest and retention, or subscription quote | Check official site | Check official site | Check official site |
| Endpoint protection | Elastic Defend, depth depends on tier | Browser level only | No | Check official site |
| Best for | Security teams with many log sources | Individuals and families | Teams using AI with sensitive data | Large data search estates |

## Watch: Elastic Security in action

No video is embedded here, because no video length and content were verified for this page. For official product details, demos and documentation, start from the Elastic Security page: https://www.elastic.co/security/siem

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free tier, the cloud trial, Serverless rates, deployment choices, endpoint protection, paid tiers and support.

## Source

Facts and prices checked on 13 December 2026 against official Elastic pages, including the Elastic Security product page, the self managed pricing page at https://www.elastic.co/pricing/self-managed and the Serverless security pricing page at https://www.elastic.co/pricing/serverless-security . Official URL: https://www.elastic.co/security/siem
