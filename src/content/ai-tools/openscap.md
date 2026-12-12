---
id: AIT-1497
title: OpenSCAP
slug: openscap
description: "OpenSCAP checks Linux security settings against SCAP policy rules and reports pass or fail results. It is free and open source software."
category: ai-security-tools
subcategory: Compliance Scanning
topics: [compliance, linux, scap]
entities: [openscap, scap, nist]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is OpenSCAP free?"
    a: "Yes. OpenSCAP is free and open source software. Readings checked on 12 December 2026 list the OpenSCAP Base licence as LGPL 2.1."
  - q: "Is OpenSCAP an AI tool?"
    a: "No. OpenSCAP is not generative AI. It has no prompt box and it does not write text for you. It runs fixed rules from a security policy."
  - q: "What does OpenSCAP check?"
    a: "It checks security configuration settings on a system. It can also examine a system for signs of compromise. It uses rules based on standards."
  - q: "What is SCAP?"
    a: "SCAP is a set of specifications maintained by NIST. OpenSCAP uses those specifications. It mainly processes XCCDF checklist content."
  - q: "Does OpenSCAP include security policies?"
    a: "No. The oscap tool provides no security policies on its own. Content comes separately, commonly from the SCAP Security Guide package."
  - q: "What is a profile in OpenSCAP?"
    a: "A profile selects rules and values for a baseline. You choose a profile before a scan. The scan then checks the rules in that profile."
  - q: "How do I install OpenSCAP?"
    a: "Install the openscap-scanner package. Use dnf on RHEL 8 and newer, CentOS 8 and newer or Fedora. Use apt on Debian 12 or Ubuntu 24.04 and newer, per the manual."
  - q: "What reports can OpenSCAP save?"
    a: "An evaluation can save HTML, ARF or XCCDF results. HTML guides and HTML reports can also be generated from the content."
  - q: "Can OpenSCAP fix problems for me?"
    a: "It can generate bash remediation scripts from a profile. You must review and test any script before you use it on a real system."
  - q: "Does passing a profile prove my system is secure?"
    a: "No. Passing a profile does not prove a system is secure. It only shows that the checked rules passed at the time of the scan."
vendor: Red Hat
officialUrl: https://www.open-scap.org/getting-started/
pricing:
  free: true
  currency: USD
platforms: [linux]
factsCheckedOn: 2026-12-12
alternatives: [lynis, kube-bench, checkov]
kind: tool
---

## Summary

OpenSCAP checks security configuration settings on a Linux system. It can also examine a system for signs of compromise. It uses rules based on standards. The scanner reads a SCAP security policy, checks the rules one by one, and reports pass or fail for each rule. It is free and open source. It is not generative AI and has no prompt box. You run it from the command line with oscap, and you supply the policy content.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Checks Linux security settings against SCAP policy rules |
| Vendor | Red Hat |
| Free plan | Yes, free and open source software |
| Paid plans | None listed for OpenSCAP itself |
| Licence | LGPL 2.1 for OpenSCAP Base, per readings checked 12 December 2026 |
| Platforms | Linux |
| Main tool | oscap on the command line |
| Content | Supplied separately, commonly SCAP Security Guide |
| Official site | https://www.open-scap.org/getting-started/ |
| Facts checked on | 12 December 2026 |

## What is OpenSCAP?

OpenSCAP is a scanner for security configuration and compliance. It checks settings against a written policy. It can also examine a system for signs of compromise. The rules are based on standards, so results are easy to explain to an auditor. Each rule reports pass or fail.

OpenSCAP uses the SCAP specifications maintained by NIST. It mainly processes XCCDF checklist content, which holds the rules, checks and profiles. A profile selects rules and values for a baseline. You pick the profile that matches your need.

The manual says OpenSCAP supports SCAP 1.3 and stays backward compatible with SCAP 1.2, 1.1 and 1.0. The project portal also calls the scanner NIST certified. This page claims no more than that official wording. Check the official site if current certification status matters for your audit.

One point confuses new users. The oscap tool provides no security policies on its own. Content comes separately, commonly from the SCAP Security Guide package, `scap-security-guide`, with files under `/usr/share/xml/scap/ssg/content/`. Without content, the scanner has nothing to check.

OpenSCAP is not generative AI. It does not chat or invent advice. It runs the checks in the policy content, so the same policy should give the same result. Passing a profile does not prove a system is secure. It only proves the checked rules passed at that time.

## Features

1. **Policy based scanning.** The scanner reads a SCAP security policy and checks rules one by one. Each rule reports pass or fail.
2. **Profiles for baselines.** A profile selects rules and values for a baseline, light or strict.
3. **Profile listing.** The `oscap info` command lists profiles inside a content file before you scan.
4. **Saved results.** An evaluation can save HTML, ARF or XCCDF results as evidence or for later comparison.
5. **Guides and reports.** OpenSCAP can generate HTML guides and reports. A guide explains rules. A report shows passes and failures.
6. **Remediation scripts.** OpenSCAP can generate bash remediation scripts from a profile. Review and test any script before use.

## Use cases

1. **Checking a new server.** Scan a new Linux server against a profile before it goes live.
2. **Preparing for an audit.** Save the HTML report as evidence of the settings in place.
3. **Finding weak settings.** Work through the failed rules instead of hunting settings by hand.
4. **Comparing two scans.** Scan before and after a change to see what it fixed or broke.
5. **Learning a baseline.** Read the HTML guide to learn each rule before you change anything.
6. **Testing a fix safely.** Generate a remediation script, review it, and test it on a spare system.
7. **Scanning many systems the same way.** Use one profile so every system is judged by the same rules.
8. **Checking for signs of compromise.** Examine a system with standards based rules when something looks wrong.

## Best for

1. **Linux system admins.** A clear pass or fail list, with reports you can keep and share.
2. **Compliance teams.** Standards based rules and HTML, ARF or XCCDF reports suit audit evidence.
3. **Security teams.** Check configuration and look for signs of compromise with one tool.
4. **Small teams with no budget.** It is free and open source. The main cost is learning time.

## How to use OpenSCAP

1. **Install the scanner.** Install the `openscap-scanner` package. Use dnf on RHEL 8 and newer, CentOS 8 and newer or Fedora. Use apt on Debian 12 or Ubuntu 24.04 and newer, per the manual.
2. **Install the content.** Install `scap-security-guide` or get content from another trusted source. Files commonly sit under `/usr/share/xml/scap/ssg/content/`.
3. **List the profiles.** Run `oscap info` on a content file and pick the baseline that fits your goal.
4. **Run the evaluation.** Scan with your chosen profile. Save results as HTML, ARF or XCCDF.
5. **Read, fix and scan again.** Fix failed rules by hand, or review and test a generated script first. Then scan again.

## How to get the best results

1. **Start with the right profile.** Pick the baseline your team truly means to meet, then tighten later.
2. **Read the guide before you fix.** Understand why a rule exists before you change a setting.
3. **Keep every report.** Save results with dates. A run of reports shows progress to an auditor.
4. **Test remediation on a spare system.** A generated script can change many settings at once. Review and test it first.
5. **Scan on a schedule.** Regular scans catch drift early, while fixes are small.

## Prompts to try

OpenSCAP has no prompt box. It is not generative AI. These four are planning prompts for a separate chatbot. Plan with them, then run the real work with oscap.

1. **Plan a first scan.** "I am new to OpenSCAP on Linux. Explain profiles, content, and the steps for a first scan, in simple words."
2. **Understand a failed rule.** "This rule failed: [paste title and result]. What does the setting do, and what could break if I change it?"
3. **Review a remediation script.** "Here is a generated bash script: [paste script]. List what each part changes and flag risks." Never a replacement for your own review and test.
4. **Plan audit evidence.** "What OpenSCAP reports should I save for an auditor, how should I name files, and how often should I scan?"

## Pros and cons

**Pros:** Free and open source. Uses SCAP specifications maintained by NIST. Clear pass or fail results. Profiles serve light and strict baselines. Reports save as HTML, ARF or XCCDF, and guides explain the rules.

**Cons:** No security policies are included, so content comes separately. The command line takes time to learn. A remediation script can break a system without review and testing. SCAP Workbench is described as legacy in December 2026 readings, so the command line is the main path. Passing a profile does not prove a system is secure.

## Pricing

OpenSCAP is free. There is no paid tier for OpenSCAP itself, so no starting price is listed. Readings checked on 12 December 2026 list the OpenSCAP Base licence as LGPL 2.1. Install `openscap-scanner` and separate content such as `scap-security-guide` from your distribution. Your real costs are time and testing. For support options and prices, check the official site.

## Responsible use

Scan only systems you own or have permission to scan. Reports can reveal weak points, so store them safely. Review and test every remediation script before use. A fix that passes a rule can still break a service. Do not treat a passed profile as proof of safety. Keep patching, backups, access control and monitoring in place. OpenSCAP cannot judge risks the policy never mentions.

SCAP Workbench is a graphical interface for common oscap tasks. It can scan local or remote systems, remediate, generate reports and save tailoring files. December 2026 readings describe it as legacy, so use it with caution. The oscap command line is the main path.

## OpenSCAP vs alternatives

**Lynis** audits Unix based systems and suits a broad health check of one host. OpenSCAP suits standards based profiles and formal reports.

**kube-bench** checks Kubernetes setups against a benchmark. Pick it for a cluster. Pick OpenSCAP for Linux system settings.

**Checkov** scans infrastructure code for policy problems before systems are built. Pick OpenSCAP to check a running Linux system.

### Compare at a glance

| Feature | OpenSCAP | Lynis | kube-bench | Checkov |
|---|---|---|---|---|
| Main job | Scan Linux settings against SCAP policy rules | Audit a Unix based host | Check a Kubernetes setup | Scan infrastructure code |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | None for OpenSCAP itself | Check official site | Check official site | Check official site |
| Best for | Compliance profiles and audit reports | Broad host health checks | Kubernetes benchmark checks | Policy checks in code |
| Reports | HTML, ARF or XCCDF | Check official site | Check official site | Check official site |
| Prompt box | No, it is not generative AI | Check official site | Check official site | Check official site |

## Watch: OpenSCAP in action

No video is listed on this page, because no video was verified for it on 12 December 2026. Start with the official getting started page instead. It is the safest first read: [OpenSCAP getting started](https://www.open-scap.org/getting-started/)

## Frequently asked questions

This section is rendered from the frontmatter by the template. Ten questions and answers cover cost, whether OpenSCAP is AI, what it checks, SCAP, content, profiles, install, reports, remediation and what a pass really means.

## Source

Facts checked 12 December 2026 against the official OpenSCAP site and manual at https://www.open-scap.org/getting-started/ . The manual wording on SCAP 1.3 support and backward compatibility, and the portal wording that calls the scanner NIST certified, are stated as the official site states them. Check again on the official site before you rely on certification status, install steps or licence details.
