---
id: AIT-0645
title: garak
slug: garak
description: "garak is NVIDIA's free open source scanner that probes language models for jailbreaks, prompt injection, data leaks and toxic output before you ship."
category: ai-security-tools
subcategory: LLM Red Teaming
topics: [llm security, red teaming, vulnerability scanning]
entities: [garak, nvidia]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is garak free?
    a: Yes. garak is free and open source under the Apache 2.0 licence. There is no paid tier. You only pay for the model calls your scans make if your target charges per call.
  - q: Who makes garak?
    a: NVIDIA maintains garak. The project name stands for Generative AI Red-teaming and Assessment Kit, and the code is developed in the open on GitHub.
  - q: What does garak test?
    a: It probes a language model or chatbot for weaknesses such as jailbreaks, prompt injection, data leakage, hallucination, misinformation and toxic output.
  - q: How do I install garak?
    a: garak is a command line tool written in Python. Install it with pip, then point it at a model or endpoint and choose the probes you want to run.
  - q: Does garak fix the problems it finds?
    a: No. garak finds and reports weaknesses. Your team still has to fix the model, the prompts, the filters or the application around them, then scan again.
  - q: Can garak test a hosted chatbot?
    a: Yes. It can test models through APIs and other supported targets, as well as local models. Only test systems you own or have written permission to test.
  - q: What does a garak report look like?
    a: A run produces a report that groups results by probe, with pass counts and a log of the attempts that got through, so you can see exactly which prompts worked.
  - q: Is garak hard to use?
    a: It needs comfort with a terminal and Python. A first scan is one command, but reading the results well and choosing probes takes security knowledge.
  - q: How is garak different from promptfoo?
    a: garak is a scanner with a large library of known attack probes. promptfoo is broader, with evaluation, comparison and red teaming of your own application cases.
  - q: Can I use garak in continuous integration?
    a: Yes. Teams run garak in build pipelines as a gate, so a model change that opens a known weakness is caught before release instead of after.
vendor: NVIDIA
officialUrl: https://garak.ai
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [promptfoo, lakera, enkrypt-ai]
kind: tool
---

## Summary

garak is a free vulnerability scanner for language models, maintained by NVIDIA. You point it at a model or chatbot, and it fires a large library of attack prompts at the target, grades the replies, and reports which attacks got through. It is built for teams who want to find jailbreaks, prompt injection holes and data leaks before users do.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Scans language models and chatbots for known security and safety weaknesses |
| Vendor | NVIDIA |
| Free plan | Yes, fully free and open source under the Apache 2.0 licence |
| Paid plans | None. There is no paid tier |
| Form | Command line tool written in Python, installed with pip |
| Targets | Hosted model APIs, local models and other supported endpoints |
| Official site | https://garak.ai |
| Facts checked on | 12 December 2026 |

## What is garak?

garak stands for Generative AI Red-teaming and Assessment Kit. The name is a nod to a spy character, and the job matches the name. The tool tries to trick your model the way an attacker would, then tells you where it succeeded. Security teams use the same idea for ordinary software with network scanners. garak does it for language models, where the attack surface is text.

The core idea is simple. A probe is a set of attack prompts aimed at one weakness, such as getting the model to reveal its system prompt or to produce content it should refuse. A detector grades each reply and decides whether the attack worked. A run combines many probes against one target and produces a report grouped by weakness, with counts of how many attempts behaved and how many did not. The failing attempts are logged, so you can read the exact prompts that broke your guardrails.

This matters because language models fail in ways that normal software testing misses. A chatbot can pass every functional test and still hand over private data when a user phrases a request in a clever way. Manual testing by a few people finds only a few of these holes. garak brings a large, research backed probe library, so a small team can run a serious baseline scan in an afternoon and repeat it after every model or prompt change.

garak is a scanner, not a shield. It does not sit in front of your application and block attacks in production. It does not fix what it finds. Its value is evidence. You learn which known attacks work against your exact setup, you fix the cause, and you scan again to prove the fix held. Used that way, on a schedule and in your build pipeline, it turns AI security from opinion into a repeatable check.

## Features

1. **Large probe library.** Hundreds of probes cover jailbreaks, prompt injection, data leakage, hallucination, misinformation, toxicity and more. The library grows as new attack research is published, so your baseline improves when you update the tool.
2. **Detectors that grade replies.** Each probe is paired with detectors that judge whether a reply shows the weakness. You get pass counts per probe instead of a pile of raw transcripts to read by hand.
3. **Many target types.** Test hosted models through their APIs, local models on your own machine, and application endpoints. The same probe set can compare two models or two versions of one chatbot.
4. **Clear reports and hit logs.** Runs produce a structured report plus a log of successful attacks. That log is the most useful part, because it shows the exact wording that worked and lets you reproduce the failure.
5. **Configurable runs.** Choose probe groups, set how many generations to try, and save the setup in a config file. A saved config makes scans repeatable across releases and across team members.
6. **Free and open source.** The Apache 2.0 licence means you can run it anywhere, read the code, add your own probes and share results. There is no licence fee and no hosted account to create.

## Use cases

1. **Pre launch security check.** A team about to ship a support chatbot runs a full scan, fixes the worst holes, and ships with evidence instead of hope.
2. **Comparing two models.** A company choosing between two hosted models scans both with the same probes and picks the one that leaks less and refuses more reliably.
3. **Testing a prompt change.** After tightening a system prompt, a developer rescans to confirm the change closed the hole and did not open another one.
4. **Build pipeline gate.** A scan runs on every release candidate. If a known jailbreak starts working again, the build fails and the team investigates before users see it.
5. **Vendor due diligence.** A buyer asks a chatbot vendor for scan results, or runs garak against a trial endpoint with permission, before signing a contract.
6. **Research and teaching.** Students and researchers study how attack classes work, write new probes, and measure how defences change the numbers.
7. **Regression testing after fine tuning.** A fine tuned model can lose safety behaviour it once had. A scan after training catches that loss early.
8. **Incident follow up.** After a user posts a working jailbreak, the team adds the pattern to their probe set and checks whether related attacks also work.

## Best for

1. **AI security engineers.** The probe library and hit logs give raw material for real hardening work, not a vague score.
2. **Small product teams.** A free baseline scan beats no testing at all, and one command gets you started.
3. **Model evaluators.** Repeatable runs make model comparisons fair, because both targets face the same attacks.
4. **Open source contributors.** New probes and detectors can be shared with everyone, which raises the baseline for the whole field.

## How to use garak

1. **Install it.** Use pip in a Python environment on Linux, macOS or Windows. Keep the install separate from your application so versions stay clean.
2. **Pick a target you may test.** Use your own model, your own chatbot endpoint, or a provider account you control. Never scan a system you do not own without written permission.
3. **List the probes.** Browse the probe library and start with a small group, such as encoding or jailbreak probes, so the first run finishes quickly and you learn the report format.
4. **Run the scan.** Point garak at the target with the model type and name, choose your probes, and let it work. Watch cost if the target charges per call, because a full run makes many calls.
5. **Read the hit log and fix.** Start with the probes that failed most. Fix the cause in prompts, filters, retrieval or model choice, then scan again and keep both reports.

## How to get the best results

1. **Start narrow, then widen.** A small first run teaches you the tool and the report. A full library run on day one can take long and bury you in results.
2. **Scan the real setup.** Test the exact system prompt, tools and data access your users get. A bare model scan misses holes that your application creates.
3. **Track numbers over time.** Save reports per release. A rising pass rate on the same probe set is real progress you can show to managers and auditors.
4. **Add your own probes.** Turn every real incident and every product specific risk into a probe, so your private library grows where it matters most.
5. **Pair scanning with runtime defence.** garak finds holes before release. Filters, monitoring and rate limits still protect you in production, because new attacks appear weekly.

## Prompts to try

These four prompts help you plan a scan and act on results. Replace the bracketed parts with your own details.

1. **Plan a first scan.** "I run a support chatbot for [product]. Which garak probe groups should I run first, and what would each group tell me?" Good for a sensible starting set.
2. **Explain a failure.** "This attack prompt made my chatbot reveal [thing]. Explain why it worked and list three fixes, from quickest to strongest." Good for turning a hit log into work.
3. **Write a release gate policy.** "Draft a policy for running garak in our build pipeline, including which probe failures should block a release." Good for team agreement before you automate.
4. **Compare two reports.** "Here are pass counts from two garak runs, before and after a prompt change. Summarise what improved, what got worse, and what to test next." Good for release notes.

## Pros and cons

**Pros:** free with no paid tier, maintained by NVIDIA, a large and growing probe library, clear reports with exact failing prompts, works against hosted and local models, and fits build pipelines as a repeatable gate.

**Cons:** it is a command line tool, so it needs Python and terminal skills. It only finds weaknesses its probes know about, so a clean scan is not proof of safety. Full runs can be slow and can cost money in model calls. It offers no runtime blocking and no hosted dashboard, and triage of results is your job.

## Pricing

garak is free. The project publishes no paid tier, no enterprise edition and no support contract. You download it under the Apache 2.0 licence and run it on your own machine or servers.

- **Open source, $0.** The full scanner, the probe library and the detectors, with updates through the public repository.
- **Your real costs.** Compute for local models, and per call charges when the target is a hosted API. A large scan against a paid model can make thousands of calls, so set limits before a full run.
- **Support.** Community support through the project channels and issue tracker. If you need a service level agreement, you must arrange it separately, because the project does not sell one.

Because there is no price list, there is nothing to negotiate and nothing to renew. Budget your time instead. The scan itself is cheap. Reading results, fixing causes and rescanning is where the hours go, and that work is the point.

## Responsible use

Only scan systems you own or have written permission to test. Attack prompts that are useful in a lab can be harmful when aimed at someone else's product, and permission is the line between security testing and abuse. Keep hit logs private, because they contain working attack wording against your own system. Share findings with vendors through their security contact when you find a hole in a product you use, and give them time to fix it before publishing details. Treat a clean scan as a baseline, not a guarantee, and keep human review in place for high risk uses.

## garak vs alternatives

**promptfoo** is the closest alternative. It covers evaluation and red teaming of your whole application, with your own test cases and comparisons across models. garak is narrower and deeper as a scanner, with a research probe library aimed at known model weaknesses. Many teams run both.

**Lakera** sells runtime protection that sits in front of a live application and blocks attacks as they arrive. garak works before release and in the pipeline. They solve different halves of the problem, and Lakera is a paid platform while garak is free.

**Enkrypt AI** offers guardrails and risk checks for deployed AI systems, aimed at policy enforcement in production. garak does not enforce anything at runtime. Choose Enkrypt style tools to block, and garak to find holes early.

### Compare at a glance

| Feature | garak | promptfoo | Lakera | Enkrypt AI |
| --- | --- | --- | --- | --- |
| Free plan | Yes, fully free | Yes | Check official site | Check official site |
| Paid plans from | None | Check official site | Check official site | Check official site |
| Main job | Scan models for known weaknesses | Evaluate and red team applications | Block attacks at runtime | Guardrails for deployed systems |
| Form | Command line tool | Command line and library | Hosted platform | Hosted platform |
| Best for | Baseline security scans | Application test suites | Production defence | Policy enforcement |

Prices and plans change. Check each official site before you buy, and remember that garak itself has no price at all.

## Watch: garak in action

No verified video with a confirmed length was available when this page was checked, so no video is embedded here. The project site at https://garak.ai links the user guide, the probe list and community channels, and the documentation walks through a first scan step by step.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, what garak tests, installation, reports, build pipelines and how it compares with promptfoo.

## Source

Facts checked 12 December 2026 against the garak project site and repository as reported in current coverage. Re-check on the official site before publishing: https://garak.ai
