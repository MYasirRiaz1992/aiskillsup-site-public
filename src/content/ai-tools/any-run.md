---
id: AIT-0672
title: ANY.RUN
slug: any-run
description: "ANY.RUN is a cloud malware sandbox where analysts run suspicious files and links in a live virtual machine, with a free Community plan."
category: ai-security-tools
subcategory: Malware Analysis
topics: [malware analysis, sandbox, threat intelligence]
entities: [any-run]
priority: P1
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is ANY.RUN free?
    a: Yes. The Community plan is free and lets you run interactive analyses with limits, including a 60 second virtual machine timeout and a 16 MB maximum file size. Free analyses are public, so never submit sensitive files.
  - q: What does ANY.RUN do?
    a: It runs a suspicious file or link inside a cloud virtual machine that you control from your browser. You watch behavior, network activity, indicators of compromise and detection results as the sample runs.
  - q: How much do paid plans cost?
    a: ANY.RUN does not publish fixed prices for Hunter and Enterprise Suite. Both are billed yearly with individual pricing, so you request a quote. A 14 day trial of premium features is advertised for SOC teams.
  - q: Which operating systems can I test?
    a: The free Community plan lists Windows 10 64 bit, Windows 7 32 bit, Android 14 64 bit and Ubuntu 22.04.2 64 bit. Paid plans add more environments, including newer Windows versions and macOS on Enterprise Suite.
  - q: Are my submissions private?
    a: Not on the free plan. Community analyses are public. Private analyses need a paid plan. Treat every free submission as published to the world.
  - q: Can ANY.RUN check phishing links?
    a: Yes. You can submit a URL and watch the page load in the virtual machine, follow redirects and see what it downloads or asks for, without risking your own computer.
  - q: Does it have an API?
    a: Yes. Paid plans include API access for automation, and Enterprise Suite lists more than 1,500 API tasks a month. Teams use it to feed sandbox verdicts into their security tools.
  - q: Who should use ANY.RUN?
    a: Security analysts, SOC teams, incident responders and researchers who need to see what a suspicious file or link actually does, fast, without building a lab.
  - q: Is ANY.RUN an AI tool?
    a: It is a malware analysis and threat intelligence platform. Its value here is automated behavior analysis, indicators, detection rules and threat intelligence built from millions of sandbox investigations.
  - q: What are the main limits?
    a: The free plan is small and public, with short sessions and a 16 MB file cap. Paid prices are quoted, not listed. Malware can also detect sandboxes and stay quiet, so one clean run is not proof of safety.
vendor: ANY.RUN
officialUrl: https://any.run
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [virustotal, guardio, securedai]
kind: tool
---

## Summary

ANY.RUN is a cloud malware sandbox. You submit a suspicious file or link, and it runs inside a virtual machine you control from your browser. You watch processes, files, registry changes and network traffic live, then get indicators and a report. The Community plan is free.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Interactive malware and phishing analysis in a cloud sandbox |
| Vendor | ANY.RUN |
| Free plan | Yes, Community plan with public analyses |
| Free limits | 60 second sessions, 16 MB maximum file size |
| Paid plans | Hunter and Enterprise Suite, yearly, price by quote |
| Access | Web browser, plus API on paid plans |
| Official site | https://any.run |
| Facts checked on | 12 December 2026 |

## What is ANY.RUN?

ANY.RUN is an interactive sandbox for malware analysis and threat intelligence. A sandbox is a safe, isolated computer where dangerous software can run without touching your real systems. Most sandboxes run a sample and hand you a report minutes later. ANY.RUN lets you drive the virtual machine yourself, in real time, from the browser. You can click through an installer, open a document, enable content, type into a fake login page and watch what happens next.

That interaction matters because modern malware often waits for a human. A document may do nothing until macros are enabled. A phishing page may show its real form only after a click. A loader may check the time, the mouse or the installed programs before it acts. Watching live, and steering the session, shows behavior that a fixed automated run can miss.

While the sample runs, ANY.RUN records processes, file and registry changes, network connections, DNS requests and indicators of compromise. It maps behavior to known tactics and techniques and shows which detection rules fired. Reports can be shared with teammates, and paid plans add exports and API access so results flow into the rest of a security stack.

The company also sells threat intelligence products built from sandbox investigations, including lookup and feed services. For most readers, the sandbox is the main event: a fast way to answer the question every analyst faces. Is this file or link dangerous, and what exactly does it do?

## Features

1. **Interactive virtual machine.** Control the analysis computer from your browser in real time. Click, type, open files and follow the sample through its full routine.
2. **Live behavior view.** Processes, file changes, registry edits and network traffic appear as they happen, with a timeline you can replay after the run.
3. **Indicators and techniques.** The report lists indicators of compromise and maps behavior to known attacker tactics and techniques, ready to paste into tickets and block lists.
4. **File and URL analysis.** Submit executables, documents, scripts, archives and links. Phishing pages can be opened safely to see redirects, downloads and credential forms.
5. **Multiple environments.** Free sessions cover selected Windows, Android and Ubuntu systems. Paid plans add more operating systems, longer sessions and larger files.
6. **API and exports.** Paid plans add API tasks and export formats such as JSON and MISP, so sandbox verdicts can enrich alerts in other security tools automatically.

## Use cases

1. **Suspicious email attachment.** An invoice document arrives from a new sender. Run it in the sandbox, enable content there, and see whether it downloads a payload before anyone opens it for real.
2. **Phishing link triage.** A staff member reports a login page. Open the link in the virtual machine, watch redirects and check whether it harvests credentials or drops a file.
3. **Incident response.** During an incident, responders need indicators fast. A sandbox run gives domains, IPs, file hashes and behavior to hunt across the network.
4. **Malware research.** Researchers study a new sample family by steering it through installers and prompts, then compare behavior across runs and environments.
5. **SOC alert enrichment.** An alert names an unknown hash. An analyst runs the sample, confirms malicious behavior and closes or escalates the alert with evidence attached.
6. **Threat intelligence building.** Teams collect indicators from many runs and feed them into block lists and detection rules, turning single samples into lasting protection.
7. **Training analysts.** New analysts learn malware behavior by watching real samples in a safe place, with an instructor able to watch the same session.
8. **Vendor and software checks.** Before approving a small utility, run the installer in the sandbox and check for bundled extras, odd network calls or persistence tricks.

## Best for

1. **SOC analysts.** Fast, visual answers during triage, with indicators ready for the ticket and the block list.
2. **Incident responders.** Live control helps when malware waits for clicks, and reports support the wider hunt across systems.
3. **Small security teams.** The free Community plan gives real sandbox access with no lab to build or maintain.
4. **Researchers and students.** Public analyses and a free tier make it easy to learn how malware behaves, sample by sample.

## How to use ANY.RUN

1. **Create an account.** Sign up on any.run for the free Community plan. Read the limits first, especially the public nature of free analyses.
2. **Submit a file or link.** Upload a suspicious file up to 16 MB on the free plan, or paste a URL. Choose the operating system that matches the target.
3. **Drive the session.** Open the document, click the buttons and follow prompts inside the virtual machine. Watch processes and network traffic as you go.
4. **Read the report.** Check indicators, contacted domains, dropped files and detection results. Note the tactics and techniques the sample used.
5. **Act on the evidence.** Block the indicators, hunt for them in your logs, and attach the report to your ticket. For sensitive samples, use a paid private plan.

## How to get the best results

1. **Never submit sensitive files free.** Community analyses are public. Customer data, private documents and internal tools belong on a private paid plan or nowhere near a sandbox.
2. **Interact like the victim.** Malware often waits for macros, clicks or typed credentials. Do what the lure asks, inside the sandbox only, and give it time to act.
3. **Try another environment.** A sample may target a specific Windows version or check for sandbox signs. A second run on a different system can reveal more.
4. **Collect indicators early.** Copy domains, IPs and hashes into your notes during the run. They are the part your team can block and hunt right away.
5. **Treat clean as unproven.** No bad behavior in 60 seconds does not prove a file is safe. Combine sandbox results with antivirus verdicts, sender checks and common sense.

## Prompts to try

ANY.RUN has no chat prompt box. Use these analyst tasks instead, inside your own sandbox sessions.

1. **Document lure task.** Open the document, enable content, then wait and watch for downloads, script processes and outbound connections.
2. **Phishing page task.** Follow every redirect, submit fake details that belong to nobody, and record where the form sends them.
3. **Installer task.** Run the installer with default options and note extra programs, browser changes and startup entries it creates.
4. **Quiet sample task.** If nothing happens, restart the session, change the environment and interact more. Note what finally triggers behavior.

## Pros and cons

**Pros:** real time control of the virtual machine, a genuinely useful free plan, clear indicators and technique mapping, file and URL analysis in one place, and API options for team automation.

**Cons:** free analyses are public with short sessions and a small file cap, paid prices are quoted rather than listed, and sandbox aware malware can stay quiet and look clean.

## Pricing

ANY.RUN uses a freemium model. Prices checked 12 December 2026.

- **Community, free forever.** Public analyses, 60 second virtual machine timeout, 16 MB maximum file size, basic reports and a personal licence.
- **Hunter, price by quote.** Billed yearly. Private analyses, 660 second timeout, 100 MB files and most sandbox features for individual professionals.
- **Enterprise Suite, price by quote.** Billed yearly. Full sandbox features, team management, single sign on, 1,200 second timeout and more than 1,500 API tasks a month.

ANY.RUN advertises a 14 day trial of premium features for SOC teams. Because paid prices are individual, ask for a written quote and confirm exactly which environments and API limits are included.

## Responsible use

A sandbox is a safety tool, not a toy. Only analyze files and links you have a lawful reason to examine. Never submit files containing personal data, customer records or trade secrets to a public analysis service. Do not use sandbox results to harass, defame or expose third parties. Handle indicators carefully, because a domain in a report may be shared infrastructure. Share findings with your security team and, where suitable, with the wider defender community.

## ANY.RUN vs alternatives

**VirusTotal** checks files and URLs against many antivirus engines and adds AI written code explanations. It is the fastest first check. ANY.RUN goes deeper by letting you run and steer the sample live.

**Guardio** protects everyday users in the browser against phishing, scams and malicious downloads. It prevents harm for consumers. ANY.RUN serves analysts who need to investigate samples after the fact.

**SecuredAI** focuses on AI powered security checks for applications and content. ANY.RUN focuses on malware behavior in a sandbox. The tools answer different questions in a security workflow.

### Compare at a glance

| Feature | ANY.RUN | VirusTotal | Guardio | SecuredAI |
| --- | --- | --- | --- | --- |
| Main job | Interactive sandbox analysis | Multi engine scanning | Browser protection | AI security checks |
| Free plan | Yes, public analyses | Yes, Community | Check official site | Check official site |
| Live virtual machine | Yes | No | No | No |
| Paid price | By quote | By quote for premium | Check official site | Check official site |
| Best for | Analysts and SOC teams | Fast first checks | Everyday users | App and content checks |

Prices and features checked 12 December 2026. Check the official site before you rely on a detail, because plans and limits change.

## Watch: ANY.RUN in action

No verified video is listed here, because video lengths could not be confirmed. Start at https://any.run and run a harmless test file in a free Community session to learn the interface safely.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, what the sandbox does, paid pricing, operating systems, privacy, phishing links, the API, audience, the AI angle and limits.

## Source

Facts checked 12 December 2026 against the official ANY.RUN website and plan descriptions. Re-check on the official site before publishing: https://any.run
