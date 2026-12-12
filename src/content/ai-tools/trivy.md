---
id: AIT-0970
title: Trivy
slug: trivy
description: "Trivy is a free open source scanner by Aqua Security that finds vulnerabilities, secrets and misconfigurations in images, code and Kubernetes."
category: ai-security-tools
subcategory: Vulnerability Scanning
topics: [security, containers, kubernetes]
entities: [trivy, aquasecurity]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Trivy free to use?"
    a: "Yes. Trivy is free open source software under the Apache 2.0 license. You can download it and run scans without paying Aqua Security."
  - q: "What does Trivy scan?"
    a: "Trivy scans container images, filesystems, remote Git repositories, virtual machine images and Kubernetes. Each target can be checked with the scanners that fit it."
  - q: "What problems can Trivy find?"
    a: "Trivy finds known vulnerabilities in operating system packages and software dependencies. It also finds infrastructure as code misconfigurations, exposed secrets and software licenses."
  - q: "How do I install Trivy?"
    a: "You can install Trivy with Homebrew by running brew install trivy. You can also run it with Docker or download a binary release from the official GitHub project."
  - q: "How do I scan a container image with Trivy?"
    a: "Run a command such as trivy image python:3.4-alpine in your terminal. Trivy reads the packages inside the image and prints the findings it detects."
  - q: "Can Trivy scan a project folder?"
    a: "Yes. A filesystem scan can check a project folder for vulnerabilities, secrets and misconfigurations. One example uses trivy fs with the scanners option set to vuln, secret and misconfig."
  - q: "Can Trivy scan Kubernetes?"
    a: "Yes. Trivy can scan a Kubernetes cluster and print a summary report. The official project also offers a Kubernetes operator for ongoing use inside a cluster."
  - q: "Does Trivy work with GitHub Actions?"
    a: "Yes. Aqua Security provides a GitHub Actions integration for Trivy. Teams use it to scan code or images when changes are pushed or a pull request is opened."
  - q: "Is there a paid version of Trivy?"
    a: "Trivy itself has no paid plan and no public paid price. Aqua Security sells a separate commercial platform that builds on Trivy, and pricing for that platform is quote based."
  - q: "Who makes Trivy?"
    a: "Trivy is made by Aqua Security. The scanner is open source and written in Go, and its official home is the aquasecurity project on GitHub."
vendor: Aqua Security
officialUrl: https://github.com/aquasecurity/trivy
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [snyk, semgrep, socket-dev]
kind: tool
---

## Summary

Trivy is a free open source security scanner from Aqua Security. You point it at a container image, a project folder, a Git repository, a virtual machine image or a Kubernetes cluster. It reports known vulnerabilities, exposed secrets, risky configuration and software licenses. It runs from the command line, so it fits local checks and automated pipelines. There is no paid Trivy plan.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Security scanning for images, filesystems, repositories, virtual machine images and Kubernetes |
| Vendor | Aqua Security |
| Price | Free and open source under the Apache 2.0 license |
| Written in | Go |
| Platforms | Linux, macOS, Windows |
| Install options | Homebrew, Docker and binary releases |
| Integrations | GitHub Actions, Kubernetes operator and VS Code plugin |
| Official site | https://github.com/aquasecurity/trivy |
| Facts checked on | 12 December 2026 |

## What is Trivy?

Trivy is a security scanner that you run yourself. It is not a website where you upload your code and wait for a report. You install the tool on your own machine or in your own pipeline, choose a target, and read the results in your terminal or build logs. A developer can check an image before pushing it. A team can check every build before it reaches production.

The scanner covers several kinds of target. It can scan a container image, a filesystem, a remote Git repository, a virtual machine image and Kubernetes. For each target, its scanners look for different kinds of problem. One lists operating system packages and software dependencies and builds a software bill of materials, often shortened to SBOM. Another matches those packages against known vulnerabilities, usually listed as CVE records. Other scanners look for infrastructure as code misconfigurations, secrets left in files, and software licenses.

Trivy is written in Go and released under the Apache 2.0 license. Aqua Security maintains the project in public on GitHub, so anyone can read the code and check how a scan works. Aqua also sells a commercial platform that builds on Trivy, with quote based pricing. That platform is separate. You do not need an Aqua account to run Trivy.

A scan result is a starting point, not a final verdict. Trivy reports what it can see in packages, files and configuration. It cannot judge whether a vulnerable package is reachable in your application, and it cannot replace code review or testing. Used well, it gives you a clear list of known problems so you can fix the ones that matter first.

## Features

1. **Container image scanning.** Point Trivy at an image and it lists the packages inside, then reports known vulnerabilities with severity levels.
2. **Filesystem and repository scanning.** Trivy can scan a project folder or a remote Git repository, catching vulnerable dependencies before you build a release.
3. **Secret detection.** The secret scanner looks through files for exposed credentials. Finding a leaked key early lets you rotate it before someone else uses it.
4. **Configuration checks.** Trivy checks infrastructure as code files for misconfigurations, such as public access where private access was expected.
5. **License and SBOM reporting.** Trivy lists the software in a target and the licenses that come with it, which helps with audits and customer questions.
6. **Kubernetes scanning and integrations.** Trivy can scan a Kubernetes cluster and print a summary report. It also connects with GitHub Actions, offers a Kubernetes operator, and has a VS Code plugin.

## Use cases

1. **Checking an image before release.** A developer scans a new image before pushing it and updates any package with a critical flaw.
2. **Guarding a build pipeline.** A team adds Trivy to GitHub Actions so every pull request is scanned before code merges.
3. **Auditing a project folder.** A maintainer scans a local project for vulnerable dependencies, secrets and misconfigurations in one pass.
4. **Reviewing a base image choice.** An engineer scans a candidate base image and compares its findings with the current image.
5. **Scanning a Kubernetes cluster.** An operator runs a cluster scan with a summary report to see which workloads carry known problems.
6. **Building a software inventory.** A team generates an SBOM for a release so customers and auditors can see the components inside.
7. **Catching leaked secrets.** A repository scan finds a credential committed by mistake, so the team rotates it and removes it from the code.
8. **Checking virtual machine images.** A platform team scans images before they become templates, so old packages get updated first.

## Best for

1. **Developers who use containers.** Trivy gives a fast local check of an image or project folder, with plain output that is easy to read.
2. **Small teams without a security budget.** The open source license means no seat fees and no trial clock. Scanning every build can still cost nothing.
3. **Platform and DevOps engineers.** Image, filesystem and Kubernetes targets cover the path from code to cluster, with GitHub Actions and operator support.
4. **Teams that need an SBOM.** Trivy can produce the component list from the same scan that checks for vulnerabilities, so one tool covers both jobs.

## How to use Trivy

1. **Install the tool.** Run `brew install trivy` with Homebrew, run it through Docker with `docker run aquasec/trivy`, or download a binary release from GitHub.
2. **Scan a container image.** Run `trivy image python:3.4-alpine`, replacing the image name with your own. Trivy prints known vulnerabilities with severity levels.
3. **Scan a project folder.** Run `trivy fs --scanners vuln,secret,misconfig myproject/` with your own folder path. This checks dependencies, secrets and configuration together.
4. **Read the report with care.** Start with critical and high severity findings. Update the package or base image, then scan again to confirm the fix.
5. **Add Trivy to your workflow.** Put the scan in GitHub Actions, use the VS Code plugin while you write code, or run the Kubernetes operator for cluster checks.

## How to get the best results

1. **Scan early and often.** A scan at build time is cheap. The same problem found after release costs more and may already be exposed.
2. **Fix by severity and reach.** Critical findings in packages your application uses come first. A flaw in a tool that never runs in production can wait.
3. **Keep base images current.** Many findings come from old operating system packages. Updating the base image clears whole groups of findings at once.
4. **Turn on the scanners you need.** Vulnerability checks alone miss leaked secrets and risky configuration. Include the secret and misconfig scanners for project folders.
5. **Track results over time.** Save scan reports or SBOM output with each release. Comparing reports shows whether your fixes are working.

## Prompts to try

Trivy is a command line tool, not a chatbot. These prompts are for asking an AI assistant about scan results. Remove any secrets before you paste output anywhere.

1. **Explain a finding.** "Explain this Trivy finding in plain words and tell me what an attacker could do with it: [paste finding]."
2. **Plan the fixes.** "Here is my Trivy report summary. Put the fixes in priority order and explain why: [paste summary]."
3. **Update a base image.** "My scan shows old operating system packages in my container image. What should I change in my build to fix them?"
4. **Write a team summary.** "Turn these Trivy results into a short summary for my team, with the top risks and next steps: [paste results]."

## Pros and cons

**Pros:** Trivy is free and open source, so any team can run it without a purchase process. It covers images, filesystems, repositories, virtual machine images and Kubernetes in one tool. It checks vulnerabilities, secrets, misconfigurations and licenses together. It fits GitHub Actions, Kubernetes and VS Code workflows, and the public code base lets you inspect how scans work.

**Cons:** Trivy is a command line tool, so the open source product has no friendly dashboard. Central reporting needs the separate Aqua platform or your own tooling. Results need human judgement, since a listed vulnerability may not be reachable in your application. A scan only helps if someone reads it and fixes what it finds.

## Pricing

Trivy is free. It is open source software under the Apache 2.0 license, with no paid Trivy plan and no public Trivy price. Install it with Homebrew, run it with Docker, or download a binary release from GitHub at no cost.

Aqua Security sells a separate commercial platform that builds on Trivy for teams that want central management, reporting and support. Pricing is quote based, and Aqua offers demos through aquasec.com. Buying the platform is optional.

## Responsible use

Only scan systems, images and repositories that you own or have clear permission to test. Probing systems that belong to other people without permission can break the law and cause real harm.

Treat scan output as sensitive. A report can reveal weak points, and a secret finding may contain part of a real credential. Store reports safely, share them only with people who need them, and rotate any exposed secret at once. A clean scan means no known problems were found. It does not prove your software is safe.

## Trivy vs alternatives

**Snyk** is a commercial security platform for code, dependencies, containers and infrastructure, with a hosted dashboard and fix guidance. Trivy is the simpler and cheaper starting point, since the scanner is free and runs anywhere. Snyk suits teams that want a managed platform and are ready to pay for it.

**Semgrep** finds problems in source code by matching patterns in the code itself, and it is strong for custom rules. Trivy looks at packages, images, configuration and secrets rather than code patterns. Many teams run both, with Semgrep on the code and Trivy on the built image.

**Socket** focuses on supply chain risk in open source dependencies, including package behaviour and signs of compromise. Trivy reports known CVEs, secrets, misconfigurations and licenses across images and clusters. Socket suits teams worried about malicious packages, while Trivy gives broad free coverage of known problems.

### Compare at a glance

| Feature | Trivy | Snyk | Semgrep | Socket |
| --- | --- | --- | --- | --- |
| Main focus | Images, filesystems, repositories and Kubernetes | Code, dependencies, containers and infrastructure | Source code patterns | Dependency supply chain risk |
| Free option | Yes, fully open source | Check official site | Check official site | Check official site |
| Paid price | No paid Trivy plan | Check official site | Check official site | Check official site |
| Secret scanning | Yes | Check official site | Check official site | Check official site |
| Kubernetes scanning | Yes | Check official site | Check official site | Check official site |
| Best for | Free broad scanning in pipelines | Managed platform with guidance | Custom code rules | Malicious package detection |

Prices and plan details change. Check the official site for each rival before you decide.

## Watch: Trivy in action

We do not link a video here because we have not verified one for this page. The official GitHub project shows install commands, scan examples and integration guides. Visit https://github.com/aquasecurity/trivy to see Trivy in action.

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts checked on 12 December 2026 against the official Trivy project on GitHub, maintained by Aqua Security. Check the official site again before you rely on install commands: https://github.com/aquasecurity/trivy
