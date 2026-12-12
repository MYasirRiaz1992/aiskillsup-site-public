---
id: AIT-1496
title: Clair
slug: clair
description: "Clair is a free open tool that scans container images for known vulnerabilities in the base system, packages and programming languages."
category: ai-security-tools
subcategory: Container Vulnerability Scanning
topics: [container, vulnerability, scanning, registry]
entities: [clair, quay]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What does Clair do?"
    a: "Clair uses static analysis to scan container images and report known vulnerabilities in the base operating system, installed packages and programming languages."
  - q: "Is Clair free to use?"
    a: "Yes. Clair is free and open software under the Apache 2.0 license. There is no paid tier from the project itself."
  - q: "Is Clair an AI chatbot?"
    a: "No. Clair is not generative AI and it has no prompt box. It is a security scanning tool that you run with your container registry or through its command line tool."
  - q: "What is the difference between indexing and matching in Clair?"
    a: "Indexing reads the layers of an image and records what is inside. Matching compares that record with vulnerability data and produces the report."
  - q: "Does Clair run my container image?"
    a: "No. Clair reads the contents of the image without running it. That is what static analysis means here, and it cannot prove that the running container is safe."
  - q: "Which registries use Clair?"
    a: "The project FAQ names registries such as quay.io and the Red Hat Container Catalog as users of Clair."
  - q: "What database does Clair use?"
    a: "Clair uses PostgreSQL. The project supports database migrations, so upgrades can move the stored data forward in a planned way."
  - q: "What is clairctl?"
    a: "clairctl is the command line tool for Clair. It can submit manifests from public repositories so they can be indexed and checked."
  - q: "Why do Clair results differ from other scanners?"
    a: "Results may differ because data sources, matching methods and package coverage differ between tools. A difference does not by itself prove that one tool is wrong."
  - q: "What is ClairCore?"
    a: "ClairCore is the Go engine library behind Clair. It is split into Indexers, which record image contents, and Matchers, which correlate those records with vulnerabilities."
vendor: Project Quay
officialUrl: https://clairproject.org/faq/
pricing:
  free: true
  currency: USD
platforms: [linux, web]
factsCheckedOn: 2026-12-12
alternatives: [trivy, grype, harbor]
kind: tool
---

## Summary

Clair scans container images for known vulnerabilities. It reads image layers and checks the base operating system, installed packages and programming languages inside. It works with container registries, and the project FAQ says quay.io and the Red Hat Container Catalog use it. Clair is free and open software under the Apache 2.0 license. It is not generative AI and has no prompt box.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Static analysis of container images to detect known vulnerabilities |
| Vendor | Project Quay |
| Free | Yes, free and open software with no paid tier from the project |
| License | Apache 2.0 |
| Platforms | Linux and web |
| Database | PostgreSQL |
| Official package | quay.io/projectquay/clair |
| Official site | https://clairproject.org/faq/ |
| Facts checked on | 12 December 2026 |

## What is Clair?

Clair is an open tool for continuous static analysis of container images. Continuous matters here. A scan is not a single event that goes stale the next day. The vulnerability database is kept updated, and images can be reanalyzed without rereading the entire image. So an image that looked clean last month can be checked again when new vulnerability data arrives, and the new report can show a problem that nobody knew about at build time.

Clair works with container registries, which store images and serve them to running systems. Beside a registry, every stored image can be indexed and checked in one place. The project FAQ names quay.io and the Red Hat Container Catalog as registries that use Clair.

The current line is Clair v4. It is a rewrite of v2, and v3 was abandoned. Behind it sits ClairCore, the Go engine library. ClairCore is split into Indexers and Matchers. Indexers record what is inside an image. Matchers correlate that record with vulnerability data. That split is the heart of the design, and it explains how Clair can refresh a report without starting from zero each time.

Clair can run as an indexer, a matcher or a notifier, or in combo mode with the parts together in one process. Small setups get simplicity. Larger setups can split the parts to scale. Clair uses PostgreSQL, supports migrations, ships as the official container quay.io/projectquay/clair, and offers clairctl to submit manifests from public repositories.

One point needs to be plain. Clair is not generative AI. It does not write text or answer questions, and there is no prompt box. Clair is a scanner, and it should be judged as a scanner.

## Features

1. **Static analysis of container images.** Clair reads image layers and detects known vulnerabilities without running the image. It checks the base operating system, installed packages and programming languages found inside.
2. **Indexing with an IndexReport.** You submit a manifest, Clair fetches the layers, scans the contents and returns an IndexReport. The report records what the image contains, which later steps can reuse.
3. **Matching that stays current.** The matcher correlates an IndexReport with vulnerability data. Because matching is separate from indexing, the matcher always gives an up to date report from the stored index.
4. **Notifier for new findings.** The notifier checks whether new vulnerabilities affect indexed manifests. It then acts per configuration, with webhook and messaging options in the config.
5. **Flexible run modes.** Run Clair as an indexer, a matcher or a notifier, or use combo mode to run the parts in one process. Small teams get simplicity and large teams get room to scale.
6. **Registry friendly operation.** Clair works with container registries, uses PostgreSQL with supported migrations, ships as the official container quay.io/projectquay/clair and offers clairctl for submitting manifests from public repositories.

## Use cases

1. **Checking images in a private registry.** Index every stored image, so weak base images surface before many services inherit the same flaw.
2. **Watching old images for new flaws.** Reanalyze an older image when vulnerability data changes, without rebuilding first.
3. **Reviewing a base image choice.** Compare candidate base containers and pick the one with fewer known problems.
4. **Supporting a release gate.** Hold a build when a serious known vulnerability appears in its image.
5. **Auditing a shared image library.** Scan images many teams depend on, then assign fixes to each owner.
6. **Checking a public image before use.** Submit a manifest with clairctl and read the report before trusting the image.
7. **Alerting owners about new findings.** The notifier sends a webhook or message when new data affects an indexed manifest.
8. **Planning patch work.** Group findings by package and base system, then patch shared layers that clear the most findings.

## Best for

1. **Registry operators.** Clair was built to work with container registries, and named registries already use it. It fits a service that stores images for many users or teams.
2. **Platform teams.** Teams that run shared infrastructure can index images once and match them again and again as vulnerability data changes.
3. **Security teams.** The notifier and the up to date matching help a security team track new findings across images that are already stored.
4. **Teams that want open software.** Clair is free under the Apache 2.0 license, runs on Linux and uses PostgreSQL, so a team can host and inspect it without a paid tier.

## How to use Clair

1. **Plan the setup.** Decide whether combo mode in one process is enough, or whether indexer, matcher and notifier should run apart. Prepare PostgreSQL for storage.
2. **Run the official container.** Start Clair from quay.io/projectquay/clair with your configuration. Keep the configuration in version control so changes stay visible and reviewable.
3. **Submit a manifest for indexing.** Send an image manifest to the indexer, or use clairctl to submit a manifest from a public repository. Clair fetches the layers and scans the contents.
4. **Read the IndexReport and the match report.** Check what was found in the base system, the packages and the languages. Note the severity and the affected package for each finding.
5. **Act and recheck.** Update the weak package or base image, rebuild, index the new image and confirm the finding is gone. Keep the notifier on so new data can flag stored images later.

## How to get the best results

1. **Index every image you store.** A scanner only protects what it can see. Index images when they enter the registry, not after an incident forces a search.
2. **Keep vulnerability data fresh.** The value of Clair grows when its data is current. A stale database gives a clean looking report that means very little.
3. **Use the notifier.** Turn on webhook or messaging options so new findings reach owners without someone polling reports by hand each day.
4. **Fix shared layers first.** Many findings come from one base image. Updating that base can clear problems across dozens of services in one move.
5. **Compare scanners with care.** Results may differ from other tools because data sources, matching and package coverage differ. Read the finding itself before you judge which tool is right.

## Prompts to try

Clair has no prompt box, so these prompts are for a separate chatbot. Use them to plan your setup and your response process. Replace the bracketed parts with your own details.

1. **Plan the rollout.** "We run a container registry for [number] teams. Make a rollout plan for Clair with combo mode first, then split modes later, and list the risks at each step."
2. **Write a response rule.** "Draft a short policy for what our team does when Clair reports a critical vulnerability in a stored image, with owners and time limits."
3. **Explain a finding.** "Explain in plain words what a vulnerability in a base operating system package means for a container image, and what fixes are possible."
4. **Compare scanner reports.** "Two scanners disagree about one image. List the questions we should ask about data sources, matching and package coverage before we decide."

## Pros and cons

**Pros:** Free and open under Apache 2.0. Built for registries and used by quay.io and the Red Hat Container Catalog. Separate indexing and matching keep reports current without rereading the entire image. The notifier warns owners about new findings. Run modes scale from one process to split services.

**Cons:** Clair is a server tool, so it needs hosting, configuration and a database. Static analysis does not run the image, so it cannot prove runtime safety. Results may differ from other tools. Supported base containers are a defined list, so check coverage before you rely on it.

## Pricing

Clair is free. It is open software under the Apache 2.0 license, with no paid tier from the project. You pay only for your own hosting. Facts checked on 12 December 2026. If a vendor sells support around Clair, that price belongs to the vendor.

## Responsible use

Treat a clean report as one signal, not proof of safety. Static analysis reads image contents without running the image. It cannot prove runtime safety, and it cannot see flaws in your application logic, weak passwords or bad configuration. Pair Clair with code review and runtime monitoring. Tell owners what was found, give a fix path and deadline, and recheck after the rebuild. Control access to scan data, since a list of weak images helps an attacker too.

## Clair vs alternatives

**Trivy** is a popular scanner many teams run in build pipelines and on single machines. Clair leans toward registry side scanning, where stored images are indexed once and matched again as data changes.

**Grype** is another scanner for container images and filesystems. It suits quick checks in development and pipelines. Clair suits a standing service beside a registry, with a notifier watching indexed manifests over time.

**Harbor** is a container registry, not a direct twin of Clair. A team may choose a registry with scanning built in, or run Clair beside a registry it already has.

Results may differ between these tools because data sources, matching and package coverage differ. State that plainly to your team before anyone treats a difference as an error.

### Compare at a glance

| Feature | Clair | Trivy | Grype | Harbor |
|---|---|---|---|---|
| Main job | Registry side image scanning | Pipeline and local scanning | Image and filesystem scanning | Container registry |
| Free | Yes | Check official site | Check official site | Check official site |
| Paid plans from | No paid tier | Check official site | Check official site | Check official site |
| Best for | Registries and platform teams | Build pipelines | Quick developer checks | Teams needing a registry |
| Prompt box | No | No | No | No |

Check the official site of each tool before you choose, because features and prices change.

## Watch: Clair in action

No verified video is listed here, so none is claimed. Read the official project pages instead, starting with the FAQ at https://clairproject.org/faq/ and the Clair documentation from Project Quay. Those pages explain indexing, matching, the notifier and the supported base containers in the words of the project itself.

## Frequently asked questions

This section is rendered from the frontmatter by the template. Ten questions and answers cover what Clair does, cost, the lack of a prompt box, indexing and matching, static analysis limits, registry use, PostgreSQL, clairctl, differing results and ClairCore.

## Source

Facts checked on 12 December 2026 on the official Clair site and the Project Quay Clair documentation. Supported base containers listed in the docs include Ubuntu, Debian, RHEL, Suse, Oracle, Alpine, AWS Linux, VMware Photon and Python. Official site: https://clairproject.org/faq/
