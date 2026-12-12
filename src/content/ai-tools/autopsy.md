---
id: AIT-1522
title: Autopsy
slug: autopsy
description: "Autopsy is a free open source digital forensics platform for examining hard drives and phones, with timeline, keyword search and file recovery tools."
category: ai-security-tools
subcategory: Digital Forensics Tools
topics: [digital-forensics, incident-response, disk-analysis, file-recovery]
entities: [autopsy, sleuth-kit-labs, the-sleuth-kit]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Autopsy free?
    a: Yes. The official site says Autopsy is free to download and use. It is open source. Paid training, support and custom modules are offered separately.
  - q: Who makes Autopsy?
    a: Autopsy is built by Sleuth Kit Labs. Development is led by Brian Carrier and his team, according to the official site.
  - q: What does Autopsy examine?
    a: Autopsy examines hard drives and smartphones. It helps investigators analyse disk images, recover deleted files and extract artifacts from a device.
  - q: Is Autopsy a generative AI tool?
    a: No. Autopsy itself is not generative AI and it has no built in AI prompt box. A recent release adds an optional MCP server so a separate AI client can read case data.
  - q: What is the MCP AI assistant in Autopsy?
    a: Autopsy 4.23.0 added an MCP server for a read only AI assistant through an MCP client such as Claude Desktop. You bring your own AI and you control the prompts.
  - q: Can Autopsy recover deleted files?
    a: Yes. Its data carving module recovers deleted files from unallocated space using PhotoRec. Recovery depends on whether the old data was overwritten.
  - q: Does Autopsy search by keyword?
    a: Yes. Indexed keyword search finds files that mention relevant terms. You can use keyword lists during ingest and search again later.
  - q: What systems does Autopsy run on?
    a: Autopsy is distributed for Windows, Linux and macOS. Windows has an installer. Linux and macOS use a zip file with extra setup steps.
  - q: What is The Sleuth Kit?
    a: The Sleuth Kit is a collection of command line tools and a library for analysing disk images and recovering files. It powers Autopsy and other forensics tools.
  - q: Can anyone use Autopsy on any device?
    a: No. Only examine devices and data you are authorised to investigate. Follow your organisation rules and the law, and protect the evidence at every step.
vendor: Sleuth Kit Labs
officialUrl: https://www.autopsy.com/
pricing:
  free: true
  currency: USD
platforms: [windows, linux, macos]
factsCheckedOn: 2026-12-12
alternatives: [volatility, velociraptor, arkime]
kind: tool
---

## Summary

Autopsy is a free open source digital forensics platform built by Sleuth Kit Labs. Investigators use it to examine hard drives and smartphones, recover deleted files, search for keywords and build a timeline of what happened on a device.

Autopsy is not generative AI and has no built in AI prompt box. A recent release adds an optional MCP server, so a separate AI client that you choose can read case data and help summarise it. The examiner still does the core work.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Digital forensics platform for hard drives and smartphones |
| Vendor | Sleuth Kit Labs |
| Free plan | Yes, free to download and use |
| Paid options | Training, subscription support and custom modules |
| Paid starting price | No starting price published on the official site |
| Platforms | Windows, Linux, macOS |
| Built on | The Sleuth Kit |
| AI features | Optional MCP server for a separate AI client, read only |
| Official site | https://www.autopsy.com/ |
| Facts checked on | 12 December 2026 |

## What is Autopsy?

Autopsy is an end to end platform for digital investigations, with core features that users expect in commercial forensic tools. Wizards guide each step and all results appear in a single tree. That matters because forensic work produces huge amounts of data, and an examiner needs one clear place to review it.

Under the surface, Autopsy uses The Sleuth Kit, a collection of command line tools and a library for analysing disk images and recovering files. Autopsy adds a graphical program and ingest modules that analyse a data source in the background, in prioritised order, using multiple cores. Early results arrive while the full search continues.

The tool is extensible. Modules come with it, third parties offer more, and developers can build modules in Java or Python. The official site says tens of thousands of law enforcement and corporate cyber investigators use Autopsy. It is designed for cybersecurity, law enforcement, media exploitation and intelligence analysis. Students also use it, because it is free for instruction at home and in school labs.

Autopsy is not a chatbot and it is not generative AI. In April 2026, Autopsy 4.23.0 added an MCP server. This lets you connect an MCP client such as Claude Desktop as a read only AI assistant. Autopsy will not use AI on your data by itself. You type the prompts, the AI cannot change the case database, and you tag anything important by hand. Sleuth Kit Labs calls this bring your own AI, because you choose where the AI runs.

## Features

1. **Timeline analysis.** A graphical event viewer shows file and web activity in time order, so an examiner can see what happened around an incident.
2. **Indexed keyword search.** Autopsy indexes file content to find files that mention relevant terms. Keyword lists can run during ingest.
3. **Hash filtering.** Known bad files are flagged and known good files are ignored, using hash sets such as the NIST library.
4. **Web and registry artifacts.** Modules extract browser history, bookmarks and cookies, plus recent activity from the operating system and registry.
5. **Data carving and multimedia review.** Deleted files can be recovered from unallocated space using PhotoRec. Picture modules extract EXIF data.
6. **Extensible modules and optional AI access.** Third party modules add coverage, developers can write Java or Python modules, and the MCP server lets a separate AI client read case data.

## Use cases

1. **Incident response.** A team images a suspect laptop, then uses keyword search and timeline analysis to find when malware arrived.
2. **Law enforcement examination.** An investigator examines a seized drive, tags relevant files and produces a report.
3. **Corporate investigation.** A company checks whether an employee copied files before leaving, using web history and timestamps.
4. **Deleted file recovery.** An examiner carves unallocated space to recover deleted documents or pictures.
5. **Smartphone analysis.** A team reviews phone artifacts alongside computer evidence in one case.
6. **Malware triage.** Hash filtering flags known bad files and hides known good system files.
7. **Teaching and training.** Students learn forensic method free at home and in the lab.
8. **Research.** A researcher writes a Python or Java module for a new artifact type.

## Best for

1. **Digital forensics examiners.** Disk and phone work with tagging, reporting and case management in one place.
2. **Security and incident response teams.** Fast ingest, keyword search and timeline views for urgent questions.
3. **Students and teachers.** Free for instruction at home and in labs.
4. **Teams with small budgets.** The core platform costs nothing, so money can go to training or hardware.

## How to use Autopsy

1. **Download it from the official site.** Go to [autopsy.com](https://www.autopsy.com/). Windows uses an installer. Linux and macOS use a zip file with extra dependencies.
2. **Create a case.** Start Autopsy and create a case with a clear name. One case can hold more than one data source.
3. **Add a data source.** Add the disk image you are authorised to examine. Work from a forensic image, not the original device.
4. **Choose ingest modules.** Pick recent activity, hash lookup, keyword search and file type identification. Configure keyword lists first.
5. **Review, tag and report.** Browse the tree, check the timeline, tag files that matter and generate a report. Keep clear notes.

## How to get the best results

1. **Start with a good image.** Use a complete, verified forensic image. Record hashes and keep originals untouched.
2. **Use hash sets early.** Known good sets hide ordinary system files, so important files stand out.
3. **Plan keywords before ingest.** Build lists from case facts, names and file names, not broad guessing.
4. **Use the timeline with filters.** Filter by time window and event type, then widen only as needed.
5. **Verify AI summaries by hand.** Treat MCP assistant answers as leads, not proof. Open the artifacts yourself.

## Prompts to try

Autopsy has no built in AI prompt box, and it is not generative AI. These four prompts are planning prompts for a separate chatbot, or for the optional MCP AI client if you connect one. Never paste private evidence into a chatbot unless your organisation rules and the law clearly allow it.

1. **Plan an examination.** "I am authorised to examine a [Windows laptop image] in a case about [suspected data theft]. List the Autopsy ingest modules I should run first and explain why." Good for planning before ingest.
2. **Build keyword lists.** "Create keyword search lists for a case involving [topic], including likely file names, slang terms and spelling variants. Group them by theme." Good for focused searching.
3. **Explain an artifact.** "Explain in plain words what a [Prefetch file] is, what timestamps it holds and what it can and cannot prove in an investigation." Good for learning while you work.
4. **Summarise a timeline.** "Here is a list of timeline events from my case with private details removed. Summarise the sequence and flag gaps I should investigate: [paste redacted events]." Good for spotting what to check next.

## Pros and cons

**Pros:** free and open source. Clear interface with wizards and one results tree. Strong modules for timeline, keyword search, hash filtering, web artifacts and carving. Fast parallel processing. Extensible in Java or Python. Widely used and taught.

**Cons:** beginners still need training in forensic method. Linux and macOS setup takes more work, and some features work best on Windows. Large drives take time and space. No built in AI assistant. Paid services cost extra with no published starting price.

## Pricing

Autopsy itself is free to download and use, with no licence fee for the core tool. Students can install it at home and in school labs.

Sleuth Kit Labs sells training, subscription based support and custom modules, plus Cyber Triage, a separate incident response product. No verifiable starting price was published on the official site when checked, so none is listed here. Ask for a quote before you budget.

## Responsible use

Use Autopsy only on devices and data you are authorised to investigate, with owner permission, a lawful order, or a clear official role. Examining a device without authority can break the law.

Work from forensic images. Record hashes, keep originals untouched, store case data securely and keep notes another examiner could follow. If you connect an AI client, check where it runs and what it can read. Never share private evidence with a public chatbot.

## Autopsy vs alternatives

**Volatility** focuses on memory forensics. It analyses RAM images for processes, connections and malware that may never touch the disk. Autopsy focuses on disks and phones. Many teams use both.

**Velociraptor** focuses on endpoint collection across many machines, for fleet wide hunting. Autopsy goes deeper on one device or image at a time.

**Arkime** focuses on network traffic and packet capture search. Autopsy examines what is stored on a device, while Arkime shows what moved across the network.

### Compare at a glance

| Feature | Autopsy | Volatility | Velociraptor | Arkime |
|---|---|---|---|---|
| Main focus | Disk and phone forensics | Memory forensics | Endpoint collection and hunting | Network traffic analysis |
| Free option | Yes, free and open source | Check official site | Check official site | Check official site |
| Paid plans from | No starting price published | Check official site | Check official site | Check official site |
| Best for | Deep examination of one device | RAM image analysis | Fleet wide investigation | Packet capture search |
| Built in AI chat | No, optional MCP client | Check official site | Check official site | Check official site |

Check each official site before you choose, because features and pricing change.

## Watch: Autopsy in action

No unverified videos are listed here. For current downloads, training details and official material, start at the official site: [autopsy.com](https://www.autopsy.com/). The Sleuth Kit site also hosts Autopsy documentation and module information.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, the vendor, what it examines, AI features, file recovery, keyword search, platforms, The Sleuth Kit and authorised use.

## Source

Facts checked 12 December 2026 against the official Autopsy site at https://www.autopsy.com/ and The Sleuth Kit site at https://www.sleuthkit.org/autopsy/. Re-check on the official site before relying on features or pricing.
