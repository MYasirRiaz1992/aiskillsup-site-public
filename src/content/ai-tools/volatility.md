---
id: AIT-1322
title: Volatility
slug: volatility
description: "Volatility is a free memory forensics framework for analysing RAM images from Windows, Linux and macOS systems to find processes and malware traces."
category: ai-security-tools
subcategory: Memory Forensics
topics: [memory-forensics, incident-response, malware-analysis, digital-forensics]
entities: [volatility, volatility-foundation, volatility-3]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Volatility free to use?"
    a: "Yes. Volatility is free and open source from the Volatility Foundation. It is released under the Volatility Software License, so read that licence before you share changes or additions with other people."
  - q: "What does Volatility analyse?"
    a: "It analyses a captured image of volatile memory, also called RAM. From that image it extracts digital artefacts that show the runtime state of the system at the time of capture."
  - q: "Is Volatility a generative AI tool?"
    a: "No. Volatility is a memory forensics framework. It does not chat, write text or create images, and it has no prompt box. You run plugins from the command line or through its Python framework."
  - q: "What is the difference between Volatility 2 and Volatility 3?"
    a: "Volatility 3 is the current version and a complete rewrite released by the Volatility Foundation in 2019. It removed the old profile argument and uses symbol tables instead. New work should start with Volatility 3."
  - q: "Which operating systems can Volatility examine?"
    a: "Volatility 3 has plugin families for Windows, Linux and macOS memory images. The depth of support varies by system and version, so check the official documentation for your exact image before you rely on a result."
  - q: "Does Volatility capture memory from a live computer?"
    a: "No. Volatility analyses a memory sample that already exists. You need a separate authorised method to capture the RAM image first, then you point Volatility at that file."
  - q: "What do I need to install Volatility 3?"
    a: "Volatility 3 requires Python 3.8.0 or later and is published on PyPI, so it can be installed with pip. The source code and releases are also available from the Volatility Foundation on GitHub."
  - q: "What are symbol tables and why do they matter?"
    a: "Symbol tables describe the internal structures of an operating system kernel so Volatility can interpret raw memory correctly. Windows symbols can often be obtained automatically when online. Linux and macOS symbols usually need closer matching."
  - q: "Who uses Volatility?"
    a: "The Volatility Foundation says the framework is relied upon by law enforcement, military, academia and commercial investigators around the world. Incident responders and malware analysts also use it in their daily work."
  - q: "Can I analyse any memory image I find?"
    a: "No. Only analyse memory images you are authorised to examine. A RAM image can contain passwords, private messages and other sensitive data, so handle it as sensitive evidence from start to finish."
vendor: Volatility Foundation
officialUrl: https://www.volatilityfoundation.org
pricing:
  free: true
  currency: USD
platforms: [windows, linux, macos]
factsCheckedOn: 2026-12-12
alternatives: [velociraptor, thehive, misp]
kind: tool
---

## Summary

Volatility is a free memory forensics framework from the Volatility Foundation. It analyses a captured image of computer memory, also called RAM, and extracts digital artefacts from it. Those artefacts can show which processes were running, which network connections were open and what traces malware left behind. The current version is Volatility 3. It is not generative AI, it has no prompt box and it does not chat with you. You run it from the command line, one plugin at a time, against a memory image you already hold.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Extracts digital artefacts from volatile memory images |
| Vendor | Volatility Foundation |
| Current version | Volatility 3, a complete rewrite first released in 2019 |
| Free offer | Free and open source under the Volatility Software License |
| Paid plans | None found on the official site, so no starting price is listed |
| Systems examined | Windows, Linux and macOS memory images |
| Install needs | Python 3.8.0 or later, published on PyPI |
| Official site | https://www.volatilityfoundation.org |
| Facts checked on | 12 December 2026 |

## What is Volatility?

Volatility is a framework for memory forensics. That means studying the contents of RAM to understand what a system was doing at a moment in time. RAM holds live data that may never touch the disk. Running programs, open connections, loaded code and pieces of decrypted data can sit in memory while a machine is on, then vanish at shutdown. A memory image preserves that state in a file. Volatility reads the file and rebuilds a picture of the system from it.

The extraction happens completely independent of the system being investigated. The suspect machine does not need to be trusted, and it does not even need to still be running. You work on a copy, on your own analysis system, and the same plugin on the same image gives the same output.

Volatility 3 is the version to use today. The Foundation released it in 2019 as a complete rewrite of the original framework, addressing technical and performance problems from the previous ten years. It also uses a custom licence, the Volatility Software License. One visible change is the removal of the old profile argument. Volatility 2 asked the analyst to name the operating system profile. Volatility 3 works out far more on its own and uses symbol tables to interpret kernel structures.

It is not antivirus software, it does not capture memory and it is not a disk forensics tool. Capture is a separate authorised step. Volatility answers questions about live state. What was running, what was connected and what looks hidden or injected.

The Foundation describes it as the most widely used memory forensics platform in the world, relied upon by law enforcement, military, academia and commercial investigators.

## Features

1. **Plugin based analysis.** Each question is answered by a plugin. One lists processes, another shows network connections, another looks for injected code. You run only what the case needs.
2. **Windows, Linux and macOS images.** Volatility 3 carries plugin families for all three systems. Linux and macOS results depend heavily on symbol tables that match the kernel in the image.
3. **Symbol tables instead of profiles.** Symbol tables describe kernel structures so raw memory can be read correctly. For Windows, missing symbols can be queried, downloaded, generated and cached when online.
4. **Process and thread views.** Plugins list processes, parent relationships, command lines, loaded libraries and handles. Comparing list views with scan views can reveal hidden processes.
5. **Network and registry artefacts.** On Windows images, plugins can show network connections and registry data held in memory, linking a suspicious process to an outside address or a persistence setting.
6. **Malware hunting and an open framework.** Dedicated plugins look for injected code and common hiding techniques. Developers can also write their own plugins in Python.

## Use cases

1. **Incident response triage.** A responder captures RAM from a suspect workstation, then lists processes and connections to decide whether the machine needs isolation and deeper work.
2. **Malware investigation.** An analyst finds injected code, hidden processes and the network addresses malware contacted while it ran.
3. **Confirming what ran.** Process lists, command lines and loaded modules show whether a named program was running at capture time.
4. **Hunting for hidden activity.** A mismatch between normal lists and scan results is a strong lead for rootkit style behaviour.
5. **Recovering live state.** A memory image taken before shutdown lets investigators rebuild runtime state after the live system is gone.
6. **Supporting an inquiry.** Findings can be repeated plugin by plugin, so the record shows how each conclusion was reached.
7. **Teaching and training.** Students examine sample images in a lab and see processes and connections as real structures.
8. **Research.** Researchers prototype new extraction ideas as plugins and test them against sample images.

## Best for

1. **Incident responders and forensics analysts.** Volatility fits questions about what a machine was doing in memory at capture time.
2. **Malware analysts.** Injected code, hidden processes and live connections are the traces memory analysis exposes well.
3. **Security students and trainers.** The tool is free and sample images make safe practice possible.
4. **Developers building forensic workflows.** The Python framework suits repeatable, scriptable analysis inside a larger pipeline.

## How to use Volatility

1. **Obtain a memory image lawfully.** Volatility does not capture RAM. Use an authorised capture method, record who captured it and when, and work on a copy.
2. **Install Volatility 3.** With Python 3.8.0 or later available, install the package from PyPI with pip, or clone the source from the Foundation repository on GitHub.
3. **Check the image basics.** Run an information plugin for the operating system in the image, such as the Windows information plugin for a Windows sample, before drawing conclusions.
4. **Run plugins that match your questions.** List processes first, then follow leads through command lines, modules, connections and malware hunting plugins. Save each output with the case notes.
5. **Compare views and document findings.** Note every mismatch between list and scan results, and record the exact plugin and options used so another analyst can repeat the work.

## How to get the best results

1. **Protect the image.** Hash the file, keep the original read only and analyse a working copy. Memory images are sensitive and easily altered.
2. **Sort out symbols early.** Confirm symbol access before the case becomes urgent. Linux and macOS work can stall if no symbol table matches the kernel.
3. **Start broad, then narrow.** Build a map from process and connection lists before digging into one process and its memory regions.
4. **Treat one plugin as one witness.** Cross check with a second plugin, disk evidence and network logs before stating a finding as fact.
5. **Write down limits plainly.** Memory only reflects the capture moment. If a process ended before capture, say so instead of guessing.

## Prompts to try

Volatility has no prompt box and no built in chatbot. These are planning prompts for a separate chatbot, to plan an investigation or understand output. Never paste sensitive evidence or private data from a memory image into a chatbot.

1. **Plan the first hour.** "I have a Windows RAM image from a workstation suspected of malware. Give me a Volatility 3 plugin plan for the first hour, in order, with the question each plugin answers. Context: [describe the alert]."
2. **Explain a process list.** "Explain in plain English what each column in a Volatility process list means and which signs suggest a hidden process. Columns only, no case data: [list the column names]."
3. **Prepare symbol checks.** "Make a checklist for preparing Volatility 3 symbol tables for a [Windows, Linux or macOS] image, including what to do when the analysis machine must stay offline."
4. **Draft a findings outline.** "Draft a report outline for memory forensics findings covering method, timeline, processes, network activity, limits and next steps. Case type: [incident type]. Audience: [audience]."

## Pros and cons

**Pros:** It is free and open source, works independent of the investigated system, has a broad plugin set and can be scripted and extended. Volatility 3 removed the old profile step, and community knowledge is deep.

**Cons:** It is a command line framework, so users need operating system knowledge. Symbol tables can block Linux and macOS analysis, results only reflect the capture moment, and additions shared with others must follow the licence terms.

## Pricing

Volatility is free and open to all, and Volatility 3 is published on PyPI at no charge. No paid tier was found on the official site on 12 December 2026, so no starting price is listed. Training, storage and capture tools may still cost money.

## Responsible use

Only analyse memory images you are authorised to examine. A RAM image can hold passwords, keys and private messages. Store it encrypted, limit access and delete working copies when the case and the law allow it.

Permission for one machine or one purpose is not permission for all. Do not use Volatility to spy on colleagues, family members or customers.

## Volatility vs alternatives

**Velociraptor** works across many endpoints. It collects and queries evidence from fleets of systems, which suits teams watching a whole estate. Volatility goes deep on one memory image. Choose Velociraptor to find and gather, and Volatility to examine RAM in detail.

**TheHive** is a case management platform for security teams. It organises incidents, tasks and collaboration. It does not replace memory analysis. A team can record Volatility findings inside TheHive, so the two are partners more often than rivals.

**MISP** is a threat intelligence sharing platform. It stores and shares indicators so organisations can warn each other about campaigns. Volatility produces evidence from one system, and some of that evidence can later be shared through MISP in a controlled way.

### Compare at a glance

| Feature | Volatility | Velociraptor | TheHive | MISP |
|---|---|---|---|---|
| Main job | Memory forensics on RAM images | Endpoint visibility and collection | Incident case management | Threat intelligence sharing |
| Free offer | Yes, free and open source | Check official site | Check official site | Check official site |
| Paid plans from | None found on official site | Check official site | Check official site | Check official site |
| Best for | Deep analysis of one memory image | Hunting across many endpoints | Organising response work | Sharing indicators between teams |
| Prompt box | No | No | No | No |

Alternative prices were not verified, so check the official site.

## Watch

No video is embedded here because no specific video was verified for length and accuracy during this check. Start from the official site at https://www.volatilityfoundation.org and follow its links to documentation and community resources.

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts checked on 12 December 2026 against the official Volatility Foundation site and the Volatility 3 project material published by the Foundation: https://www.volatilityfoundation.org
