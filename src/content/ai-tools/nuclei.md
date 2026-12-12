---
id: AIT-0971
title: Nuclei
slug: nuclei
description: "Nuclei is a free open source vulnerability scanner from ProjectDiscovery that uses YAML templates to find CVEs and misconfigurations fast."
category: ai-security-tools
subcategory: Vulnerability Scanning
topics: [vulnerability-scanning, security-testing, templates]
entities: [nuclei, projectdiscovery]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Nuclei?"
    a: "Nuclei is a fast and customizable vulnerability scanner from ProjectDiscovery. It uses YAML templates, and each template describes one security check with matchers that decide if a finding is real."
  - q: "Is Nuclei free?"
    a: "Yes. The Nuclei scanner is free and open source under the MIT licence. ProjectDiscovery also offers a cloud service with a free single seat option with limited usage reported, and paid cloud prices should be checked on the official site."
  - q: "What can Nuclei find?"
    a: "Nuclei can find known CVEs, misconfigurations, exposed panels, default credentials and technology fingerprints. What it finds depends on the templates you choose to run."
  - q: "How many Nuclei templates are there?"
    a: "December 2026 readings reported over 11,000 template files in the community template library, with over 3,500 tagged cve. The library grows as the community adds new checks, so check the current count on the official site."
  - q: "Which protocols does Nuclei support?"
    a: "Nuclei supports checks over HTTP, DNS, TCP, SSL and WHOIS, and it can also use a headless browser for checks that need a real browser to load a page."
  - q: "How do I install Nuclei?"
    a: "You can install Nuclei with Go, download a prebuilt binary from the GitHub releases, or use Homebrew on macOS. The official quickstart guide walks through each option step by step."
  - q: "Can Nuclei run in a CI pipeline?"
    a: "Yes. Nuclei is often run in CI pipelines so that new code and new deployments are scanned as part of the build, and serious findings can be flagged before a release goes live."
  - q: "What is ProjectDiscovery Cloud?"
    a: "ProjectDiscovery Cloud is the hosted service built around Nuclei. It adds asset discovery, continuous monitoring, scheduled scans and alerts by email, Slack and Teams, so teams do not have to run the scanner themselves."
  - q: "Do I need permission to scan with Nuclei?"
    a: "Yes. Only scan systems you own or systems where you have clear written permission to test. Scanning systems without permission can break the law and can harm other people."
  - q: "How is Nuclei different from Shodan and Censys?"
    a: "Shodan and Censys search data they have already collected about devices and services on the internet. Nuclei runs active checks against targets you choose, using templates you control, so it tests your own systems directly."
vendor: ProjectDiscovery
officialUrl: https://docs.projectdiscovery.io/quickstart
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [intruder, censys, shodan]
kind: tool
---

## Summary

Nuclei is a fast and customizable vulnerability scanner from ProjectDiscovery. It checks websites, servers and services for known security problems, using small template files written in YAML. Each template describes one check, and the scanner runs the checks you choose against the targets you choose. The scanner is free and open source under the MIT licence. A large community template library means you can start scanning in minutes, and you can write your own templates too. ProjectDiscovery Cloud adds hosting, scheduling and alerts. Used with permission, Nuclei helps teams find weak spots before attackers do.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Vulnerability scanning with YAML templates |
| Vendor | ProjectDiscovery |
| Free plan | Yes, the scanner is free and open source under the MIT licence |
| Paid plans | ProjectDiscovery Cloud, check the official site for current prices |
| Template library | Over 11,000 template files reported in December 2026 readings |
| Protocols | HTTP, DNS, TCP, SSL, WHOIS and headless browser |
| Platforms | Linux, macOS and Windows |
| Official site | https://docs.projectdiscovery.io/quickstart |
| Facts checked on | 12 December 2026 |

## What is Nuclei?

Nuclei looks for known security weaknesses in systems you point it at, and reports what it finds so you can fix the problems. It was built by ProjectDiscovery, a company known for open source security tools.

The heart of Nuclei is the template. A template is a small YAML file that describes one check. It says what request to send, what response to look for, and how to decide if the target has the problem. Those decision rules are called matchers. Because each check lives in its own file, templates are easy to read, share and write. You write a template, and Nuclei can run it.

This design explains why Nuclei grew so fast. When a new vulnerability is published, someone in the community can write a template and share it. December 2026 readings reported over 11,000 template files in the community library, with over 3,500 tagged cve. That figure is reported rather than guaranteed, and the library keeps growing.

Nuclei is not limited to web pages. It supports HTTP, DNS, TCP, SSL and WHOIS, and it can use a headless browser when a check needs a real browser. With the right templates it can find CVEs, misconfigurations, exposed panels, default credentials and technology fingerprints.

Nuclei is a command line tool. You run it in a terminal, give it targets and templates, and read the findings. That shape makes it easy to automate and to run inside CI pipelines. ProjectDiscovery Cloud adds asset discovery, continuous monitoring, scheduled scans and alerts for teams that do not want to run the tool themselves.

## Features

1. **YAML templates.** Every check is a readable YAML file with matchers that decide if a finding is real. You can read a template before you run it, change it for your needs, or write a new one from scratch.
2. **A large community library.** December 2026 readings reported over 11,000 template files, with over 3,500 tagged cve. New checks for new vulnerabilities can be shared quickly, so the library stays current.
3. **Many protocols.** Nuclei checks targets over HTTP, DNS, TCP, SSL and WHOIS, and it can drive a headless browser for pages that need scripts to load before a check can work.
4. **Wide coverage of problem types.** Templates look for CVEs, misconfigurations, exposed panels, default credentials and technology fingerprints, so one scan can cover many kinds of weakness.
5. **Fast and customizable runs.** You choose the targets, the templates, the tags and the severity levels. A quick scan can run a small set of critical checks, while a deep scan can run the full library.
6. **Automation and cloud options.** Nuclei runs in CI pipelines for scanning during builds, and ProjectDiscovery Cloud adds asset discovery, continuous monitoring, scheduled scans and alerts by email, Slack and Teams.

## Use cases

1. **Checking your own websites.** A small business owner scans the company website after an update to see if a known vulnerability or an exposed admin panel has appeared.
2. **Testing a new release.** A development team adds Nuclei to the CI pipeline, so every build is scanned and serious findings are flagged before the release goes live.
3. **Bug bounty hunting.** A researcher with permission from a bug bounty program runs selected templates against in scope targets to find known issues quickly and report them with evidence.
4. **Watching many assets.** A security team with hundreds of domains uses scheduled scans and alerts, so a new exposed service is noticed soon after it appears.
5. **Verifying a fix.** After patching a vulnerability, an engineer runs the same template again to confirm the problem is gone and the fix really worked.
6. **Learning security testing.** A student reads templates to understand how a check works, then writes a simple template for a test system in a lab.
7. **Checking configuration.** An administrator scans servers for misconfigurations and default credentials that are easy to miss during manual setup.
8. **Mapping technology in use.** A team fingerprints the software running across its estate, so it knows where an old version needs attention first.

## Best for

1. **Security teams.** The template library, the speed and the automation options suit teams that scan many systems on a regular schedule.
2. **Developers and DevOps engineers.** Running Nuclei in a CI pipeline brings security checks into the normal build process, close to the code.
3. **Bug bounty hunters.** Fast targeted checks against in scope systems help researchers find and prove known issues with clear evidence.
4. **Learners and small teams.** The scanner is free, the templates are readable, and the official quickstart guide makes a first scan simple to run.

## How to use Nuclei

1. **Install the scanner.** Install Nuclei with Go, download a prebuilt binary from the GitHub releases, or use Homebrew on macOS. The official quickstart guide at https://docs.projectdiscovery.io/quickstart covers each option.
2. **Get the templates.** Download the community template library, or let Nuclei fetch it for you. Read a few templates first so you understand what a check does before you run it.
3. **Choose targets you may test.** List only systems you own or systems where you have clear written permission. Start with one test system while you learn the output.
4. **Run a focused scan.** Pick templates by tag or severity, for example only critical cve checks, and run the scan. A focused first run is faster and the results are easier to read.
5. **Read, fix and rescan.** Work through the findings, fix the real problems, and run the same templates again to confirm each fix. Save the output so you can compare scans over time.

## How to get the best results

1. **Start narrow, then widen.** Begin with high severity templates on a small set of targets. Once you trust the process, widen the scan to more templates and more systems.
2. **Keep templates current.** New vulnerabilities appear every week, and the community library grows with them. Update your templates often so new checks are included in your scans.
3. **Read templates before running them.** A template tells you exactly what request it sends and what it looks for. Reading first avoids surprises and helps you explain findings to others.
4. **Tune for false alarms.** No scanner is perfect. Check each finding by hand before you act, and adjust matchers or template choices when a check keeps firing on a safe system.
5. **Automate the routine scans.** Put regular scans in a CI pipeline or on a schedule, and send alerts where your team already works, such as email, Slack or Teams through the cloud service.

## Prompts to try

Nuclei itself is a scanner, not a chatbot, but an AI assistant can help you write templates and understand findings. Replace the bracketed parts with your own details, and always check the output before you run or share it.

1. **Draft a template.** "Write a Nuclei YAML template that checks if [path] on a website returns a page containing [text]. Explain each part of the template in plain words." Good for learning the template format.
2. **Explain a finding.** "Explain this Nuclei finding in plain English, say how serious it is, and list the steps to fix it: [paste finding]." Good for turning scanner output into a clear action list.
3. **Plan a scan.** "I own a small website built with [technology]. Suggest which Nuclei template tags and severity levels I should run first, and why." Good for planning a focused first scan.
4. **Write a report summary.** "Turn these Nuclei findings into a short report for a manager, grouped by severity, with one clear fix for each group: [paste findings]." Good for sharing results with non technical readers.

## Pros and cons

**Pros:** the scanner is free and open source under the MIT licence, so there is no cost to start. Templates are readable YAML files, which makes checks transparent and easy to customize. The community library is large, with over 11,000 template files reported in December 2026 readings. Nuclei is fast, supports many protocols, runs on Linux, macOS and Windows, and fits into CI pipelines.

**Cons:** Nuclei is a command line tool, so beginners must be comfortable in a terminal or use the cloud service. Scan quality depends on template choice, and a careless full library run can be slow and noisy. Findings need human checking, because false alarms happen and a clean scan never proves a system is safe. Active scanning can put load on fragile systems. Paid cloud prices conflicted across December 2026 sources, so check the official site before you budget.

## Pricing

The Nuclei scanner is free. It is open source under the MIT licence, and you can install it with Go, from prebuilt binaries on GitHub releases, or with Homebrew, at no cost. The community template library is also shared freely by its contributors.

ProjectDiscovery Cloud is the paid hosted service built around the scanner. It adds asset discovery, continuous monitoring, scheduled scans and alerts by email, Slack and Teams. December 2026 readings reported a free single seat option with limited usage. Paid cloud prices conflicted across December 2026 sources, so this page does not state a figure. Check the official site for current cloud pricing before you buy, because prices and plan limits change.

## Responsible use

Only scan systems you own or systems where you have clear written permission to test. That rule has no exceptions. Scanning without permission can break the law, disrupt services other people depend on, and cause real harm. In a bug bounty program, stay inside the defined scope, and stop and ask when unsure. Use gentle settings on production systems, agree scan windows with the owner, and report problems privately first. Give the owner time to fix the issue, and never publish details that would help attackers hurt others.

## Nuclei vs alternatives

**Intruder** is a hosted vulnerability scanner aimed at teams that want scanning handled for them, with a friendly interface and guided results. Nuclei gives you direct control through templates and the command line, and the scanner itself is free. Choose Intruder for a managed service feel, and choose Nuclei when you want to run, read and customize your own checks.

**Censys** collects and searches data about devices and services across the internet, so you can look up what is exposed without sending your own probes. Nuclei runs active checks against targets you choose, using templates you control. Choose Censys to search existing internet wide data, and choose Nuclei to test your own systems directly and confirm a fix.

**Shodan** is a search engine for internet connected devices and services, useful for seeing what the world can see about an address or a product. Nuclei is a scanner you run yourself, focused on finding specific weaknesses with specific checks. Choose Shodan for discovery from collected data, and choose Nuclei for active testing of systems you own or may test.

### Compare at a glance

| Feature | Nuclei | Intruder | Censys | Shodan |
| --- | --- | --- | --- | --- |
| Main job | Active vulnerability scanning with templates | Hosted vulnerability scanning | Search of collected internet data | Search of connected devices and services |
| Free option | Yes, free open source scanner | Check official site | Check official site | Check official site |
| Paid plans from | Check official site | Check official site | Check official site | Check official site |
| Custom checks | Yes, write your own YAML templates | Check official site | Check official site | Check official site |
| Runs in CI pipelines | Yes | Check official site | Check official site | Check official site |
| Best for | Teams that want control and automation | Teams that want a managed scanner | Looking up exposed assets in collected data | Seeing what the internet can see |

Prices checked 12 December 2026 where stated. Rival prices are shown as check official site, because this page does not state figures it could not verify.

## Watch: Nuclei in action

No verified video is listed on this page yet. The official quickstart guide at https://docs.projectdiscovery.io/quickstart is the safest starting point, because it shows the current install steps and first scan commands from ProjectDiscovery itself.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what Nuclei is, the free scanner, template counts, protocols, installation, CI pipelines, the cloud service, permission to scan and the difference from Shodan and Censys.

## Source

Facts checked 12 December 2026 against official ProjectDiscovery pages and December 2026 readings. Template counts are reported figures from those readings, and paid cloud prices conflicted across sources, so no cloud price is stated here. Check the official site before you rely on pricing or counts: https://docs.projectdiscovery.io/quickstart
