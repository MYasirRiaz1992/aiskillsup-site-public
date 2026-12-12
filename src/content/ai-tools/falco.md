---
id: AIT-0996
title: Falco
slug: falco
description: "Falco is a free open source runtime security tool that watches Linux hosts, containers and Kubernetes and alerts on suspicious behaviour in real time."
category: ai-security-tools
subcategory: Runtime Security
topics: [runtime security, kubernetes, containers, threat detection, linux]
entities: [falco, cncf, sysdig, kubernetes]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Falco free?
    a: "Yes. Falco is open source and free to use. The official site describes it as zero cost to start, and the code is published under the Apache 2.0 licence."
  - q: Is Falco an AI tool?
    a: "No. Falco does not use a chatbot or a machine learning model to decide what is suspicious. It matches events against rules that people write and tune."
  - q: What does Falco watch?
    a: "Falco watches Linux kernel events, mainly system calls, on hosts and in containers and Kubernetes. Plugins can add other sources such as cloud and identity events."
  - q: Does Falco block attacks?
    a: "No. Falco detects suspicious behaviour and sends an alert. Blocking, killing a process or isolating a workload is left to other tools and to your own response process."
  - q: Where does Falco run?
    a: "Falco runs on Linux hosts and on Kubernetes nodes with Linux, on x64 and ARM processors. In Kubernetes it is usually deployed to every node with the official Helm chart."
  - q: Who makes Falco?
    a: "Falco was originally created by Sysdig. It is now a graduated project of the Cloud Native Computing Foundation, known as the CNCF."
  - q: What kinds of behaviour can Falco detect?
    a: "Examples include a shell started inside a container, writes to sensitive system folders, privilege escalation, unexpected network connections and changes to login or password tools."
  - q: Can I write my own Falco rules?
    a: "Yes. Rules are written in YAML files. Falco ships with a default set of rules, and you can customise them or add your own for your environment."
  - q: Where do Falco alerts go?
    a: "Alerts can go to standard output, a file, syslog, a spawned program or an HTTP endpoint. Companion tooling can forward them to security and logging systems."
  - q: How is Falco different from a vulnerability scanner?
    a: "A scanner looks for known weaknesses before or outside runtime. Falco watches what running software actually does and alerts when behaviour breaks a rule."
vendor: The Falco Project (CNCF)
officialUrl: https://falco.org
pricing:
  free: true
  currency: USD
platforms: [linux, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [wazuh, trivy, nuclei]
kind: tool
---

## Summary

Falco is a free open source runtime security tool for Linux hosts, containers, Kubernetes and cloud environments. It watches events as software runs, checks them against security rules and alerts when behaviour looks abnormal. It was originally created by Sysdig and is now a graduated CNCF project. Falco is not an AI tool. Its decisions come from clear rules that people write and tune.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Runtime threat detection for hosts, containers, Kubernetes and cloud services |
| Vendor | The Falco Project, a graduated CNCF project, originally created by Sysdig |
| Free plan | Yes, fully open source under the Apache 2.0 licence, zero cost to start |
| Paid plans | No paid Falco plan is published by the project |
| AI features | None claimed; detection is rule based, not model based |
| Platforms | Linux hosts and Kubernetes nodes, x64 and ARM processors |
| Official site | https://falco.org |
| Facts checked on | 12 December 2026 |

## What is Falco?

Falco is a monitoring and detection agent. It observes Linux kernel events, mainly system calls. A system call is a request a program makes to the operating system, such as opening a file, starting a process or making a network connection. Falco adds context from the container runtime and Kubernetes where available, checks each event against rules and raises an alert when a rule is broken.

This answers a runtime question. What is this workload doing right now, and should it be doing that? A container that starts a shell, reads sensitive files or connects to an unexpected address can be flagged while it runs.

The default driver is the modern eBPF probe, and a kernel module is also supported. Plugins can add events from sources such as AWS CloudTrail, GitHub and Okta. The plain limit is that Falco detects and alerts. It does not block an attack or stop a container by itself.

## Features

1. **Runtime threat detection.** Watches hosts and containers while they run and alerts on abnormal behaviour in real time.
2. **Kernel monitoring with eBPF.** The default modern eBPF probe collects Linux system calls. A kernel module driver is also available.
3. **Default rules you can customise.** Shipped YAML rules cover privilege escalation, shell and SSH binaries, writes to system folders and unexpected network connections.
4. **Container and Kubernetes context.** Alerts carry metadata from container runtimes and Kubernetes, so they point to the workload involved.
5. **Plugins for more sources.** Plugins add cloud and identity events, including sources named by the project such as AWS CloudTrail, GitHub and Okta.
6. **Flexible alert outputs.** Alerts can go to standard output, a file, syslog, a spawned program or an HTTP endpoint, and onward to many third party systems.

## Use cases

1. **Shell in a container.** Alert when someone starts an interactive shell in a production container.
2. **Privilege escalation.** Watch for privileged containers and namespace changes that could break intended limits.
3. **Sensitive files.** Alert on writes to folders such as /etc or /usr/bin, or changes to login and password tools.
4. **Unexpected network activity.** Flag containers that open connections their normal work does not explain.
5. **Kubernetes node monitoring.** Deploy Falco to every node with the official Helm chart.
6. **Compliance monitoring.** Use rule based runtime monitoring as one layer of evidence that systems are watched.
7. **Cloud event detection.** Use plugins to bring cloud or identity events into the same rules approach.
8. **Security operations.** Forward JSON alerts off the host to a central system for search and response.

## Best for

1. **Kubernetes platform teams.** Built for cloud native work, with Kubernetes integration and an official Helm chart.
2. **Security teams.** Covers the period after deployment, when scanners and admission checks have done their part.
3. **Linux administrators.** Host monitoring of system calls, files, processes and network activity.
4. **Open source first organisations.** Free, auditable and extendable, backed by a graduated CNCF project.

## How to use Falco

1. **Read the official setup guide.** Choose the Linux host or Kubernetes path at falco.org. Nodes need Linux on x64 or ARM.
2. **Install Falco.** On Kubernetes, the operator is now recommended and the official Helm chart remains fully supported. Falco runs on all nodes.
3. **Start with default rules.** See what normal activity triggers before writing custom rules.
4. **Send alerts somewhere useful.** Configure a file, syslog or HTTP output and forward alerts off the host.
5. **Tune and extend.** Adjust noisy rules, add YAML rules and use falcoctl to install and update rules and plugins.

## How to get the best results

1. **Tune rules to your workloads.** Review alerts against real traffic so the team trusts the output.
2. **Forward alerts off the host.** An alert left on a compromised machine is easy to lose.
3. **Pair Falco with prevention.** Use image scanning, admission policy and least privilege settings alongside detection.
4. **Test with safe triggers.** In a test environment, run a shell in a container and confirm the alert arrives.
5. **Keep rules updated.** Update rules and plugins with project tooling and review changes before production.

## Prompts to try

Falco has no chat box, so these prompts are for an AI assistant helping you plan or tune a setup. Check every answer against the official documentation.

1. **Plan a rollout.** "I run Kubernetes on [cloud provider] with [number] nodes. Give me a plan to deploy Falco with the official Helm chart and forward alerts to [logging system]."
2. **Explain an alert.** "Explain this Falco alert in plain English and list what I should check first: [paste alert]."
3. **Draft a custom rule.** "Draft a Falco YAML rule that alerts when a container process writes to [folder path], and explain each field."
4. **Reduce noise.** "These Falco rules fire often in my cluster: [list rules]. Suggest tuning options and the risk of each change.

## Pros and cons

**Pros:** free and open source, watches real runtime behaviour that image scans cannot see, graduated CNCF project, Kubernetes integration, plugins for cloud and identity events, and plain YAML rules a team can audit.

**Cons:** no AI or model based judgement, so quality depends on rules and tuning. It alerts rather than blocks. It needs Linux and kernel level access. Default rules can be noisy until tuned, and running it well takes platform and security skill.

## Pricing

Falco is free and open source under the Apache 2.0 licence. The official site calls it zero cost to start. The project publishes no paid Falco plan, hosted tier or price list, so no paid starting price is quoted here and the pricing from field is left out rather than guessed. Real costs are cluster capacity, alert storage and staff time for tuning and response. Commercial support exists in the wider market but is separate from the open source project. Facts checked on 12 December 2026.

## Responsible use

Only deploy Falco on systems you own or are authorised to monitor. Kernel level monitoring can reveal detailed process, file and network activity, so treat alerts as sensitive data, limit access and forward them over protected channels. Test rule changes before production. An alert means behaviour matched a rule. A person still needs to investigate before acting.

## Falco vs alternatives

**Wazuh** is a broader security monitoring platform with host agents, log analysis and compliance features. Choose it for wider security operations. Choose Falco for runtime behaviour in containers and Kubernetes.

**Trivy** scans images, filesystems and infrastructure files for known vulnerabilities and misconfigurations, mainly before runtime. Falco watches running workloads, so the two cover different stages.

**Nuclei** is a template based vulnerability scanner that probes targets for known issues. Falco sits on the host or node and watches system activity from the inside.

### Compare at a glance

| Feature | Falco | Wazuh | Trivy | Nuclei |
| --- | --- | --- | --- | --- |
| Main job | Runtime threat detection | Security monitoring platform | Vulnerability and configuration scanning | Template based vulnerability scanning |
| Watches running containers | Yes | Partly, through host monitoring | No, it scans images and files | No, it probes targets |
| Detection style | Rules on kernel and plugin events | Agents, logs and rules | Known vulnerability data and checks | Community and custom templates |
| Free and open source | Yes | Yes | Yes | Yes |
| Blocks attacks by itself | No, it alerts | Limited response options | No | No |
| Best for | Kubernetes and container runtime alerts | Broad host and log monitoring | Scanning images before deployment | Finding known issues across targets |

## Watch

No video is embedded on this page because no video length was verified. For current guides, examples and release news from the project itself, use the official site at [falco.org](https://falco.org) and its documentation.

## Frequently asked questions

### Is Falco free?

Yes. Falco is open source and free to use. The official site describes it as zero cost to start, and the code is published under the Apache 2.0 licence.

### Is Falco an AI tool?

No. Falco does not use a chatbot or a machine learning model to decide what is suspicious. It matches events against rules that people write and tune.

### What does Falco watch?

Falco watches Linux kernel events, mainly system calls, on hosts and in containers and Kubernetes. Plugins can add other sources such as cloud and identity events.

### Does Falco block attacks?

No. Falco detects suspicious behaviour and sends an alert. Blocking, killing a process or isolating a workload is left to other tools and to your own response process.

### Where does Falco run?

Falco runs on Linux hosts and on Kubernetes nodes with Linux, on x64 and ARM processors. In Kubernetes it is usually deployed to every node with the official Helm chart.

### Who makes Falco?

Falco was originally created by Sysdig. It is now a graduated project of the Cloud Native Computing Foundation, known as the CNCF.

### What kinds of behaviour can Falco detect?

Examples include a shell started inside a container, writes to sensitive system folders, privilege escalation, unexpected network connections and changes to login or password tools.

### Can I write my own Falco rules?

Yes. Rules are written in YAML files. Falco ships with a default set of rules, and you can customise them or add your own for your environment.

### Where do Falco alerts go?

Alerts can go to standard output, a file, syslog, a spawned program or an HTTP endpoint. Companion tooling can forward them to security and logging systems.

### How is Falco different from a vulnerability scanner?

A scanner looks for known weaknesses before or outside runtime. Falco watches what running software actually does and alerts when behaviour breaks a rule.

## Source

Facts checked on 12 December 2026 against the official Falco site and documentation. Official site: [https://falco.org](https://falco.org)
