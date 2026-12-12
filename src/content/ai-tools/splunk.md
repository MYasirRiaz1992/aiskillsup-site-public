---
id: AIT-1598
title: Splunk
slug: splunk
description: "Splunk searches machine data for security and observability. SIEM is quote only, observability from $15 per host a month, free options available."
category: ai-industry-tools
subcategory: Security and Observability Platforms
topics: [siem, observability, log analytics, security operations]
entities: [splunk, cisco]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Splunk used for?"
    a: "Splunk collects and searches machine data such as logs, events and metrics. Teams use it for security monitoring, incident investigation, application monitoring and infrastructure observability."
  - q: "Is Splunk free?"
    a: "Yes, with limits. The Splunk Free licence indexes up to 500 MB a day and has no alerts. Observability Cloud also has a Free Edition for up to 15 hosts with no time limit."
  - q: "How much does Splunk cost?"
    a: "Observability Infrastructure Monitoring starts at $15 per host per month and APM is $40 per host per month. Splunk Cloud Platform, Splunk Enterprise and Enterprise Security are quote only."
  - q: "What is SPL in Splunk?"
    a: "SPL is the Splunk Search Processing Language. It is the query language you type to search, filter, group and chart data stored in Splunk indexes."
  - q: "What is Splunk Enterprise Security?"
    a: "Enterprise Security is Splunk security monitoring product, often called a SIEM. It comes in Essentials and Premier editions, and Premier adds SOAR automation and UEBA behaviour analytics."
  - q: "Who owns Splunk?"
    a: "Cisco owns Splunk. Cisco completed its purchase of Splunk in 2024, and Splunk continues to sell its platform, security and observability products under the Splunk name."
  - q: "What is the difference between Splunk Cloud Platform and Splunk Enterprise?"
    a: "Splunk Cloud Platform is hosted by Splunk as a service. Splunk Enterprise is the version you install and run yourself on your own servers or cloud accounts."
  - q: "How is Splunk priced for security use?"
    a: "Security and platform pricing is quote only. Splunk prices by data ingest, workload or activity depending on the product, and licences allow unlimited users."
  - q: "Does Splunk have AI features?"
    a: "Yes. AI assistant features exist in the security editions to help analysts investigate and summarise findings. The core platform still works through SPL searches, dashboards and alerts."
  - q: "What are good Splunk alternatives?"
    a: "Datadog is strong for cloud observability, Grafana is popular for open dashboards and metrics, and Graylog focuses on log management. The right choice depends on your data volume and budget."
vendor: Splunk (Cisco)
officialUrl: https://www.splunk.com
pricing:
  free: true
  from: 15
  currency: USD
platforms: [web, windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [datadog, grafana, graylog]
kind: tool
---

## Summary

Splunk is a platform for searching machine data. It collects logs, events and metrics from servers, applications, networks and security tools, then lets teams search that data to find problems, investigate incidents and watch systems over time. Splunk is best known as a security monitoring platform, and it also sells observability products for infrastructure and applications. Observability pricing starts at $15 per host per month. The main platform and security products are quote only, so you talk to sales for a price based on your data volume and workload.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Searches machine data for security monitoring and observability |
| Vendor | Splunk, owned by Cisco since 2024 |
| Core products | Splunk Cloud Platform and Splunk Enterprise |
| Security product | Enterprise Security in Essentials and Premier editions |
| Search language | SPL, the Splunk Search Processing Language |
| Free options | Splunk Free at 500 MB indexed per day, Observability Free Edition up to 15 hosts |
| Paid plans from | $15 per host per month for Infrastructure Monitoring |
| SIEM pricing | Quote only, priced by ingest, workload or activity |
| Platforms | Web, Windows, macOS, Linux |
| Official site | https://www.splunk.com |
| Facts checked on | 12 December 2026 |

## What is Splunk?

Splunk is software that turns machine data into answers. Modern systems produce a constant stream of records. Web servers log every request. Firewalls log every connection. Applications log errors, logins and transactions. Cloud services log who changed what and when. On their own, those records sit in separate places and are hard to read. Splunk brings them together into indexes, which are searchable stores of events, and gives you one place to ask questions across all of them.

The main platform comes in two forms. Splunk Cloud Platform is hosted by Splunk, so Splunk runs the servers and you sign in through the web. Splunk Enterprise is the version you install and run yourself, on your own servers or in your own cloud account. Both forms search machine data in the same way, and both use SPL, the Splunk Search Processing Language, to filter, group and chart events.

On top of the platform sit specialist products. Enterprise Security is the security monitoring product, often called a SIEM, which stands for security information and event management. It collects security events, applies detection rules and gives analysts a queue of notable events to investigate. Observability Cloud covers infrastructure monitoring and application performance monitoring, usually shortened to APM, for teams watching the health of systems and services.

Cisco bought Splunk in 2024, and Splunk now operates as part of Cisco while keeping its own product names. The platform is powerful, but it is built for scale, and that shows in the pricing. Small teams often start with the free options or a smaller rival, then move to Splunk when data volume and security needs grow.

## Features

1. **Machine data search.** Splunk indexes logs, events and metrics from many sources and lets you search them together. You can start with a simple keyword and narrow down by time, source, host or field until you find the events that matter.
2. **SPL search language.** SPL is a pipe based query language. Each command takes the results of the previous command and filters, counts, groups or charts them, so complex questions can be built step by step and saved for reuse.
3. **Enterprise Security SIEM.** Enterprise Security applies detection content to security data and surfaces notable events for analysts. The Essentials edition covers core SIEM work, while the Premier edition adds SOAR automation and UEBA behaviour analytics.
4. **SOAR and UEBA in Premier.** SOAR automates response steps such as enriching an alert or opening a ticket. UEBA watches user and device behaviour to flag activity that looks unusual compared with normal patterns.
5. **Observability Cloud.** Infrastructure Monitoring tracks hosts and cloud resources, and APM traces requests through applications so teams can find slow services and errors. A Free Edition covers up to 15 hosts with no time limit.
6. **Dashboards and alerts.** Searches can be saved as dashboard panels and scheduled alerts. Teams build views for security operations, service health and business activity, and alerts notify people when conditions are met. Note that the Splunk Free licence has no alerts.

## Use cases

1. **Security monitoring.** A security team collects firewall, endpoint and identity logs in Enterprise Security, then works through notable events each day to spot attacks early.
2. **Incident investigation.** After a phishing report, an analyst searches for the message, the user, the device and every related login to see how far the incident spread.
3. **Threat hunting.** Hunters write SPL searches that look for rare processes, unusual destinations or odd login patterns that standard rules may miss.
4. **Application troubleshooting.** Developers search application logs beside infrastructure metrics to find why errors rose after a release, and which service caused the problem.
5. **Infrastructure observability.** Operations teams monitor hosts, containers and cloud services in Observability Cloud and watch charts for capacity, latency and error rates.
6. **Compliance reporting.** Regulated organisations keep searchable records of access and changes, then produce reports that show who did what and when for auditors.
7. **Fraud and abuse detection.** Banks and retailers search transaction and account events for patterns that suggest fraud, account takeover or policy abuse.
8. **Business analytics from logs.** Product teams count signups, checkouts and feature use from application events, turning operational data into simple business measures.

## Best for

1. **Large security teams.** Organisations with many data sources and dedicated analysts get the most from Enterprise Security, especially the Premier edition with automation and behaviour analytics.
2. **Regulated industries.** Banks, healthcare providers and public sector bodies value searchable records, long retention options and mature reporting for audits.
3. **Teams with complex estates.** If your data lives across data centres, several clouds and many security tools, one search platform saves constant switching between consoles.
4. **Observability teams starting small.** The Observability Free Edition for up to 15 hosts lets a small team learn the product before paying, with no time limit.

## How to use Splunk

1. **Choose your starting point.** Pick Splunk Cloud Platform for a hosted service, Splunk Enterprise to run it yourself, or Observability Cloud if monitoring hosts and applications is your main goal. The free options are good for learning.
2. **Send your data in.** Install forwarders on servers, connect cloud services and security tools, or send events through supported inputs. Decide early which data you truly need, because volume drives cost.
3. **Search with SPL.** Open the search screen, pick a time range and write a query. Start broad, then add filters and commands such as stats to count and group results until the answer is clear.
4. **Save dashboards and alerts.** Turn useful searches into dashboard panels for daily viewing and alerts for conditions that need action. Security teams work from the Enterprise Security notable events queue.
5. **Review volume and value.** Check which data sources are searched often and which are rarely used. Trim noisy sources, keep the data that supports detections and investigations, and renegotiate licences with real usage figures.

## How to get the best results

1. **Plan your data before you ingest it.** List the questions you need to answer, then collect the sources that answer them. Sending everything by default makes licences expensive and searches slower.
2. **Learn SPL properly.** A small set of commands covers most daily work. Practising stats, table, timechart and eval on sample data pays off quickly in every investigation.
3. **Use the security content provided.** Enterprise Security ships with detection content and data models. Start from those instead of writing every rule from scratch, then tune them to your environment.
4. **Tune alerts to reduce noise.** An alert that fires all day trains analysts to ignore it. Review notable events weekly, adjust thresholds and close gaps in the data behind each detection.
5. **Watch licence use every month.** Platform and security pricing follows ingest, workload or activity. Regular reviews stop surprise bills and show where filtering or summarising data would save money.

## Prompts to try

Splunk work is mostly SPL searches rather than chat prompts. AI assistant features exist in the security editions to help analysts investigate and summarise findings, but the four searches below show the everyday style of work. Replace the example values with your own index and field names.

1. **Count failed logins by user.** "index=auth action=failure | stats count by user | sort count desc" Good for spotting password guessing against a small set of accounts.
2. **Find rare destinations.** "index=proxy | stats count by dest | sort count asc" Good for threat hunting, because rare external destinations deserve a closer look.
3. **Chart errors over time.** "index=app level=ERROR | timechart count by service" Good for seeing whether errors started with a release or a traffic spike.
4. **Top hosts by event volume.** "index=* | stats count by host | sort count desc" Good for licence reviews, because it shows which systems produce the most data.

## Pros and cons

**Pros:** Splunk searches very large volumes of machine data from many sources in one place. SPL is powerful once learned, and saved searches, dashboards and alerts build into a strong daily workflow. Enterprise Security is a mature SIEM with detection content, and the Premier edition adds SOAR automation and UEBA behaviour analytics. Observability Cloud has clear per host pricing and a Free Edition for up to 15 hosts. Licences allow unlimited users, so whole teams can search without seat costs.

**Cons:** The platform and security products are quote only, so budgeting needs a sales conversation and costs can grow with data volume. Splunk Free is limited to 500 MB indexed per day and has no alerts, so it suits learning rather than production security work. SPL has a learning curve for new analysts. Running Splunk Enterprise yourself takes skilled administration, and large deployments need careful capacity planning.

## Pricing

Prices checked 12 December 2026 on the official Splunk pricing pages. Read this section carefully, because Splunk prices different products in different ways.

Observability Cloud has published per host pricing. Infrastructure Monitoring starts at $15 per host per month. APM is $40 per host per month. The Observability Free Edition covers up to 15 hosts with no time limit, which makes it a practical way to learn the product on real systems.

Splunk Cloud Platform, Splunk Enterprise and Enterprise Security are quote only. There is no public price list for the SIEM. Splunk prices these products by data ingest, workload or activity depending on the product and licence model, and licences allow unlimited users. Enterprise Security comes in Essentials and Premier editions, and Premier includes SOAR and UEBA. You will need a quote based on your data volume and use case.

The Splunk Free licence indexes up to 500 MB per day with limits, including no alerts. It is best treated as a learning and testing option.

So the $15 figure on this page is the observability per host starting price. It is not the price of the SIEM, which is quote only.

## Responsible use

Splunk often holds sensitive records, including user activity, security events and sometimes personal data from application logs. Limit who can search each index, review access regularly and keep retention only as long as your policy and legal duties require. Avoid sending passwords, payment card numbers or other secrets into logs in the first place, and mask sensitive fields where you can. Treat detections and AI assistant summaries as leads for a human analyst, not as proof. Check the underlying events before accusing a user, blocking a system or reporting an incident. When you share dashboards or exports outside your team, remove personal data that the audience does not need.

## Splunk vs alternatives

**Datadog** is the closest observability rival. It is popular with cloud native teams for infrastructure monitoring, APM and logs in one hosted service, with published per host pricing. Splunk is stronger where security monitoring at large scale is the main job, especially with Enterprise Security.

**Grafana** is best known for dashboards and metrics visualisation, and it is widely used with open source data stores. It can be cheaper for metrics and charts, but it is not a full SIEM with the detection content and investigation workflow that Enterprise Security provides.

**Graylog** focuses on log management and search, with options that suit smaller teams and tighter budgets. Splunk offers broader security content, automation in the Premier edition and a larger ecosystem, at quote only pricing that usually costs more.

### Compare at a glance

| Feature | Splunk | Datadog | Grafana | Graylog |
|---|---|---|---|---|
| Main strength | Security monitoring and machine data search | Cloud observability | Dashboards and metrics | Log management |
| Free option | Yes, with limits | Trial based | Yes, open source | Yes, open source options |
| Published starting price | $15 per host per month for observability | Per host pricing published | Free to start | Free to start |
| SIEM pricing | Quote only | Add on products | Not a full SIEM | Security editions vary |
| Search language | SPL | Product search syntax | Query languages by data source | Product search syntax |
| Best for | Large security teams | Cloud native operations | Metrics visualisation | Smaller log teams |

## Watch

Splunk publishes product videos, demos and training sessions on its official site and video channels. Search for Splunk Enterprise Security and Splunk Observability Cloud demos at https://www.splunk.com to see the search screen, dashboards and analyst workflow before you start a trial.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers.

## Source

Facts and prices checked 12 December 2026 against the official Splunk site and pricing pages. Re-check on the official site before publishing: https://www.splunk.com
