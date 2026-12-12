---
id: AIT-1096
title: Kubescape
slug: kubescape
description: "Kubescape is a free open source Kubernetes security platform for posture, compliance and runtime checks. Paid ARMO Platform pricing is quote based."
category: ai-security-tools
subcategory: Kubernetes Security
topics: [kubernetes, cloud native, compliance, runtime security]
entities: [kubescape, armo, cncf]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Kubescape free?"
    a: "Yes. The CLI and operator are open source under Apache 2.0. ARMO Platform is the commercial layer and is quote based."
  - q: "Who created Kubescape?"
    a: "ARMO created Kubescape and contributed it to the CNCF, where it is an incubating project."
  - q: "What does Kubescape scan?"
    a: "Clusters, manifests, Helm charts, repositories and container images, plus runtime behaviour when the operator is installed."
  - q: "Which frameworks does it support?"
    a: "CIS Benchmarks, NSA CISA guidance, MITRE ATT&CK, SOC 2 and more. Check the official docs for the current list."
  - q: "Does Kubescape need an account?"
    a: "No account is needed to run the open source CLI on local files. Hosted platform features are separate."
  - q: "Can Kubescape run in CI?"
    a: "Yes. It integrates with systems such as GitHub Actions and GitLab CI and with IDEs such as VS Code."
  - q: "Does it detect runtime threats?"
    a: "Yes, the operator and node agent add runtime monitoring and detection for suspicious activity in active clusters."
  - q: "How does image scanning work?"
    a: "Kubescape uses Grype for image vulnerability scanning and can relate findings to running workloads."
  - q: "Is Kubescape an AI tool?"
    a: "It is a rule based security platform with runtime detection. It does not use a chatbot to invent findings."
  - q: "What does the paid platform add?"
    a: "ARMO Platform adds a hosted management layer. Pricing is quote based, so confirm current features and price with ARMO."
vendor: ARMO
officialUrl: https://kubescape.io/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [trivy, falco, checkov]
kind: tool
---

## Summary

Kubescape is a free open source Kubernetes security platform created by ARMO and now a CNCF incubating project. It scans clusters, manifests, Helm charts and container images for misconfigurations and known vulnerabilities, checks them against frameworks such as CIS Benchmarks, NSA CISA guidance, MITRE ATT&CK and SOC 2, and watches running workloads for suspicious behaviour. The core is Apache 2.0 and free. The commercial ARMO Platform adds a hosted layer at quote based pricing.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Kubernetes posture, compliance, vulnerability and runtime security checks |
| Vendor | ARMO, with Kubescape as a CNCF incubating project |
| Free plan | Yes, open source CLI and operator under Apache 2.0 |
| Paid plans from | ARMO Platform is quote based, confirm with the vendor |
| Frameworks | CIS Benchmarks, NSA CISA, MITRE ATT&CK, SOC 2 and more |
| Platforms | Linux, macOS, Windows and Kubernetes clusters |
| Official site | https://kubescape.io/ |
| Facts checked on | 12 December 2026 |

## What is Kubescape?

Kubernetes gives teams powerful defaults and many ways to weaken them. A workload can run as root, skip network policies, mount host paths, use an old image with known flaws or hold broader permissions than its job needs. Kubescape reads the cluster and the files that describe it, then tests those choices against a library of security controls. The result is a list of findings with severity, affected workloads and remediation guidance.

It works in two modes. The command line tool runs on a laptop or in CI and scans manifests, Helm charts, repositories and live clusters on demand. The in cluster operator watches continuously, stores results as Kubernetes objects, scans images that are actually running and adds runtime detection using eBPF through Inspektor Gadget. Policy checks use Open Policy Agent, image vulnerability scanning uses Grype, and image patching support uses Copacetic, so Kubescape builds on known open source parts instead of hiding them.

Kubescape is not an AI chatbot and it does not invent findings with a language model. Its value is rule based checking against published frameworks, plus runtime signals from the cluster. That makes results explainable to auditors and platform teams. It also means coverage is only as good as the controls, image data and runtime policies you enable, and a passing scan still needs human judgement about business risk.

## Features

1. **Configuration scanning.** Checks manifests, Helm charts and live clusters for risky settings such as privileged containers, missing limits and weak network controls.
2. **Framework compliance.** Maps controls to CIS Benchmarks, NSA CISA guidance, MITRE ATT&CK, SOC 2 and other frameworks for audit ready reporting.
3. **Image vulnerability scanning.** Scans workload images for known vulnerabilities and can focus attention on packages that are actually loaded at runtime.
4. **Runtime detection.** The operator and node agent watch running workloads for suspicious activity, so static posture and live behaviour sit in one project.
5. **Network policy and seccomp checks.** Validates that network policies and seccomp profiles exist and are shaped to support least privilege.
6. **Developer integrations.** Works in IDEs such as VS Code and Lens and in CI systems such as GitHub Actions and GitLab CI, so checks run before deployment.

## Use cases

1. **Harden a new cluster.** A platform team scans a fresh cluster, fixes privileged workloads and missing network policies, then rescans to show progress.
2. **Review Helm charts.** Engineers scan a chart in CI so a risky default value fails the build before it reaches a shared environment.
3. **Prepare for an audit.** A compliance team exports framework results for CIS or SOC 2 controls instead of checking each workload by hand.
4. **Find vulnerable running images.** Operators list images in production with known flaws and prioritise the ones exposed to traffic.
5. **Check RBAC risk.** A security review looks for service accounts and roles with wider permissions than the workload needs.
6. **Watch runtime behaviour.** A team enables runtime detection to spot unexpected process, file or network activity inside containers.
7. **Compare environments.** Platform leads scan development, staging and production with the same controls and explain why scores differ.
8. **Teach secure defaults.** Trainers use findings on a demo cluster to show new engineers what a safe workload spec looks like.

## Best for

1. **Kubernetes platform teams.** Teams that run clusters and want one open source tool for posture, compliance and runtime signals.
2. **DevSecOps engineers.** Engineers who want checks in CI and the IDE, close to the code that creates the risk.
3. **Compliance teams.** Teams that need framework mapped evidence without buying a large cloud security suite first.
4. **Cost conscious startups.** Small companies that need real cluster checks now and can run open source software themselves.

## How to use Kubescape

1. **Install the CLI.** Install Kubescape on Linux, macOS or Windows using the official install options. No account is needed to scan local files.
2. **Scan files first.** Run a scan against your manifests or Helm chart. Fix the highest severity findings in the source files, not only in the live cluster.
3. **Scan the cluster.** Point the CLI at a cluster with suitable read permissions and review posture, RBAC and image findings by namespace and workload.
4. **Add the operator.** Install the operator with Helm when you want continuous scanning, stored results and runtime detection inside the cluster.
5. **Wire it into CI.** Add Kubescape to your pipeline and set a failure threshold your team can live with, then tighten it as findings fall.

## How to get the best results

1. **Start with one namespace.** A full cluster report can overwhelm a small team. One namespace gives owners, fixes and a visible win.
2. **Fix in source control.** Change the manifest or chart that created the workload. A live edit that Git overwrites next deploy teaches the wrong lesson.
3. **Tune exceptions in writing.** Some workloads need wider access. Record why, who approved it and when it will be reviewed.
4. **Pair posture with images.** A safe spec running a vulnerable image is still risk. Review configuration and image findings together.
5. **Watch operator resources.** Runtime agents run on nodes and store results. Budget memory and storage, and test in staging before production.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Explain a control.** "Explain this Kubescape control failure in plain English and give a safe manifest fix for a normal web app: [paste finding]."
2. **Prioritise findings.** "Rank these Kubernetes findings by real risk for an internet facing app and explain the order: [paste list]."
3. **Draft a network policy.** "Write a Kubernetes NetworkPolicy that lets this app talk only to its database and DNS, and explain each rule: [paste workload details]."
4. **Audit summary.** "Turn these Kubescape framework results into a one page audit summary with failures, owners and due dates: [paste summary]."

## Pros and cons

**Pros:** free Apache 2.0 core, CNCF incubation, broad framework coverage, CLI and operator modes, runtime detection, and integrations that fit developer workflows.

**Cons:** you operate the operator and storage yourself, large clusters need tuning to cut noise, commercial platform pricing is not published as a simple list price, and rule based checks cannot judge business context.

## Pricing

Prices and licence terms checked 12 December 2026 on the official site.

- **Kubescape open source, $0.** CLI and Kubernetes operator under Apache 2.0. You run, upgrade and support it yourself.
- **ARMO Platform, quote based.** The commercial hosted layer from ARMO. Public pages describe pricing by resources such as vCPUs or worker nodes rather than one fixed list price, so confirm current terms with the vendor before budgeting.
- **Your running costs.** Node agents, result storage and engineer time are real costs even when the licence is free. Test resource use in staging.

## Responsible use

Only scan clusters and repositories you own or have permission to test. Protect scan results, because they list weak workloads and permissions. Review runtime alerts with context before blocking workloads, and never paste cluster secrets into a chatbot or ticket.

## Kubescape vs alternatives

**Trivy.** Trivy is strong for image, filesystem and repository vulnerability scanning. Kubescape goes deeper on Kubernetes posture, frameworks and runtime behaviour.

**Falco.** Falco specialises in runtime threat detection from system calls. Kubescape combines runtime signals with configuration, compliance and image checks.

**Checkov.** Checkov scans infrastructure code across many providers. Kubescape focuses on Kubernetes objects, clusters and the workloads running in them.

### Compare at a glance

| Feature | Kubescape | Trivy | Falco | Checkov |
|---|---|---|---|---|
| Free plan | Yes, open source | Yes, open source | Yes, open source | Yes, open source |
| Paid plans from | Quote based platform | Check official site | Check official site | Check official site |
| Best for | Kubernetes posture and runtime | Images and repositories | Runtime threat detection | Infrastructure code |
| Framework mapping | Yes | Limited | No | Yes |
| In cluster operator | Yes | No | Yes, as a DaemonSet | No |

Prices checked 12 December 2026. Rival prices say check official site where this page did not verify a current figure.

## Watch: Kubescape in action

No verified video with a confirmed length is listed here. Start with the official site and documentation for Kubescape, then judge any tutorial by whether it matches the current version and your own environment: https://kubescape.io/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main uses, limits and alternatives.

## Source

Facts checked 12 December 2026 on the official Kubescape site and documentation. Paid platform pricing is described as quote based because public pages do not give one fixed list price. Re-check before you buy: https://kubescape.io/
