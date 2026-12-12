---
id: AIT-0895
title: Microsoft Presidio
slug: presidio
description: "Microsoft Presidio is a free open source tool that finds and hides private data like names, emails and card numbers in text, images and tables."
category: ai-security-tools
subcategory: Data Privacy
topics: [pii, data-privacy, redaction, anonymization]
entities: [presidio, microsoft, data-privacy-stack]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Microsoft Presidio free?"
    a: "Yes. It is free and open source under the MIT licence. You pay only for your own computers and staff time."
  - q: "What does Presidio do?"
    a: "It finds private data in text, images and tables, then removes, replaces, masks, hashes or encrypts it."
  - q: "Is Presidio still run by Microsoft?"
    a: "No. It was created at Microsoft and is now community governed under Data Privacy Stack, with no warranty or service level agreement."
  - q: "Is Presidio a website I sign up for?"
    a: "No. It is a library for developers, with no hosted account. Your team installs it into your product or workflow."
  - q: "What private data can Presidio find?"
    a: "Names, locations, emails, phone numbers, card numbers, IP addresses, URLs and several national identity and bank numbers, plus your own recognisers."
  - q: "Can Presidio redact images?"
    a: "Yes. The image redactor reads text in an image and covers the parts that match private data."
  - q: "Does Presidio guarantee all private data will be found?"
    a: "No. Automated detection cannot guarantee every item will be found. Add other checks and sample output by hand."
  - q: "How do I install Presidio?"
    a: "Use pip install presidio-analyzer presidio-anonymizer, then download a spaCy model. Docker containers are also available."
  - q: "Can Presidio clean data before an AI model sees it?"
    a: "Yes. Scan text before it reaches a language model and replace private items with safe labels."
  - q: "How is Presidio different from a cloud privacy service?"
    a: "Presidio runs in your environment and you customise it. Cloud services may cover more types, but they charge and receive your data."
vendor: Data Privacy Stack
officialUrl: https://presidio.dataprivacystack.org
pricing:
  free: true
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [guardrails-ai, nemo-guardrails, lakera]
kind: tool
---

## Summary

Microsoft Presidio is a free open source tool that finds private data in text, images and tables and hides it. It scans for names, emails, phone numbers and card numbers, then removes, replaces, masks, hashes or encrypts them. Created at Microsoft, it is now community run under Data Privacy Stack. It is a library for builders, not a website you sign up for.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Finds and hides private data in text, images and structured data |
| Created by | Microsoft, now community governed under Data Privacy Stack |
| Free plan | Yes, fully free and open source under the MIT licence |
| Paid plans | None from the project, you run it yourself |
| Form | Python packages and Docker containers with a REST API |
| Main parts | Analyzer, Anonymizer, Image Redactor and Structured |
| Platforms | Linux, macOS and Windows through Python or Docker |
| Official site | https://presidio.dataprivacystack.org |
| Facts checked on | 12 December 2026 |

## What is Microsoft Presidio?

Presidio helps teams manage sensitive data in a repeatable way: read a large amount of text, find the parts that identify a person or expose a secret, and change them before anyone else sees the text.

Presidio Analyzer reads text and reports each private item, with type, position and confidence score. Presidio Anonymizer changes the text: names might become a label, card numbers might be masked, emails might be hashed. Image Redactor covers private text in images. Presidio Structured scans tables, checking text, cells or columns.

Presidio is not a hosted service. There is no account or support contract. Your team installs and tunes it in your own systems, so data can be cleaned before it leaves your network. The cost is work: choosing recognisers, testing on real samples and watching for mistakes.

The project warns that automated detection cannot promise to find every item. Presidio is one layer of protection, beside access controls and human spot checks.

## Features

1. **Detection in text.** Finds names, locations, emails, phone numbers, card numbers, IP addresses and URLs, using patterns, checksums, context words and named entity recognition.
2. **Flexible hiding methods.** Remove, replace, mask, hash, encrypt or run your own rule, with a different method for each entity type.
3. **Image redaction.** The Image Redactor reads text in images and covers the private parts. This helps with scanned forms, screenshots and identity documents.
4. **Structured data support.** Presidio Structured scans tables and similar datasets. It can check text, cells or whole columns, which suits spreadsheets and database exports.
5. **Custom recognisers and languages.** Add recognisers for internal codes or local identity numbers, adapt to new languages, and plug in spaCy, Stanza or transformer models.
6. **Python and Docker deployment.** Use Python packages in your code or Docker containers with a REST API, in an app, batch job or internal service.

## Use cases

1. **Cleaning prompts before an AI model.** Scan a customer message before it reaches a model, turning names and card numbers into labels.
2. **Preparing support tickets for analysis.** Remove customer details from old tickets so analysts see fault patterns without private information.
3. **Redacting documents before sharing.** Hide names and account numbers in reports, then have a person check the result before sending.
4. **Cleaning application logs.** Remove emails and tokens captured by accident before logs are stored.
5. **Preparing training and test data.** A team needs realistic sample data. Presidio removes real private values from production text so the sample can be used with far less risk.
6. **Scanning tables before release.** Check columns and cells and mask risky fields before a file leaves the team.
7. **Redacting scanned forms and screenshots.** The Image Redactor covers names and numbers in a picture, so the image can be attached to a ticket or shared for training.
8. **Building privacy into a product.** A software company cleans user text as it enters the system. Every later feature then works with safer text, applied the same way every time.

## Best for

1. **Developers building AI features.** A tested starting point at the boundary between your app and a model provider.
2. **Teams that must keep data in house.** Original text need not go to a privacy vendor, which matters in health, finance and legal work.
3. **Data teams cleaning large collections.** Batch jobs over tickets, documents, logs and tables are a natural fit. The same rules can be reused, measured and improved.
4. **Organisations with unusual private data.** Teach it internal codes and local identity formats that cloud services cannot guess.

## How to use Microsoft Presidio

1. **Install the packages.** Run `pip install presidio-analyzer presidio-anonymizer`, then `python -m spacy download en_core_web_lg`.
2. **Create the engines.** Create an `AnalyzerEngine` and an `AnonymizerEngine` once at startup, because loading the model takes time.
3. **Analyse a sample.** Pass text to the Analyzer with the language and the entity types you care about. Check each item type, position and confidence score in the results.
4. **Choose how each item is hidden.** Replace names with a label, mask card numbers, hash emails, or remove values entirely.
5. **Test and tune.** Run Presidio over documents where you know the right answer. Check misses and false alarms, then adjust recognisers, thresholds and allow lists.

## How to get the best results

1. **Start with the entity types you need.** A short list matched to your data flags fewer harmless numbers and scans faster.
2. **Build a test set first.** Mark private items by hand, measure results, and repeat after any model or threshold change.
3. **Tune the confidence threshold.** Lower finds more but flags harmless text. Higher keeps output readable but may miss real items.
4. **Add recognisers for your own formats.** Custom recognisers with context words catch internal codes far more reliably.
5. **Protect the deployed service.** The API containers do not include built in authentication. Put them behind your own gateway or private network, never open to untrusted users.

## Prompts to try

Presidio is a library, not a chatbot, so these prompts are for an AI coding assistant or for testing your setup. Replace the bracketed parts with your own details.

1. **Write a first script.** "Write a Python script using Presidio Analyzer and Anonymizer that reads a text file, finds names, emails and phone numbers, and replaces each one with a label. Explain each step." Good for a first working example.
2. **Add a custom recogniser.** "Show me how to add a Presidio recogniser for customer codes that look like [example code], using context words such as [nearby words]. Include a short test." Good for internal formats.
3. **Plan a test set.** "List 20 tricky sample sentences for [type of document] with names, numbers and harmless lookalike values, and say what should be flagged in each one." Good for honest measurement.
4. **Review a deployment plan.** "Review this plan for running Presidio in Docker behind an API gateway: [paste plan]. Point out security gaps and ways private data could still leak." Good before a launch.

## Pros and cons

**Pros:** Free under the MIT licence, no per document charge, runs in your environment, covers text, images and tables, and is deeply customisable.

**Cons:** Needs developer time, detection is never perfect, and there is no support contract. English is strongest, and API containers need your own authentication.

## Pricing

Presidio is free. It is open source under the MIT licence, with no paid plans, seats or usage fees from the project. You download the Python packages or Docker images and run them on your own computers or cloud account.

Your costs are servers, storage and developer time for setup, testing and maintenance. The licence cost is zero; the main investment is careful testing.

## Responsible use

Treat Presidio as one layer of protection, not proof a document is safe. Limit access to original data, check cleaned samples by hand, and plan for something slipping through.

With reversible methods, keys and lookup tables become sensitive data too. Protect them like the original records and delete them when no longer needed.

Cleaned text can still reveal identity through a rare job, small town and date. For high risk releases, add human review and privacy advice.

## Microsoft Presidio vs alternatives

**Guardrails AI** validates language model inputs and outputs. Presidio is narrower and deeper: finding private data and hiding it.

**NeMo Guardrails** controls how conversational AI behaves. Presidio does not steer conversations; it cleans the data flowing through your system.

**Lakera** is a commercial platform protecting language model apps from prompt attacks and data leakage. Presidio is a free library you run yourself.

### Compare at a glance

| Feature | Microsoft Presidio | Guardrails AI | NeMo Guardrails | Lakera |
| --- | --- | --- | --- | --- |
| Main job | Find and hide private data | Validate model inputs and outputs | Control conversational AI behaviour | Protect language model apps |
| Form | Python library and Docker API | Open source framework | Open source toolkit | Commercial platform |
| Free to use | Yes, MIT licence | Yes, open source | Yes, open source | Paid plans, check the vendor |
| Runs in your environment | Yes | Yes | Yes | Managed service options |
| Image redaction | Yes | No, text focused | No | Check current vendor features |
| Best for | Privacy cleaning before storage, sharing or model calls | Output quality and safety rules | Dialogue control and topic limits | Teams wanting a managed security layer |

Check each official site before you choose, because features and pricing change.

## Watch: Microsoft Presidio in action

No verified video is listed here. The project documentation and samples are the safest place to see Presidio working, because they match the current packages and show the exact code to run.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, what Presidio does, the move from Microsoft to community governance, installation, image redaction, accuracy limits and use before AI model calls.

## Source

Facts checked 12 December 2026 against the official Presidio documentation and frequently asked questions page. Re-check on the official site before publishing: https://presidio.dataprivacystack.org
