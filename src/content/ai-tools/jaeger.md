---
id: AIT-1449
title: Jaeger
slug: jaeger
description: "Jaeger is an open source distributed tracing platform for microservices. Map request flow, find bottlenecks and errors, and self host for free."
category: ai-industry-tools
subcategory: Distributed Tracing
topics: [distributed tracing, microservices, observability, opentelemetry, kubernetes]
entities: [jaeger, cncf, opentelemetry, uber]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Jaeger used for?"
    a: "Jaeger is used for distributed tracing. It maps how a request moves across microservices so teams can find slow steps, bottlenecks and errors."
  - q: "Is Jaeger free?"
    a: "Yes. Jaeger is open source and the project has no paid tier. You pay only for the servers, storage and staff time needed to run it yourself."
  - q: "Who created Jaeger?"
    a: "Uber Technologies created Jaeger in 2016. The project was donated to the Cloud Native Computing Foundation and is now a graduated project there."
  - q: "What is Jaeger version 2?"
    a: "Jaeger version 2 was released in November 2024. It is built on the OpenTelemetry Collector framework and ships as a single binary with roles for collector, ingester, query and all in one use."
  - q: "How do you install Jaeger?"
    a: "You can run Jaeger as a container or as a binary. For Kubernetes, the project provides an operator and a Helm chart to help with deployment."
  - q: "Where does Jaeger store traces?"
    a: "Jaeger supports storage backends that include Cassandra and Elasticsearch, and ClickHouse support was present in version 2.18 readings. Choose a backend that fits your trace volume and retention needs."
  - q: "Does Jaeger work with Zipkin formats?"
    a: "Yes. Jaeger keeps compatibility with Zipkin trace formats, which can help teams moving from older tracing setups."
  - q: "Is Jaeger an AI tool with a prompt box?"
    a: "No. Jaeger is not generative AI and it has no prompt box. It is tracing software that records and shows request paths through your systems."
  - q: "Does Jaeger replace metrics and logs?"
    a: "No. Jaeger covers tracing only. Most teams pair it with metrics for numbers over time and logs for detailed event records."
  - q: "Why is sampling needed in Jaeger?"
    a: "Sampling controls how many traces you keep. Busy systems can create huge trace volumes, so keeping every trace can cost too much and slow searches down."
vendor: Cloud Native Computing Foundation
officialUrl: https://www.jaegertracing.io/
pricing:
  free: true
  currency: USD
platforms: [kubernetes, linux, docker]
factsCheckedOn: 2026-12-12
alternatives: [grafana, prometheus, elastic]
kind: tool
---

## Summary

Jaeger is an open source distributed tracing platform. It shows how one request travels through many microservices, step by step, so engineers can see where time was spent and where an error began. Uber Technologies created it in 2016 and donated it to the Cloud Native Computing Foundation, where it is a graduated project. Version 2, released in November 2024, is built on the OpenTelemetry Collector framework. There is no paid tier from the project. You run it yourself and pay for your own infrastructure.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Distributed tracing for microservices |
| Vendor | Cloud Native Computing Foundation |
| Created by | Uber Technologies in 2016 |
| Free plan | Yes, fully open source with no paid tier from the project |
| Current line | Version 2, with documentation latest 2.23 in December 2026 readings |
| Platforms | Kubernetes, Linux and Docker |
| Official site | https://www.jaegertracing.io/ |
| Facts checked on | 12 December 2026 |

## What is Jaeger?

Modern software is often split into many small services. A single user action, such as loading an account page or placing an order, may pass through a gateway, an identity service, a catalogue service, a payment service and several databases. When that action feels slow, no single service log can explain the whole journey. Each team sees only its own part.

Distributed tracing solves that problem by following the request across service boundaries. Each step is recorded as part of one trace, with timing and context attached. Jaeger collects those traces, stores them and presents them in a view that makes the path clear. You can see which service took the longest, which calls ran in parallel, which step failed and how one slow dependency affected everything after it.

The project describes itself as 100 percent open source, cloud native and scalable. That matters for teams that want tracing without vendor lock in. The code, documentation and deployment tools are public, and the project sits inside the Cloud Native Computing Foundation rather than inside one company sales plan.

Version 2 is the current major line. It was released in November 2024 and rebuilt on the OpenTelemetry Collector framework. That design aligns Jaeger with the wider OpenTelemetry world, which many teams already use to instrument applications. Version 2 ships as a single binary that can run in different roles. The same binary can act as a collector, an ingester, a query service or an all in one setup for smaller needs. Documentation readings in December 2026 showed latest version 2.23.

Jaeger is tracing only. It does not replace metrics, which track numbers such as request rates and error rates over time. It does not replace logs, which record detailed events inside a service. A healthy observability setup usually uses all three together. Metrics tell you that something changed. Traces show where the request went. Logs explain what happened inside the step that failed.

It is also not generative AI. There is no prompt box and it does not write answers for you. Its value is evidence. It gives engineers a map of real request flow so they can fix real bottlenecks instead of guessing.

## Features

1. **Request flow maps.** Jaeger draws the path of a request across microservices in one trace view. You can follow parent and child steps, compare durations and spot the service that dominates total time.
2. **Bottleneck and error finding.** Slow spans and error marks stand out in the trace. That helps teams move from a vague complaint about slowness to a named service, operation or dependency.
3. **Version 2 on OpenTelemetry Collector.** The version 2 design builds on the OpenTelemetry Collector framework. Teams already sending OpenTelemetry data can fit Jaeger into that pipeline with less custom work.
4. **Single binary with clear roles.** One binary can run as collector, ingester, query or all in one. Small teams can start simply, while larger teams can split roles as traffic grows.
5. **Container, binary and Kubernetes options.** Jaeger can run as a container or a plain binary. For Kubernetes, an operator and a Helm chart help teams deploy and manage it in a repeatable way.
6. **Storage choice and Zipkin compatibility.** Backends include Cassandra and Elasticsearch, with ClickHouse present in version 2.18 readings. Compatibility with Zipkin formats also helps teams that carry older tracing data or clients.

## Use cases

1. **Chasing a slow checkout.** An online shop sees checkout times rise after a release. A trace shows the payment call is fast but a stock check waits several seconds, so the team fixes the right service first.
2. **Finding the source of errors.** Users report failed requests, but each service claims its own error rate looks normal. Jaeger shows the first failing step in the chain and the services that only failed because they waited on it.
3. **Checking a new release.** After a deploy, engineers compare traces before and after the change. Extra calls, repeated database work or a new slow dependency become visible in minutes.
4. **Mapping unknown dependencies.** A platform team inherits a system with poor diagrams. Real traces reveal which services actually call each other in production, including paths nobody documented.
5. **Tuning database and cache calls.** Traces expose repeated queries inside one request. Teams can batch calls, add caching or remove work that adds time without adding value.
6. **Supporting incident reviews.** During an outage, responders open sample traces from the incident window. The timeline shows when delays began and which dependency spread the problem.
7. **Planning capacity work.** Leaders ask where investment will help most. Trace data shows which services sit on the critical path for key user journeys, so effort goes there first.
8. **Migrating from Zipkin.** A team with Zipkin format data can use compatibility while moving toward a newer setup, reducing the need for a sudden rewrite of every client.

## Best for

1. **Microservice teams.** If one request crosses many services, Jaeger gives the shared map that single service logs cannot provide.
2. **Platform and site reliability teams.** The Kubernetes operator, Helm chart and role based deployment suit teams that run shared infrastructure for many product groups.
3. **Open source first organisations.** There is no licence fee and no paid tier from the project, which suits teams that prefer to own their observability stack.
4. **OpenTelemetry adopters.** Version 2 builds on the OpenTelemetry Collector framework, so it fits naturally where OpenTelemetry instrumentation is already the standard.

## How to use Jaeger

1. **Start with one user journey.** Pick a flow that matters, such as sign in, search or checkout. Tracing everything at once creates noise. One clear journey gives quick proof of value.
2. **Deploy a small setup first.** Run the all in one role as a container or binary for a trial. For a shared Kubernetes platform, use the operator or Helm chart and plan storage from the start.
3. **Instrument your services.** Add tracing to the services on the chosen journey, ideally through OpenTelemetry. Make sure trace context passes between services, or the map will break into fragments.
4. **Choose storage and retention.** Pick a backend such as Cassandra, Elasticsearch or ClickHouse based on volume and team skills. Decide how many days of traces you truly need, because retention drives cost.
5. **Search traces during real work.** Open Jaeger when latency rises or errors appear. Compare a slow trace with a normal one, name the bottleneck and record the finding where your team tracks incidents.

## How to get the best results

1. **Use sampling with intent.** Busy systems cannot always keep every trace. Sample enough to catch rare errors and slow paths, but not so much that storage costs crowd out other needs.
2. **Name operations clearly.** A span called by a vague name helps nobody at 3 in the morning. Use service and operation names that a new engineer can understand without asking around.
3. **Pair traces with metrics and logs.** Let metrics alert you, traces locate the slow or failing step and logs explain the detail. Each signal answers a different question.
4. **Keep sensitive data out of traces.** Trace tags and logs can capture personal data, tokens or business secrets if developers add them carelessly. Set rules early and review what your services attach.
5. **Review traces after every major change.** Make trace checks part of release and incident routines. Small regressions caught early are cheaper than a slow system nobody can explain later.

## Prompts to try

Jaeger has no prompt box, so these are planning prompts for your team or for a separate AI assistant when you design a rollout. Replace the bracketed parts with your own details.

1. **Rollout plan.** "Plan a Jaeger rollout for [number] microservices on Kubernetes. Include storage choice, sampling, retention and risks." Good for a first design discussion.
2. **Journey selection.** "List the five user journeys we should trace first for [product] and explain what each trace should prove." Good for focusing effort.
3. **Data safety checklist.** "Write a checklist of data that must never appear in trace tags for [industry] systems." Good for privacy and security reviews.
4. **Incident routine.** "Draft a short incident routine that uses metrics, Jaeger traces and logs in that order for [team name]." Good for on call training.

## Pros and cons

**Pros:** fully open source with no paid tier from the project, a graduated Cloud Native Computing Foundation project, strong fit for microservice request maps, version 2 built on the OpenTelemetry Collector framework, flexible deployment through containers, binaries, a Kubernetes operator and a Helm chart, and storage choice across backends such as Cassandra, Elasticsearch and ClickHouse.

**Cons:** you run and pay for the infrastructure yourself, so storage, scaling and upgrades are your problem. It covers tracing only, so you still need metrics and logs elsewhere. Trace volume can grow fast without sampling. Poor instrumentation gives broken or misleading traces. Sensitive data can leak into traces if teams attach the wrong fields.

## Pricing

Jaeger is free and open source. The project offers no paid tier, no seat pricing and no usage bill. Facts checked on 12 December 2026.

1. **Software licence.** Free. You can download and run Jaeger without paying the project.
2. **Self host infrastructure.** You pay for compute, storage, networking and backups in your own cloud or data centre. Busy systems with long retention cost more.
3. **People time.** Budget for installation, upgrades, sampling decisions, storage care and support for product teams learning to read traces.
4. **Related tools.** Metrics, logging and alerting tools may carry their own costs, whether open source or commercial.

The honest comparison is not licence against licence. It is total running cost against the value of faster diagnosis. For many teams, one avoided outage or one fixed bottleneck pays for the storage many times over.

## Responsible use

Traces can contain sensitive data. Request paths, user identifiers, search terms, error messages and custom tags may reveal more than you intend. Treat trace storage as production data. Limit who can open the query interface, protect the storage backend and set retention periods that match your legal and business needs.

Agree clear rules for what developers may attach to spans. Never add passwords, access tokens, payment details or private customer records. Review new instrumentation in code review, just as you would review a new log line. When sharing a trace outside your team, check it first and remove anything that should not travel.

Sampling is also a responsibility choice. Keeping every trace forever increases cost and privacy risk. Keep enough to debug real problems, then let old traces expire on schedule.

## Jaeger vs alternatives

**Grafana** is best known as a dashboard and visualisation platform that can bring metrics, logs and traces together in one place. Many teams use Grafana as the front door for observability and keep a tracing backend behind it. Jaeger is narrower and deeper on tracing itself, with its own collection, storage and query roles.

**Prometheus** focuses on metrics. It is excellent for rates, counts and alerts over time, but it does not map the path of one request across services. Jaeger and Prometheus answer different questions and are often used together rather than as rivals.

**Elastic** offers a broad observability and search platform built around its data store, covering logs, metrics and traces with commercial options. It can suit teams that want one vendor platform. Jaeger suits teams that want an open source tracing system they run themselves without a paid tier from the project.

### Compare at a glance

| Feature | Jaeger | Grafana | Prometheus | Elastic |
|---|---|---|---|---|
| Main focus | Distributed tracing | Dashboards and visualisation | Metrics and alerting | Search, logs, metrics and traces |
| Free option | Yes, fully open source | Yes | Yes | Check official site |
| Paid plans from | None from the project | Check official site | None from the project | Check official site |
| Best for | Request flow across microservices | One view across signals | Numbers and alerts over time | Broad platform in one stack |
| You run it yourself | Yes | Optional | Yes | Optional |
| Prompt box | No | No | No | No |

Prices and plans change. Check official site details for each alternative before you decide, and compare total running cost rather than licence cost alone.

## Watch

No verified video is listed on this page. Start with the official Jaeger site and documentation at https://www.jaegertracing.io/ for current guides and release notes.

## Frequently asked questions

The ten questions and answers in the page data above cover cost, history, version 2, installation, storage, Zipkin compatibility, sampling and how Jaeger sits beside metrics and logs.

## Source

Facts checked on 12 December 2026 against the official Jaeger site and documentation. Re-check current version and deployment guidance before you install: https://www.jaegertracing.io/
