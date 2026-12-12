---
id: AIT-1021
title: OSV-Scanner
slug: osv-scanner
description: "OSV-Scanner is a free open source tool from Google that finds known vulnerabilities in project dependencies, lockfiles, SBOMs and container images."
category: ai-security-tools
subcategory: Vulnerability Scanning
topics: [vulnerability scanning, dependency security, sbom, container security, devsecops]
entities: [osv-scanner, google, osv.dev]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is OSV-Scanner free?
    a: "Yes. OSV-Scanner is free open source software from Google under the Apache 2.0 licence, with no account needed to run it."
  - q: What does OSV-Scanner scan?
    a: It scans project folders, lockfiles, SBOM files and container images to find known vulnerabilities in the packages they contain.
  - q: Does OSV-Scanner use AI?
    a: No. OSV-Scanner is not AI itself. It reads your package list and matches each package and version against the OSV.dev vulnerability database.
  - q: What is OSV.dev?
    a: OSV.dev is an open database of known vulnerabilities in open source packages. OSV-Scanner is the officially supported command line front end for it.
  - q: Which languages and lockfiles does it support?
    a: "The docs list lockfiles for Go, JavaScript, Python, Rust, Ruby, PHP, Java and more, including package-lock.json, Cargo.lock, go.mod and requirements.txt."
  - q: How do I install OSV-Scanner?
    a: Download a ready made binary for Linux, macOS or Windows from the releases page, use Homebrew, pull the Docker image, or build it with Go.
  - q: Can OSV-Scanner run in a CI pipeline?
    a: "Yes. It is a command line tool, and the docs show use in pipelines and as a commit hook that checks a project before code is committed."
  - q: Can it work without internet access?
    a: "Yes. An offline mode checks packages against local copies of the vulnerability databases that you download and cache in advance."
  - q: What output formats does it support?
    a: It prints a readable report by default and can also write JSON, SPDX and CycloneDX output, plus an HTML report you can serve locally.
  - q: What is the difference between OSV-Scanner and Trivy?
    a: Both are free open source scanners. OSV-Scanner focuses on dependencies and the OSV.dev database. Trivy adds checks for configuration mistakes and secrets.
vendor: Google
officialUrl: https://google.github.io/osv-scanner/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-12
alternatives: [snyk, trivy, grype]
kind: tool
---

## Summary

OSV-Scanner is a free open source vulnerability scanner from Google. It reads the list of packages your project depends on, then checks each package and version against the OSV.dev database of known vulnerabilities. It can scan a project folder, a single lockfile, an SBOM file or a container image. There is no AI in OSV-Scanner and no hosted dashboard. It is a plain command line tool that you run on your own machine or in your own pipeline, and it tells you which of your dependencies have known security flaws so you can update them.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Finds known vulnerabilities in project dependencies, lockfiles, SBOMs and container images |
| Vendor | Google |
| Free plan | Yes, fully free open source software under the Apache 2.0 licence |
| Paid plans | None. There is no paid tier and no account to create |
| AI features | None. It matches packages against a vulnerability database |
| Platforms | Linux, macOS, Windows and Docker, command line only |
| Database | OSV.dev, an open database of known vulnerabilities |
| Official site | https://google.github.io/osv-scanner/ |

## What is OSV-Scanner?

OSV-Scanner is the officially supported command line front end for OSV.dev. OSV.dev is an open database that collects known vulnerabilities in open source packages and stores them in one shared format. OSV-Scanner connects your project to that database. It first extracts the packages your project uses. It then matches those packages against the database and reports the flaws that affect the exact versions you have.

The tool works in two clear steps. Step one is package extraction, where it reads lockfiles, SBOM files, git folders or container images to build a list of packages. Step two is vulnerability matching, where that list is checked against known vulnerability records. The result is a report that names the affected package, the version you use and the flaw that applies to it.

OSV-Scanner is not AI itself. It does not read your code and guess where bugs might be. It does not write fixes for you with a language model. It performs a careful lookup. If a flaw is recorded in the database and your version falls inside the affected range, it reports it. If a flaw is new and not yet recorded, the tool cannot report it. That limit is true of every scanner of this kind, and it is worth knowing before you rely on the results.

The current documentation covers the V2 release. V2 split the tool into subcommands. The scan command checks source projects and container images. A fix command offers guided help with updating vulnerable dependencies in supported projects. The code is public on GitHub.

## Features

1. **Source and lockfile scanning.** Point the tool at a project folder and it finds lockfiles, SBOMs and git folders inside it. You can also name one lockfile directly when you only want to check that file. A recursive flag makes it search every subfolder as well.
2. **Wide language support.** The docs list lockfiles for many ecosystems, including Go, JavaScript, Python, Rust, Ruby, PHP, Java, Dart, Elixir and R. Files such as package-lock.json, yarn.lock, Cargo.lock, go.mod, Gemfile.lock and requirements.txt are all supported.
3. **Container image scanning.** The scan image command extracts package details from a container image and matches them against the database. You can scan an image by name or scan an exported image archive file.
4. **SBOM support.** OSV-Scanner reads SBOM files in SPDX and CycloneDX formats. It can also write results in those formats, which helps when another tool or a customer asks for a package inventory.
5. **Call analysis.** For some languages, the tool can check whether your project actually calls the vulnerable code. This cuts down alerts for flaws that sit in code your project never runs, so your team spends time on real risk first.
6. **Offline mode and licence checks.** An offline flag checks packages against local copies of the databases that you download in advance. A licences flag reports the licences in your dependencies and can flag any that fall outside a list you allow.

## Use cases

1. Check a project before release so you do not ship a dependency with a known serious flaw.
2. Run a scan in a CI pipeline on every pull request so new vulnerable packages are caught early.
3. Audit an old project you have inherited to see how much update work it needs.
4. Scan a container image before you deploy it to confirm the base image packages are clean.
5. Check an SBOM sent by a supplier against the database without needing their source code.
6. Review a lockfile change in a pull request to see whether the update added or removed flaws.
7. Produce a JSON or HTML report for a security review, an audit or a customer questionnaire.
8. Scan vendored C and C++ code in a repository, where dependencies are copied in rather than installed by a package manager.

## Best for

1. Developers who want a free dependency check they can run locally in seconds.
2. Small teams that need pipeline security checks without buying a commercial platform.
3. Open source maintainers who want to keep their dependency list clean for their users.
4. Security reviewers who need a report tied to an open database they can inspect themselves.

## How to use OSV-Scanner

1. Install the tool. Download a ready made binary for Linux, macOS or Windows from the releases page on GitHub. Homebrew users can run brew install osv-scanner. You can also pull the Docker image or build the tool from source with Go.
2. Open a terminal in your project folder. Make sure your lockfile is present and up to date, since the scanner reads the versions recorded there.
3. Run a scan of the whole project with the command osv-scanner scan source -r followed by the path to your folder. The tool finds the lockfiles and checks every package it lists.
4. Read the report. Each finding names the package, your version and the vulnerability record. Follow the record to learn how serious the flaw is and which version fixes it.
5. Update the affected packages, run your tests, then scan again. Repeat until the report is clean or until every remaining finding has a clear reason and an owner.

## How to get the best results

1. Keep lockfiles committed and current. The scanner trusts the versions in the lockfile, so a stale lockfile gives you a stale answer.
2. Scan in your pipeline, not just on your laptop. A check that runs on every change catches problems while they are still cheap to fix.
3. Use call analysis where your language supports it. It helps you sort real exposure from noise and keeps alert fatigue low.
4. Save reports in JSON when you need to track findings over time or feed them into another tool. Use the HTML report when you need to share results with people who do not read terminals.
5. Treat a clean scan as one signal, not a guarantee. Pair it with code review, tests and prompt updates, since the database only knows about flaws that have been recorded.

## Prompts to try

OSV-Scanner has no chat box, so use these prompts with an AI assistant and a copy of your report.

1. "Here is an OSV-Scanner report for my [language] project. Group the findings by severity and tell me which three updates I should make first and why."
2. "Explain this vulnerability record [record ID] in plain English. What can an attacker do, and does it matter for a [type of app] that never exposes this feature?"
3. "My scan flags [package name] version [version]. Write a short update plan that covers the upgrade steps, likely breaking changes and the tests I should run."
4. "Turn this scan output into a one page summary for my manager. Cover the number of findings, the worst risks, the fix effort and a suggested deadline for each item."

## Pros and cons

**Pros:** fully free and open source with no account and no scan limits, backed by Google and tied to the open OSV.dev database, broad lockfile support across many languages, container image and SBOM scanning in the same tool, call analysis to reduce noise, and an offline mode for networks with strict rules.

**Cons:** there is no AI help and no hosted dashboard, so tracking and triage are your job. It only finds known vulnerabilities in packages it can identify, so flaws in your own code and unrecorded flaws stay hidden. Some features, such as guided remediation, are still experimental and cover only some ecosystems. You also need to be comfortable with the command line, since there is no graphical interface.

## Pricing

OSV-Scanner is free. It is open source software from Google under the Apache 2.0 licence. There is no paid tier, no account to create and no limit on how often you scan. You download the program and run it on your own machines or in your own pipelines at no cost. Because there is no paid plan, this page lists no starting price.

## Responsible use

Scan only projects and images you own or have clear permission to check. The guided fix command can run your package manager and follow settings inside the project, so only use it on code you trust, and commit or back up your files first. Review every suggested update and run your tests before you ship it, since an update can change behaviour. Share scan reports with care, because a list of your vulnerable packages is useful to an attacker as well as to your team. A clean report does not prove your software is safe.

## OSV-Scanner vs alternatives

Snyk is a commercial security platform with a hosted dashboard, guided fix advice and checks that reach beyond dependencies into your own code. Teams that want tracking, reporting and support in one place often look at Snyk first. OSV-Scanner is simpler and free, but it leaves tracking to you. Check the official Snyk site for current prices, since plans change.

Trivy is a free open source scanner that covers container images, filesystems and repositories, and it adds checks for configuration mistakes and exposed secrets. If you want one tool for several kinds of checks, Trivy is a strong option. OSV-Scanner is narrower and leans on the OSV.dev database, which some teams prefer because the data is open and easy to inspect. Check the official Trivy site for current details.

Grype is a free open source scanner from Anchore that focuses on container images, filesystems and SBOM files, and it pairs closely with the Syft SBOM generator. Grype suits teams that already build SBOMs as part of their release process. OSV-Scanner suits teams that want to scan source folders and lockfiles directly against OSV.dev. Check the official Grype site for current details.

### Compare at a glance

| Tool | Price | Main focus | Dashboard |
|---|---|---|---|
| OSV-Scanner | Free open source | Dependencies, lockfiles, SBOMs and images checked against OSV.dev | No |
| Snyk | Paid plans, check official site | Dependencies and code with hosted tracking | Yes |
| Trivy | Free open source | Images and filesystems plus configuration and secret checks | No |
| Grype | Free open source | Images, filesystems and SBOMs with Syft | No |

## Watch: OSV-Scanner in action

No verified video is listed on this page. The official documentation at https://google.github.io/osv-scanner/ walks through installation, source scanning, image scanning and output formats with commands you can copy and run yourself.

## Frequently asked questions

The questions and answers for this page are rendered from the frontmatter above.

## Source

Official documentation: https://google.github.io/osv-scanner/ and source code at https://github.com/google/osv-scanner, checked 12 December 2026.
