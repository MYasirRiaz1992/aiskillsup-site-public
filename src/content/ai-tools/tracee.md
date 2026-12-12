---
id: AIT-1097
title: Tracee
slug: tracee
description: "Tracee is a free open source runtime security and forensics tool for Linux. It uses eBPF to spot suspicious behaviour in containers and hosts."
category: ai-security-tools
subcategory: Runtime Security
topics: [runtime security, ebpf, forensics, containers]
entities: [tracee, aqua security]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Tracee free?"
    a: "Yes. Tracee is an Aqua Security open source project and no paid Tracee tier is published. You pay to run and operate it."
  - q: "What is eBPF in plain words?"
    a: "eBPF lets small safe programs run inside the Linux kernel to observe events such as system calls, files and network activity."
  - q: "Does Tracee work on Windows or Mac?"
    a: "Tracee is built for Linux systems and containers. Mac users should read the official FAQ, and Windows hosts are not its target."
  - q: "How do I install Tracee?"
    a: "Use the official Docker quickstart for a trial, the Helm chart for Kubernetes, or static binaries on Linux hosts."
  - q: "Why does Tracee need privileged access?"
    a: "It loads eBPF programs and reads host level events, so deployment needs elevated permissions that must be controlled carefully."
  - q: "Does Tracee block attacks?"
    a: "Its focus is detection, observability and forensics. Pair it with a response process and preventive controls."
  - q: "Can Tracee see inside containers?"
    a: "Yes. It is container aware and monitors host level events with container and Kubernetes context."
  - q: "Will Tracee slow my cluster?"
    a: "eBPF is designed for low overhead, but event volume and policy choices matter. Test on staging nodes and measure."
  - q: "Can I write custom detections?"
    a: "Yes. Policies and signatures can be customised, and the documentation covers events and detection logic."
  - q: "How is Tracee different from Trivy?"
    a: "Trivy finds known vulnerabilities before deployment. Tracee watches runtime behaviour after deployment."
vendor: Aqua Security
officialUrl: https://aquasecurity.github.io/tracee/
pricing:
  free: true
  currency: USD
platforms: [linux, kubernetes, docker]
factsCheckedOn: 2026-12-12
alternatives: [falco, wazuh, trivy]
kind: tool
---

## Summary

Tracee is a free open source runtime security and observability tool for Linux from Aqua Security. It uses eBPF to watch system calls, process execution, file operations and network activity as they happen, then applies policies and signatures to surface suspicious behaviour in hosts and containers. It runs as a Docker container, through Helm on Kubernetes, or as static binaries. There is no paid Tracee tier to buy, so the cost is the infrastructure and people needed to run and tune it.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Runtime security, observability and forensics for Linux using eBPF |
| Vendor | Aqua Security open source project |
| Free plan | Yes, open source, no paid Tracee tier |
| Paid plans from | None published for Tracee itself |
| Runs on | Linux hosts, Docker and Kubernetes |
| Key technology | eBPF event collection with policy and signature detection |
| Official site | https://aquasecurity.github.io/tracee/ |
| Facts checked on | 12 December 2026 |

## What is Tracee?

Most security scanning happens before software runs. Tracee watches while it runs. Using eBPF, a Linux kernel technology for safe in kernel programs, it observes system calls, process starts, file access and network activity across the host. Because containers share the host kernel, one Tracee deployment can see behaviour inside many containers without changing application code or adding an agent to every image.

Raw events alone would bury a team, so Tracee adds policies and signatures that describe suspicious patterns. Examples include unexpected process execution, privilege changes, sensitive file access and behaviour that looks like container escape or data theft. Events carry rich context such as process lineage, file paths and network connections, which helps an analyst decide whether an alert is an attack, a deployment or a noisy application doing its normal job.

Tracee is a detection and forensics tool, not a firewall and not a vulnerability scanner. It can tell you what happened and when, with evidence for investigation. It does not patch images, fix cloud settings or guarantee that it will block an attacker in time. Teams usually pair it with image scanning before deployment, posture checks for configuration, and a response process that can isolate a workload when Tracee raises a serious alert.

## Features

1. **eBPF event collection.** Watches system calls, process execution, file operations and network activity from the kernel with low overhead and no code changes.
2. **Security signatures.** Built in detection patterns flag suspicious behaviour such as privilege escalation, malware like activity and sensitive file access.
3. **Container awareness.** Understands container and Kubernetes context, so alerts can point to the workload and namespace involved.
4. **Flexible policies.** Policies let teams choose which events and signatures matter for a host, cluster or environment instead of collecting everything.
5. **Forensics context.** Rich event data with process lineage, paths and connections supports incident investigation after an alert.
6. **Flexible deployment.** Runs with Docker for a quick trial, with Helm as a Kubernetes DaemonSet, or as static binaries on Linux hosts.

## Use cases

1. **Detect container escape attempts.** A security team watches for privilege changes and host access patterns that should never come from a normal web container.
2. **Investigate an incident.** Responders replay process, file and network events around an alert to see what ran, what it touched and where it connected.
3. **Monitor sensitive file access.** A platform team alerts when workloads read credential files or configuration paths outside their normal pattern.
4. **Watch new deployments.** Engineers run Tracee during a rollout to spot unexpected shell processes, downloads or outbound connections.
5. **Support compliance monitoring.** Auditors get evidence of file access, system changes and data movement controls on Linux systems.
6. **Debug strange behaviour.** Developers use event visibility to understand what an application really does on a host, beyond its own logs.
7. **Hunt for fileless attacks.** Analysts look for execution patterns that leave little on disk, such as code running from memory or unusual interpreters.
8. **Feed a SIEM.** Teams forward Tracee events into their monitoring stack so runtime alerts sit beside cloud and identity logs.

## Best for

1. **Cloud native security teams.** Teams running containers who need runtime visibility that image scanning cannot provide.
2. **Platform engineers.** Engineers who can deploy a DaemonSet, tune policies and route alerts into existing observability tools.
3. **Incident responders.** Responders who need kernel level evidence about process, file and network activity during an investigation.
4. **Open source first teams.** Organisations that want inspectable runtime detection without a per host licence for the core tool.

## How to use Tracee

1. **Check kernel support.** Confirm your Linux distribution and kernel meet the official prerequisites. Tracee needs suitable eBPF support, and Mac users should read the official FAQ first.
2. **Try it with Docker.** Run the official Docker quickstart on a test host. It needs privileged access and host process visibility, so never trial it casually on a production server.
3. **Review default events.** Watch the event stream during normal work and note which alerts fire for deployments, package installs and health checks.
4. **Deploy on Kubernetes.** Install with the official Helm chart into its own namespace, then follow the DaemonSet logs to confirm every node reports.
5. **Tune policies and outputs.** Narrow policies to the signatures you will act on, send events to your monitoring stack, and write a response step for each serious alert.

## How to get the best results

1. **Baseline before you alert.** Run Tracee in observe mode first. Normal build tools and admin scripts look suspicious until you know your own patterns.
2. **Protect the agent.** Tracee runs with high privilege because it reads kernel events. Limit who can change its configuration and treat its output as sensitive.
3. **Keep context with alerts.** An alert without process lineage, container and namespace forces guesswork. Forward the full event, not only the signature name.
4. **Test in staging.** Kernel and container runtime differences matter. Prove Tracee on your exact node image before a production rollout.
5. **Pair detection with response.** Decide in advance who can isolate a pod, snapshot evidence and rotate credentials. Detection without response only records the loss.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Explain an alert.** "Explain this Tracee alert in plain English, say why it might be malicious or benign, and list the next checks: [paste event]."
2. **Write a policy idea.** "Draft a Tracee policy concept that alerts when a web container starts a shell or reads credential files, and explain the false positives to expect."
3. **Incident timeline.** "Turn these Tracee events into a clear incident timeline with times, processes, files and network connections: [paste events]."
4. **Tuning plan.** "Suggest a two week tuning plan for Tracee alerts in a Kubernetes cluster, grouped by noise source and owner."

## Pros and cons

**Pros:** free open source core, deep kernel visibility without code changes, container and Kubernetes awareness, rich forensics context, and flexible Docker, Helm or binary deployment.

**Cons:** Linux only in practice, privileged deployment needs care, raw events can be noisy without tuning, and detection alone does not block attacks or fix vulnerable images.

## Pricing

Prices and licence terms checked 12 December 2026 on the official site.

- **Tracee open source, $0.** The tool and documentation are free from Aqua Security. No paid Tracee tier is published.
- **Your running costs.** You pay for node resources, log storage, monitoring integration and the engineer time to tune policies and respond to alerts.
- **Commercial Aqua products.** Aqua Security sells separate commercial products. Their pricing is not Tracee pricing, so check the vendor site if you want managed support or a broader platform.

## Responsible use

Only deploy Tracee on systems you own or are authorised to monitor. Tell staff and workload owners what is collected, limit access to event data, and retain it only as long as your policy requires. Kernel level monitoring is powerful, so protect its configuration like any privileged security control.

## Tracee vs alternatives

**Falco.** Falco is the closest rival, also using kernel events for runtime threat detection. Compare rules, output formats and Kubernetes support on your own node image.

**Wazuh.** Wazuh centres on endpoint agents, log analysis and compliance monitoring. Tracee centres on eBPF runtime events from Linux hosts and containers.

**Trivy.** Trivy scans images and filesystems for known vulnerabilities before deployment. Tracee watches behaviour after deployment, so the two cover different stages.

### Compare at a glance

| Feature | Tracee | Falco | Wazuh | Trivy |
|---|---|---|---|---|
| Free plan | Yes, open source | Yes, open source | Yes, open source | Yes, open source |
| Paid plans from | None for Tracee itself | Check official site | Check official site | Check official site |
| Best for | eBPF runtime forensics | Runtime threat detection | Endpoint and log monitoring | Vulnerability scanning |
| Kubernetes support | Yes, Helm DaemonSet | Yes | Yes | Yes, operator options |
| Blocks attacks | Detection focus | Detection focus | Response options vary | No |

Prices checked 12 December 2026. Rival prices say check official site where this page did not verify a current figure.

## Watch: Tracee in action

No verified video with a confirmed length is listed here. Start with the official site and documentation for Tracee, then judge any tutorial by whether it matches the current version and your own environment: https://aquasecurity.github.io/tracee/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main uses, limits and alternatives.

## Source

Facts checked 12 December 2026 on the official Tracee documentation. No paid Tracee tier is published there, so pricing states running costs plainly instead of inventing a plan. Re-check before deployment: https://aquasecurity.github.io/tracee/
