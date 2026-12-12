---
id: AIT-1071
title: Burp Suite
slug: burp-suite
description: "Burp Suite is the PortSwigger web app security testing toolkit, with a free Community edition and a Professional edition with scanner and Burp AI."
category: ai-security-tools
subcategory: Web Application Security Testing
topics: [web-security, penetration-testing, vulnerability-scanning]
entities: [burp-suite, portswigger]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Burp Suite free?"
    a: "Yes. Burp Suite Community Edition is free. It covers manual testing tools such as Proxy and Repeater, but it has no scanner and cannot save project files."
  - q: "How much does Burp Suite Professional cost?"
    a: "Burp Suite Professional costs $499 per user per year, checked on 12 December 2026. Each user needs their own subscription, so check the official site before you buy."
  - q: "What does Burp Suite do?"
    a: "Burp Suite helps security testers inspect web traffic, change requests, repeat them, automate attack tests and scan web applications and APIs for vulnerabilities."
  - q: "What is the difference between Community and Professional?"
    a: "Community is free and manual. Professional adds the vulnerability scanner, the full Intruder, saved project files, Collaborator and Burp AI features."
  - q: "What is Burp AI?"
    a: "Burp AI is a set of AI features inside Burp Suite Professional. It can help in Repeater, explain parts of a message and follow up scanner findings."
  - q: "Do Burp AI features cost extra?"
    a: "Yes. Burp AI runs on AI credits. Professional users start with 10,000 free credits, and purchased credits expire 12 months after purchase."
  - q: "Can beginners use Burp Suite?"
    a: "Yes. Beginners can start with the free Community Edition and learn the Proxy and Repeater tools on a lab site or an app they own."
  - q: "Which systems does Burp Suite run on?"
    a: "Burp Suite is a desktop tool for Windows, macOS and Linux. It is not mainly a phone app or a simple web page tool."
  - q: "Is Burp Suite legal to use?"
    a: "Yes, when you test systems you own or have clear written permission to test. Testing other people systems without permission can be illegal."
  - q: "How is Burp Suite different from OWASP ZAP?"
    a: "Both test web applications. OWASP ZAP is free and open source. Burp Suite has a free Community Edition, while its scanner and Burp AI sit in the paid Professional edition."
vendor: PortSwigger
officialUrl: https://portswigger.net
pricing:
  free: true
  from: 499
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [owasp-zap, semgrep, snyk]
kind: tool
---

## Summary

Burp Suite is a web application security testing toolkit from PortSwigger. It sits between your browser and a web app, records the traffic, and lets you inspect and change requests by hand. The Community Edition is free for manual testing. Professional adds an automated scanner, stronger attack tools and Burp AI features, and costs $499 per user per year.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Web application and API security testing |
| Vendor | PortSwigger |
| Free plan | Yes, Community Edition for manual testing |
| Paid plans from | $499 per user per year for Professional |
| AI features | Burp AI in Professional, paid with AI credits |
| Platforms | Windows, macOS, Linux |
| Official site | https://portswigger.net |
| Facts checked on | 12 December 2026 |

## What is Burp Suite?

Burp Suite is a desktop toolkit for testing websites, web applications and APIs. A tester uses it to see what a browser sends to a server, change values, repeat requests and watch how the application answers.

The heart of Burp Suite is the Proxy. It sits between the browser and the target application, so every request and response can be recorded. Burp also includes a browser set up to work with the toolkit.

Other tools build on that traffic. Repeater resends one request with small changes. Intruder automates many changed requests. Scanner crawls an application and audits it for weakness. Decoder, Comparer and Sequencer help with encoded data, response differences and session tokens.

Burp Suite does not fix code for you. It helps a skilled person find and prove problems. Scanner results still need human review, because some findings are false alarms and some logic flaws need manual testing.

## Features

1. **Intercepting Proxy.** Records HTTP and WebSockets traffic. Pause, edit and forward a request, or study the history later.
2. **Repeater.** Change one request and send it again and again to test IDs, roles, prices and other values.
3. **Scanner.** In Professional, crawls an application and audits it for many types of vulnerability.
4. **Intruder.** Automates custom attacks with payload lists. Community has a limited demo version. Professional removes those limits.
5. **Burp AI.** In Professional, helps in Repeater, explains parts of a message and follows up scanner findings. Each action uses AI credits.
6. **Supporting tools.** Decoder, Comparer, Sequencer, DOM Invader and Collaborator cover common jobs. Extensions add specialist checks.

## Use cases

1. **Manual penetration testing.** Capture traffic in Proxy, then use Repeater to test access control and input handling.
2. **Bug bounty hunting.** Record normal behaviour in an in scope program, then look for ways to reach blocked data or actions.
3. **API security checks.** Replay API requests with changed tokens and IDs to check server permission checks.
4. **Learning web security.** Use free Community Edition with practice labs to learn requests, cookies and sessions.
5. **Checking a fix.** Repeat the original request in Repeater and confirm the application now blocks it.
6. **Scanning a staging site.** Run Professional Scanner before release, then review each finding by hand.
7. **Testing session handling.** Study token randomness with Sequencer and check logout behaviour in Repeater.
8. **Explaining a finding.** Save request and response evidence so a developer can reproduce the flaw.

## Best for

1. **Penetration testers.** Burp Suite gives deep manual control plus a scanner, which suits paid testing work on web applications and APIs.
2. **Bug bounty hunters.** The Proxy and Repeater workflow helps researchers find and prove access control and logic flaws.
3. **Security students.** Community Edition is free, and the manual tools teach the core skills without a licence cost.
4. **Application security teams.** Professional helps teams test staging systems, confirm fixes and keep evidence for developers.

## How to use Burp Suite

1. **Download it from PortSwigger.** Choose Community Edition to start free, or Professional for the scanner and Burp AI.
2. **Open the built in browser.** It is preconfigured for the Proxy, so early setup is easier.
3. **Set your scope.** Add only the site or lab you own or have written permission to test.
4. **Browse normally.** Log in and use the main features while Proxy records the traffic.
5. **Test one change at a time.** Send a request to Repeater, change one value, and compare the response with the original.

## How to get the best results

1. **Learn normal behaviour first.** You cannot spot a broken rule until you know what each user role should do.
2. **Use two test accounts.** Many serious flaws appear when one user can see or change another user data.
3. **Let the scanner assist, not decide.** Use Scanner for a broad first pass, then prove findings in Repeater.
4. **Keep scope tight.** A clear scope protects other systems and makes your report easier to trust.
5. **Write evidence as you test.** Note the request, your change and the response you saw.

## Prompts to try

These prompts are for Burp AI in Repeater, which needs Burp Suite Professional and AI credits. Use them only on traffic from a system you are allowed to test.

1. **Explain a request.** "Explain this request in simple words. Name the parts that control identity, role and object access." Good for a first look at unfamiliar traffic.
2. **Suggest next tests.** "Suggest safe manual tests for this request. Focus on access control and changed object IDs." Good when you need a short testing plan.
3. **Review a response.** "Compare this response with what a normal user should see. Point out any data that looks too sensitive." Good for spotting information leaks.
4. **Draft a finding.** "Turn these notes into a clear security finding with impact, steps to reproduce and a fix suggestion: [paste your notes]." Good for report writing after you prove the flaw.

## Pros and cons

**Pros:** Burp Suite has a free Community Edition for manual testing. The Proxy and Repeater workflow is clear and powerful. Professional adds a strong scanner, full Intruder, saved projects, Collaborator and Burp AI. The tools share the same recorded traffic, so moving from capture to test to evidence is smooth.

**Cons:** The free edition has no scanner, cannot save project files and limits Intruder. Professional costs $499 per user per year, and each user needs a licence. Burp AI needs credits on top of the licence. The toolkit also takes time to learn, and careless testing can harm a live system.

## Pricing

Prices checked on 12 December 2026. Check the official site before you pay.

Community Edition is free. It includes Proxy, Repeater, Decoder, Sequencer and Comparer, plus a demo Intruder. It has no scanner, no saved project files and no Collaborator.

Professional costs $499 per user per year. It adds Scanner, full Intruder, saved projects, Collaborator, professional extensions and Burp AI access. Each tester needs their own subscription.

Burp AI runs on AI credits in Professional. Users start with 10,000 free credits, described as equal to $5 of AI requests. Actions deduct credits, cost varies by task, and purchased credits expire 12 months after purchase. Check credit pack prices in your PortSwigger account.

Burp Suite DAST, for automated scanning across applications, is priced by quote.

## Responsible use

Only test systems you own or have clear written permission to test. Stay inside the agreed scope, use test accounts where you can, and avoid actions that delete data or stop a service. Burp Suite can send harmful requests, so treat a live system with care.

Protect the traffic you capture. Requests can contain passwords, session cookies and private user data. Store project files safely, share only the evidence a report needs, and remove secrets before you publish examples. Before using Burp AI on sensitive traffic, read PortSwigger guidance on AI data handling and follow your employer or client rules.

## Burp Suite vs alternatives

**OWASP ZAP** is the closest free rival. It is free and open source, with proxy and scanning tools. Burp Community is free for manual work, but Burp Scanner and Burp AI need Professional.

**Semgrep** scans source code for risky patterns during development. Burp Suite tests a running application, so they cover different ground.

**Snyk** focuses on code and dependency risks. Burp Suite is stronger when a tester must capture live traffic and prove how a running application behaves.

### Compare at a glance

| Feature | Burp Suite | OWASP ZAP | Semgrep | Snyk |
|---|---|---|---|---|
| Main job | Test running web apps and APIs | Test running web apps | Scan source code | Scan code and dependencies |
| Free option | Yes, Community Edition | Yes, open source | Yes, free options vary | Yes, free options vary |
| Paid plans from | $499 per user per year | Free core tool | Check official site | Check official site |
| Intercepting proxy | Yes | Yes | No | No |
| Automated scanner | Professional only | Yes | Code rules, not live traffic | Code and package checks |
| AI features | Burp AI in Professional with credits | Check official site | Check official site | Check official site |

Prices checked on 12 December 2026 where shown.

## Watch

We have not verified a specific video length for this page, so we do not list a timed video here. For current training material, use the official PortSwigger site and its Web Security Academy pages, and check the title and length on the page before you share it.

## Frequently asked questions

### Is Burp Suite free?

Yes. Burp Suite Community Edition is free. It covers manual testing tools such as Proxy and Repeater, but it has no scanner and cannot save project files.

### How much does Burp Suite Professional cost?

Burp Suite Professional costs $499 per user per year, checked on 12 December 2026. Each user needs their own subscription, so check the official site before you buy.

### What does Burp Suite do?

Burp Suite helps security testers inspect web traffic, change requests, repeat them, automate attack tests and scan web applications and APIs for vulnerabilities.

### What is the difference between Community and Professional?

Community is free and manual. Professional adds the vulnerability scanner, the full Intruder, saved project files, Collaborator and Burp AI features.

### What is Burp AI?

Burp AI is a set of AI features inside Burp Suite Professional. It can help in Repeater, explain parts of a message and follow up scanner findings.

### Do Burp AI features cost extra?

Yes. Burp AI runs on AI credits. Professional users start with 10,000 free credits, and purchased credits expire 12 months after purchase.

### Can beginners use Burp Suite?

Yes. Beginners can start with the free Community Edition and learn the Proxy and Repeater tools on a lab site or an app they own.

### Which systems does Burp Suite run on?

Burp Suite is a desktop tool for Windows, macOS and Linux. It is not mainly a phone app or a simple web page tool.

### Is Burp Suite legal to use?

Yes, when you test systems you own or have clear written permission to test. Testing other people systems without permission can be illegal.

### How is Burp Suite different from OWASP ZAP?

Both test web applications. OWASP ZAP is free and open source. Burp Suite has a free Community Edition, while its scanner and Burp AI sit in the paid Professional edition.

## Source

Facts and prices checked on 12 December 2026 against PortSwigger pages and documentation. Official site: [PortSwigger](https://portswigger.net)
