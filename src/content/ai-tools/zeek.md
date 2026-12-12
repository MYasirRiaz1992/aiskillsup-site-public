---
id: AIT-1196
title: Zeek
slug: zeek
description: "Zeek is a free open source network security monitor that turns traffic into rich structured logs for investigation, hunting and detection work."
category: ai-security-tools
subcategory: Network Security Monitoring
topics: [network security monitoring, network traffic analysis, threat hunting, security logs]
entities: [zeek, zeek project]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Zeek free?"
    a: "Yes. Zeek is free and open source under the BSD license. You can run it and use it in commercial products if you keep the source attributions."
  - q: "What does Zeek do?"
    a: "Zeek watches network traffic passively and writes structured logs about connections and application activity for investigation and threat hunting."
  - q: "Is Zeek an AI tool?"
    a: "No. Official docs describe Zeek as a passive network traffic analyzer with a scripting language. It has no prompt box and no built in AI model."
  - q: "Is Zeek an intrusion detection system?"
    a: "It supports detection, but the project says it is not a classic signature based intrusion detection system. It is a network security monitor."
  - q: "Does Zeek block attacks?"
    a: "No. Zeek is passive. It observes traffic and records what it sees. It does not block connections by itself."
  - q: "What logs does Zeek produce?"
    a: "Connection logs and protocol logs for HTTP, DNS, SSL and TLS, SSH, SMTP and more. The official site says more than 70 log files are provided by default."
  - q: "What systems does Zeek run on?"
    a: "Linux, FreeBSD and macOS. The project also provides Docker images and binary packages, plus docs for building from source."
  - q: "What was Zeek called before?"
    a: "Bro. The project renamed Bro to Zeek in 2018, and version 3.0 in 2019 was the first Zeek release."
  - q: "Who maintains Zeek?"
    a: "A group of researchers and engineers. Since 2017, Corelight has served as custodian, with funding and code support."
  - q: "How is Zeek different from Suricata?"
    a: "Suricata is built for signature detection and can block. Zeek is built for rich logs and custom analysis. Many teams run both."
vendor: Zeek Project
officialUrl: https://zeek.org/
pricing:
  free: true
  currency: USD
platforms: [linux, freebsd, macos]
factsCheckedOn: 2026-12-12
alternatives: [suricata, wazuh, nmap]
kind: tool
---

## Summary

Zeek is a free open source network security monitor. It watches traffic quietly and turns what it sees into detailed structured logs. Analysts search those logs to learn who talked to whom, what was requested, and what looks suspicious.

Zeek is not an AI chatbot. It has no prompt box and no built in AI model in the official description. It is a programmable traffic analyzer. Its value is the quality of its data, which can feed a SIEM or later analysis by other tools.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Passive network traffic analysis and security monitoring |
| Vendor | Zeek Project, Corelight custodian since 2017 |
| Free plan | Yes, free and open source under the BSD license |
| Paid plans from | No paid project plan listed, so no price is shown |
| Main output | Structured transaction logs and notices |
| Platforms | Linux, FreeBSD, macOS and Docker |
| Official site | https://zeek.org/ |
| Facts checked on | 12 December 2026 |

## What is Zeek?

Zeek is a passive, open source network traffic analyzer. Many operators use it as a network security monitor to support investigations of suspicious or malicious activity. That is the wording in the official documentation, and it is the clearest short definition.

Passive is the key word. Zeek receives a copy of traffic from a tap, a monitoring port, a virtual sensor, or a cloud source. It observes without interfering with operations. Unlike a firewall, it is not an active defense mechanism. It does not decide whether a connection may pass. It records and interprets what passed.

The first benefit is the logs. Zeek records connections seen on the wire and application layer activity. Examples in the docs include HTTP sessions with requested addresses and responses, DNS requests with replies, SSL certificates, and key SMTP content. By default, logs are tab separated or JSON files. A database or SIEM can consume and present them for querying.

Zeek also ships built in analysis functions. Official examples include extracting files from HTTP sessions, reporting vulnerable software versions seen on the network, identifying popular web applications, detecting SSH brute forcing, and validating SSL certificate chains. Value depends on what the sensor can see. Encrypted traffic still gives connection and certificate metadata, but Zeek cannot read content it cannot decrypt.

Zeek is a platform teams can extend. It provides a domain specific scripting language. The docs say all default analyses, including logging, are done through scripts. A package manager installs extensions, and the official site counts more than 300 community packages.

Vern Paxson implemented the first version in 1995 at Lawrence Berkeley National Laboratory. It was called Bro until the rename to Zeek in 2018. The FAQ notes more than 20 years of academic and operational research.

For an AI tools directory, place Zeek correctly. It is security infrastructure, not a generative AI product. Official pages describe passive monitoring, protocol analysis, logging, scripting and packages. A team may send Zeek logs to systems that use machine learning. That step is separate. Zeek produces network evidence. People and other tools reason over it.

## Features

1. **Passive monitoring.** Zeek observes traffic from a sensor without interfering with operations, so visibility does not risk blocking production traffic.
2. **Rich structured logs.** Connection and protocol logs in tab separated or JSON form. The site says more than 70 log files by default and more than 3,000 network events tracked.
3. **Deep protocol analysis.** Inspection of HTTP, DNS, SSL and TLS, SSH and more, giving request, reply, certificate and session context.
4. **Scriptable analysis.** The Zeek language lets teams write custom analysis. Even default logging is script based, so output can adapt to local needs.
5. **Packages.** A package manager installs community extensions for parsers, detections and integrations. The site counts more than 300 packages.
6. **Scale and clustering.** Zeek targets high volume monitoring. ZeekControl supports standalone and cluster setups across several systems.

## Use cases

1. **Incident investigation.** Search logs to see which hosts contacted a suspicious address, when, and over which protocol.
2. **Threat hunting.** Look for rare DNS names, unusual outbound links, or repeated short sessions that may suggest command and control.
3. **SIEM enrichment.** Send Zeek logs to a SIEM to add network context that endpoint tools may miss.
4. **Asset discovery.** Logs show hosts and services on the network, helping find unknown systems and exposed services.
5. **Certificate review.** TLS logs help find expired or unexpected certificates and map clients to services.
6. **File review.** File records and extraction help analysts examine transferred files with other tools.
7. **Policy checks.** Scripts can flag disallowed protocols or clear text services that break local policy.
8. **Troubleshooting.** Docs also cite performance measurement and troubleshooting beyond security.

## Best for

1. **Security operations teams.** Durable network evidence for triage, investigation and hunting when endpoint data is incomplete.
2. **Larger networks.** Universities, labs, corporations and agencies are named deployment settings. Clustering suits busy links.
3. **Detection engineers.** Scripting and packages suit people building custom network detections.
4. **Learners and labs.** Free software on commodity hardware, testable with packet captures, suits training ranges.

## How to use Zeek

1. **Choose where Zeek sees traffic.** Pick a tap, monitoring port, virtual or cloud source, or a capture file for learning. Zeek only logs traffic that reaches it.
2. **Install from an official route.** Use Docker images, binary packages, or build from source. The FAQ recommends the long term support release for most people.
3. **Configure sensor and local networks.** Set the interface and local address ranges. Review default scripts before adding custom logic.
4. **Start and check logs.** Confirm connection and protocol logs are written. Watch capture loss and fix interface or checksum problems early.
5. **Search and improve.** Send logs to a SIEM or search directly. Add scripts for frequent questions. Review community packages before production use.

## How to get the best results

1. **Place sensors with intent.** Cover internet edges and key internal segments. A sensor in the wrong place logs the wrong traffic well.
2. **Protect log quality.** Watch packet loss, clock sync and storage. Drift and drops destroy investigation value.
3. **Learn main logs first.** Connection, DNS, HTTP, TLS, files and notice logs answer most early questions.
4. **Write small scripts.** Start with one clear question, test in a lab, and avoid noisy output analysts learn to ignore.
5. **Pair with other controls.** Use Zeek for evidence, firewalls and endpoint tools for blocking and host detail.

## Prompts to try

Zeek has no prompt box, so these are planning prompts for a general AI assistant or team planning. Replace bracketed parts with your details.

1. **Plan placement.** "We have [segments and internet links]. Suggest sensor points, what each would miss, and questions to answer before buying hardware."
2. **Design searches.** "We collect Zeek connection, DNS, HTTP and TLS logs. List ten phishing investigation searches and what each proves."
3. **Draft a detection.** "Turn this behaviour into a testable detection: [behaviour]. Include log fields, false positive risks and a lab test plan."
4. **Review gaps.** "Our sensor sees [traffic]. List blind spots from encryption and cloud services, with compensating data sources."

## Pros and cons

**Pros:** Free and open source under a permissive BSD license, including commercial use. Rich logs that serve as investigation evidence. Passive design adds visibility without blocking. Scriptable, extensible, and able to scale in clusters on commodity hardware. Long history in universities, labs and large networks.

**Cons:** Needs skill to deploy and tune. Placement, capture quality and storage need planning. It does not block attacks and is not a classic signature system. Encryption limits content visibility. The project offers no individual commercial support, though it may point to commercial options.

## Pricing

Zeek is free. The official site calls it free, open source and ready for production. The FAQ says the system comes with the BSD license, allowing broad use including in commercial products if attributions stay in the source. Modifications need not be published.

No paid Zeek Project tier with a public starting price was found, so no paid price is shown. Real costs are deployment costs: sensors or cloud resources, log storage, staff time, training, and any separate SIEM or support contract. Those depend on volume and retention.

## Responsible use

Only monitor networks you own or are authorised to monitor. Logs can reveal sensitive facts about people and work patterns. Collect for a clear security purpose, limit access, protect logs, and set retention that matches law and policy.

Give notice where required. Review packages and scripts before production, since extra extraction can create privacy risk. Patch sensors, as they are high value targets. Treat logs carefully: a log line shows activity, not intent or identity with certainty.

## Zeek vs alternatives

**Suricata** is the common pairing. Zeek docs say users seeking signature detection would be better served by systems such as Suricata. Choose Suricata for signature matching and blocking modes. Choose Zeek for rich logs and custom analysis. Many teams run both.

**Wazuh** focuses on host and endpoint monitoring and alerting. Zeek focuses on network traffic. Wazuh answers what happened on a host. Zeek answers what crossed the network. They complement each other.

**Nmap** actively probes systems for discovery and open ports. Zeek passively records real traffic over time. Use Nmap for authorised discovery. Use Zeek for ongoing evidence.

### Compare at a glance

| Feature | Zeek | Suricata | Wazuh | Nmap |
| --- | --- | --- | --- | --- |
| Main job | Network monitoring and logs | Signature detection | Host security monitoring | Discovery and scanning |
| Style | Passive | Passive or inline | Agent and logs | Active probing |
| Blocks traffic | No | Can in prevention mode | No | No |
| Custom work | Scripting and packages | Rules | Rules and integrations | Options and scripts |
| Free option | Yes | Yes | Yes | Yes |
| Best fit | Evidence and hunting | Known signatures | Endpoint alerts | Asset discovery |

Check each official site before a production decision.

## Watch: Zeek in action

No video is listed, because no video length and availability were verified for this page. Start at the official site: https://zeek.org/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering cost, purpose, AI status, blocking, logs, platforms, history and Suricata.

## Source

Facts checked 12 December 2026 against the official Zeek site, FAQ and documentation: https://zeek.org/
