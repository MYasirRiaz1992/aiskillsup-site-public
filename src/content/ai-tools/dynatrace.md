---
id: AIT-1599
title: Dynatrace
slug: dynatrace
description: "Dynatrace is a full stack observability platform with Davis AI root cause analysis. No free plan, 15 day trial, rates from $7 per host a month."
category: ai-industry-tools
subcategory: Observability Platforms
topics: [observability, monitoring, root cause analysis, kubernetes]
entities: [dynatrace, davis ai, oneagent]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Dynatrace free?"
    a: "No. Dynatrace has no free plan. It offers a 15 day free trial, and paid use runs through a Dynatrace Platform Subscription with an annual commitment."
  - q: "How much does Dynatrace cost?"
    a: "Published rate card prices start at $7 per host per month for Foundation and Discovery. Infrastructure Monitoring is $29 per host per month, Full Stack Monitoring is $58 per 8 GiB host per month, and log ingest is $0.20 per GiB. You draw these down against an annual commitment, and the minimum commitment is not published."
  - q: "What is Davis AI in Dynatrace?"
    a: "Davis AI is the analysis engine inside Dynatrace. It studies metrics, traces, logs and events together with the map of how your services depend on each other, then points to the likely root cause of a problem and the users and services affected."
  - q: "What is OneAgent?"
    a: "OneAgent is the Dynatrace agent you install on a host. It collects application and infrastructure data from that host and sends it to Dynatrace, so you do not have to set up separate collectors for each layer."
  - q: "What does Dynatrace monitor?"
    a: "Dynatrace covers applications, infrastructure, logs, real user experience, Kubernetes and application security in one platform. That breadth is why it is described as full stack observability."
  - q: "Does Dynatrace monitor Kubernetes?"
    a: "Yes. Kubernetes monitoring is part of the platform, alongside application and infrastructure monitoring, so container problems can be read in the context of the services running on them."
  - q: "How does the Dynatrace Platform Subscription work?"
    a: "You commit to an annual amount and draw it down as you use capabilities at the published rate card prices. The minimum commitment is not published, so the real starting cost depends on the agreement you sign, not only on the $7 rate."
  - q: "Is Dynatrace good for a small team?"
    a: "It can be, if the team runs important production systems and values automated root cause analysis. Small teams with simple systems and tight budgets should test the 15 day trial and model the annual commitment carefully before signing."
  - q: "What is the difference between Dynatrace and Datadog?"
    a: "Both are broad observability platforms. Dynatrace leans on OneAgent and Davis AI root cause analysis with an annual commitment model. Datadog is often chosen for its wide product range and usage based pricing. Compare both on your own workload during a trial."
  - q: "Does Dynatrace include application security?"
    a: "Yes. Application security is part of the Dynatrace platform, sitting alongside monitoring and logs rather than in a separate tool, so security findings can be read next to the services they affect."
vendor: Dynatrace
officialUrl: https://www.dynatrace.com
pricing:
  free: false
  from: 7
  currency: USD
platforms: [web, windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [datadog, grafana, sentry]
kind: tool
---

## Summary

Dynatrace is a full stack observability platform for teams that run serious production systems. One agent collects data from your applications, hosts, containers and users, and Davis AI studies that data to point at the likely root cause when something breaks. There is no free plan. A 15 day free trial is available, and paid use runs on an annual commitment with rate card prices from $7 per host per month.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Full stack observability with automated root cause analysis |
| Vendor | Dynatrace |
| Free plan | No, a 15 day free trial is available |
| Paid rates from | $7 per host per month for Foundation and Discovery, drawn down against an annual commitment |
| Agent | OneAgent |
| AI engine | Davis AI |
| Covers | Applications, infrastructure, logs, real user monitoring, Kubernetes, application security |
| Platforms | Web, Windows, macOS, Linux |
| Official site | https://www.dynatrace.com |
| Facts checked on | 12 December 2026 |

## What is Dynatrace?

Dynatrace watches the systems your business runs on and helps you understand why they fail. Modern software is a chain of services, databases, containers and cloud hosts. When a checkout page slows down, the cause could sit in any link of that chain. Dynatrace collects signals from every link and joins them together, so an engineer sees one connected picture instead of ten separate dashboards.

The collection starts with OneAgent, the agent you install on a host. It gathers application and infrastructure data and sends it to Dynatrace, where logs, real user monitoring, Kubernetes data and application security findings also sit. Because the relationships between services are attached, Dynatrace can follow a slow request through each service it touched.

The analysis layer is Davis AI. Davis studies metrics, traces, logs and events against the map of how your services depend on one another. When behaviour changes in a way that matters, Davis works back through that map and names the most likely root cause, along with the services and users affected. That is the core promise of the product: less time hunting through charts during an incident, and a faster path to the change or failure that started it.

Dynatrace is an enterprise tool with enterprise pricing. It is not a casual tool for watching one small website.

## Features

1. **OneAgent collection.** One agent on a host collects application and infrastructure data, reducing the setup work of separate collectors for each layer.
2. **Davis AI root cause analysis.** Davis reads metrics, traces, logs and events together and points to the likely cause of a problem, plus the impact on services and users. Engineers start from an answer to check, not a blank search.
3. **Application and infrastructure monitoring.** Services, hosts and the connections between them are watched in one place, so a host problem and the application slowdown it caused appear as one story.
4. **Log management.** Logs sit beside metrics and traces, so you can move from a Davis finding to the log lines around it without changing tools.
5. **Real user monitoring.** Dynatrace measures what real visitors experience in the browser and on mobile, so you can see whether a backend problem actually reached your customers and which journeys suffered.
6. **Kubernetes and application security.** Cluster and workload monitoring plus security findings live in one platform, so a vulnerable library can be read next to the service that runs it.

## Use cases

1. **Cutting incident time.** An on call engineer opens a Davis finding that names the failing service and the change behind it, instead of checking dashboards one by one while customers wait.
2. **Watching a checkout journey.** A retailer tracks real user experience on product and checkout pages and ties a conversion drop to the backend service that slowed down.
3. **Running Kubernetes at scale.** A platform team watches clusters, nodes and workloads together and sees which namespace is starving the others of resources.
4. **Finding the noisy neighbour.** A shared host slows down and Davis traces the impact to the one service consuming the resources, so the fix lands on the right team.
5. **Checking a release.** A team ships a new version and compares error rates and response times before and after, then rolls back with evidence rather than a guess.
6. **Planning capacity.** An operations team reads host and service trends over weeks and sizes new infrastructure from real demand instead of rough estimates.
7. **Joining security and operations.** A security team sees a vulnerable component, checks whether the affected service faces the internet, and ranks the fix by real exposure.
8. **Proving service health.** A service owner shows availability and user impact numbers from one source when leadership asks whether targets are being met.

## Best for

1. **Large production estates.** Organisations with many services, hosts and teams get the most from one connected view and automated root cause analysis.
2. **Teams tired of alert noise.** Davis groups related symptoms around one likely cause, which helps engineers work on the problem rather than on a pile of separate alerts.
3. **Kubernetes heavy platforms.** Cluster, workload and application data in one place suits teams whose systems live in containers.
4. **Businesses where downtime is expensive.** When an hour of failure costs more than the platform, paying for faster answers is an easy trade.

## How to use Dynatrace

1. **Start the trial with a real system.** Connect a system with real traffic. A quiet test box will not show what Davis can do.
2. **Install OneAgent on your hosts.** Follow the setup guidance for your operating system and confirm that hosts, services and their connections appear in Dynatrace.
3. **Add the wider signals.** Turn on log ingest for the services you care about, add real user monitoring to your key web journeys, and connect your Kubernetes clusters.
4. **Read the map before you need it.** Learn the service map while things are healthy, so it is familiar on the day something breaks.
5. **Work from Davis findings during incidents.** When a problem is raised, open the finding, check the named root cause and impact, verify with the linked traces and logs, then fix and watch recovery in the same view.

## How to get the best results

1. **Instrument the whole chain.** Davis reasons over the map of dependencies. Gaps in coverage create gaps in the answer, so cover the services, hosts and databases behind your important journeys.
2. **Name things clearly.** Consistent service and host names make findings readable at 3 in the morning. Agree a naming standard before the estate grows.
3. **Watch log volume from day one.** Log ingest is charged per GiB, so send the logs you will actually read and keep noisy debug output out of production pipelines.
4. **Model the commitment before signing.** Add up hosts, memory sizes and log volume, apply the rate card prices, and test the total against the annual commitment you are offered.
5. **Verify Davis before you act.** Davis gives a likely cause, not a proven one. Check the evidence it links to before a rollback or a restart, especially on systems that handle money or safety.

## Prompts to try

Davis AI is not a general chatbot that you paste prompts into. It works on your own telemetry: it watches metrics, traces, logs and events, compares them with normal behaviour, and uses the dependency map between your services to name a likely root cause and its impact. The questions below are the kind you ask of Dynatrace data during an incident, plus planning prompts you can use with your team or a general AI assistant before you buy.

1. **The incident question.** "Which service changed first, and which user journeys are affected?" Ask this of the Davis finding at the start of an incident to separate the cause from the symptoms.
2. **The release question.** "Did error rates or response times move after the last deployment of this service?" Use the before and after view to decide on a rollback with evidence.
3. **The cost planning prompt.** "We run 120 hosts at 8 GiB each and ingest 400 GiB of logs a month. Using Full Stack Monitoring at $58 per 8 GiB host per month and log ingest at $0.20 per GiB, estimate our monthly drawdown and list what could push it higher." Good for modelling the annual commitment before you talk to sales.
4. **The trial planning prompt.** "Make a 15 day trial plan for an observability platform. Include which systems to connect first, who should test root cause findings, and what success looks like at the end." Good for using the short trial window well.

## Pros and cons

**Pros:** one agent and one platform cover applications, infrastructure, logs, real users, Kubernetes and security. Davis AI root cause analysis can cut the hunting phase of an incident. The dependency map makes impact clear, so teams see which users and services a failure touches. Rate card prices are published, which helps you model costs before signing.

**Cons:** there is no free plan, only a 15 day trial. Paid use needs an annual commitment and the minimum is not published, so the true starting cost is only clear in a sales conversation. Full Stack Monitoring at $58 per 8 GiB host per month adds up fast, and log ingest charges punish noisy pipelines. Small teams may pay for depth they never use.

## Pricing

Dynatrace has no free plan. A 15 day free trial is available. Paid use runs through the Dynatrace Platform Subscription: you commit to an annual amount and draw it down as you use capabilities at published rate card prices. The minimum commitment is not published, so treat the rates below as unit prices inside a contract, not as a simple monthly bill you can start and stop. Prices checked 12 December 2026.

1. **Foundation and Discovery, $7 per host per month.** The entry rate on the card, and the source of the from price on this page.
2. **Infrastructure Monitoring, $29 per host per month.** Host level monitoring for teams that need infrastructure visibility.
3. **Full Stack Monitoring, $58 per 8 GiB host per month.** Application and infrastructure monitoring together, priced by host memory size.
4. **Log ingest, $0.20 per GiB.** Charged on the volume of logs you send into the platform.

The honest summary is this: $7 per host per month is a real published rate, but you cannot buy one host for $7 and walk away. You sign an annual commitment and draw it down at these rates, and the smallest commitment is not stated in public. Ask for that number in writing and model your hosts and log volume before you commit.

## Responsible use

Telemetry can contain personal data. Log lines and user session data may carry names, email addresses or account numbers if your applications log carelessly. Mask sensitive values before ingest where you can, control who can read production data, and set retention with intention.

Treat Davis findings as strong leads, not verdicts. Verify the evidence before a rollback or a customer message, and keep humans accountable for incident decisions. Watch the bill too: unused hosts and noisy logs draw down the commitment whether anyone reads the data or not.

## Dynatrace vs alternatives

**Datadog** is the closest broad rival. It covers a very wide range of monitoring products and is often chosen for that breadth and its usage based pricing. Dynatrace answers with OneAgent, the dependency map and Davis root cause analysis, sold through an annual commitment. Trial both on the same workload and compare how fast each one explains a real failure.

**Grafana** is the open source centred option. Teams build dashboards around data sources they run or buy, which gives control at the price of more assembly and care. Dynatrace is the opposite trade: one vendor platform with analysis built in.

**Sentry** focuses on application errors and performance issues for developers. It is strong at showing what broke in your code and for whom. Dynatrace goes wider, into infrastructure, Kubernetes, real user monitoring and security, which suits operations teams running whole estates.

### Compare at a glance

| Feature | Dynatrace | Datadog | Grafana | Sentry |
| --- | --- | --- | --- | --- |
| Free plan | No, 15 day trial | Check official site | Open source option available | Check official site |
| Paid rates from | $7 per host per month inside an annual commitment | Varies by product and usage | Varies by hosting and usage | Varies by plan and usage |
| Best for | Large estates that want automated root cause analysis | Broad monitoring across many products | Teams that want control over dashboards and data | Developers tracking application errors |
| Root cause help | Davis AI | Built in analysis features | Depends on setup | Issue grouping and traces |
| Kubernetes monitoring | Yes | Yes | With the right data sources | Limited focus |
| Application security | Yes | Available | Depends on setup | Limited focus |

Prices and features checked 12 December 2026 for Dynatrace. Check each official site before you buy, because pricing models differ and change.

## Watch: Dynatrace in action

No verified video is listed on this page. For product walkthroughs, use the videos and demos on the official Dynatrace site at https://www.dynatrace.com and check the upload date before you rely on a recording, because the platform changes often.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the lack of a free plan, the trial, rate card prices, the annual commitment, Davis AI, OneAgent, Kubernetes, application security and the comparison with Datadog.

## Source

Facts and prices checked 12 December 2026 against the official Dynatrace pricing page. Check again on the official site before you buy: https://www.dynatrace.com
