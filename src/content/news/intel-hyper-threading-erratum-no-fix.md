---
id: NWS-0031
title: "Intel Documents Hyper-Threading Flaw With No Fix"
slug: intel-hyper-threading-erratum-no-fix
description: "Intel documented a Hyper-Threading erratum that can delay instructions on shared cores across several Core generations, with repair status No Fix."
category: ai-hardware-and-chips-news
subcategory: ""
topics: [intel, cpu, hyper-threading, hardware]
entities: [intel]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Notebookcheck
sourceUrl: https://www.notebookcheck.net/Intel-finds-Hyper-Threading-bug-affecting-multiple-Core-CPU-generations-but-has-no-fix-for-it.1468434.0.html
newsCategory: AI Hardware and Chips News
faq:
  - q: "What is Hyper-Threading?"
    a: "Intel technology that lets one physical CPU core run two logical threads at the same time."
  - q: "Does this erratum put my data at risk?"
    a: "No. Intel describes a timing and performance issue, not a security vulnerability, and reports no way for it to expose data."
  - q: "Will Intel fix it?"
    a: "Intel lists the repair status as No Fix, so no silicon fix is planned, but it notes motherboard firmware may be able to mitigate the issue."
---

## Summary

Intel has documented a Hyper-Threading erratum that affects several Core processor generations. With Hyper-Threading enabled, work on one logical thread can be delayed by long-latency instructions and certain microarchitectural conditions from the other logical thread sharing the same physical core. Intel lists the repair status as No Fix, so no silicon fix is planned, though firmware may mitigate it.

## Key facts

| Item | Detail |
|---|---|
| What | Hyper-Threading erratum in Intel Core processors |
| Effect | Instructions on one logical thread can be delayed by the other thread on the same core |
| Status | No Fix, no silicon fix planned |
| Mitigation | Motherboard firmware may be able to mitigate it |
| Alder Lake, 12th Gen Core | Erratum ADL095 |
| Raptor Lake and Raptor Lake Refresh, 13th and 14th Gen Core | Erratum RPL081 |
| Meteor Lake, Core Ultra Series 1 | Erratum MTL085 |
| Also affected | Some Core Ultra 200U series processors |
| Unknown | Which instructions trigger it, how often it occurs, how large the delays are |

## What happened

Intel documented the erratum in the November 2026 revisions of its processor specification updates, and the finding was reported on 4 Dec 2026. Hyper-Threading lets one physical CPU core run two logical threads at the same time, sharing the core's execution resources. According to Intel, instruction execution on one logical thread can be delayed by long-latency instructions and certain microarchitectural conditions from the other logical thread on the same core, so system software may not behave as expected.

The erratum covers several generations. Intel assigns it the ID ADL095 for Alder Lake (12th Gen Core), RPL081 for Raptor Lake and Raptor Lake Refresh (13th and 14th Gen Core), and MTL085 for Meteor Lake (Core Ultra Series 1). It also affects some Core Ultra 200U series processors.

Intel gives the repair status as No Fix, which means the company does not plan a silicon fix for the affected processors. It notes that motherboard firmware may be able to mitigate the issue, without giving further detail. Intel does not say which instructions trigger the condition, how often it occurs, or how large the delays can be, so the real-world performance impact is unclear.

## What it means

For most users this is a note in a specification update rather than something they will notice. The erratum is about timing between two threads sharing a core, and Intel provides no numbers for how often the delays happen or how large they are, so nobody can say yet how much it matters in everyday use. Workloads that depend on tight timing between threads are the most likely to feel it, but that is a possibility, not a measured result.

> **Note:** This is a performance erratum, not a security vulnerability. Intel reports no security consequence and no way for it to expose data.

## Frequently asked questions

### What is Hyper-Threading?

Intel technology that lets one physical CPU core run two logical threads at the same time.

### Does this erratum put my data at risk?

No. Intel describes a timing and performance issue, not a security vulnerability, and reports no way for it to expose data.

### Will Intel fix it?

Intel lists the repair status as No Fix, so no silicon fix is planned, but it notes motherboard firmware may be able to mitigate the issue.

## Source

Notebookcheck, "Intel finds Hyper-Threading bug affecting multiple Core CPU generations but has no fix for it", as published on [Notebookcheck](https://www.notebookcheck.net/Intel-finds-Hyper-Threading-bug-affecting-multiple-Core-CPU-generations-but-has-no-fix-for-it.1468434.0.html).
