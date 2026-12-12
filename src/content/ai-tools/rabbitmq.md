---
id: AIT-1499
title: RabbitMQ
slug: rabbitmq
description: "RabbitMQ is a free open source message and streaming broker for microservices, real time data and IoT, moving messages reliably between services."
category: ai-industry-tools
subcategory: Message Brokers
topics: [messaging, message-brokers, streaming, iot, microservices]
entities: [rabbitmq, broadcom, amqp, mqtt]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is RabbitMQ free?"
    a: "Yes. RabbitMQ is free and open source software under the Mozilla Public License 2.0. Broadcom also offers a commercial Tanzu RabbitMQ offering with expert support."
  - q: "What is RabbitMQ used for?"
    a: "It moves messages between services and devices. Official use cases include decoupling services, RPC, streaming and IoT."
  - q: "Is RabbitMQ an AI tool?"
    a: "No. RabbitMQ is infrastructure software. It is not generative AI and it has no prompt box. Teams use it to connect the services behind an application."
  - q: "How does RabbitMQ route a message?"
    a: "A publisher sends a message to an exchange. Bindings decide which queues or streams receive a copy. Consumers then read from those queues or streams."
  - q: "What exchange types does RabbitMQ support?"
    a: "The AMQP 0-9-1 model uses direct, fanout, topic and headers exchange types. Each type routes messages by a different rule."
  - q: "What is a quorum queue?"
    a: "A quorum queue is a replicated queue type built on a Raft replicated log. It suits work distribution where data safety matters."
  - q: "What is a RabbitMQ stream?"
    a: "A stream is a replicated append only log. Reads do not destroy the data, so consumers can replay messages later."
  - q: "Does RabbitMQ support MQTT and AMQP 1.0?"
    a: "Yes. The MQTT plugin supports MQTT 3.1, 3.1.1 and 5.0 and must be enabled. AMQP 1.0 is a core protocol since RabbitMQ 4.0 and is enabled by default."
  - q: "How much does Tanzu RabbitMQ cost?"
    a: "The price was not published on the page checked on 12 December 2026. Check the official site for current commercial terms."
  - q: "How do I keep RabbitMQ messages safe?"
    a: "Use TLS, strong credentials and virtual host permissions. Keep backups and test cluster failure before production use."
vendor: Broadcom
officialUrl: https://www.rabbitmq.com/
pricing:
  free: true
  currency: USD
platforms: [linux, windows, macos]
factsCheckedOn: 2026-12-12
alternatives: [apache-kafka, redis, temporal]
kind: tool
---

## Summary

RabbitMQ is a message and streaming broker. It sits between the parts of a system and carries messages from one part to another. A service can send a message and move on, and another can read it when ready.

RabbitMQ is free and open source software. The official site calls it a powerful enterprise grade open source messaging and streaming broker for distributed microservices, real time data and IoT. Broadcom offers a commercial Tanzu RabbitMQ offering with expert support.

RabbitMQ is infrastructure software. It is not generative AI. It has no prompt box and does not write text or answer questions. Developers install it and connect their own services to it.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Messaging and streaming broker for distributed systems |
| Vendor | Broadcom |
| Free plan | Yes, free and open source under Mozilla Public License 2.0 |
| Commercial offering | Tanzu RabbitMQ, price not published on the page checked |
| Main uses | Decoupling services, RPC, streaming and IoT |
| Protocols | AMQP 0-9-1, AMQP 1.0, MQTT through a plugin, and STOMP |
| Platforms | Linux, Windows, macOS |
| Official site | https://www.rabbitmq.com/ |
| Facts checked on | 12 December 2026 |

## What is RabbitMQ?

RabbitMQ is a broker. It receives messages, stores them for a time, and delivers them to the right place. The sender is a publisher. The receiver is a consumer. They only need to agree on where messages go and what they mean.

Publishers send messages to an exchange. Bindings decide which queues or streams receive a copy. Consumers read from those queues or streams. A binding is a rule that links an exchange to a queue or stream. Change the rule and you change where copies go.

The AMQP 0-9-1 model uses exchanges, queues and bindings, with direct, fanout, topic and headers exchange types. A direct exchange matches an exact key. A fanout exchange sends a copy to every bound queue. A topic exchange matches patterns in the routing key. A headers exchange routes by message headers.

Queue types fit different needs. Quorum queues use a Raft replicated log and suit work distribution where data safety matters. Classic queues are local and suit transient work with high churn. Streams are a replicated append only log with non destructive reads, so consumers can replay old messages.

AMQP 1.0 is a core protocol since RabbitMQ 4.0 and is enabled by default. The MQTT plugin supports MQTT 3.1, 3.1.1 and 5.0. It ships in the core distribution but must be enabled. MQTT publishers can interoperate with AMQP and STOMP consumers through the topic exchange.
The official site describes RabbitMQ as reliable and mature. It is easy to deploy on cloud, on premises and on a local machine.
## Features

1. **Exchanges and bindings.** Publishers send to an exchange and bindings decide which queues or streams receive a copy. Direct, fanout, topic and headers types cover exact keys, broadcast and pattern matching.
2. **Quorum queues.** These use a Raft replicated log, so data is copied across nodes. They suit work distribution where data safety matters.
3. **Classic queues.** These are local to a node. They suit transient work with high churn, where messages are short lived.
4. **Streams with replay.** Streams are a replicated append only log with non destructive reads. Consumers can read the same messages again when needed.
5. **Protocol choice.** AMQP 0-9-1 and AMQP 1.0 cover service messaging. The MQTT plugin adds MQTT 3.1, 3.1.1 and 5.0 for devices, with interoperation through the topic exchange.
6. **Commercial support option.** Broadcom offers Tanzu RabbitMQ with 24/7 expert support, a longer lifecycle, disaster recovery and compliance features.

## Use cases

1. **Decoupling services.** An order service publishes an event and moves on. Billing, stock and email services each consume a copy at their own pace.
2. **Background jobs.** A web app queues slow work such as image resizing. Workers take jobs from the queue and the app stays fast.
3. **RPC between services.** One service sends a request message and waits for a reply. The official site lists RPC as a core use case.
4. **Streaming events.** A stream keeps events in an append only log. New consumers can replay past events to build their own view.
5. **IoT device messages.** Devices publish readings with MQTT. Services consume through AMQP or STOMP through the topic exchange.
6. **Order and payment flows.** Each step publishes a message when it finishes. If a step fails, work waits in a queue instead of vanishing.
7. **Email and alerts.** An app queues welcome emails, receipts and alerts. Sender workers deliver them and retry when a mail service is busy.
8. **Data pipelines.** Records pass through queues and streams from capture to storage to reporting. Each stage can scale on its own.

## Best for

1. **Microservice teams.** Queues, routing and replay in one broker for split services.
2. **IoT builders.** MQTT devices publish in while services consume with AMQP.
3. **Teams that need data safety.** Quorum queues and streams replicate data across nodes. That suits orders and payments that must not be lost.
4. **Teams that want open source with support.** The broker is free under Mozilla Public License 2.0, and Broadcom sells Tanzu RabbitMQ support.

## How to use RabbitMQ

1. **Install the broker.** Install it on Linux, Windows or macOS for local work, or deploy on cloud or on premises. Start with one node, then plan a cluster for production.
2. **Create users and a virtual host.** Set strong credentials for each application. Use virtual host permissions to keep applications apart.
3. **Design exchanges, queues and bindings.** Decide what events services publish. Pick an exchange type for each flow and add bindings with clear routing keys.
4. **Connect publishers and consumers.** Use a client library for your language and protocol. Enable the MQTT plugin first if devices will connect. Publish a test message and watch a consumer receive it.
5. **Test failure before production.** Turn on TLS, set up backups, and test what happens when a node stops. Check that consumers recover without losing messages.

## How to get the best results

1. **Pick the right queue type.** Use quorum queues where data safety matters, classic queues for transient high churn work, and streams when consumers need replay.
2. **Name routing keys with care.** Topic exchanges match patterns, so clear names make routing rules easy to read for new team members.
3. **Keep messages small and clear.** Send the facts a consumer needs, with a stable shape. Vague messages make every consumer harder to change.
4. **Plan for consumers that fail.** Design jobs so running the same job twice does no harm. Decide where failed messages go for inspection.
5. **Watch queue depth and node health.** A queue that only grows means consumers are too slow or stopped. Check depth, memory and disk as routine work.

## Prompts to try

RabbitMQ has no prompt box, so these are planning prompts for a separate chatbot. Paste one into a chatbot to plan your design, then build the result in RabbitMQ yourself.

1. **Plan the routing.** "I run an online shop with order, billing, stock and email services. Design RabbitMQ exchanges, queues, bindings and routing keys for order events." Good for a first design.
2. **Choose a queue type.** "Compare quorum queues, classic queues and streams in RabbitMQ for payment jobs, image jobs and event replay. Say which type fits each job." Good for matching safety to workload.
3. **Plan an IoT bridge.** "My devices publish MQTT readings and my services use AMQP. Plan how RabbitMQ topic exchange routing connects them, and list security settings to check." Good for device projects.
4. **Write a failure test plan.** "Write a test plan for a RabbitMQ cluster before production. Cover node loss, consumer crashes, TLS, credentials, virtual host permissions and backups." Good for proving safety.

## Pros and cons

**Pros:** RabbitMQ is free and open source under Mozilla Public License 2.0. It is reliable and mature, with routing that fits many patterns. Quorum queues and streams replicate data for safety and replay. It covers AMQP 0-9-1, AMQP 1.0, MQTT and STOMP consumers, and runs locally, on premises and on cloud. Broadcom offers commercial support through Tanzu RabbitMQ.

**Cons:** Your team must install, secure, monitor and upgrade it. Routing design takes thought at the start. The Tanzu RabbitMQ price is not published on the page checked, so budgeting needs a quote. It is not an AI product and will not generate content.

## Pricing

RabbitMQ itself is free. It is open source software under Mozilla Public License 2.0, with no licence fee. Your costs are the machines it runs on and the time your team spends running it.

Broadcom offers Tanzu RabbitMQ as the commercial offering, with 24/7 expert support, a longer lifecycle, disaster recovery and compliance features. The price is quote based and was not published on the page checked on 12 December 2026. Check the official site for current terms before you budget.

## Responsible use

Messages can contain private data, such as names, addresses or payment details. Treat the broker as part of your security boundary.

Use TLS so messages are encrypted while they travel. Use strong credentials, with a separate user for each application. Use virtual host permissions to limit what each application can publish and consume. Keep backups and test that you can restore them. Test cluster failure before production.

## RabbitMQ vs alternatives

**Apache Kafka** is the best known streaming alternative, often chosen for very large event streams. RabbitMQ also offers streams with replay, plus queue routing with exchanges and bindings for task queues and RPC in the same broker.

**Redis** is known first as a fast in memory data store that can also carry messages for simple needs. RabbitMQ is a dedicated broker with richer routing, replicated quorum queues and AMQP and MQTT support.

**Temporal** focuses on durable workflows, where long running processes must survive crashes. RabbitMQ focuses on moving messages between services. Many systems use both side by side.

### Compare at a glance

| Feature | RabbitMQ | Apache Kafka | Redis | Temporal |
| --- | --- | --- | --- | --- |
| Main job | Messaging and streaming broker | Event streaming platform | In memory data store with messaging | Durable workflow platform |
| Free option | Yes, open source | Check official site | Check official site | Check official site |
| Paid plans from | Check official site | Check official site | Check official site | Check official site |
| Routing model | Exchanges, queues, bindings and streams | Check official site | Check official site | Check official site |
| IoT protocol support | MQTT plugin, versions 3.1, 3.1.1 and 5.0 | Check official site | Check official site | Check official site |
| Best for | Microservices, task queues, RPC, IoT | Large event streams | Fast data access with light messaging | Long running workflow steps |

Prices checked 12 December 2026 where published. Check the official site before you pay.

## Watch: RabbitMQ in action

No video is listed here, because no video length was verified for this page. Start with the official site and its documentation instead. Visit https://www.rabbitmq.com/ to read more.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, main uses, routing, queue types, streams, MQTT and AMQP 1.0 support, commercial pricing and message safety.

## Source

Facts checked 12 December 2026 on the official RabbitMQ site. The Tanzu RabbitMQ price was not published on the page checked, so check the official site for current terms: https://www.rabbitmq.com/
