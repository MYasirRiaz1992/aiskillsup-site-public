---
id: AIT-1348
title: Cilium
slug: cilium
description: "Cilium is free open source eBPF networking, security and observability for Kubernetes, with identity based policy and Hubble visibility."
category: ai-industry-tools
subcategory: Cloud Native Networking and Security
topics: [kubernetes networking, ebpf, network policy, observability, open source]
entities: [cilium, hubble, tetragon, ebpf, kubernetes, cncf]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Cilium free?"
    a: "Yes. Cilium is open source software, so the core project is free to download and run. You still pay for your own servers, cloud cluster and staff time."
  - q: "Is Cilium an AI tool?"
    a: "No, not in the generative AI sense. Cilium is eBPF based networking, security and observability software for Kubernetes and other workloads. It has no prompt box and it does not chat or write text."
  - q: "What is eBPF in plain words?"
    a: "eBPF is a Linux kernel technology. It lets small sandboxed programs run inside the kernel, so Cilium can see and control traffic close to where it moves."
  - q: "What does Cilium do in a Kubernetes cluster?"
    a: "It provides the networking layer between pods and services, enforces network policy based on workload identity, can replace kube-proxy for load balancing, and adds visibility through Hubble."
  - q: "What is Hubble?"
    a: "Hubble is the observability part of Cilium. It shows network flows, a service map and protocol detail, including connections that policy blocked."
  - q: "What is Tetragon?"
    a: "Tetragon is a related Cilium subproject for security observability and runtime enforcement. Cilium itself focuses on networking and network policy."
  - q: "Can Cilium replace kube-proxy?"
    a: "Yes. The official site lists kube-proxy replacement as a core use case. Cilium uses its eBPF dataplane for service load balancing instead of the older iptables based path."
  - q: "Does Cilium work across more than one cluster?"
    a: "Yes. Cluster Mesh connects multiple Kubernetes clusters, with a shared identity model for policy."
  - q: "Do I need coding skills to use Cilium?"
    a: "You need Kubernetes and Linux networking skills. It is platform software, not a point and click app."
  - q: "How much does Cilium cost?"
    a: "The open source project is free. Any support or enterprise offering is separate from the open source download. Check the official site for current options and prices."
vendor: Cilium project
officialUrl: https://cilium.io
pricing:
  free: true
  currency: USD
platforms: [kubernetes, linux]
factsCheckedOn: 2026-12-12
alternatives: [tetragon, kubernetes, falco]
kind: tool
---

## Summary

Cilium is free open source software for cloud native networking, security and observability. It is built on eBPF, a Linux kernel technology, and it is best known as the networking layer inside many Kubernetes clusters.

Cilium is not generative AI. It has no prompt box and does not chat or write text. It connects workloads, enforces who may talk to whom, balances service traffic and shows what the network is doing.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | eBPF based networking, security and observability for workloads |
| Project home | Open source project, CNCF graduation level |
| Free offer | Free open source software you run yourself |
| Paid option | Any support or enterprise offering is separate. Check official site |
| Prompt box | None. Cilium is not a chatbot |
| Built on | eBPF in the Linux kernel |
| Observability | Hubble, for flows, service map and protocol detail |
| Related project | Tetragon, for security observability and runtime enforcement |
| Platforms | Kubernetes clusters on Linux |
| Official site | https://cilium.io |
| Facts checked on | 12 December 2026 |

## What is Cilium?

The official site describes Cilium as an open source, cloud native solution for providing, securing and observing network connectivity between workloads, such as pods in Kubernetes. Cilium sits under those workloads and handles the traffic between them.

The foundation is eBPF. In plain words, eBPF lets small sandboxed programs run inside the Linux kernel. That gives Cilium a close view of traffic and a fast place to act on it. Policies can change without changes to application code. Developers keep shipping services while the platform team controls the network rules in one place.

Cilium began as a container networking project and grew wider. The official site now lists use cases such as high performance networking as a CNI, kube-proxy replacement, Cluster Mesh, service mesh, Gateway API, egress gateway, BGP, IPv6, host firewall and ingress. Most teams start with pod networking and network policy, then add pieces as the cluster grows.

Two related names come up often. Hubble is the observability layer, with flow logs, a service map and protocol detail. Tetragon is a sibling subproject for security observability and runtime enforcement. Each has its own job.

Cilium is a CNCF graduation level project, the top maturity level in the foundation that also hosts Kubernetes. That does not remove the need to test it in your own cluster, but it does mean wide use, active maintenance and strong documentation.

## Features

1. **eBPF dataplane.** Traffic handling runs in the Linux kernel through eBPF, close to the packets themselves, instead of relying only on older iptables rules.
2. **Kubernetes networking as a CNI.** Cilium provides pod to pod and pod to service connectivity, with a flat Layer 3 network that can span clusters.
3. **Identity based network policy.** Policy follows workload identity from Kubernetes labels, not just IP addresses, and can cover Layer 3 to Layer 7 rules, including DNS names.
4. **Kube-proxy replacement and load balancing.** Cilium can take over service load balancing from kube-proxy using its eBPF dataplane.
5. **Hubble observability.** Flow logs, a service map and protocol level visibility show which services connect, what was allowed and what policy dropped.
6. **Cluster Mesh, service mesh and gateways.** Listed use cases include multi cluster connectivity, sidecar free service mesh features, Gateway API, ingress and egress gateway.

## Use cases

1. **Giving a new cluster its network.** A platform team installs Cilium as the CNI so pods can reach each other and reach services in a predictable way.
2. **Locking down service traffic.** A team writes network policy so only the web tier can reach the database tier, and everything else is denied by default.
3. **Replacing kube-proxy.** A growing cluster hits pain with iptables based service handling, so the team moves load balancing into the eBPF dataplane.
4. **Seeing why two services cannot talk.** An engineer checks Hubble flow logs and finds that policy dropped the connection.
5. **Mapping service dependencies.** Before a migration, a team uses the Hubble service map to see which services call each other.
6. **Connecting clusters in two regions.** Cluster Mesh links clusters so services can reach each other across regions with one identity model for policy.
7. **Controlling traffic leaving the cluster.** An egress gateway gives the team a known path and policy point for traffic to outside services and APIs.
8. **Managing traffic entering the cluster.** Gateway API and ingress features handle outside requests coming in, with policy and visibility in the same platform.

## Best for

1. **Kubernetes platform teams.** Teams that own cluster networking and want networking, policy and visibility in one open source project.
2. **Security minded platform owners.** Identity based policy and Hubble flow evidence help prove which workloads may talk and which ones tried.
3. **Teams running many clusters.** Cluster Mesh and a shared identity model suit estates that span regions, clouds or data centers.
4. **Learners who want real cloud native skills.** Cilium teaches eBPF, CNI networking and network policy through hands on labs and documentation.

## How to use Cilium

1. **Start with the official documentation and labs.** Work through an interactive lab before you touch a real cluster.
2. **Plan your cluster networking.** Decide whether Cilium will be your CNI, whether it will replace kube-proxy, and which Kubernetes version and Linux kernel you run.
3. **Install Cilium in a test cluster.** Follow the current official install guide for your platform. Keep the test cluster small and disposable.
4. **Turn on Hubble and check flows.** Deploy a few sample services, watch the service map and flow logs, and confirm you can see allowed and dropped traffic.
5. **Write policy in small steps.** Start with a default deny policy for one namespace, allow only known traffic, test again in Hubble, then repeat for the next service.

## How to get the best results

1. **Learn your normal traffic first.** Watch Hubble flows for a while before you tighten policy. Rules written from guesses break real services.
2. **Use labels with care.** Identity based policy is only as clear as your Kubernetes labels. Keep label names consistent across teams.
3. **Change one thing at a time.** Add one policy or one feature, test it, and record the result. Big bang changes are hard to debug.
4. **Keep versions current.** Networking software sits in the kernel path. Follow the official upgrade guide and test upgrades in staging first.
5. **Read the flow evidence.** When something breaks, check Hubble before you blame the application. Dropped flows often point straight at a policy gap.

## Prompts to try

Cilium has no prompt box. The four prompts below are planning prompts for a separate chatbot. Use them to plan, then do the real work in Cilium and its official documentation. Replace the bracketed parts with your details.

1. **Plan a first lab.** "I run Kubernetes on [platform] and I am new to Cilium. Help me plan a small lab to test Cilium as the CNI, Hubble flows and one default deny network policy."
2. **Explain a dropped flow.** "Explain this Hubble flow record in plain words and list safe checks I can run next: [paste flow text with private addresses removed]."
3. **Draft a policy checklist.** "Make a checklist for moving a [team type] namespace to default deny network policy with Cilium, covering labels, DNS rules, testing and rollback."
4. **Compare your options.** "Compare Cilium, Tetragon and Falco for a [cluster size] Kubernetes estate. List what each one does, where they overlap, and questions to check on the official sites."

## Pros and cons

**Pros:** Cilium is free and open source, with no licence cost for the core project. It brings networking, identity based policy, load balancing and Hubble observability into one platform. It is a CNCF graduation level project with documentation, tutorials and interactive labs. Its eBPF dataplane can replace kube-proxy and enforce policy up to Layer 7.

**Cons:** Cilium is serious platform software. You need Kubernetes, Linux and networking skills to install, upgrade and debug it. A wrong policy can cut off real services, so testing and rollback plans are not optional. Support and any enterprise offering sit outside the free download, so budget for staff time or paid help.

## Pricing

Cilium itself is free open source software. You can download it, run it in your own clusters and use it without paying a licence fee for the core project.

Free does not mean costless. You still pay for cluster nodes, storage, network traffic and staff time. Those costs depend on your own infrastructure.

The official pages checked do not state a starting price for support or enterprise offerings, which are separate from the open source project. No starting price is stated here, because none was verified. Check the official site before you budget.

## Responsible use

Test policies in a lab or staging cluster first and keep a clear rollback path. A default deny rule in the wrong namespace can stop payments or logins within seconds.

Flow logs can reveal internal service names and traffic patterns. Limit who can read Hubble data, and remove private addresses and secrets before pasting logs into tickets or a chatbot.

Only control traffic on clusters you own or have permission to manage. Warn application teams before policy changes.

## Cilium vs alternatives

**Tetragon** is not a rival in the usual sense. It is a related Cilium subproject for security observability and runtime enforcement, such as watching process execution. Many teams run it beside Cilium. Choose Cilium for networking and policy, and Tetragon when you also need runtime security evidence. Check the official site for current details.

**Kubernetes** is the platform Cilium runs inside, not a replacement. Kubernetes schedules pods and services but leaves networking to a CNI plugin such as Cilium. The real choice is which networking layer to run inside Kubernetes. Check the official site for current details.

**Falco** focuses on runtime threat detection and alerts on suspicious system activity. That is a different layer from Cilium, which moves and controls network traffic. Teams may add Falco for runtime alerts, or compare it with Tetragon for that job. Check the official site for current details and pricing.

### Compare at a glance

| Feature | Cilium | Tetragon | Kubernetes | Falco |
| --- | --- | --- | --- | --- |
| Main job | Networking, network policy and observability | Security observability and runtime enforcement | Container orchestration platform | Runtime threat detection |
| Relationship | The networking project itself | Related Cilium subproject | The platform Cilium runs in | Separate security tool |
| Built on | eBPF | eBPF | Control plane and node agents | System call and kernel events |
| Free offer | Free open source project | Check official site | Check official site | Check official site |
| Paid option | Check official site | Check official site | Check official site | Check official site |
| Prompt box | None | None | None | None |
| Best for | Cluster networking and policy | Runtime security evidence | Running workloads at scale | Alerting on suspicious activity |

Prices for alternatives are not stated here. Check each official site before you pay, because offers change.

## Watch

No video is listed here, because no video length was verified for this page. Start with the official site, its documentation and its interactive labs instead. Official site: https://cilium.io

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions covering cost, eBPF, Hubble, Tetragon and skills.

## Source

Facts checked 12 December 2026 on the official Cilium site, including the homepage use case list and project description. Official URL: https://cilium.io
