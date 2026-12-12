---
id: AIT-1396
title: kube-bench
slug: kube-bench
description: "kube-bench checks a Kubernetes cluster against the CIS Kubernetes Benchmark and reports pass, fail and warn results. Free and open source."
category: ai-security-tools
subcategory: Kubernetes Security
topics: [kubernetes, cis benchmark, hardening]
entities: [kube-bench, aqua security, cis]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is kube-bench free?"
    a: "Yes. It is open source under the Apache 2.0 licence, with no paid tier for the tool itself."
  - q: "What does kube-bench check?"
    a: "Whether Kubernetes is deployed according to the CIS Kubernetes Benchmark, covering control plane, node and policy settings where it can access them."
  - q: "Is kube-bench an AI tool?"
    a: "No. It runs documented benchmark checks defined in YAML. It has no generative AI features and no prompt box."
  - q: "Does kube-bench work on EKS, GKE and AKS?"
    a: "Yes, with benchmark variants for managed services. The provider controls the control plane, so most checks apply to worker nodes."
  - q: "What does a warn result mean?"
    a: "The check needs information or judgement that automation cannot supply. A person must review it and record a decision."
  - q: "How do I run kube-bench?"
    a: "As a Kubernetes Job, as a container on a node, or as a binary from the releases page. The official repository documents each method."
  - q: "Does passing kube-bench mean my cluster is secure?"
    a: "No. It means configuration matches the CIS benchmark. Application flaws, permissions and runtime threats need other tools and review."
  - q: "Who makes kube-bench?"
    a: "Aqua Security maintains the open source project. The benchmark itself comes from the Center for Internet Security."
  - q: "Can I automate kube-bench reports?"
    a: "Yes. Structured output such as JSON makes it practical to store reports, compare runs and import findings into a tracker."
  - q: "How often should I run it?"
    a: "After cluster creation, after upgrades and on a regular schedule. Hardening drifts, and a dated series of reports proves it is managed."
vendor: Aqua Security
officialUrl: https://github.com/aquasecurity/kube-bench
pricing:
  free: true
  currency: USD
platforms: [linux, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [kubescape, falco, trivy]
kind: tool
---

## Summary

kube-bench runs the checks documented in the CIS Kubernetes Benchmark against your cluster and reports what passes, what fails and what needs manual review. It is a focused audit tool from Aqua Security, free and open source. Page states plainly that it is a checklist runner, not generative AI, and passing it does not prove a cluster is secure.

## Key facts

| Fact | Detail |
|---|---|
| What it does | CIS Kubernetes Benchmark checks for cluster hardening |
| Vendor | Aqua Security |
| Free plan | Yes, free open source under Apache 2.0 |
| Paid plans | No paid tier |
| Platforms | linux, kubernetes |
| Official site | https://github.com/aquasecurity/kube-bench |
| Facts checked on | 12 December 2026 |

## What is kube-bench?

kube-bench is an open source tool from Aqua Security. It checks whether Kubernetes is deployed according to the security best practices in the CIS Kubernetes Benchmark, the hardening checklist published by the Center for Internet Security. Each check maps to a benchmark recommendation, so an auditor can trace every result back to the standard.

The tool is written in Go and its tests are defined in YAML files. That design lets the test set track new Kubernetes versions and benchmark revisions without rewriting the program. It can run as a binary on a node, as a container, or as a Kubernetes Job inside the cluster.

kube-bench answers one question well: is this cluster hardened to the CIS benchmark? It does not scan your workloads for vulnerabilities, watch runtime behaviour or judge whether your application permissions make sense. Pair it with broader tools for those jobs, and treat a clean report as a baseline, not a guarantee.

## Features

1. **Benchmark mapped checks.** Every result references the CIS recommendation it tests, with pass, fail or warn outcomes. Warn means the check needs information or judgement that automation cannot supply.
2. **Control plane and node targets.** Checks cover the API server, etcd, scheduler, controller manager, kubelet and cluster policies, depending on where you run it and what you can access.
3. **Managed cluster support.** Benchmark variants exist for managed services such as EKS, GKE and AKS, plus distributions such as OpenShift, RKE and k3s. On managed clusters the control plane is usually out of reach, so worker node checks carry most of the value.
4. **Machine readable output.** Results can be written as JSON and other structured formats, which makes it practical to store reports, compare runs and feed findings into a tracker.
5. **Runs where the cluster is.** Run it as a Job in the cluster, as a container on a node with host files mounted read only, or as a binary from the releases page.
6. **Remediation guidance.** Failed checks come with the benchmark remediation text, so the person fixing the cluster sees what to change and why.

## Use cases

1. **Auditing a new cluster.** A platform team runs kube-bench before a cluster takes production traffic and fixes the failures while changes are still cheap.
2. **Preparing for a compliance review.** An auditor asks for CIS benchmark evidence. The team produces a dated kube-bench report instead of screenshots and opinions.
3. **Checking a managed cluster.** On EKS or GKE, the team runs the managed variant to verify worker node settings they actually control.
4. **Regression testing after upgrades.** After a Kubernetes upgrade, the team reruns the benchmark to confirm hardening settings survived the change.
5. **Comparing environments.** Development, staging and production reports are diffed to find where production drifted from the hardened baseline.
6. **Training new platform engineers.** New joiners read failed checks and remediation text to learn why each setting matters, on a cluster that is safe to break.
7. **Feeding a security backlog.** JSON output is imported into a tracker so each failure becomes an owned, dated task instead of a forgotten terminal scroll.
8. **Verifying a hardening guide.** A team that followed a hardening guide runs kube-bench to prove the guide was applied correctly on every node type.

## Best for

1. **Platform teams.** A repeatable benchmark run turns hardening from tribal knowledge into a check anyone can rerun.
2. **Compliance driven organisations.** CIS mapped evidence is exactly what many audits ask for, in a format that is easy to file.
3. **Managed Kubernetes users.** The managed variants focus on the node settings you control when the provider runs the control plane.
4. **Small teams.** One free tool, one report, and a clear fix list is a practical first security baseline.

## How to use kube-bench

1. **Pick the right benchmark.** Match the benchmark version to your Kubernetes version and platform. The configuration folders in the repository list the supported variants, including managed services.
2. **Choose how to run it.** Apply the example Job to run inside the cluster, run the container on a node, or install the binary from the releases page. The Job is the common starting point.
3. **Run the checks.** Let kube-bench inspect configuration files and running process settings. It needs read access to host configuration, which is why the Job mounts host paths read only.
4. **Read pass, fail and warn.** Fix failures using the remediation text. Review warnings by hand, because those checks need judgement about your environment.
5. **Save and schedule the report.** Store the JSON output with a date, and rerun on a schedule or after upgrades so drift shows up early.

## How to get the best results

1. **Run it on every node type.** Control plane, worker and special purpose nodes fail different checks. One report from one node does not describe the fleet.
2. **Treat warnings as work.** A warning is not a pass. Assign each one an owner and record the decision, even when the decision is to accept the setting.
3. **Fix in small batches.** Change a few settings, rerun, and watch workloads. Hardening changes can break add ons that relied on loose permissions.
4. **Keep the benchmark current.** When Kubernetes or the benchmark moves, update kube-bench and the benchmark version together, and note the change in your evidence.
5. **Pair it with runtime and image tools.** kube-bench checks configuration. Image scanning and runtime monitoring cover the layers it cannot see.

## Prompts to try

These four prompts are ready to paste into a separate chatbot where the tool itself has no prompt box, or to use as planning prompts. Replace the bracketed parts with your own details, and never paste secrets.

1. **Explain a failure.** "Explain this CIS Kubernetes Benchmark failure in plain words, the risk it creates, and a safe fix order: [paste check output]." This is a planning prompt for a separate chatbot, because kube-bench has no prompt box.
2. **Plan remediation.** "Turn this kube-bench report into a two week remediation plan grouped by risk and effort: [paste summary]." Remove hostnames and addresses first.
3. **Compare two reports.** "Compare these two kube-bench summaries and list what improved, what regressed and what still needs manual review." Paste summaries, not full cluster details.
4. **Brief an auditor.** "Draft a short audit note describing how we run kube-bench, how often, and how warnings are handled." Edit it to match your real process before sending.

## Pros and cons

**Pros:** free and open source, results map directly to the CIS benchmark, managed cluster variants, structured output for tracking, remediation text with each failure.

**Cons:** it checks configuration only, managed control planes are out of reach, warnings still need human judgement, and a passing report can create false confidence if treated as proof of security.

## Pricing

Prices and plan terms checked 12 December 2026. Confirm current terms on the official site before paying.

- **kube-bench.** Free and open source under the Apache 2.0 licence. There is no paid tier for the tool itself, so pricing.from is omitted here.
- **Running costs.** You pay for the cluster and nodes it runs on, plus the engineering time to fix findings. Aqua Security sells broader commercial products separately; those prices belong to those products, not to kube-bench.

## Responsible use

kube-bench needs broad read access to node configuration to do its job, so run it with the least privilege that still works, review the Job manifest before applying it, and remove it when the audit is done. Reports describe your cluster hardening in detail, so store them like security documents and do not paste full reports into public chats or tickets. Most importantly, do not present a passing benchmark as proof that a cluster is secure. Application flaws, weak permissions and runtime attacks sit outside what a configuration checklist can see.

## kube-bench vs alternatives

**Kubescape** Broader Kubernetes posture scanning across several frameworks, with image scanning and an operator for continuous checks. kube-bench is narrower and deeper on the CIS benchmark specifically.

**Falco** Runtime security that watches system calls and alerts on suspicious behaviour in running containers. Falco sees attacks in progress; kube-bench checks whether settings were hardened beforehand.

**Trivy** Scans images, filesystems and clusters for vulnerabilities and misconfigurations. Trivy covers workload content, while kube-bench covers node and control plane configuration against CIS.

### Compare at a glance

| Feature | kube-bench | Kubescape | Falco | Trivy |
|---|---|---|---|---|
| Free plan | Yes, open source | Check official site | Yes, open source | Yes, open source |
| Paid plans from | No paid tier | Check official site | No paid tier for the tool | No paid tier for the scanner |
| Best for | CIS benchmark evidence | Broad posture scanning | Runtime threat detection | Vulnerability scanning |
| Runs as | Job, container or binary | Check official site | Daemon on nodes | CLI or operator |
| Output | Text and structured formats | Check official site | Alerts and events | Reports in several formats |

Prices checked 12 December 2026 where a figure is given. Check the official site before you pay, because prices change.

## Watch: kube-bench in action

No verified video with a confirmed length is listed here, so this page does not invent one. Start from the official site and documentation instead: https://github.com/aquasecurity/kube-bench

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, what the tool does, limits and safe use.

## Source

Facts checked 12 December 2026 against the official kube-bench repository and Aqua Security material. There is no paid tier, so no starting price is listed: https://github.com/aquasecurity/kube-bench
