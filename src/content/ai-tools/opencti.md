---
id: AIT-1272
title: OpenCTI
slug: opencti
description: "OpenCTI is Filigran's open source threat intelligence platform. Community Edition is free forever, with a paid Enterprise Edition by licence."
category: ai-security-tools
subcategory: Threat Intelligence
topics: [threat-intelligence, cybersecurity, stix, knowledge-graph]
entities: [opencti, filigran]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is OpenCTI free?"
    a: "Yes. Community Edition is free forever, open source under the Apache License 2.0, with source code on GitHub. Enterprise Edition is a paid commercial licence."
  - q: "Who makes OpenCTI?"
    a: "Filigran makes OpenCTI. The official product page is at filigran.io/products/opencti."
  - q: "What does OpenCTI do?"
    a: "It brings threat intelligence from commercial feeds, open sources, industry groups and internal tools into one knowledge graph, connecting threat actors, malware, techniques and indicators."
  - q: "What is STIX 2.1 and why does it matter?"
    a: "STIX 2.1 is a standard language for threat intelligence. OpenCTI builds its knowledge graph on it, so data from different sources fits one shared structure."
  - q: "Does OpenCTI use AI?"
    a: "The AI features sit mainly in Enterprise Edition: AI powered imports, summaries and insights. Community Edition is a knowledge graph with connectors, not an AI chatbot."
  - q: "What is the difference between Community and Enterprise?"
    a: "Community is free, open source and self hosted, with Slack community support. Enterprise adds AI features, automated playbooks, priority intelligence requirements, advanced access controls, single sign on, audit trails and vendor support."
  - q: "How do I install OpenCTI?"
    a: "Install it with Docker or Kubernetes. The stack uses Elasticsearch or OpenSearch, Redis, RabbitMQ and an S3 compatible object store."
  - q: "Can I try the Enterprise Edition before paying?"
    a: "Yes. Filigran offers a 30 day Enterprise SaaS trial. Community Edition stays free forever either way."
  - q: "How many integrations does OpenCTI have?"
    a: "Filigran claims more than 400 integrations. Check the official page and confirm the connectors you need before you deploy."
  - q: "Is OpenCTI right for a small team?"
    a: "It can be, if someone can run Docker or Kubernetes and maintain the supporting services. The Community software is free, but hosting and analyst time still cost effort."
vendor: Filigran
officialUrl: https://filigran.io/products/opencti
pricing:
  free: true
  currency: USD
platforms: [web, linux, docker, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [wazuh, graylog, elastic]
kind: tool
---

## Summary

OpenCTI is an open source cyber threat intelligence platform from Filigran. It pulls threat information from commercial feeds, open sources, industry groups and internal tools into a single knowledge graph, so analysts can see how threat actors, malware, techniques and indicators connect. Community Edition is free forever and runs on your own systems. Enterprise Edition adds AI powered imports, summaries and insights, automated playbooks and vendor support under a commercial licence. The AI features sit mainly in Enterprise. Community is a knowledge graph with connectors, not an AI chatbot.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Cyber threat intelligence platform on a STIX 2.1 knowledge graph |
| Vendor | Filigran |
| Free plan | Yes, Community Edition free forever, Apache License 2.0 |
| Paid plans | Enterprise Edition by licence, no public starting price verified |
| Trial | 30 day Enterprise SaaS trial, separate from free Community |
| Platforms | Web, Linux, Docker, Kubernetes |
| Hosting | On premise for Community, SaaS and air gapped options for Enterprise |
| Integrations | More than 400, as claimed by Filigran |
| Official site | https://filigran.io/products/opencti |
| Facts checked on | 12 December 2026 |

## What is OpenCTI?

OpenCTI collects, organises and shares cyber threat intelligence. Security teams receive threat information from many places at once. A commercial feed reports a new malware family. An open source publishes indicators linked to a campaign. An industry group shares what it has seen in your sector. Internal tools add alerts from your own network. Alone, those pieces are hard to use. OpenCTI brings them together and shows the connections between them.

The centre of the platform is a knowledge graph built on STIX 2.1, the standard language for describing threat intelligence. Because every source maps into the same structure, an analyst can start from a threat actor and follow links to the malware that actor uses, the techniques behind an attack and the indicators defenders should watch for. That connected view turns scattered reports into one picture a team can search, question and act on.

OpenCTI is also built for sharing prioritised intelligence with security operations, executives and partners, each at the right level of detail.

There are two editions. Community Edition is free forever, open source under the Apache License 2.0, with source code on GitHub, a complete STIX 2.1 knowledge graph, open source connectors and community support on Slack. Enterprise Edition is a commercial licence on the same codebase, with extra features, vendor support and SaaS managed hosting or air gapped deployment. AI powered imports, summaries and insights are Enterprise features, so do not expect chat answers from the free edition.

## Features

1. **STIX 2.1 knowledge graph.** Threat actors, malware, techniques and indicators sit in one connected graph, so analysts trace relationships instead of reading isolated reports.
2. **Connectors for many sources.** Open source connectors bring in commercial feeds, open sources, industry group sharing and internal tool data. Filigran claims more than 400 integrations in total.
3. **Correlation across sources.** The same actor, campaign or indicator often appears in several feeds. Analysts can compare those mentions in one graph and judge what is new, confirmed or noise.
4. **Prioritised sharing.** Teams share the intelligence that matters most with security operations, executives and partners, each at the right level of detail.
5. **Self hosting.** Community Edition runs on premise with Docker or Kubernetes, using Elasticsearch or OpenSearch, Redis, RabbitMQ and an S3 compatible object store. Your data stays on systems you control.
6. **Enterprise AI and automation.** Enterprise adds AI powered imports, summaries and insights, automated playbooks, priority intelligence requirements, advanced access control, single sign on, audit trails and vendor support.

## Use cases

1. **Building one threat picture.** A team replaces spreadsheets and saved reports with one graph, so every analyst works from the same connected view.
2. **Tracking a threat actor.** An analyst links new campaigns, tools and techniques to an actor's earlier activity as fresh reports arrive.
3. **Turning feeds into action.** Indicators from commercial and open feeds are checked against internal observations, then passed to security operations in prioritised form.
4. **Briefing executives.** A threat intelligence lead prepares a short briefing on the actors and campaigns most relevant to the business.
5. **Sharing with partners.** An organisation shares selected intelligence with industry partners without handing over its full internal picture.
6. **Checking exposure to a campaign.** Analysts search the graph for a new campaign's indicators and techniques, then check whether internal tools have seen them.
7. **Recording internal knowledge.** Incident findings are stored as structured intelligence, so lessons from one case stay searchable later.
8. **Running in a closed network.** Community runs on premise, and Enterprise offers an air gapped option, keeping sensitive intelligence inside your boundary.

## Best for

1. **Threat intelligence teams.** Analysts who work with feeds and reports gain most, because the graph connects sources that would otherwise stay separate.
2. **Security operations teams.** Defenders get prioritised indicators with context on why each one matters.
3. **Organisations with data control needs.** Self hosting, an open source licence and an air gapped Enterprise option suit teams that must keep intelligence in house.
4. **Teams that can run their own stack.** Community rewards Docker or Kubernetes skills, since you maintain the platform in exchange for no licence cost.

## How to use OpenCTI

1. **Choose the edition.** Pick Community for the free open source platform you run yourself. Pick the 30 day Enterprise SaaS trial if you need AI features, playbooks, access controls or vendor support.
2. **Prepare hosting.** Set up Docker or Kubernetes and plan resources for Elasticsearch or OpenSearch, Redis, RabbitMQ and an S3 compatible object store. Check the GitHub documentation first.
3. **Connect your sources.** Add connectors for the feeds, open sources, industry sharing and internal tools you use. Start small so the graph stays clean.
4. **Explore the graph.** Search for an actor, malware family or indicator and follow its links. Note where sources agree or disagree.
5. **Share what matters.** Send prioritised intelligence to security operations, a short summary to executives and selected items to partners. Adjust sources and priorities over time.

## How to get the best results

1. **Start with fewer, better sources.** Weak feeds create noise. Begin with trusted sources, learn how they map into STIX 2.1, then add more.
2. **Define intelligence requirements.** Write down the actors, sectors, regions and techniques that matter to you, so sharing stays sharp and urgent items stand out.
3. **Feed in internal observations.** The graph is far more useful when internal alerts and incident findings sit beside external feeds.
4. **Assign upkeep.** Someone should own updates, connector health, storage growth and user access. Open source is free to licence, not free to run well.
5. **Match the edition to the need.** If you need AI imports, summaries, playbooks, single sign on or audit trails, plan for Enterprise. If the graph and connectors are enough, Community can serve for years.

## Prompts to try

Community Edition has no chat box, so these are planning prompts for your team or a general AI assistant. In Enterprise, built in AI helps with imports, summaries and insights inside the platform.

1. **Plan the sources.** "We are setting up OpenCTI Community Edition. List the source types a mid size security team should connect first, and what each adds to a STIX 2.1 graph." Good for a first connector plan.
2. **Set requirements.** "Help me write priority intelligence requirements for a company in [sector] and [region], covering actors, malware, techniques and indicators, ranked by urgency." Good for focusing analyst time.
3. **Design sharing.** "Design a weekly sharing routine for security operations, executives and external partners. State what each audience receives, in what format, and how often." Good for regular output.
4. **Check readiness.** "We plan to run OpenCTI with Docker. List the supporting services, team skills and weekly maintenance tasks we should schedule." Good for an honest readiness check.

## Pros and cons

**Pros:** Community Edition is free forever, not a limited trial, with full control under Apache License 2.0. The STIX 2.1 graph connects actors, malware, techniques and indicators across sources. Self hosting keeps intelligence on your systems, and Enterprise builds on the same codebase.

**Cons:** In Community you run the full stack yourself, including search, Redis, RabbitMQ and object storage, which takes skill and care. AI features, playbooks, advanced access controls, single sign on and audit trails sit in paid Enterprise. Enterprise pricing is by licence with no public starting price verified. The 400 plus integration figure is a company claim, so check your needed connectors one by one.

## Pricing

OpenCTI has a free Community Edition and a paid Enterprise Edition. Terms checked 12 December 2026.

1. **Community Edition, free forever.** Open source under Apache License 2.0, self hosted with Docker or Kubernetes, complete STIX 2.1 knowledge graph, open source connectors and Slack community support. You pay for hosting and staff time.
2. **Enterprise Edition, by commercial licence.** Same codebase with AI features, automated playbooks, priority intelligence requirements, advanced access control, single sign on, audit trails and vendor support. SaaS and air gapped options are available. No public starting price was verified, so ask Filigran for a quote.
3. **Enterprise SaaS trial, 30 days.** A time limited trial of Enterprise SaaS. Community Edition remains free forever whether or not you take it.

## Responsible use

Threat intelligence can name real people, groups and companies, and a wrong link can spread fast once shared. Check source and confidence before acting or sharing, and correct records when evidence changes. Protect the platform with strong access control, careful feed credential handling and regular updates. Share indicators only in line with feed terms and sharing agreements.

## OpenCTI vs alternatives

**Wazuh** focuses on security monitoring, watching endpoints and logs for signs of attack. OpenCTI focuses on threat intelligence, connecting actors, malware, techniques and indicators. Many teams would treat them as partners, with monitoring on one side and intelligence on the other.

**Graylog** focuses on collecting, searching and analysing logs. OpenCTI works at a different level, organising threat knowledge into a graph that explains who is behind activity and how campaigns connect.

**Elastic** is known for search, observability and security analytics across large data sets. OpenCTI is narrower and deeper on threat intelligence structure, with STIX 2.1 at its core and sharing workflows for intelligence teams.

### Compare at a glance

| Feature | OpenCTI | Wazuh | Graylog | Elastic |
|---|---|---|---|---|
| Main job | Threat intelligence knowledge graph | Security monitoring | Log search and analysis | Search and security analytics |
| Free option | Yes, Community free forever | Check official site | Check official site | Check official site |
| Paid plans from | Enterprise by licence, no public starting price verified | Check official site | Check official site | Check official site |
| Core standard | STIX 2.1 | Check official site | Check official site | Check official site |
| Hosting | Self hosted, SaaS and air gapped for Enterprise | Check official site | Check official site | Check official site |
| Best for | Intelligence teams connecting many sources | Monitoring systems for attacks | Searching large log volumes | Analysing data at scale |

Prices and plans change, so check the official site for each tool before you decide.

## Watch: OpenCTI in action

No verified video is listed on this page. For product details, documentation links and the Enterprise trial, use the official OpenCTI page from Filigran: https://filigran.io/products/opencti

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free Community Edition, Filigran, what the platform does, STIX 2.1, where AI features sit, Community against Enterprise, installation, the trial, integrations and small team fit.

## Source

Facts checked 12 December 2026 against the official Filigran OpenCTI page and the OpenCTI GitHub documentation. Re-check on the official site before publishing: https://filigran.io/products/opencti
