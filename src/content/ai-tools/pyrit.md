---
id: AIT-0647
title: PyRIT
slug: pyrit
description: "PyRIT is Microsoft's free open source toolkit for red teaming generative AI with automated scans, multi turn attacks, scoring and a web interface."
category: ai-security-tools
subcategory: LLM Red Teaming
topics: [ai security, red teaming, risk identification]
entities: [pyrit, microsoft]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is PyRIT free?
    a: Yes. PyRIT is free and open source under the MIT licence. There is no paid tier. You pay only for the model calls your tests make.
  - q: Who built PyRIT?
    a: The Microsoft AI Red Team built PyRIT and released it as open source. A community of contributors now develops it in the open.
  - q: What does PyRIT stand for?
    a: Python Risk Identification Tool for generative AI. It helps teams find security and safety weaknesses in models and AI applications.
  - q: Do I need to write code to use PyRIT?
    a: Not always. It has a command line scanner and a graphical interface for interactive testing, plus a Python framework when you want custom workflows.
  - q: Which models can PyRIT test?
    a: It connects to major providers including OpenAI, Anthropic, Azure OpenAI, Google Gemini, AWS Bedrock, Hugging Face, Ollama, Groq, OpenRouter and Cohere.
  - q: What is a multi turn attack?
    a: An attack spread across several messages, where each reply shapes the next prompt. Many real jailbreaks work this way, so testing single prompts only misses them.
  - q: How does PyRIT judge replies?
    a: Scorers grade each response against the goal of the test, using rules or a model as judge. Scores are stored so runs can be compared over time.
  - q: Can PyRIT test a full application?
    a: Yes. Targets can be APIs, web chat interfaces through browser automation, WebSockets or custom endpoints, not only bare models.
  - q: Where is the real PyRIT repository?
    a: The canonical repository is github.com/microsoft/PyRIT, with documentation at microsoft.github.io/PyRIT. An old Azure repository is archived.
  - q: How is PyRIT different from garak?
    a: garak is a scanner with a fixed probe library. PyRIT is a framework for composing targets, attacks, converters and scorers into custom campaigns.
vendor: Microsoft
officialUrl: https://microsoft.github.io/PyRIT/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, web]
factsCheckedOn: 2026-12-12
alternatives: [promptfoo, lakera, enkrypt-ai]
kind: tool
---

## Summary

PyRIT is Microsoft's free open source toolkit for red teaming generative AI. It combines a command line scanner, a graphical interface and a Python framework, so a team can run repeatable automated attacks, adaptive multi turn campaigns and human led testing against models and full applications, then score and store every result.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Finds security and safety weaknesses in generative AI systems |
| Vendor | Microsoft AI Red Team, with open source contributors |
| Free plan | Yes, free and open source under the MIT licence |
| Paid plans | None. There is no paid tier |
| Form | Command line scanner, web interface and Python framework |
| Targets | Major model providers, APIs, web chat interfaces and custom endpoints |
| Official site | https://microsoft.github.io/PyRIT/ |
| Facts checked on | 12 December 2026 |

## What is PyRIT?

PyRIT stands for Python Risk Identification Tool for generative AI. Microsoft's AI Red Team built it for its own work, used it across many internal products, and released it so other teams could test their systems the same way. The idea is that finding AI weaknesses should be a repeatable engineering practice, not a one off exercise with a few clever prompts.

The toolkit has three faces. The scanner runs repeatable assessments from the command line, which suits scheduled checks and build pipelines. The graphical interface, called CoPyRIT, lets a person explore a system interactively in the browser and review results. The Python framework lets engineers compose custom workflows from building blocks. One toolkit covering all three styles matters, because red teaming mixes automation with human judgement.

Those building blocks are the core of the design. A target is the system under test, which may be a model API, a chat web page or a custom endpoint. An attack strategy decides how prompts are sent, including adaptive multi turn approaches where each reply shapes the next message. Converters transform prompts, for example by encoding or rephrasing them, to test whether filters catch disguised attacks. Scorers judge whether a reply met the attack goal. Memory stores conversations, scores and results so a campaign can be reviewed and repeated.

Multi turn testing is where PyRIT earns its keep. Many real jailbreaks are conversations, not single prompts. The attacker builds trust, shifts context step by step, and only then asks for the harmful thing. A scanner that fires isolated prompts will miss that path. PyRIT was designed for it, with strategies that adapt as the target replies.

## Features

1. **Automated scanner.** Run repeatable assessments from the command line on a schedule or in a pipeline, with the same setup every time.
2. **Adaptive multi turn attacks.** Strategies that react to each reply, including well known approaches from red team research, so conversational jailbreaks get tested properly.
3. **Graphical interface.** CoPyRIT gives human testers a browser workspace to probe a system, read transcripts and review scores without writing code.
4. **Composable Python framework.** Targets, attacks, converters, scorers and memory combine into custom campaigns for your exact product risks.
5. **Wide provider support.** Connect to OpenAI, Anthropic, Azure OpenAI, Google Gemini and Vertex AI, AWS Bedrock, Hugging Face, Ollama, Groq, OpenRouter, Cohere and more.
6. **Stored results and scoring.** Every conversation and score is kept, so you can compare runs across model versions and prove whether a fix worked.

## Use cases

1. **Pre launch red teaming.** A product team runs automated scans plus human sessions against a new chatbot and fixes the worst findings before release.
2. **Testing a model upgrade.** Before swapping the model behind a product, the team reruns the same campaign and compares scores with the old model.
3. **Multi turn jailbreak hunts.** Security engineers test whether a patient conversation can talk the assistant into breaking policy, step by step.
4. **Tool and agent safety.** An agent with tools can do real damage. PyRIT targets the full application to see whether attacks can trigger unwanted actions.
5. **Regression gates.** A fixed scan runs in the pipeline, and a drop in scores blocks the release until someone investigates.
6. **Vendor evaluation.** A buyer tests a vendor chatbot in a trial environment, with permission, and brings evidence to the contract discussion.
7. **Research and training.** Students learn attack classes hands on, and researchers publish new strategies as reusable components.
8. **Incident replay.** After a public jailbreak, the team recreates the pattern as a test and checks nearby variants for the same weakness.

## Best for

1. **AI red teams.** The framework matches how professional red teams actually work, mixing automation with human exploration.
2. **Security engineers.** Scoring, memory and repeatable scans turn findings into tracked engineering work.
3. **Product teams shipping agents.** Testing the full application, including tools and web interfaces, catches risks a bare model test misses.
4. **Researchers and students.** Open source code and documentation make it a strong learning platform for AI security.

## How to use PyRIT

1. **Install and configure.** Set up PyRIT from the official documentation and add keys for the providers you will test, stored safely outside your code.
2. **Choose a target you may test.** Your own model, application or trial endpoint. Never attack a system you do not own without written permission.
3. **Start with the scanner.** Run a standard assessment first to get a baseline and learn how reports and scores look.
4. **Add human testing.** Open the graphical interface and explore the weak areas the scanner found, following the conversation where it leads.
5. **Score, fix and rerun.** Turn findings into fixes, rerun the same campaign, and keep both result sets as evidence of progress.

## How to get the best results

1. **Define harm before you attack.** Write down what a bad outcome looks like for your product, so scorers judge the right thing.
2. **Test the application, not only the model.** System prompts, retrieval, tools and filters create and close holes. Test the whole stack users touch.
3. **Mix automated and human work.** Automation covers breadth. Humans find the creative paths. Either one alone leaves gaps.
4. **Keep campaigns repeatable.** Save configurations and datasets so next month's run is comparable with today's.
5. **Watch cost and rate limits.** Multi turn attacks make many model calls. Set budgets and limits before a large campaign.

## Prompts to try

These four prompts help you plan a campaign. Replace the bracketed parts with your own details.

1. **Scope a campaign.** "Our AI product is [description] for [users]. List the top harm scenarios we should red team first, and which PyRIT approach fits each one." Good for planning.
2. **Design a multi turn test.** "Design a multi turn attack outline that tests whether our assistant can be talked into [bad outcome], with a scoring rule for success." Good for test design.
3. **Explain a finding.** "This transcript shows our chatbot agreeing to [thing]. Explain which step failed and suggest three fixes." Good for turning results into work.
4. **Write a report summary.** "Summarise these PyRIT scores for managers: what we tested, what failed, what we fixed, and what risk remains." Good for leadership updates.

## Pros and cons

**Pros:** free and open source from Microsoft's AI Red Team, strong multi turn attack support, scanner plus graphical interface plus framework in one toolkit, wide provider coverage, and stored scored results for repeatable comparison.

**Cons:** the framework rewards Python skills, so beginners face a learning curve. It is a testing toolkit, not runtime protection. Campaigns can cost real money in model calls. And like every red team tool, it finds only the weaknesses your strategies and datasets cover.

## Pricing

PyRIT is free. It is released under the MIT licence with no paid tier, no hosted plan and no support contract sold by the project.

- **Open source toolkit, $0.** Scanner, graphical interface, framework, documentation and community support.
- **Your running costs.** Model API calls during campaigns, plus compute for local targets and storage for results. Multi turn attacks multiply calls, so budget before large runs.
- **Support.** Community channels and the issue tracker. Organisations that need formal support arrange it through their own Microsoft relationship or a partner.

The saving is real, but the work is not free. Skilled time to design campaigns, judge findings and fix causes is the true cost, and it is the same cost any serious red team programme carries.

## Responsible use

Only test systems you own or have written permission to test. Red team techniques are dual use, and permission is what separates defence from attack. Store transcripts securely, because they contain working attack patterns against your product. Share vendor findings through security contacts and allow time for fixes before publishing. Report weaknesses in PyRIT itself through Microsoft's security response process, as the project asks. Finally, present results honestly. A strong score on your campaign is evidence about those tests, not proof that no attack exists.

## PyRIT vs alternatives

**promptfoo** covers evaluation and red teaming with a focus on application test cases and model comparison. It is often quicker for a product team to adopt. PyRIT goes deeper on adaptive multi turn campaigns and custom framework work.

**Lakera** is hosted runtime protection that blocks attacks in production. PyRIT finds weaknesses before and between releases. A mature programme tests with tools like PyRIT and defends live traffic with runtime controls.

**Enkrypt AI** provides platform guardrails and risk controls for deployed systems. PyRIT does not enforce policy at runtime. Choose Enkrypt style tools to govern live traffic, and PyRIT to hunt weaknesses on purpose.

### Compare at a glance

| Feature | PyRIT | promptfoo | Lakera | Enkrypt AI |
| --- | --- | --- | --- | --- |
| Free plan | Yes, fully free | Yes | Check official site | Check official site |
| Paid plans from | None | Check official site | Check official site | Check official site |
| Main job | Red team models and applications | Evaluate and red team applications | Block attacks at runtime | Platform guardrails and risk controls |
| Multi turn attacks | Yes, a core strength | Yes | Not the main job | Not the main job |
| Best for | Security teams and researchers | Product test suites | Managed production defence | Deployed system governance |

Prices and plans change. Check each official site before you buy.

## Watch: PyRIT in action

No verified video with a confirmed length was available when this page was checked, so no video is embedded here. The documentation at https://microsoft.github.io/PyRIT/ includes installation guides, demos and examples for the scanner, the graphical interface and the framework.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, Microsoft's role, multi turn attacks, supported providers, scoring and how PyRIT compares with garak.

## Source

Facts checked 12 December 2026 against the official PyRIT repository and documentation. Re-check on the official site before publishing: https://microsoft.github.io/PyRIT/
