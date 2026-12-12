---
id: AIT-1521
title: Ghidra
slug: ghidra
description: "Ghidra is a free open source reverse engineering framework from the NSA for disassembly, decompilation and analysis of compiled code."
category: ai-security-tools
subcategory: Reverse Engineering Tools
topics: [reverse-engineering, disassembly, decompilation, malware-analysis]
entities: [ghidra, national-security-agency]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Ghidra free?
    a: Yes. Ghidra is free and open source under Apache License 2.0, with no paid plan on the official site.
  - q: Who makes Ghidra?
    a: Ghidra is created and maintained by the National Security Agency Research Directorate in the United States.
  - q: Is Ghidra an AI tool?
    a: No. Ghidra is not generative AI and it has no AI prompt box. It is a software reverse engineering framework for analysing compiled code.
  - q: What does Ghidra do?
    a: It helps analysts study compiled code with disassembly, assembly, decompilation, graphing and scripting tools in one framework.
  - q: Which operating systems does Ghidra run on?
    a: The official repository says Ghidra can analyse compiled code on Windows, macOS and Linux.
  - q: What do I need to install Ghidra?
    a: The official install steps say to install a 64 bit JDK 25, download an official release file, extract it, and then launch Ghidra.
  - q: Can I automate work in Ghidra?
    a: Yes. Ghidra can run in user interactive mode and in automated mode, and users can write scripts and extensions with Java or Python.
  - q: Is Ghidra safe for malware analysis?
    a: It is used for malicious code, but samples stay dangerous. Work with permission in an isolated lab and read the official security advisories first.
  - q: Does Ghidra support many file types?
    a: Yes. The official repository says it supports a wide variety of processor instruction sets and executable formats.
  - q: Where do I download Ghidra?
    a: Download it from the official site or the official GitHub repository of the National Security Agency. Avoid copies from unknown sites.
vendor: National Security Agency
officialUrl: https://ghidra-sre.org/
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [volatility, yara, any-run]
kind: tool
---

## Summary

Ghidra is a free open source software reverse engineering framework from the National Security Agency Research Directorate. Analysts use it to study compiled code when source code is not available. It brings disassembly, decompilation, graphing and scripting together in one place, on Windows, macOS and Linux. It is not generative AI. It has no AI prompt box. Its value is careful analysis of programs you are allowed to inspect.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Software reverse engineering and analysis of compiled code |
| Vendor | National Security Agency Research Directorate |
| Free plan | Yes, free and open source under Apache License 2.0 |
| Paid plans | None listed on the official site |
| Main capabilities | Disassembly, assembly, decompilation, graphing and scripting |
| Modes | User interactive mode and automated mode |
| Scripting | Java or Python scripts and extensions |
| Platforms | Windows, macOS and Linux |
| Official site | https://ghidra-sre.org/ |
| Facts checked on | 12 December 2026 |

## What is Ghidra?

Ghidra is a framework for software reverse engineering. Reverse engineering means working backwards from a finished program to understand what it does. Most programs reach users as compiled code, which is hard for people to read. Ghidra turns that code into views an analyst can study, question and annotate.

The official repository describes Ghidra as a suite of software analysis tools. Named capabilities include disassembly, assembly, decompilation, graphing and scripting, along with hundreds of other features. That breadth matters because real analysis is rarely one step. An analyst may start with a list of functions, move to a graph of code flow, read decompiled output, then write a script to repeat a check in many places.

Ghidra supports a wide variety of processor instruction sets and executable formats. It can run in user interactive mode, where a person works in the interface. It can also run in automated mode for repeated work. Users can develop their own extension components and scripts using Java or Python.

The National Security Agency says Ghidra was built to solve scaling and teaming problems on complex reverse engineering efforts, and to provide a customisable and extensible research platform. It has been applied to analysing malicious code and to understanding possible vulnerabilities in networks and systems. A defender may need to know what a suspicious file does and whether a weakness can be reached by an attacker. Ghidra helps answer those questions from the code itself.

Be clear about what Ghidra is not. It is not a chatbot and not generative AI. It does not explain a program in plain chat by itself, and it does not remove the need for skill. The analyst still has to read, test ideas and prove each conclusion. Ghidra makes that work more organised and repeatable. It does not make judgement optional.

## Features

1. **Disassembly.** Ghidra breaks compiled code into assembly instructions an analyst can read and follow. This is the base layer for understanding each step a program takes.
2. **Decompilation.** Ghidra can present compiled code in a higher level form that is easier to read than raw instructions, so logic, branches and calls are clearer.
3. **Graphing.** Graphing tools show how code connects. A graph can make loops, branches and paths through a function easier to see than a long instruction list.
4. **Scripting with Java or Python.** Scripts repeat checks, collect facts, or apply the same action in many places. This saves time and reduces manual mistakes.
5. **Interactive and automated modes.** Use the interface for deep manual study, or automated mode for repeatable batch work.
6. **Extensions and wide support.** Develop your own extension components. Ghidra also supports many processor instruction sets and executable formats, so one tool covers many targets.

## Use cases

1. **Malware analysis.** Study a suspicious file in an isolated lab to learn what it does and how defenders can detect it.
2. **Vulnerability research.** Read compiled code to find weak points, check whether input can reach them, and report clearly to the owner.
3. **Patch review.** Compare behaviour before and after a fix to confirm a weakness was addressed.
4. **Incident response support.** Use code findings to decide which systems may be affected and what evidence to search for next.
5. **Firmware study.** Examine compiled firmware from a device you own or are authorised to test.
6. **Legacy software understanding.** Study an old program with missing source code before planning a safe replacement.
7. **Security training.** Teach students how compiled code works with safe sample programs and authorised exercises.
8. **Tool building.** Write Java or Python scripts and extensions that add repeat checks for your team.

## Best for

1. **Security analysts.** Disassembly, decompilation, graphing and scripting in one free framework for suspicious programs.
2. **Vulnerability researchers.** Detailed code paths and clear evidence for how a weakness works.
3. **Students and teachers.** A serious reverse engineering tool at no cost for safe, authorised practice.
4. **Teams with large codebases.** A customisable platform with automation for repeated analysis tasks.

## How to use Ghidra

1. **Install the required Java kit.** The official install steps say to install a 64 bit JDK 25 first, from a trusted source.
2. **Download an official release.** Get the release file from the official site or official GitHub repository. The repository warns that source code files are not the correct download for a normal install.
3. **Extract and launch.** Extract into a fresh folder. Do not extract on top of an existing installation. Then launch Ghidra with the run file for your system.
4. **Create a project and import a file.** Import only a file you are authorised to analyse. For malware, work in an isolated lab with no access to production systems.
5. **Read, annotate and verify.** Move between disassembly, decompiled output and graphs. Rename functions only when evidence supports the name, keep notes, and test each important claim.

## How to get the best results

1. **Start with a clear question.** Decide what you must prove first. A focused question stops a large program becoming a long, aimless read.
2. **Use more than one view.** Check disassembly against decompiled output and graphs. Each view can hide a detail another view makes plain.
3. **Name things with care.** A wrong name can mislead the whole team. Mark uncertain findings as uncertain until evidence improves.
4. **Automate repeated checks.** Write a Java or Python script when the same check appears again and again.
5. **Stay updated and read advisories.** The official repository warns that certain versions have known security vulnerabilities. Use a current official release.

## Prompts to try

Ghidra has no AI prompt box, so these are planning prompts for a separate chatbot. Do not paste private code, customer data or live malware details into a public chatbot.

1. **Plan the analysis.** "Make a step by step plan to analyse a compiled program called [program name] in Ghidra. My goal is [goal]. List the evidence to collect at each step."
2. **Explain a concept.** "Explain [reverse engineering concept] in simple words for a beginner. Give one small example and one common mistake."
3. **Turn notes into a report.** "Turn these analysis notes into a clear report with summary, evidence, risk and next steps: [paste safe notes]."
4. **Outline a script.** "Outline a Python script for Ghidra that finds [pattern] in a program and lists results. Explain each part first."

## Pros and cons

**Pros:** Ghidra is free and open source, so cost is not a barrier for students, defenders or small teams. It covers disassembly, decompilation, graphing and scripting in one framework. It supports many processor instruction sets and executable formats. It runs on Windows, macOS and Linux, in interactive mode for deep study and automated mode for repeated tasks. Java and Python scripting plus extensions let teams shape it to their workflow.

**Cons:** The learning curve is steep for beginners. Ghidra is not generative AI and will not explain a program in chat. Decompiled output still needs human judgement, because compiled code lacks some detail from the original source. Setup needs care, including the right Java version and a clean install folder. Certain versions have known security vulnerabilities, so read advisories and stay current.

## Pricing

Ghidra is free. The official GitHub repository lists the Apache License 2.0. No paid plan or paid starting price was found on the official site when checked on 12 December 2026, so this page lists no starting price.

Free does not mean costless. A team still spends analyst time, training and lab systems. Those are real costs, but they are not licence fees for Ghidra. Download only from [ghidra-sre.org](https://ghidra-sre.org/) or the [official GitHub repository](https://github.com/NationalSecurityAgency/ghidra).

## Responsible use

Use Ghidra only on software you own or have clear permission to analyse. Unauthorised access can break the law and cause real harm. Get written authorisation for client work, keep scope clear, and stop if work moves outside that scope.

Treat suspicious files as dangerous. Analyse malware only in an isolated lab that cannot reach production systems, personal accounts or shared folders. Do not run unknown code on a normal work computer. Follow your organisation rules for samples and evidence.

Read the official security advisories before you install or update. The repository warns that certain versions have known security vulnerabilities. Use current official releases and report findings through proper disclosure routes.

## Ghidra vs alternatives

**Volatility** serves a different job. It is known for memory forensics, studying a capture of computer memory to learn what was running. Ghidra studies compiled code in files. Choose Volatility when evidence is memory. Choose Ghidra when the question is how a program itself works.

**YARA** is known for pattern based identification. Analysts write rules describing patterns in files or data, then find matches. That is strong for detection and triage at scale. Ghidra is stronger for deep reading of one program logic. Many teams use both.

**ANY.RUN** is known as an interactive malware analysis service, which can help a team observe suspicious behaviour in a controlled online setting. Ghidra runs under your own control, which can suit sensitive work and offline labs. The right choice depends on permission, privacy, speed and evidence needed.

### Compare at a glance

| Feature | Ghidra | Volatility | YARA | ANY.RUN |
| --- | --- | --- | --- | --- |
| Main job | Reverse engineering compiled code | Memory forensics | Pattern matching with rules | Interactive malware analysis service |
| Free option | Yes, free and open source | Check official site | Check official site | Check official site |
| Paid plans from | None listed on official site | Check official site | Check official site | Check official site |
| Runs on | Windows, macOS and Linux | Check official site | Check official site | Check official site |
| AI prompt box | No | Check official site | Check official site | Check official site |
| Best for | Deep study of program logic | Evidence from memory captures | Detection and triage with rules | Observing suspicious behaviour |

Alternative prices were not verified for this page, so the table says to check the official site. Ghidra pricing was checked on 12 December 2026.

## Watch: Ghidra in action

No video is embedded here because no video source and length were verified for this update. Start at the [Ghidra official site](https://ghidra-sre.org/) and the [official GitHub repository](https://github.com/NationalSecurityAgency/ghidra) for official material, capabilities and install steps.

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts checked on 12 December 2026 against the official site https://ghidra-sre.org/ and the official GitHub repository https://github.com/NationalSecurityAgency/ghidra . Checked 12 December 2026.
