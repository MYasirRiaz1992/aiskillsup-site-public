---
id: AIT-2420
title: Nessus
slug: nessus
description: "Nessus by Tenable scans systems for vulnerabilities and missing patches. Essentials is free for non commercial use, and Professional costs $4,790 a year."
category: ai-security-tools
subcategory: Vulnerability Scanning
topics: [vulnerability scanning, vulnerability assessment, patch checks, compliance audits, network security]
entities: [nessus, tenable nessus, tenable]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Nessus free?"
    a: "Nessus Essentials is free for non commercial use. On 13 December 2026 Tenable listed a 30 day license for up to 5 IPs, with plugin updates delayed by 30 days and no reporting or data export."
  - q: "How much does Nessus Professional cost?"
    a: "Tenable listed Nessus Professional at $4,790 for a one year license on its buy page checked on 13 December 2026. Two years cost $9,330.95 and three years cost $13,637.54 on the same page."
  - q: "How much does Nessus Expert cost?"
    a: "Tenable listed Nessus Expert at $6,790 for a one year license on 13 December 2026. It includes Professional features plus web app scanning and external attack surface discovery scanning."
  - q: "What is Nessus Essentials Plus?"
    a: "It is a low cost annual license for hobbyists, students and educators. Tenable listed it at $199 a year for up to 20 IPs, with real time plugin updates and basic PDF and HTML reporting. It is still non commercial only."
  - q: "Can I use Nessus Essentials for client work?"
    a: "No. Tenable says Essentials and Essentials Plus are for personal, educational and non commercial use only. Commercial deployments and consulting services require a paid Nessus Professional license."
  - q: "What does Nessus scan?"
    a: "Nessus checks operating systems, devices and applications for known vulnerabilities, missing patches and misconfigurations. Professional also adds compliance and configuration checks with audit templates."
  - q: "Which platforms can run Nessus?"
    a: "Tenable says Nessus can be installed on Windows, Linux, macOS or Raspberry Pi. It can also be deployed as a Docker image. Check the system requirements for your edition before you install."
  - q: "Does Nessus fix the problems it finds?"
    a: "No. Nessus finds and scores problems and gives remediation guidance. Your team still has to patch, update or change settings, then scan again to confirm the fix worked."
  - q: "Is Nessus the same as Tenable Vulnerability Management?"
    a: "No. Nessus is the scanner you install and run yourself. Tenable One Vulnerability Management is a separate platform product with its own pricing by assets. Do not mix the two prices."
  - q: "Do I need permission before scanning with Nessus?"
    a: "Yes. Only scan systems you own or have clear written permission to test. Scanning other people systems without permission can break the law and can disrupt services."
vendor: Tenable
officialUrl: https://www.tenable.com/products/nessus
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-13
alternatives: [qualys, rapid7, greenbone]
kind: tool
---

## Summary

Nessus is a vulnerability scanner from Tenable. It checks computers, servers, network devices and applications for known security flaws, missing patches and weak settings. It then scores what it finds so you can fix the riskiest problems first. Nessus Essentials is free, but only for non commercial use and only for up to 5 IPs on a 30 day license, as listed on 13 December 2026. Nessus Professional is the commercial edition. Tenable listed it at $4,790 for one year with unlimited IP scanning. Nessus Expert costs $6,790 for one year and adds web app scanning and external attack surface discovery. Read the free limits with care, because they changed from older offers.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Vulnerability scanning and assessment for systems, devices and applications |
| Vendor | Tenable |
| Free edition | Nessus Essentials, non commercial only, up to 5 IPs, 30 day license |
| Free limits | Plugin updates delayed by 30 days. No reporting, no data export, no technical support |
| Low cost edition | Nessus Essentials Plus at $199 a year, up to 20 IPs, non commercial only |
| Commercial edition | Nessus Professional at $4,790 for one year, unlimited IPs |
| Higher edition | Nessus Expert at $6,790 for one year, with web app and attack surface scanning |
| Platforms | Windows, macOS and Linux, plus Raspberry Pi and Docker options |
| Official site | https://www.tenable.com/products/nessus |
| Facts checked on | 13 December 2026 |

## What is Nessus?

Nessus is one of the best known vulnerability scanners in security work. A vulnerability is a flaw that an attacker could use to get in, steal data or take control. Nessus looks for those flaws before an attacker does. It probes a target system, checks services and software versions, and compares what it finds against a large library of checks called plugins.

Each finding explains the problem, gives a severity score and suggests a fix. Scores help you patch dangerous flaws first.

Nessus comes in several editions, and the edition decides what you may do. Essentials is free for learning, short evaluations and a very small home network. Essentials Plus is a paid annual license for hobbyists, students and educators who need more IPs and current plugins. Professional is the commercial tool for consultants, penetration testers and security teams who run point in time assessments. Expert builds on Professional for teams that also need web application scans and external attack surface discovery.

Nessus is not an antivirus app, a patching tool or a cloud platform that watches every asset all day. Tenable sells separate platform products for that job.

## Features

1. **Vulnerability scanning with plugins.** Nessus checks targets for known flaws, missing patches and misconfigurations. Professional and Essentials Plus get real time plugin updates. Free Essentials plugins lag by 30 days.
2. **Asset discovery.** Nessus includes pre built discovery and vulnerability scan templates in every edition listed. Discovery finds forgotten hosts, such as an old printer or test server.
3. **Scoring and remediation guidance.** Tenable lists scoring with CVSS v4, EPSS and its own priority rating for top findings on Professional and Expert. Guidance tells you what to patch, but your team does the work.
4. **Compliance and configuration checks.** Professional includes compliance and configuration checks. Tenable lists audit scan templates for cloud infrastructure, internal PCI network checks, offline configuration, policy compliance, SCAP and OVAL. Essentials and Essentials Plus do not include these checks.
5. **Reporting and data export.** Professional includes PDF, HTML and CSV reporting, data export, Live Results and offline mode. Essentials Plus includes basic PDF and HTML reporting. Free Essentials includes neither.
6. **Web app and attack surface scanning on Expert.** Expert adds web application scanning and external attack surface discovery. Tenable lists web app scans for 5 FQDNs, with the option to add more.

## Use cases

1. **Learning vulnerability assessment.** A student installs Essentials in a home lab and scans a few test machines. The free limits are enough to learn templates, findings and fix order without paying.
2. **Checking a small home network.** A hobbyist scans a router, a laptop and a home server. The scan may reveal old firmware or an exposed service that should be turned off.
3. **Consulting assessments.** A consultant with Professional scans a client network in an agreed window. Free Essentials does not allow paid client work.
4. **Patch verification.** An IT admin patches servers after a monthly update cycle, then rescans. The second scan proves which flaws are closed and which machines were missed.
5. **Compliance preparation.** A team uses Professional audit templates to check settings before a PCI or policy review. Findings give owners and deadlines instead of guesses.
6. **New server checks.** A sysadmin scans a new server before it goes live, when default accounts and open ports are cheap to fix.
7. **Coursework and teaching.** A verified instructor uses free Essentials Plus for education through the Tenable program. Students get up to 20 IPs and current plugins for class labs.
8. **Website risk checks.** A team with Expert scans its public web applications and looks for exposed external assets. This covers risk that an internal network scan alone would miss.

## Best for

1. **Security professionals and consultants.** Professional is built for point in time assessments with unlimited IPs, compliance checks and exportable reports.
2. **Students and hobbyists on a small scale.** Essentials and Essentials Plus give real scanning practice at free or low cost, inside strict non commercial limits.
3. **IT teams that need proof after patching.** A before and after scan shows managers exactly what was fixed and what remains open.
4. **Teams with web and external risk.** Expert adds web app scanning and attack surface discovery for organisations that cannot stop at the internal network.

## How to use Nessus

1. **Pick the right edition first.** Use Essentials only for non commercial learning. Buy Professional for client or business use.
2. **Get permission and define targets.** Write down which IP addresses, hostnames and websites you may scan, and when. Get clear approval from the owner. Agree what to do if a fragile system reacts badly to scanning.
3. **Install and register.** Download Nessus for Windows, Linux or macOS, or use Raspberry Pi or Docker. Register and let plugins update first.
4. **Run discovery, then a vulnerability scan.** Start with a discovery scan to confirm targets. Then choose a vulnerability template. Use credentials for authenticated scans where you are allowed, because logged in checks see far more than outside probes.
5. **Fix, rescan and report.** Patch the worst items first. Rescan to confirm closure, then export a report or save notes before a free license ends.

## How to get the best results

1. **Scan with credentials where allowed.** Authenticated scans check patch levels and local settings. Outside probes miss many real flaws.
2. **Keep plugins current.** New flaws are published every week. Professional and Essentials Plus get real time updates. Remember that free Essentials plugins lag by 30 days, so do not treat a clean free scan as proof of safety.
3. **Scan on a schedule, not once.** A single scan is a snapshot. Monthly scans, plus a scan after big changes, show whether risk is falling or creeping back.
4. **Tune for fragile systems.** Printers and old devices can react badly to heavy scanning. Use gentler templates and quiet hours.
5. **Track fixes to closure.** Give every serious finding an owner and a due date. Rescan after fixes. A finding that stays open for months is a management problem, not a scanner problem.

## Prompts to try

Nessus is not an AI chatbot, so it has no prompt box for writing or questions. These are planning prompts to paste into an AI assistant you already use. Never paste real scan reports with hostnames, addresses or credentials into a public chatbot.

1. **Choose an edition.** "I need to scan [number] systems for [home lab, coursework or client work]. Explain whether Nessus Essentials, Essentials Plus, Professional or Expert fits, and state the licence limits I must respect."
2. **Plan a first scan.** "Make a safe first scan plan for a small lab with [systems]. Include permission checks, discovery, credentialed scanning, quiet hours and what to do if a device stops responding."
3. **Rank the fixes.** "Here is a summary of finding counts by severity with no hostnames or addresses. Suggest a two week fix order and explain how to verify each fix with a rescan."
4. **Write a manager summary.** "Turn these anonymised scan totals into a one page summary for a non technical manager. Cover risk, fix owners, deadlines and what happens if we delay."

## Pros and cons

**Pros:** a mature and widely used scanner, clear scoring and remediation guidance, unlimited IP scanning on Professional, compliance templates for audit work, flexible deployment on common platforms, and a free edition for learning. Expert adds web app and external attack surface scanning for wider coverage.

**Cons:** the free edition is now very limited, with 5 IPs, a 30 day license, delayed plugins, no reporting and no data export. Essentials and Essentials Plus ban commercial use. Professional is expensive for a small business at $4,790 a year. Nessus finds problems but does not patch them. Results still need skilled review, because false positives and scan blind spots happen. Prices and free limits also change, and older pages may show different figures.

## Pricing

Prices below were checked on official Tenable pages on 13 December 2026. They are in US dollars. Confirm the final price, tax treatment and license terms at checkout or with a reseller before you buy.

| Edition | Price checked 13 December 2026 | Main limits |
| --- | --- | --- |
| Nessus Essentials | Free | Non commercial only, up to 5 IPs, 30 day license, plugins delayed 30 days, no reporting or export |
| Nessus Essentials Plus | $199 a year | Non commercial only, up to 20 IPs, real time plugins, basic PDF and HTML reports |
| Nessus Professional | $4,790 for one year | Commercial use, unlimited IPs, compliance checks, full reporting and export |
| Nessus Expert | $6,790 for one year | Professional features plus web app scanning and external attack surface discovery |

Tenable also listed multi year terms on its buy page. Professional was $9,330.95 for two years and $13,637.54 for three years. Expert was $13,208.13 for two years and $19,304.19 for three years. Verified students and instructors can get Essentials Plus free for coursework through the Tenable education program.

Two warnings matter here. First, older Tenable material described Essentials as covering up to 16 IPs with no time limit. That is not what the current Essentials page says. The current page says 5 IPs and a 30 day license, and scan data is not retained after expiry. Second, an older Tenable campaign page seen during this check still showed lower Professional and Expert prices. The main buy page and the Essentials comparison table agreed on $4,790 and $6,790, so this page uses those figures. Always trust the checkout page over old campaign pages.

## Responsible use

Only scan systems you own or have explicit permission to test. Unauthorised scanning can be illegal, can trigger incident response and can disrupt fragile services. Put scope, timing and emergency contacts in writing before any business scan.

Treat scan results as sensitive data. Store reports securely and limit who can read them. Protect scanner credentials, because a credentialed scanner holds powerful access.

Be honest about limits. A clean scan does not prove a system is safe. It proves that known checks found nothing at that moment, within the scope and credentials used. Keep patching, backups, access control and monitoring in place alongside scanning. Respect the license too. Using free Essentials for paid client work breaks Tenable terms even if the software lets you run the scan.

## Nessus vs alternatives

**Qualys** is a cloud based vulnerability management platform for central management across many sites. Nessus suits teams that want a scanner they install and control.

**Rapid7** offers platform based risk management and remediation tracking. Nessus is more focused on the scan itself.

**Greenbone** provides open source based scanning for teams that want open tooling and lower cost. Nessus offers Tenable coverage and commercial support options.

### Compare at a glance

| Feature | Nessus | Qualys | Rapid7 | Greenbone |
| --- | --- | --- | --- | --- |
| Main strength | Installed vulnerability scanner for assessments | Cloud vulnerability management platform | Platform risk management and tracking | Open source based scanning |
| Free option | Essentials, 5 IPs, non commercial | Check official site | Check official site | Check official site |
| Paid plans from | $199 a year non commercial, $4,790 commercial | Check official site | Check official site | Check official site |
| IP limit | 5 free, 20 Plus, unlimited Professional | Check official site | Check official site | Check official site |
| Compliance checks | Professional and Expert | Check official site | Check official site | Check official site |
| Best for | Consultants, labs and point in time scans | Central cloud managed programmes | Platform based risk workflows | Open tooling on a budget |

Prices and features change. Check each official site before you pay, because rival prices and plan names were not fixed in this table on purpose.

## Watch: Nessus in action

No video is embedded here, because no video length and content were verified for this page. For official product details, downloads and help, start from the Tenable Nessus page: https://www.tenable.com/products/nessus

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free limits, edition prices, commercial use rules, platforms, remediation and scanning permission.

## Source

Facts and prices checked on 13 December 2026 against the official Tenable Nessus, Nessus Essentials and buy pages. Official URL: https://www.tenable.com/products/nessus
