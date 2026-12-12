---
id: AIT-1045
title: OWASP ZAP
slug: owasp-zap
description: "OWASP ZAP is a free open source web app scanner and intercepting proxy for finding security flaws in sites and APIs you own or may test."
category: ai-security-tools
subcategory: Web Application Security Testing
topics: [web security, dast, proxy, penetration testing]
entities: [owasp zap, checkmarx, owasp]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is OWASP ZAP free?"
    a: "Yes. ZAP is free and open source under the Apache License 2.0, with no paid tier for the scanner itself."
  - q: "What does ZAP stand for?"
    a: "ZAP stands for Zed Attack Proxy. It began as an OWASP project and is now developed as ZAP by Checkmarx."
  - q: "Is ZAP an AI tool?"
    a: "The core scanner is rule based, not AI. Some newer add ons can use a language model to help with tasks such as authentication."
  - q: "What can ZAP test?"
    a: "It tests running web applications and APIs. It crawls pages, watches traffic through its proxy, and probes for common security flaws."
  - q: "Can ZAP scan a site behind a login?"
    a: "Yes. You can set up authentication and test users so ZAP reaches account pages. Setup takes care, and add ons can help."
  - q: "Will an active scan harm my site?"
    a: "It can. Active scans send crafted requests that may create data or lock accounts. Scan a staging copy first."
  - q: "Does ZAP work on Windows and Mac?"
    a: "Yes. Installers are offered for Windows, macOS and Linux, and there is a Docker image for automation."
  - q: "Can I run ZAP in a build pipeline?"
    a: "Yes. ZAP has an API, Docker images and an automation framework, so teams can scan in continuous integration."
  - q: "Are ZAP alerts always real flaws?"
    a: "No. Like every scanner, ZAP raises some false alarms. Confirm each finding by replaying the request before acting."
  - q: "Do I need permission to scan a website?"
    a: "Yes. Only scan systems you own or have written permission to test. Scanning others can break the law and site terms."
vendor: Checkmarx and the ZAP community
officialUrl: https://www.zaproxy.org/
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux, docker]
factsCheckedOn: 2026-12-12
alternatives: [nuclei, semgrep, snyk]
kind: tool
---

## Summary

OWASP ZAP, short for Zed Attack Proxy, is a free and open source scanner for web applications. It sits between your browser and the site you are testing, records the traffic, and checks pages and APIs for common security flaws. You can run a quick automated scan, or explore by hand and watch every request and response.

ZAP began as an OWASP project and is now developed as ZAP by Checkmarx, while staying free and open source under the Apache License 2.0. The official site calls it the most widely used web app scanner, a claim made by the project itself. It is a testing tool, not an AI chatbot, though newer add ons can use a language model to help with tasks such as working out how to log in.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Scans running web apps and APIs for security flaws |
| Vendor | Checkmarx with the ZAP community |
| Price | Free and open source, Apache License 2.0 |
| Runs on | Windows, macOS, Linux and Docker |
| Needs | Java on some installs, bundled on others |
| Best first step | Automated scan of a test site you own |
| Official site | https://www.zaproxy.org/ |
| Facts checked on | 12 December 2026 |

## What is OWASP ZAP?

ZAP is a dynamic testing tool. That means it tests a running application from the outside, much as an attacker would, instead of reading your source code. At its heart is an intercepting proxy. Your browser sends requests through ZAP, ZAP records them, and you can inspect, change or replay them before they reach the server.

On top of the proxy sit two kinds of scanning. Passive scanning watches traffic you already generated and flags issues such as missing security headers or cookies without safe flags. Active scanning goes further and sends crafted requests to probe for flaws such as injection or cross site scripting. Active scans can change data, so they belong on test systems first.

ZAP also crawls. Its spiders follow links and, for modern apps built with heavy JavaScript, a client spider drives a real browser to find pages that simple crawling misses. Add ons from the ZAP Marketplace extend it with new scan rules, report formats and integrations. An API and an automation framework let teams run scans from scripts and build pipelines.

## Features

1. **Intercepting proxy.** Route browser traffic through ZAP and see every request and response in plain view. You can set breakpoints, edit values, and replay requests to test how the server reacts.
2. **Automated scan.** Give ZAP a target address and it crawls the site, then actively probes what it found. It is the fastest way to get a first report on a test site.
3. **Passive scanning.** While you browse through the proxy, ZAP quietly checks responses for weak headers, unsafe cookies and leaked details. It adds no extra attack traffic of its own.
4. **Spiders for modern apps.** A traditional spider follows links, and a client spider uses a real browser for JavaScript heavy apps. Better crawling means more pages and endpoints get tested.
5. **Add ons and marketplace.** Install extra scan rules, authentication helpers, report formats and integrations from inside ZAP. Recent add ons cover areas such as AI assisted authentication.
6. **API and automation.** Drive ZAP from scripts, Docker or a build pipeline with its API and automation framework. Teams can fail a build when new high risk alerts appear.

## Use cases

1. **First scan of a new site.** A developer points the automated scan at a staging copy of a shop site and gets a list of header, cookie and injection findings to fix before launch.
2. **Testing an API.** A tester imports an API definition, lets ZAP call each endpoint, and checks how it handles odd or hostile input.
3. **Checking a login flow.** A team records a normal sign in through the proxy, then replays it with changed values to see whether session handling holds up.
4. **Regression testing in a pipeline.** A build job runs a baseline scan on every release and compares alerts with the last run, so new flaws surface early.
5. **Learning web security.** A student uses ZAP against a practice target built for training and reads each alert with its evidence and suggested fix.
6. **Reviewing a third party app.** Before buying a hosted tool, a security team scans the trial instance they are allowed to test and records the results.
7. **Hunting information leaks.** Passive scanning flags error pages, version banners and comments that reveal more about the server than they should.
8. **Verifying a fix.** After patching a flaw, a tester reruns the same scan and confirms the alert is gone instead of trusting the change note.

## Best for

1. **Developers.** You can scan your own staging site for free, read plain explanations of each alert, and fix issues while the code is fresh.
2. **Security testers.** The proxy, manual tools and add ons support deep hands on testing, not just push button scans.
3. **Small teams.** There is no licence cost and no seat limit, so a whole team can adopt it without a purchase process.
4. **Trainers and students.** Free downloads and practice targets make it a common first tool in web security courses.

## How to use OWASP ZAP

1. **Download from the official site.** Get ZAP from zaproxy.org for Windows, macOS or Linux, or use the Docker image. Some installs need Java, while others bundle it.
2. **Pick a target you may test.** Use your own site, a staging copy, or a practice target. Never scan a site you do not own or have written permission to test.
3. **Run an automated scan.** Enter the target address and start the scan. ZAP crawls first, then probes what it found, and lists alerts by risk level.
4. **Read the alerts with evidence.** Open each alert to see the request, the response and the reason it was flagged. Treat scanner output as leads to confirm, not proof.
5. **Fix, then scan again.** Apply fixes on the test system and rerun the scan. Keep the report with your release notes so progress is visible.

## How to get the best results

1. **Scan staging, not production first.** Active scans send hostile looking requests and can create data or lock accounts. Prove the scan on a copy before touching live systems.
2. **Teach ZAP to log in.** Many flaws hide behind a login. Set up authentication and a test user so the spider reaches account pages, not just the home page.
3. **Crawl well before scanning.** A scan only tests what the spider found. Check the site tree for missing areas and add seed addresses for key flows.
4. **Tune rules to cut noise.** Turn off rules that do not apply to your stack and raise thresholds for noisy checks. A short trusted report beats a long ignored one.
5. **Confirm findings by hand.** Replay the flagged request in the proxy and see the flaw yourself. This step removes false alarms and gives developers exact proof.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Explain an alert.** "Explain this ZAP alert in plain words and give a safe fix for a small web app: [paste alert]." Good for turning scanner output into action.
2. **Plan a scan.** "I run a staging shop site with logins and checkout. Plan a ZAP scan that avoids harming test data." Good before a first active scan.
3. **Sort findings.** "Sort these ZAP alerts by real risk for a public site and say what to fix first: [paste list]." Good for a busy release week.
4. **Write a report note.** "Turn these confirmed ZAP findings into a short report for managers, with impact and fix owner: [paste findings]." Good for sharing results.

## Pros and cons

**Pros:** Free and open source with no seat limits, a strong proxy for manual work, automated scans for quick checks, add ons for new rules, and an API for pipelines. It runs on Windows, macOS, Linux and Docker.

**Cons:** Results need human review because scanners raise false alarms. Active scans can disturb data, setup for logged in areas takes care, and the interface has a learning curve for new testers.

## Pricing

ZAP itself is free. The official site describes it as free and open source, and the code is published under the Apache License 2.0. There is no paid ZAP tier to unlock scanning features, and add ons in the marketplace are free to install.

Your costs are your time, a test environment, and the machines you scan from. Checkmarx, which now supports ZAP, sells other security products, but those are separate purchases and are not needed to use ZAP. Prices for those products are not listed here because they are not ZAP pricing.

## Responsible use

Only scan systems you own or have clear written permission to test. Active scanning can create records, send mail, lock accounts or trigger alarms at a hosting provider. Start on staging, warn your team, keep test accounts separate from real users, and store reports safely because they map your weaknesses.

## OWASP ZAP vs alternatives

**Nuclei.** Nuclei is a fast template based scanner that checks known issues across many hosts. ZAP goes deeper on one web app, with a proxy and manual tools for exploring flows.

**Semgrep.** Semgrep reads source code and finds risky patterns before release. ZAP tests the running app, so it catches deployment and configuration flaws that code checks miss.

**Snyk.** Snyk is a commercial platform focused on code, dependencies and containers with team reporting. ZAP is free and centred on dynamic web testing, with reporting you run yourself.

### Compare at a glance

| Feature | OWASP ZAP | Nuclei | Semgrep | Snyk |
| --- | --- | --- | --- | --- |
| Free plan | Yes, fully free | Yes, open source | Yes, open source | Yes, limited free tier |
| Paid plans from | No paid ZAP tier | Check official site | Check official site | Check official site |
| Main job | Dynamic web app scanning | Template based scanning | Static code analysis | Dependency and code security |
| Manual proxy | Yes | No | No | No |
| Runs where | Your computer or Docker | Your computer or server | Local or pipeline | Cloud and pipeline |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: OWASP ZAP in action

ZAP offers an intro video and a quick start guide on its official site. Start there, then follow the getting started guide in the official docs. No video length was verified for this page, so no video is embedded here.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering price, free use, main features, limits and safe use.

## Source

Facts checked 12 December 2026 on the official ZAP site, which describes ZAP as free and open source and links its intro video, quick start guide and downloads: https://www.zaproxy.org/
