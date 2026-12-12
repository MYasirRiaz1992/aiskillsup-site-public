---
id: AIT-0995
title: Grype
slug: grype
description: "Grype is a free open source scanner from Anchore that finds known vulnerabilities in container images, filesystems and SBOM files from the command line."
category: ai-security-tools
subcategory: Vulnerability Scanning
topics: [vulnerability scanning, container security, sbom, devsecops]
entities: [grype, anchore, syft]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Grype free?
    a: "Yes. Grype is free open source software from Anchore, with no account and no scan limit stated in the official docs."
  - q: What does Grype scan?
    a: Grype scans container images, directories, files, archives, SBOM documents and individual packages for known vulnerabilities.
  - q: Does Grype use AI?
    a: No. Grype matches package names and versions against a database of known vulnerabilities. It has no AI features.
  - q: What is an SBOM and why does Grype use one?
    a: An SBOM lists every package inside an image or project. Grype can scan it directly, which makes repeat scans faster.
  - q: How does Grype work with Syft?
    a: Syft lists the packages in an image or folder and writes an SBOM file. Grype reads that file and reports known vulnerabilities.
  - q: Can Grype run in a CI pipeline?
    a: "Yes. Set a severity threshold with the fail-on flag and the build fails when Grype finds flaws at or above that level."
  - q: Does Grype send my data to a server?
    a: No. Grype runs on your own machine. It needs internet access only to download images and update its vulnerability database.
  - q: Which operating systems does Grype run on?
    a: Linux, macOS through Homebrew, and Windows through winget. It is a single program with no external dependencies.
  - q: What output formats does Grype support?
    a: A readable table by default, plus JSON, SARIF and custom output through Go templates.
  - q: What is the difference between Grype and Trivy?
    a: Both are free open source scanners. Grype focuses on images, filesystems and SBOMs with Syft. Trivy adds configuration and secret scanning.
vendor: Anchore
officialUrl: https://github.com/anchore/grype
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [trivy, snyk, nuclei]
kind: tool
---

## Summary

Grype is a free open source vulnerability scanner from Anchore. It checks container images, folders, archives and SBOM files for packages with known security flaws, then prints what it found, how serious each flaw is, and which version fixes it. There is no AI in Grype and no hosted dashboard. It is a focused local tool, and it pairs with Syft, Anchore's SBOM generator, for fast repeat scans in pipelines.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Finds known vulnerabilities in container images, filesystems and SBOM files |
| Vendor | Anchore |
| Free plan | Yes, fully free open source software |
| Paid plans | No paid Grype tier. Anchore offers commercial support by contact, with no public price |
| AI features | None. Grype matches packages against a vulnerability database |
| Platforms | Linux, macOS, Windows, command line only |
| Output formats | Table, JSON, SARIF and custom templates |
| Official site | https://github.com/anchore/grype |
| Facts checked on | 12 December 2026 |

## What is Grype?

Grype is a command line scanner built by Anchore. It answers one question: does this image or folder contain packages with known vulnerabilities? It catalogs the packages it finds, then compares each name and version against a database of known flaws from public security advisories.

Each row of the report names the package, the installed version, the fixed version when one exists, the vulnerability identifier and a severity rating. Grype also shows an EPSS score, which estimates the chance a flaw will be exploited, and a combined risk score. Flaws in the CISA Known Exploited Vulnerabilities catalog are marked in the output.

Grype works with Syft, Anchore's companion tool. Syft creates an SBOM, a list of every package in an image or project. Grype can scan that SBOM directly, so you generate the package list once and rescan it as new flaws are published.

Grype is not an AI tool. It does not explain flaws in chat or fix anything for you, and it does not test a running website. It reports known vulnerabilities in packages it can identify.

## Features

1. **Image and filesystem scanning.** Scan images from a registry or local Docker, Podman or containerd, or scan a directory or archive. Grype detects the target type in most cases.
2. **SBOM scanning.** Read Syft JSON, SPDX and CycloneDX SBOMs from disk or piped input, for fast repeat scans.
3. **Risk based sorting.** Results sort by a risk score combining severity, EPSS exploitation probability and known exploitation data.
4. **Fix information.** Each finding shows the fixed version when available. You can filter to findings with a fix ready.
5. **Pipeline controls.** The fail-on flag stops a build at a chosen severity. Anchore also provides a GitHub Action.
6. **Flexible output.** Table for people, JSON for tools, SARIF for code scanning platforms, and Go templates for custom reports.

## Use cases

1. **Checking an image before release.** Scan the image you are about to ship and fix Critical and High findings first.
2. **Blocking risky builds.** Add Grype to your pipeline with a High threshold so serious known flaws stop the build.
3. **Rescanning stored SBOMs.** Keep an SBOM for every release, then scan the stored files when a new flaw is announced.
4. **Auditing a base image.** Scan two base images and choose the one with fewer serious findings.
5. **Checking a project folder.** Scan a local checkout to see whether its dependencies carry known flaws.
6. **Answering a customer question.** Export the JSON report and share a clear summary of what you scanned and fixed.
7. **Testing a single package.** Check one library version through a package URL to judge how urgent an upgrade is.
8. **Watching for end of life systems.** Grype warns when packages come from an operating system release that no longer receives security updates.

## Best for

1. **Developers who ship containers.** One command shows known flaws with the fix version beside each finding.
2. **DevOps and platform teams.** SBOM scanning, severity thresholds and SARIF output fit automated pipelines.
3. **Small teams with no security budget.** Grype is free, local and needs no account.
4. **Teams that use Syft.** Both tools come from Anchore and share the same scan targets.

## How to use Grype

1. **Install Grype.** Use the official Anchore script on Linux, Homebrew on macOS, or winget on Windows.
2. **Scan an image.** Run grype with an image name, for example grype alpine:latest. The first run downloads the vulnerability database.
3. **Read the table.** Start at the top, where the highest risk findings sit, and note each fixed version.
4. **Rescan through an SBOM.** Generate an SBOM with Syft once, then scan that file for fresh results.
5. **Add it to your pipeline.** Set a severity threshold with the fail-on flag and save the JSON or SARIF report.

## How to get the best results

1. **Keep the database fresh.** Grype only reports flaws its database knows about, so let it update regularly.
2. **Scan what you ship.** Scan the final image, not just the source folder, because the image holds the packages users really run.
3. **Fix by risk.** Clear Critical and High findings with fixes first, then work down the risk sorted list.
4. **Store SBOMs.** Keep an SBOM with every release so past releases can be rescanned at once.
5. **Record exceptions.** Use ignore rules or VEX documents for accepted risks, with a reason and a review date.

## Prompts to try

Grype takes commands, not prompts, because it has no AI features. Use these prompts with an AI assistant to act on a report.

1. **Explain a finding.** "Explain this Grype finding in plain words: [paste the row]."
2. **Plan the fixes.** "Group these Grype findings by package and list the smallest upgrades that clear Critical and High rows: [paste report]."
3. **Draft a pipeline step.** "Write a GitHub Actions step that runs Grype, fails on High or above, and uploads SARIF."
4. **Write a customer summary.** "Turn this Grype summary into a short note on what we scanned, found and fixed: [paste summary]."

## Pros and cons

**Pros:** fully free and open source with no account or scan limits, fast local scans that send no data to external services, strong SBOM support across Syft JSON, SPDX and CycloneDX, risk based sorting with EPSS and known exploitation markers, and clean pipeline controls through severity thresholds and SARIF output.

**Cons:** there is no AI help and no hosted dashboard, so triage and tracking are your job. Grype only finds known vulnerabilities in packages it can identify, so it will miss flaws in custom code and anything absent from its database. Results for end of life operating systems can be incomplete. You also need comfort with the command line, since there is no graphical interface.

## Pricing

Grype is free. It is open source software from Anchore, and the official docs describe no paid tier, no account requirement and no scan limits. You download the program and run it on your own machines or in your own pipelines at no cost.

Anchore offers commercial support options for Grype and Syft. The project page invites you to contact Anchore for details, and no public price was listed when this page was checked on 12 December 2026. Because no price is published, this page lists no starting price. If your team needs a support contract, ask Anchore directly and compare the quote with the cost of supporting the tool yourselves.

## Responsible use

Only scan images, folders and systems you own or have permission to test. Treat reports as sensitive, since they reveal weak points. If you find a serious flaw in another product, report it privately and allow time for a fix. A clean scan means no known flaws were found in identified packages. It is not proof that your software is safe.

## Grype vs alternatives

**Trivy** is the closest free rival. It also checks configuration files and hunts for exposed secrets. Choose Trivy for one broad scanner. Choose Grype when your workflow centers on Syft SBOMs and focused vulnerability reporting.

**Snyk** is a hosted commercial platform with a free tier, a web dashboard and fix guidance. Choose Snyk for managed tracking across many projects. Choose Grype for a free local tool with no account.

**Nuclei** tests running systems with community templates. Choose Nuclei to probe live services you may test. Choose Grype to check packages inside images and files.

### Compare at a glance

| Feature | Grype | Trivy | Snyk | Nuclei |
|---|---|---|---|---|
| Type | Local command line scanner | Local command line scanner | Hosted platform with CLI | Template based network scanner |
| Free option | Yes, fully free open source | Yes, fully free open source | Yes, free tier with limits | Yes, free open source |
| Main focus | Known flaws in images, filesystems and SBOMs | Vulnerabilities, configuration and secrets | Code, dependency and container security | Checks against running systems |
| SBOM scanning | Yes, Syft JSON, SPDX and CycloneDX | Yes | Through its platform features | No |
| Dashboard | No | No | Yes | No |
| Best for | SBOM based pipeline scanning | One broad local scanner | Teams that want managed tracking | Testing live services with permission |

## Watch

No verified video is listed on this page. For official guidance, read the Anchore open source documentation and the project page at [github.com/anchore/grype](https://github.com/anchore/grype), which cover installation, scan targets and pipeline use.

## Frequently asked questions

### Is Grype free?

Yes. Grype is free open source software from Anchore, with no account and no scan limit stated in the official docs.

### What does Grype scan?

Grype scans container images, directories, files, archives, SBOM documents and individual packages for known vulnerabilities.

### Does Grype use AI?

No. Grype matches package names and versions against a database of known vulnerabilities. It has no AI features.

### What is an SBOM and why does Grype use one?

An SBOM lists every package inside an image or project. Grype can scan it directly, which makes repeat scans faster.

### How does Grype work with Syft?

Syft lists the packages in an image or folder and writes an SBOM file. Grype reads that file and reports known vulnerabilities.

### Can Grype run in a CI pipeline?

Yes. Set a severity threshold with the fail-on flag and the build fails when Grype finds flaws at or above that level.

### Does Grype send my data to a server?

No. Grype runs on your own machine. It needs internet access only to download images and update its vulnerability database.

### Which operating systems does Grype run on?

Linux, macOS through Homebrew, and Windows through winget. It is a single program with no external dependencies.

### What output formats does Grype support?

A readable table by default, plus JSON, SARIF and custom output through Go templates.

### What is the difference between Grype and Trivy?

Both are free open source scanners. Grype focuses on images, filesystems and SBOMs with Syft. Trivy adds configuration and secret scanning.

## Source

Facts checked on 12 December 2026 against the official Anchore open source documentation at https://oss.anchore.com and the official Grype project page at https://github.com/anchore/grype. Check the official project page for the latest release and install options before you rely on this page.
