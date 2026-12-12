---
id: AIT-1524
title: Grafana Loki
slug: grafana-loki
description: "Grafana Loki is an open source log aggregation system from Grafana Labs. It indexes labels only, stores compressed logs and queries them with LogQL."
category: ai-industry-tools
subcategory: Log Aggregation Tools
topics: [log aggregation, observability, devops, kubernetes]
entities: [grafana-loki, grafana-labs, logql]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Grafana Loki free?"
    a: "Yes. Loki is open source under AGPLv3, so self hosting costs no licence fee. Grafana Cloud Logs also has a free tier."
  - q: "What is Grafana Loki used for?"
    a: "It collects, stores and queries logs from applications and infrastructure, for finding errors, tracing requests and alerting on log patterns."
  - q: "How is Grafana Loki different from Grafana?"
    a: "Grafana is the dashboard tool. Loki is the log store behind it. You send logs to Loki and explore them in Grafana."
  - q: "Does Grafana Loki index the full text of logs?"
    a: "No. Loki indexes only labels, such as app, namespace and environment. Log lines are compressed and stored in chunks."
  - q: "What is LogQL?"
    a: "LogQL selects streams by label, filters lines and can build metrics from logs, such as error counts over time."
  - q: "How do logs get into Grafana Loki?"
    a: "An agent collects logs, adds labels and pushes them to Loki. The documentation names Grafana Alloy, and OpenTelemetry clients can also send logs."
  - q: "Where does Grafana Loki store log data?"
    a: "In compressed chunks in object storage such as Amazon S3 or Google Cloud Storage, or on the local filesystem for small setups."
  - q: "Can Grafana Loki send alerts?"
    a: "Yes. Alerting rules run on incoming log data and can send alerts to a Prometheus Alertmanager for routing."
  - q: "Is Grafana Loki an AI tool?"
    a: "No. Loki is not generative AI and has no prompt box. It is an observability tool for storing and querying logs."
  - q: "Should I self host Loki or use Grafana Cloud Logs?"
    a: "Self host to keep data on your own infrastructure. Use Grafana Cloud Logs for a managed service with no servers to run."
vendor: Grafana Labs
officialUrl: https://grafana.com/oss/loki/
pricing:
  free: true
  currency: USD
platforms: [web, linux, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [grafana, prometheus, graylog]
kind: tool
---

## Summary

Grafana Loki is an open source log aggregation system from Grafana Labs. It collects logs from your applications and infrastructure, stores them in compressed form and lets you search them with a query language called LogQL. Its main idea is simple. It indexes only labels, not the full text of every log line, so storage stays small and running costs stay low. Run it yourself for free, or use Grafana Cloud Logs, the managed service based on Loki. Loki is not generative AI and has no AI prompt box. It is an operations tool, listed here because clean log data feeds monitoring, alerting and AI assisted troubleshooting.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Collects, stores and queries logs from applications and infrastructure |
| Vendor | Grafana Labs |
| Licence | Open source under AGPLv3 |
| First released | Project started at Grafana Labs in 2018 and announced at KubeCon Seattle |
| Query language | LogQL |
| Storage | Compressed chunks in object storage such as Amazon S3 or Google Cloud Storage, or local filesystem for small setups |
| Free option | Yes, self hosted Loki is free, and Grafana Cloud Logs has a free tier with 50 GB of logs ingested per month |
| Platforms | Web for Grafana Cloud, Linux and Kubernetes for self hosting |
| Official site | https://grafana.com/oss/loki/ |
| Facts checked on | 12 December 2026 |

## What is Grafana Loki?

Grafana Loki gathers log lines from many servers, containers and applications into one searchable place. The official site describes it as horizontally scalable, highly available and multi tenant, and inspired by Prometheus. It grows by adding machines, stays up when one part fails, and lets several teams share one installation with separate data.

Its defining choice is indexing. Many log systems index the full text of every line, which makes searching flexible but storage expensive. Loki indexes only labels on each stream, such as application, environment or Kubernetes namespace. Log lines are compressed into chunks in object storage, such as Amazon S3 or Google Cloud Storage. A small index plus cheap storage is why Grafana Labs presents Loki as cost effective and simpler to operate.

A typical setup has three parts. An agent collects logs, adds labels and pushes them to Loki. The documentation names Grafana Alloy as that agent, and logs can also arrive from OpenTelemetry clients or the HTTP API. Loki stores and queries the logs. You explore them in Grafana or from the command line with LogCLI. Grafana and Loki are different products. Grafana is the screen. Loki is the log store behind it. Loki has no prompt box and does not write text. Its value for AI work is indirect: incident investigation needs trustworthy log data, and Loki keeps it organised, searchable and cheap to retain.

## Features

1. **Label based indexing.** Only stream labels are indexed, not line text. The index stays tiny and storage costs stay low.
2. **LogQL query language.** Select streams by label, filter lines and build metrics such as error counts over time. PromQL users will find it familiar.
3. **Object storage for log chunks.** Compressed data lives in Amazon S3, Google Cloud Storage or similar stores. Small setups can use the local filesystem.
4. **Any log format.** Loki accepts logs in any format and does not force you to reshape lines before sending them. You can parse and format at query time.
5. **Live tail and alerting.** Watch lines arrive in real time, build metrics from logs and send alerts to a Prometheus Alertmanager.
6. **Multi tenant and scalable design.** Tenants share one installation with isolated data. Run a single binary when small, scale out when large.

## Use cases

1. **Finding the cause of an outage.** During an incident, an engineer selects the failing service by label and reads its error lines in time order to find what broke first.
2. **Kubernetes pod logs.** Collect logs from every pod and jump from a dashboard spike to the exact container logs by namespace and app labels.
3. **Following one request across services.** A developer filters lines for a single request identifier and sees how that request moved through several services.
4. **Alerting on error patterns.** Fire a rule when payment service errors rise above a set rate, routed by Alertmanager to the on call engineer.
5. **Keeping logs for audits.** Keep months of logs in cheap object storage to answer audit questions later.
6. **Watching a deployment live.** During a release, an engineer tails the new version in real time and confirms requests succeed before the rollout continues.
7. **Counting events from logs.** Build metrics such as failed logins per hour and chart them beside Prometheus metrics.
8. **One log store for many teams.** A central team runs one Loki installation for the company. Each product team sees only its own logs.

## Best for

1. **Teams already using Grafana and Prometheus.** Metrics, logs and traces sit in one interface with the same label style.
2. **Kubernetes platform teams.** Pod logs arrive with useful metadata, and labels map naturally to clusters, namespaces and applications.
3. **Cost conscious operations teams.** A small index and object storage keep the bill low even when log volume grows large.
4. **Small teams that want a managed start.** Grafana Cloud Logs runs Loki for you, with a free tier of 50 GB of logs ingested per month.

## How to use Grafana Loki

1. **Choose how to run it.** Pick Grafana Cloud Logs for a managed service, or self host. For a first test, use single binary mode with local filesystem storage.
2. **Send logs with an agent.** Install Grafana Alloy, collect logs, attach labels such as app and environment, and push streams to Loki.
3. **Plan your labels with care.** Use labels for values you filter on in every query, such as environment, cluster, namespace and app. Keep values with many unique options out of labels.
4. **Connect Loki to Grafana.** Add Loki as a data source, open Explore, pick a label selector and narrow lines with filters.
5. **Add alerts and dashboards.** Chart metrics from key log patterns and set alerts for patterns needing a human response.

## How to get the best results

1. **Keep label values low in number.** Every unique label combination creates a new stream. Endless unique values slow ingestion and queries.
2. **Use structured metadata for detail.** Values you filter on sometimes, such as a trace identifier, belong in structured metadata or the log line, not in labels.
3. **Start queries with a tight label selector.** Pick the smallest stream set first, then filter lines over a short time range.
4. **Parse at query time.** Extract fields with LogQL pipeline stages when you query, not before storage.
5. **Set retention on purpose.** Match retention to how long each log type must be kept. Cheap storage is no reason to keep sensitive lines forever.

## Prompts to try

Grafana Loki has no AI prompt box, so these are planning prompts for a separate chatbot. Replace the bracketed parts with your own details.

1. **Plan your labels.** "I run [number] services on Kubernetes for a [type of application]. Suggest a small set of Loki labels and explain which values must never become labels and why." Good for avoiding stream overload.
2. **Draft a LogQL query.** "Write a LogQL query that selects logs where app equals [app name] and namespace equals [namespace], keeps only lines containing error, and counts them over five minute windows. Explain each part." Good for learning the query shape.
3. **Compare running options.** "Compare self hosting Grafana Loki with Grafana Cloud Logs for a team of [team size] producing about [log volume] of logs per day. Cover cost, maintenance and data control." Good for a build or buy discussion.
4. **Design alert rules.** "Suggest five log based alerts for a [type of service] using Grafana Loki and Alertmanager. Give the log pattern, a sensible threshold and who should receive each alert." Good for turning logs into action.

## Pros and cons

**Pros:** free and open source under AGPLv3. The label only index keeps storage small and cheap. It fits beside Grafana and Prometheus, accepts any log format, and supports live tailing, metrics from logs and alerting. It scales from a single binary to a large multi tenant installation, with a managed option in Grafana Cloud Logs.

**Cons:** no full text index, so line searches scan the chunks your selector picks and broad searches can be slow. Careless labels hurt performance and cost. Self hosting means owning availability, scaling, upgrades and retention. Loki is not an AI tool, so there is no chat interface.

## Pricing

Grafana Loki itself is free. It is open source under the AGPLv3 licence, and you can run it on your own infrastructure at no licence cost. Your real costs are servers, object storage and operating time.

Grafana Cloud Logs is the managed service powered by Loki. The free tier includes 50 GB of logs ingested per month, 14 day retention and community support, with no credit card required. Paid use adds a $19 per month platform fee including the same 50 GB allowance, then rates starting at $0.050 per GB processed, $0.400 per GB written and $0.100 per GB retained, with 30 day retention. Enterprise pricing is custom. Prices checked 12 December 2026. Paid cost depends on volume, so no single starting price is listed in the summary box.

## Responsible use

Logs often contain email addresses, tokens or parts of user requests. Treat the log store as sensitive. Limit who can query it, use tenant isolation, and never write secrets into log lines. Match retention to legal and business needs and delete logs when no longer required. Keep self hosted Loki updated, protect its storage bucket, and check data location before using the managed service.

## Grafana Loki vs alternatives

**Grafana** is a partner, not a rival. Grafana is the dashboard layer, Loki stores and queries logs, and most teams use them together.

**Prometheus** inspired Loki. It stores numeric time series and queries them with PromQL. Loki borrows the label model but stores log lines. Teams commonly run both.

**Graylog** focuses more on searching log content, which suits teams wanting rich full text search, at the cost of a heavier system. Loki suits teams valuing low storage cost and a close fit with Grafana and Prometheus.

### Compare at a glance

| Feature | Grafana Loki | Grafana | Prometheus | Graylog |
| --- | --- | --- | --- | --- |
| Main job | Store and query logs | Dashboards and visualisation | Store and query metrics | Log management and search |
| Data type | Log lines with labels | Panels over many data sources | Numeric time series | Log messages |
| Query language | LogQL | Depends on data source | PromQL | Its own search syntax |
| Index approach | Labels only, no full text index | Not a log store | Labels on time series | Search index over log content |
| Free option | Yes, open source | Yes, open source | Yes, open source | Check official site |
| Paid plans from | Usage based in Grafana Cloud Logs | Check official site | Check official site | Check official site |

## Watch: Grafana Loki in action

See featured videos and getting started material from Grafana Labs on the official page at [grafana.com/oss/loki](https://grafana.com/oss/loki/).

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering cost, purpose, the difference from Grafana, indexing, LogQL, ingestion, storage, alerting, AI status and hosting choices.

## Source

Facts and prices checked 12 December 2026 against the official Grafana Loki page, the Loki documentation and the Grafana pricing page. Official site: https://grafana.com/oss/loki/ and documentation: https://grafana.com/docs/loki/latest/
