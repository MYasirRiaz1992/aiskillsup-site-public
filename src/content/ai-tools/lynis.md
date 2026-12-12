---
id: AIT-1047
title: Lynis
slug: lynis
description: "Lynis is a free open source security auditing tool from CISOfy that scans Linux, macOS and Unix systems and suggests hardening steps."
category: ai-security-tools
subcategory: Security Auditing
topics: [security auditing, hardening, compliance, linux]
entities: [lynis, cisofy]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Lynis free?"
    a: "Yes. Lynis is free and open source under the GPL license. CISOfy sells Enterprise for central reporting and support."
  - q: "What systems does Lynis support?"
    a: "Linux, macOS and Unix based systems such as FreeBSD, OpenBSD, NetBSD, Solaris, AIX and HP-UX, plus devices like Raspberry Pi."
  - q: "Is Lynis an AI tool?"
    a: "No. Lynis runs fixed modular tests written as shell scripts. Each test has an identifier and checks a known control."
  - q: "Does Lynis fix problems for me?"
    a: "No. It reports warnings and suggestions. You decide which changes fit your system and apply them yourself."
  - q: "What is the hardening index?"
    a: "It is a summary score of how hardened the system looks. It helps track progress between audits, but it is not a guarantee of safety."
  - q: "Can Lynis help with compliance?"
    a: "Yes. CISOfy says tests draw on CIS benchmarks, NIST and NSA guidance, OpenSCAP data and vendor guides."
  - q: "Do I need to install Lynis?"
    a: "Not always. You can extract the tarball and run it, or install a package, use Homebrew, or clone from GitHub."
  - q: "What does Enterprise add?"
    a: "Central management, dashboards, reporting, extra plugins, hardening plans and compliance views across many systems."
  - q: "How much is Lynis Enterprise?"
    a: "The SaaS option is listed at $3 per system per month on a one year subscription. Self hosted pricing is by quote."
  - q: "Will Lynis break my system?"
    a: "The audit itself is read focused and low risk. Risk comes from applying suggestions without testing, so change one setting at a time."
vendor: CISOfy
officialUrl: https://cisofy.com/lynis/
pricing:
  free: true
  from: 3
  currency: USD
platforms: [linux, macos, cli]
factsCheckedOn: 2026-12-12
alternatives: [wazuh, trivy, checkov]
kind: tool
---

## Summary

Lynis is a free security auditing tool for Linux, macOS and Unix based systems. You run it on the machine itself, and it performs hundreds of checks on configuration, accounts, services, file permissions and more. The report lists warnings and suggestions, so you can harden the system step by step.

Lynis is open source under the GPL license and has been available since 2007, according to CISOfy. It is not AI. It is a modular shell script tool with fixed tests, each with its own identifier. CISOfy sells Lynis Enterprise for central reporting across many systems, while the audit tool itself stays free.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Audits a host and suggests hardening steps |
| Vendor | CISOfy |
| Price | Free open source, Enterprise from $3 a system a month |
| Runs on | Linux, macOS and Unix based systems |
| License | GPL |
| Best first step | Run one audit on a test server |
| Official site | https://cisofy.com/lynis/ |
| Facts checked on | 12 December 2026 |

## What is Lynis?

Lynis runs on the host, not across the network. That gives it a deeper view than a network scanner. It can read configuration files, check which services are enabled, review account settings, and test file permissions directly. CISOfy notes this host based approach is faster and far less likely to disturb business services.

Scanning is modular and opportunistic. Lynis detects the operating system and the software present, then runs tests that fit what it found. If Apache is installed, Apache tests run. If certificates appear, they get checked too. Each test has a unique identifier, so you can disable a test that is too strict for your environment and document why.

Results land in two places. The screen shows a summary with warnings, suggestions and a hardening index. A log file holds technical detail, and a report file stores findings for later review or upload. Plugins collect extra data, and the Enterprise suite adds central management, reporting and compliance views across many systems.

## Features

1. **Hundreds of host checks.** Tests cover accounts, authentication, services, kernel settings, file permissions, logging and more, each with a clear identifier.
2. **Warnings and suggestions.** Findings are split into warnings that need attention and suggestions that raise the bar, so triage stays practical.
3. **Hardening index.** A single score summarises how hardened the system looks, which helps track progress between audits over time.
4. **Compliance support.** Tests draw on sources such as CIS benchmarks, NIST and NSA guidance, OpenSCAP data and vendor guides, per CISOfy.
5. **Plugins and custom tests.** Add plugins for extra data collection, or write your own tests in shell or another language for house rules.
6. **Enterprise reporting.** The paid suite collects results centrally with dashboards, hardening plans and compliance reporting for fleets of systems.

## Use cases

1. **Hardening a new server.** An administrator audits a fresh Linux server before launch and works through warnings on SSH, updates and logging.
2. **Daily health scans.** A small team schedules Lynis on key hosts and reviews new warnings each morning before they become incidents.
3. **Preparing for compliance.** An auditor runs Lynis ahead of a PCI or HIPAA review to find gaps while there is still time to fix them.
4. **Checking a Docker image.** A developer audits the base image behind an app and removes weak defaults before the image ships.
5. **Reviewing a client system.** A consultant runs a read only audit on a client server and turns suggestions into a prioritised hardening plan.
6. **Tracking progress.** Monthly audits show the hardening index rising as fixes land, which gives managers a simple progress signal.
7. **Auditing small devices.** Lynis also runs on systems such as Raspberry Pi and storage devices, so home labs and edge kit get checked too.
8. **Testing after changes.** After a big configuration change, a fresh audit confirms nothing important was weakened by accident.

## Best for

1. **System administrators.** Daily scans surface new weaknesses early, and suggestions read like a practical checklist.
2. **IT auditors.** Reports and test identifiers make findings easy to discuss, assign and recheck.
3. **Developers.** Auditing images and deployed apps catches weak defaults before customers meet them.
4. **Small teams.** The free tool covers single systems well, and Enterprise pricing per system stays modest.

## How to use Lynis

1. **Install or unpack Lynis.** Use your distribution package, the CISOfy repository, a tarball, Homebrew, or a Git clone. Installation is optional, since you can run it from an extracted folder.
2. **Run a system audit.** Start the audit command on a test machine first. Lynis detects the system, runs its tests, and prints a summary.
3. **Read warnings first.** Warnings mark the most pressing issues. Open the log for detail, and note the test identifier for each finding.
4. **Apply fixes one at a time.** Change one setting, confirm the service still works, then move on. Keep notes so changes can be undone.
5. **Audit again and compare.** Rerun Lynis and watch warnings fall and the hardening index rise. Save reports to show progress over time.

## How to get the best results

1. **Use the latest release.** Distribution packages can lag behind. CISOfy offers its own repository and tarballs so tests stay current.
2. **Run with enough rights.** Some checks need administrator access to read protected files. Limited runs still help, but full audits see more.
3. **Tune tests to your context.** Disable tests that clash with a deliberate design choice, and record the reason in your profile.
4. **Fix causes, not scores.** Chasing the hardening index alone can break services. Understand each suggestion before applying it.
5. **Schedule repeat audits.** A single audit is a snapshot. Regular runs catch drift, new services and forgotten test accounts.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Explain findings.** "Explain these Lynis warnings in plain words and rank the fixes by risk: [paste warnings]." Good after a first audit.
2. **Plan hardening.** "Plan a safe hardening sequence for a small Linux web server, one change at a time." Good before touching production.
3. **Write a summary.** "Turn this Lynis report summary into a short note for my manager with next steps: [paste summary]." Good for sharing progress.
4. **Learn a test.** "What does this Lynis test check, and why does it matter on a public server: [paste test ID]." Good for building understanding.

## Pros and cons

**Pros:** Free and open source since 2007, deep host based checks, clear warnings and suggestions, a hardening index for tracking, and broad Unix support. It runs with almost no dependencies.

**Cons:** It audits one host at a time in the free version, so fleets need Enterprise or your own collection. Suggestions need judgement, the free version has no support or warranty, and Windows is not supported.

## Pricing

Lynis itself is free and open source software under the GPL license. CISOfy lists the price as 0 USD and offers packages, tarballs and a GitHub clone at no cost.

Lynis Enterprise is the paid layer for central management and reporting. The official pricing page lists the SaaS option at $3 per system per month, with subscriptions running for one year and no auto renewal. A self hosted Enterprise option is priced by quote, with volume discounts for larger estates.

## Responsible use

Run Lynis on systems you own or are hired to audit, and treat reports as sensitive because they list weaknesses. Apply hardening changes carefully, one at a time, with backups and a way back. A suggestion is guidance, not an order, and some settings can break the services your users need.

## Lynis vs alternatives

**Wazuh.** Wazuh monitors endpoints and logs continuously from a central platform. Lynis is a focused audit you run on a host to judge its hardening.

**Trivy.** Trivy scans images, filesystems and repositories for known vulnerabilities and secrets. Lynis checks how the running system is configured.

**Checkov.** Checkov scans infrastructure code before deployment for risky settings. Lynis audits the live host after deployment.

### Compare at a glance

| Feature | Lynis | Wazuh | Trivy | Checkov |
| --- | --- | --- | --- | --- |
| Free plan | Yes, fully free tool | Yes, open source | Yes, open source | Yes, open source |
| Paid plans from | $3 a system a month Enterprise | Check official site | Check official site | Check official site |
| Main job | Host security auditing | Monitoring and SIEM | Vulnerability scanning | Infrastructure code checks |
| Runs where | On the host itself | Agents and server | Local or pipeline | Local or pipeline |
| Windows support | No | Yes | Yes | Yes |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Lynis in action

CISOfy publishes a get started guide and documentation for Lynis on its official site. Follow that guide for your first audit, then read the controls list for tests you want to understand. No video length was verified for this page, so no video is embedded here.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering price, free use, main features, limits and safe use.

## Source

Facts and prices checked 12 December 2026 on the official CISOfy Lynis and pricing pages: https://cisofy.com/lynis/
