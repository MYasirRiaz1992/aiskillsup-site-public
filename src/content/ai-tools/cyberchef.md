---
id: AIT-1520
title: CyberChef
slug: cyberchef
description: "CyberChef is a free web app from GCHQ for encoding, decoding, encryption, compression and data analysis in your browser, with no upload of your input."
category: ai-security-tools
subcategory: Data Analysis Tools
topics: [encoding, decoding, encryption, data-analysis, forensics]
entities: [cyberchef, gchq]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is CyberChef free?
    a: "Yes. CyberChef is free and open source under the Apache 2.0 Licence, covered by Crown Copyright. There is no paid plan on the official site."
  - q: Who makes CyberChef?
    a: GCHQ makes CyberChef. The project says it was conceived, designed, built and improved by an analyst in their innovation time.
  - q: "Does CyberChef upload my data to a server?"
    a: "No. CyberChef is entirely client-side. None of your recipe or input is sent to the CyberChef web server. Processing happens in your browser."
  - q: What is a recipe in CyberChef?
    a: A recipe is the ordered list of operations in the middle of the page. Each step works on the result of the step before it.
  - q: What can CyberChef decode?
    a: It covers encoding such as XOR and Base64, encryption such as AES, DES and Blowfish, hashes, compression, character encodings, and IPv6 and X.509 parsing.
  - q: What is the Magic feature in CyberChef?
    a: Magic is automated encoding detection. If it finds a suitable operation for your data, it shows a magic icon in the output field that you can click.
  - q: Can I use CyberChef offline?
    a: "Yes. You can download a full copy from the app and run it locally. You can also run it with Docker or build it from source with Node.js."
  - q: How large a file can CyberChef handle?
    a: Files up to 2GB can be dragged into the input box, depending on your browser. Some operations may take a very long time over that much data.
  - q: Is CyberChef an AI chatbot?
    a: "No. CyberChef is not generative AI and has no prompt box. You build a recipe from named operations and it applies those exact steps."
  - q: Can I share a CyberChef recipe?
    a: "Yes. Save it to local storage, or copy the URL, which includes your recipe and input, to share it with others."
vendor: GCHQ
officialUrl: https://gchq.github.io/CyberChef/
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [virustotal, any-run, yara]
kind: tool
---

## Summary

CyberChef is a free web app from GCHQ for working with data in your browser. The project calls it The Cyber Swiss Army Knife. You paste or drop in text or a file, drag operations into a recipe, and read the result in the output box. It covers encoding, decoding, encryption, compression, hashing and data analysis. All processing happens on your own computer. CyberChef is not generative AI and it has no prompt box. It applies the exact operations you choose, in the order you choose them.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Encoding, decoding, encryption, compression and data analysis in the browser |
| Vendor | GCHQ |
| Free plan | Yes, free and open source under the Apache 2.0 Licence |
| Paid plans | None on the official site |
| Where data is processed | Entirely in your browser, on your own computer |
| Platforms | Web, with a downloadable copy for local use |
| Official site | https://gchq.github.io/CyberChef/ |
| Facts checked on | 12 December 2026 |

## What is CyberChef?

CyberChef is a simple and intuitive web app for carrying out all manner of cyber operations within a web browser. The operations include simple encoding like XOR and Base64, and more complex encryption like AES, DES and Blowfish. They also include binary and hex dumps, compression and decompression, hashes and checksums, IPv6 and X.509 parsing, and changing character encodings.

It was built and improved by an analyst in their 10% innovation time, for technical and non-technical analysts alike.

There are four main areas. The input box in the top right is where you paste, type or drag text or a file. The output box in the bottom right shows the result. The operations list on the far left holds all operations in categorised lists, or by search. The recipe area in the middle is where you drag operations and set their arguments and options.

The key fact is where the work happens. CyberChef is entirely client-side. None of your recipe configuration or input is ever sent to the CyberChef web server. All processing is carried out within your browser, on your own computer. Because of this, you can download a full copy and run it locally, in a virtual machine, or in a closed network.

Each operation does one defined job. The skill is choosing the right operations in the right order.

## Features

1. **A large operations library.** Encoding like XOR and Base64, encryption like AES, DES and Blowfish, dumps, compression, hashes, IPv6 and X.509 parsing, and character encoding changes. Search shows matching operations at once.
2. **Recipes you build by dragging.** Drag operations in and out of the recipe, or reorganise them. Use as many as you like. Each step feeds the next, and arguments are set in the recipe area.
3. **Auto Bake.** When you change the input or recipe, CyberChef bakes at once and shows the output. You can turn this off and bake manually if a large input slows things down.
4. **Automated encoding detection.** CyberChef tries to detect which encodings your data is under. If it finds a suitable operation, it shows the magic icon in the output field to click and decode.
5. **Breakpoints.** Pause execution before any operation, or step through the recipe one operation at a time to see the data at each stage. This makes long recipes far easier to debug.
6. **Save, load and share.** Save recipes to local storage, copy a URL that includes recipe and input, save output to a file, and drag in files up to 2GB.

## Use cases

1. **Decoding a Base64 string.** Paste an encoded string from a log, add From Base64, and read the plain text at once.
2. **Untangling nested encoding.** Let Magic suggest a path through several layers, then build an explicit recipe and check each layer with breakpoints.
3. **Checking a hash or checksum.** Confirm two copies of a file match, or record a fingerprint for a report.
4. **Decompressing data from a hex dump.** Convert from a hex dump, then decompress in the same recipe instead of switching tools.
5. **Decrypting with a known key.** Perform AES decryption when you hold the right key and settings, including extracting the IV from the start of the cipher stream.
6. **Parsing network and certificate data.** Parse a Teredo IPv6 address or an X.509 certificate to read the fields in plain form.
7. **Converting dates and times.** Convert a date to another time zone, or display multiple timestamps as full dates so a log can be read correctly.
8. **Teaching how encoding works.** Build a short recipe live in class. Students see input, operations and output together, and can reopen the shared URL later.

## Best for

1. **Security analysts.** Decoding, decrypting, hashing and parsing in one place, with processing kept on their own computer.
2. **Forensic and incident response teams.** Breakpoints and a downloadable copy for a virtual machine or closed network suit sensitive material.
3. **Developers and support engineers.** Quick checks on encoding, character sets, timestamps and checksums, with nothing to install.
4. **Students and trainers.** The four areas make cause and effect visible, and recipes can be saved and shared by URL.

## How to use CyberChef

1. **Open the official site.** Go to [CyberChef](https://gchq.github.io/CyberChef/). There is no account and nothing to install for normal use.
2. **Add your input.** Paste or type text in the input box, or drag a file over it to load the file into the browser.
3. **Find your operations.** Search the operations list on the left, or browse the categories. Typing part of a name shows matches at once.
4. **Build the recipe.** Drag operations into the middle in the order they should run. Set arguments and options, and drag steps to reorder them.
5. **Read and save the output.** With Auto Bake on, output updates as you work. Save output to a file, and save the recipe or copy the URL for next time.

## How to get the best results

1. **Start with Magic when unsure.** Let automated detection suggest a path, then rebuild it as an explicit recipe you understand and can repeat.
2. **Change one step at a time.** Add operations one by one and watch the output. If a result looks wrong, you will know which step caused it.
3. **Use breakpoints on long recipes.** Step through one operation at a time to find a wrong argument or a step in the wrong order.
4. **Search instead of scrolling.** Typing a name or related word shows matching operations immediately and helps you find operations you did not know.
5. **Save recipes you will reuse.** Keep them in local storage and copy the URL for colleagues. Remember the URL includes your input, so check it before sharing.

## Prompts to try

CyberChef has no AI prompt box, so these are planning prompts for a separate chatbot. Use them to plan a recipe, then build it yourself in CyberChef and check the output.

1. **Plan a decode.** "I have a string that looks like [describe the string]. Which CyberChef operations should I try, in what order, and what should each step output?" Good for unknown data.
2. **Explain an operation.** "Explain what the CyberChef operation [operation name] does, what arguments it takes, and give one small example input and output." Good for learning one operation properly.
3. **Check my recipe.** "My CyberChef recipe is [list operations in order] and my input is [describe input]. Walk through each step and tell me where it could go wrong." Good for long recipes.
4. **Design a repeatable check.** "I need to check [describe data] every week. Suggest a CyberChef recipe I can save and reuse, and what I should record each time." Good for routine work.

## Pros and cons

**Pros:** Free and open source, no account, no paid tier, and entirely client-side processing. One page covers encoding, encryption, compression, hashing and parsing. Recipes can be saved, shared and checked with breakpoints.

**Cons:** A wrong operation gives a wrong answer. The page can feel busy at first, large inputs can be slow, and a shared URL includes your input. There is no AI assistant inside.

## Pricing

CyberChef is free. It is open source under the Apache 2.0 Licence and covered by Crown Copyright. The official site has no paid plan, account or checkout. Open the page and start working.

Download a full copy to run locally at no cost, or use Docker or build from source with Node.js.

There is no paid tier, so there is no starting price to list. If a site asks you to pay for CyberChef itself, return to the official site or [github.com/gchq/CyberChef](https://github.com/gchq/CyberChef).

## Responsible use

Only decode, decrypt or analyse data you own or have clear permission to work on. The same steps that help an analyst can be misused on data that belongs to someone else. Stay inside the law and your organisation rules.

Client-side processing protects input from the CyberChef web server, but not from every risk. A shared URL includes recipe and input, so never share a link carrying passwords, keys or private records. Saved recipes sit in local storage on that browser. For sensitive material, use a downloaded copy in a virtual machine or closed network, as the project suggests.

Check output before acting. A recipe can run cleanly and still be wrong.

## CyberChef vs alternatives

**VirusTotal** checks files and indicators against many security engines and shared intelligence. It answers whether something is known to be bad. CyberChef transforms the data in front of you so you can read it yourself. Use VirusTotal for reputation and CyberChef to decode, decrypt and parse.

**ANY.RUN** is an interactive malware analysis service that runs suspicious files in a sandbox so you can watch what they do. CyberChef does not run your sample. It works step by step on data you paste or drop in. Many analysts use both at different stages.

**YARA** writes rules that identify and classify malware samples by pattern. It is strong for searching many files. CyberChef is strong for understanding one piece of data. YARA helps find more samples like yours. CyberChef helps you read the sample you have.

### Compare at a glance

| Feature | CyberChef | VirusTotal | ANY.RUN | YARA |
|---|---|---|---|---|
| Main job | Decode, decrypt, hash and parse data | Check files and indicators | Run files in an interactive sandbox | Match patterns with rules |
| Where it runs | Entirely in your browser | Online service | Online service | On your own systems |
| Input handling | Not sent to the CyberChef web server | Submitted to the service | Submitted to the sandbox | Rules run on files you control |
| Free option | Yes, free and open source | Check official site | Check official site | Check official site |
| Paid plans from | No paid plan | Check official site | Check official site | Check official site |
| Best for | Reading one piece of data | Reputation checks | Watching malware behaviour | Hunting matching samples |

Check each alternative official site before relying on its current terms, because services change.

## Watch: CyberChef in action

No verified video is listed here, so none is linked. Open the official site at [https://gchq.github.io/CyberChef/](https://gchq.github.io/CyberChef/) and try decoding a Base64 string, then read [https://github.com/gchq/CyberChef](https://github.com/gchq/CyberChef) for features and local running options.

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts checked on the official site and official GitHub project on 12 December 2026: https://gchq.github.io/CyberChef/ and https://github.com/gchq/CyberChef
