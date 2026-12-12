---
id: AIT-1445
title: Nikto
slug: nikto
description: "Nikto is a free open source web server scanner that checks for dangerous files, old software and common setup mistakes fast."
category: ai-security-tools
subcategory: Web Vulnerability Scanners
topics: [security, scanning, web]
entities: [nikto, cirt]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Nikto free?"
    a: "Yes. The classic Nikto scanner is free and open source. The separate Nikto Platform is a commercial beta with no published price at the time of checking."
  - q: "What does Nikto check?"
    a: "Nikto checks web servers for dangerous files and programs, old software, and common setup mistakes that could weaken security."
  - q: "Is Nikto an AI tool?"
    a: "No. Nikto is a rules based scanner. It uses known checks and test data. It is not generative AI and it has no prompt box."
  - q: "Is Nikto the same as Nikto Platform?"
    a: "No. Classic Nikto is the free open source scanner. Nikto Platform is a separate commercial beta linked with Patreon and described as coming soon for purchase."
  - q: "Can Nikto test a full web app?"
    a: "Not on its own. Nikto focuses on the web server and known files. Tools such as OWASP ZAP and Burp Suite go deeper into app logic and user flows."
  - q: "Does Nikto create false positives?"
    a: "Yes, it can. A finding is a lead to check, not proof of a flaw. Confirm each result by hand before you change a live server."
  - q: "Will a Nikto scan show in server logs?"
    a: "Yes. Nikto makes many requests and it is noisy in logs. Plan the scan window and tell the server owner before you start."
  - q: "Do I need permission to scan with Nikto?"
    a: "Yes. Only scan servers you own or servers where you have clear written permission. Scanning without permission can break rules and laws."
  - q: "Which systems can run Nikto?"
    a: "Nikto is a Perl scanner and it can run on Linux, macOS and Windows where the needed setup is in place."
  - q: "What licence covers Nikto?"
    a: "The classic Nikto code is under GPLv3. Its test databases have separate terms, so read the official terms before you reuse them."
vendor: CIRT.net
officialUrl: https://cirt.net/niktoplatform/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [owasp-zap, nuclei, burp-suite]
kind: tool
---

## Summary

Nikto is a free open source scanner for web servers. It sends many known requests to a server and reports risky files, old software and common setup mistakes. It is fast to start and useful for a first check. It is rules based, not generative AI, and it has no prompt box. Use it only on servers you own or have clear permission to test.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Checks web servers for dangerous files, old software and setup mistakes |
| Vendor | CIRT.net |
| Free option | Yes, the classic scanner is free and open source |
| Paid option | Nikto Platform is a separate commercial beta with no published price |
| Licence | GPLv3 for code, separate terms for test databases |
| Platforms | Linux, macOS, Windows |
| Official site | https://cirt.net/niktoplatform/ |
| Facts checked on | 12 December 2026 |

## What is Nikto?

Nikto is a classic web server scanner from CIRT.net. The official page also points readers to the classic open source scanner at cirt.net/Nikto2. That classic tool is written in Perl and it has been used by security teams for many years. Its job is narrow and clear. It asks a web server for known paths and checks the replies against known risk patterns.

Official readings describe checks for over 8,000 dangerous files and programs, plus thousands of server components. Nikto can flag old server software, risky default files, backup files left in public folders, and headers or settings that may expose too much detail. It can also point to items that need a closer look by a human tester.

Nikto is not a full app crawler in the style of OWASP ZAP or Burp Suite. It does not log in as a user, walk through complex flows, or reason about business logic. It does not write reports with a language model. It follows rules and test data, then lists what it found. That plain approach is its strength and its limit.

There is also Nikto Platform. It is a separate commercial beta linked with Patreon and described as coming soon for purchase. Do not confuse that product with the free classic scanner. This page covers the classic scanner first, because that is the free tool most people mean when they say Nikto.

## Features

1. **Dangerous file checks.** Nikto looks for known risky files and programs that should not be open to the public. This helps find leftover install files, test pages and exposed tools.
2. **Old software checks.** It reports server software that looks old or out of date. Old versions often miss security fixes, so this gives a clear update list.
3. **Setup mistake checks.** Nikto flags common server setup errors, such as weak headers, open directory listings and files that reveal system detail.
4. **Large test data.** Official readings cite over 8,000 dangerous files and programs and thousands of server components. Broad coverage makes it good for a first sweep.
5. **Command line control.** You run Nikto from a terminal and choose the target and options. This suits scripts, lab work and repeat checks after a fix.
6. **Plain report output.** Results list each finding in plain text. You can save the output, share it with a server owner, and compare it with a later scan.

## Use cases

1. **First check of a new server.** A small team launches a site and runs Nikto before launch to catch default files and weak settings early.
2. **Check after an update.** An admin updates server software, then scans again to confirm old version warnings have gone.
3. **Review of an old site.** A site owner inherits a legacy server and uses Nikto to build a first list of risks to fix.
4. **Lab training.** A student scans a practice server in a safe lab and learns how exposed files appear in a report.
5. **Audit support.** A tester uses Nikto as one part of a wider review, then confirms each finding by hand.
6. **Cleanup check.** A developer removes backup and test files from a public folder and scans to prove they no longer respond.
7. **Header review.** A team checks whether security headers are present and whether the server reveals too much version detail.
8. **Repeat baseline scans.** A small business scans its own server on a set schedule and watches for new warnings over time.

## Best for

1. **Server owners.** Nikto gives a fast first view of known risks on a server you control, with no licence cost for the classic tool.
2. **Security students.** The plain output makes it easy to learn what exposed files and weak settings look like in practice.
3. **Small IT teams.** A short scan can support patch planning and cleanup work without a large platform or a long setup.
4. **Testers who need breadth.** Nikto can sweep for known server issues while other tools handle deeper app testing.

## How to use Nikto

1. **Get permission first.** Confirm in writing that you may scan the target. Note the time window, the exact host, and who to contact if issues arise.
2. **Install the classic scanner.** Get Nikto from the official CIRT.net pages and set it up on Linux, macOS or Windows with Perl ready.
3. **Pick one target.** Start with a single host you own or a lab server. Avoid broad scans until you understand the output and the log noise.
4. **Run the scan.** Start Nikto from the terminal, point it at the target, and save the report to a file for later review.
5. **Review and fix.** Confirm each finding by hand, fix the real issues, then scan again to show the warnings have cleared.

## How to get the best results

1. **Scan in a planned window.** Nikto is noisy in logs and sends many requests. Tell the owner, pick a quiet time, and watch server load.
2. **Treat findings as leads.** False positives happen. Open the flagged path yourself or check server files before you report a flaw as real.
3. **Update your test data.** Old checks miss new risks. Use current official releases and read the terms for the test databases.
4. **Pair it with deeper tools.** Use OWASP ZAP or Burp Suite for app flows and logged in areas. Nikto alone cannot judge app logic.
5. **Keep before and after reports.** Save each scan with a date. A clear pair of reports proves what was fixed and what still needs work.

## Prompts to try

Nikto has no prompt box, so these prompts are for a separate chatbot. Use them to plan a scan and to sort results. Replace the bracketed parts with your own details. Never paste passwords or private data into a chatbot.

1. **Plan a safe scan.** "I own a web server for [site type]. Help me plan an authorised Nikto scan. List permission steps, timing, risks and what to tell my host."
2. **Sort the findings.** "Here are Nikto findings with private details removed: [paste findings]. Group them by risk, explain each in plain words, and suggest a fix order."
3. **Explain a warning.** "Explain this Nikto warning in simple words: [paste warning]. Tell me how to confirm it by hand and what a safe fix looks like."
4. **Write a short report.** "Turn these confirmed findings into a short report for a site owner: [paste findings]. Use plain English, give each fix a priority, and add next steps."

## Pros and cons

**Pros:** The classic scanner is free and open source. It is quick to run, covers many known server risks, and gives plain output that is easy to save and share. It works well as a first sweep before deeper testing.

**Cons:** Nikto can report false positives, so human checks are still needed. It is noisy in server logs and easy for defenders to spot. It does not test complex app logic, user accounts or business rules. Its test databases have separate terms, so reuse needs care.

## Pricing

The classic Nikto scanner is free. You can download and use it without paying for a licence, under GPLv3 for the code. The test databases have separate terms, so read those terms on the official site before you copy or reuse them.

Nikto Platform is different. It is a separate commercial beta linked with Patreon and described as coming soon for purchase. No published price was shown when facts were checked on 12 December 2026, so this page lists no starting price. Check the official site for current terms before you pay for anything.

## Responsible use

Only scan servers you own or servers where you have clear written permission. A scan sends many requests, fills logs, and can look like an attack to a host or a security team. Agree the target, the time window and the contact person before you start.

Do not use findings to break into a system, steal data or harm a site. Report real issues to the owner in private and give them time to fix the problem. Keep scan reports safe, because they list weak points in plain words.

## Nikto vs alternatives

**OWASP ZAP** is a free app security scanner with a crawler and tools for logged in testing. It goes deeper into pages, forms and user flows than Nikto. Nikto is simpler and faster for known server files and settings, while ZAP suits fuller app checks.

**Nuclei** is a template based scanner used for many kinds of checks across hosts and apps. Its strength is a large set of community templates and flexible targets. Nikto is narrower, with a long history focused on web server risks.

**Burp Suite** is a well known platform for manual and automated web app testing. Testers use it to intercept traffic, replay requests and probe app logic in depth. Nikto cannot match that depth, but it is lighter for a quick server sweep.

### Compare at a glance

| Feature | Nikto | OWASP ZAP | Nuclei | Burp Suite |
| --- | --- | --- | --- | --- |
| Main job | Web server checks | Web app scanning | Template based scanning | Web app testing |
| Free option | Yes | Yes | Yes | Check official site |
| Paid price | No published price for Platform | Check official site | Check official site | Check official site |
| Best for | Known files and settings | Crawling and app flows | Broad template checks | Manual deep testing |
| Style | Rules based scanner | Scanner with crawler | Template engine | Tester platform |

Prices and plans change. Check the official site for each tool before you buy.

## Watch: Nikto in action

No verified video is listed on this page. For current downloads, terms and product news, use the official site at https://cirt.net/niktoplatform/ and follow its links to the classic scanner.

## Frequently asked questions

The ten questions and answers for this page are rendered from the frontmatter by the template. They cover price, checks, AI claims, Nikto Platform, app testing, false positives, logs, permission, platforms and licence terms.

## Source

Facts checked on 12 December 2026 against the official CIRT.net Nikto Platform page, which also mentions the classic open source scanner at cirt.net/Nikto2. Check the official site before you download or pay: https://cirt.net/niktoplatform/
