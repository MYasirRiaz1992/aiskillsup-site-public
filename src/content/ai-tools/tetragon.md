---
id: AIT-1145
title: Tetragon
slug: tetragon
description: Tetragon is a free open source runtime security tool for Kubernetes and Linux. It uses eBPF to watch processes and enforce policy in real time.
category: ai-security-tools
subcategory: Runtime Security
topics: [runtime-security, kubernetes, ebpf, observability]
entities: [tetragon, cilium, cncf]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Tetragon free?
    a: Yes. Tetragon is free open source software under the Apache License 2.0. You pay for your own servers, storage and staff time to run it.
  - q: Is Tetragon an AI chatbot?
    a: No. Tetragon is not a chatbot and it does not write text. Its core is policy and eBPF based security observation and enforcement.
  - q: What does Tetragon watch?
    a: It watches processes, system calls, file activity and network activity in the Linux kernel. It can link that activity to Kubernetes namespace and pod details.
  - q: Does Tetragon run on Windows or macOS?
    a: No. In practice Tetragon is for Linux systems and Kubernetes clusters that run on Linux. It needs a kernel with suitable eBPF support.
  - q: Can Tetragon block bad activity?
    a: Yes. Tetragon can enforce policy in the kernel and block activity that breaks your rules. Test every policy well before you turn on blocking.
  - q: How do I install Tetragon on Kubernetes?
    a: The official site shows installation with the Helm chart named cilium/tetragon in the kube-system namespace. Follow the current official guide for your cluster.
  - q: What output does Tetragon produce?
    a: Tetragon shares events through JSON logs and a gRPC endpoint. You can send those events to your own logging and alert tools.
  - q: Who makes Tetragon?
    a: Tetragon is a sub project under Cilium and a CNCF project. The vendor listed here is the Cilium Project.
  - q: Does Tetragon need special permissions?
    a: Yes. It needs a privileged deployment so it can observe activity in the kernel. Limit who can change its policies and review access with care.
  - q: Is there a paid Tetragon plan?
    a: No paid Tetragon tier was published on the official site when checked on 12 December 2026. Support offers from other vendors are separate products.
vendor: Cilium Project
officialUrl: https://tetragon.io/
pricing:
  free: true
  currency: USD
platforms: [linux, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [falco, tracee, kubescape]
kind: tool
---

## Summary

Tetragon is a free open source tool for security observation and runtime enforcement on Kubernetes and Linux. It applies policy and filtering directly with eBPF in the kernel. That design cuts observation overhead and lets teams track any process and enforce rules in real time. Tetragon is not an AI chatbot. Its core is policy and eBPF based, not generative AI. It watches what programs do while they run, links that activity to Kubernetes context, and can block activity that breaks your rules.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Security observability and runtime enforcement for Kubernetes and Linux |
| Vendor | Cilium Project |
| Project status | Sub project under Cilium and a CNCF project |
| Free plan | Yes, free open source software |
| Licence | Apache License 2.0 |
| Paid plans | No paid Tetragon tier published on the official site |
| Platforms | Linux and Kubernetes |
| Core method | Policy and filtering with eBPF in the kernel |
| Output | JSON logs and a gRPC endpoint |
| Official site | https://tetragon.io/ |
| Facts checked on | 12 December 2026 |

## What is Tetragon?

Tetragon is a flexible security tool that knows about Kubernetes. It runs close to the Linux kernel, where every program must ask the system to open files, start processes and use the network. Tetragon watches those requests with eBPF. It can record what happened, raise an event, or enforce a policy at once.

The official site describes Tetragon as a sub project under Cilium and a CNCF project. Runtime means the time when your applications are live and doing real work. Tetragon focuses on that live moment. It does not only scan an image before release. It watches behaviour after release, when an attacker or a fault may change what a program does.

Tetragon monitors processes, system calls, file activity and network activity in the kernel. It can correlate security events with network data. It also recognises namespace and pod metadata, so an event can show which workload was involved instead of only a process number on a node. That context matters during an incident. A file read by a known backup job may be normal. The same file read by a public web pod may need urgent review.

Events leave Tetragon through JSON logs and a gRPC endpoint. Your team can collect them in the logging and alert tools you already use. Predefined policy libraries give you a starting point, but you still need to test each policy in your own cluster.

Tetragon is not a chatbot and it does not generate answers. Its strength is clear policy, fast kernel level checks and rich context. Treat it as security software for Linux platforms, with rules your team owns and can audit.

## Features

1. **Kernel level observation.** Tetragon watches processes, system calls, file activity and network activity in the Linux kernel.
2. **Kubernetes context.** It recognises namespace and pod metadata, so events point to the workload that caused them.
3. **Real time enforcement.** Policy and filtering run directly with eBPF, so Tetragon can block malicious activity in the kernel.
4. **Lower observation overhead.** Filtering close to the source reduces event volume and cuts observation overhead.
5. **Policy libraries.** Predefined policy libraries give teams a starting point for common controls.
6. **Open event output.** Events flow through JSON logs and a gRPC endpoint into your own storage and alert systems.

## Use cases

1. **Control binary execution.** Stop programs from running out of a temporary folder such as /tmp.
2. **Detect privilege changes.** Watch for Linux namespace changes and privilege changes that may show an escape attempt.
3. **Spot data exfiltration.** Look for Kubernetes data exfiltration patterns, such as odd network activity from a quiet pod.
4. **Protect important files.** Use file integrity monitoring to notice reads or changes to sensitive files.
5. **Investigate a suspect pod.** Follow the processes a pod starts, the files it touches and the network calls it makes.
6. **Audit process activity.** Record which binaries run in production and which workload started them.
7. **Enforce workload rules.** Block actions a workload should never take, after careful testing.
8. **Feed a security platform.** Send JSON events to central logging beside cloud, identity and network records.

## Best for

1. **Kubernetes platform teams.** Teams that run production clusters and need live visibility with pod context.
2. **Security engineers.** Engineers who want policy based detection and enforcement close to the kernel.
3. **Cilium users.** Teams already using Cilium, since Tetragon sits under the same project family.
4. **Linux infrastructure teams.** Operators who need process, file and network observation on Linux hosts.

## How to use Tetragon

1. **Check your platform first.** Confirm Linux nodes with suitable kernel support for eBPF. Tetragon needs a privileged deployment, so get security approval first.
2. **Install with Helm.** The official site shows the Helm chart named cilium/tetragon in the kube-system namespace. Follow the current official guide and pin your version.
3. **Start in observe mode.** Collect events before you block anything. Confirm namespace and pod details appear in JSON logs.
4. **Add one policy at a time.** Begin with a predefined policy or a narrow rule, such as watching execution from /tmp. Review events with workload owners.
5. **Move to enforcement with care.** Test in staging, then enable blocking for a small scope first. Keep a fast rollback path.

## How to get the best results

1. **Name an owner for each policy.** Every rule needs a team that reviews alerts and removes rules that no longer help.
2. **Tune for your workloads.** Baseline each service, then alert on change instead of every process event.
3. **Keep events searchable.** Store output where responders can search by pod, namespace, binary and time.
4. **Test before enforcement.** Prove each blocking rule in staging and observe mode before you enforce it.
5. **Review access.** Tetragon runs with high privilege. Limit who can deploy it or edit policy, and record changes.

## Prompts to try

Tetragon itself does not take chat prompts. The four prompts below are planning prompts for a separate chatbot. Use them to draft policy ideas and review questions. Always check the result against the official Tetragon documentation and test any policy before use.

1. **Draft a policy plan.** "I run [workload type] on Kubernetes. List runtime behaviours that should never happen, grouped by process, file and network activity. Mark which ones suit observation first and which may suit blocking later."
2. **Review a rule.** "Here is a draft Tetragon policy goal for [namespace]. It should stop execution from /tmp. List ways this rule could break normal jobs and suggest safe tests before enforcement."
3. **Plan event triage.** "Design a triage checklist for Tetragon events from [pod or service]. Include the first fields to check, questions for the workload owner, and signs that the event needs escalation."
4. **Compare controls.** "Compare Tetragon, Falco and Tracee for a team that runs [cluster size] Kubernetes nodes. Focus on enforcement, Kubernetes context, event output and operating effort. Tell me what to verify on each official site."

## Pros and cons

**Pros:** Tetragon is free and open source under the Apache License 2.0. It watches live behaviour in the kernel and adds Kubernetes context. Policy and filtering with eBPF can reduce observation overhead. It can enforce rules in real time. JSON logs and a gRPC endpoint fit existing tools. Predefined policy libraries help teams start faster.

**Cons:** Tetragon is for Linux in practice, so it will not cover Windows workloads. It needs suitable kernel support and a privileged deployment. Policy work takes skill and time. Poor tuning creates noise, and a wrong blocking rule can break production work. No paid tier is published, so support rests with your team or a separate vendor.

## Pricing

Tetragon is free open source software under the Apache License 2.0. No paid Tetragon tier was published on the official site when checked on 12 December 2026. You still pay to run it. Budget for node capacity, event storage, network transfer, alert tooling and staff time for policy design, tuning and incident response. Enterprise support or hosted offerings from other vendors are separate from the Tetragon project. Do not assume a price for those offers. Check the vendor site and get a written quote if you need support.

## Responsible use

Tetragon sees sensitive detail about processes, files and network activity. Treat its events as security data. Limit access, protect stored logs, and set a clear retention period. Tell workload owners what you collect and why. Use the least collection that meets your goal, since broad capture can expose secrets in file paths or command lines.

Enforcement needs extra care. A blocking rule can stop a release or a recovery job. Test in staging, observe in production, enforce in a small scope, and keep rollback ready. Record who approved each blocking policy. Tetragon does not replace patching, identity control, network policy or image review.

## Tetragon vs alternatives

**Falco** is a well known runtime security tool for containers and Kubernetes, often chosen for detection rules and alerts. Tetragon stands out for kernel level enforcement and its place under Cilium. If you want policy enforcement close to the kernel, Tetragon deserves a trial.

**Tracee** is another runtime security and forensics tool based on eBPF. It traces system and application behaviour for detection and investigation. The choice often comes down to policy style, enforcement needs and event format. Test both against the same workload.

**Kubescape** focuses on Kubernetes posture, configuration checks and compliance style scanning. Tetragon focuses on live runtime behaviour and enforcement. Many teams use posture scanning and runtime security together.

### Compare at a glance

| Feature | Tetragon | Falco | Tracee | Kubescape |
|---|---|---|---|---|
| Main focus | Runtime observability and enforcement | Runtime detection | Runtime tracing and forensics | Kubernetes posture and configuration |
| Core method | eBPF policy in the kernel | Kernel and system call monitoring | eBPF tracing | Cluster and workload scanning |
| Kubernetes context | Namespace and pod metadata | Yes | Yes | Yes |
| Blocking enforcement | Yes, at kernel level | Check official site | Check official site | Check official site |
| Free option | Yes, open source | Check official site | Check official site | Check official site |
| Paid plans from | No paid tier published | Check official site | Check official site | Check official site |

Check each official site before you choose, because features and offers change.

## Watch: Tetragon in action

No video is listed here, because no video length was verified for this page. Start with the official site at https://tetragon.io/ for documentation, policy examples and installation guidance.

## Frequently asked questions

The ten questions and answers for this page are rendered from the frontmatter by the template. They cover price, platforms, installation, output, permissions and the difference between Tetragon and a chatbot.

## Source

Facts checked on the official Tetragon site on 12 December 2026. Re check the official site before you deploy, because installation steps and policy guidance can change: https://tetragon.io/
