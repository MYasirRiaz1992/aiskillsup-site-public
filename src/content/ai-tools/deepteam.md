---
id: AIT-0821
title: DeepTeam
slug: deepteam
description: "DeepTeam is a free open source framework for red teaming AI apps and agents with simulated attacks, vulnerability checks and guardrails."
category: ai-security-tools
subcategory: "AI Red Teaming"
topics: [ai red teaming, prompt injection, guardrails]
entities: [deepteam, confident-ai, deepeval]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is DeepTeam free?"
    a: "Yes. The library is free and open source under Apache 2.0. Model token costs for simulation, judging and target responses are separate."
  - q: "Who makes DeepTeam?"
    a: "Confident AI, the team behind DeepEval. DeepTeam is built on DeepEval."
  - q: "What does DeepTeam test?"
    a: "Chatbots, retrieval pipelines and agents, through a callback wrapper that returns your system response to each attack."
  - q: "How many vulnerabilities and attacks are included?"
    a: "The project advertises more than 50 vulnerabilities and more than 20 attack methods, for single turn and multi turn testing."
  - q: "Which frameworks does DeepTeam map to?"
    a: "Presets cover the OWASP Top 10 for LLMs 2025, the OWASP Top 10 for Agents 2026, NIST AI RMF, MITRE ATLAS and others."
  - q: "Does DeepTeam include guardrails?"
    a: "Yes. Seven ready made guards classify inputs and outputs in real time for risks such as prompt injection, toxicity and privacy."
  - q: "Can DeepTeam run in CI?"
    a: "Yes. It runs from Python or the command line with YAML configs, and results can be saved as JSON."
  - q: "What does hosted DeepTeam cost?"
    a: "Hosted red teaming on the Confident AI platform is an Enterprise add on priced by quote. The local library is free."
  - q: "Is DeepTeam being deprecated?"
    a: "The standalone package is being folded into DeepEval, with deprecation announced for 30 January 2027. Check official docs for the current route."
  - q: "Where do I start?"
    a: "Install deepteam, wrap your system in a callback, run one small vulnerability set, then read the failures before scaling up."
vendor: Confident AI
officialUrl: https://www.trydeepteam.com
pricing:
  free: true
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [promptfoo, garak, splx]
kind: tool
---

## Summary

DeepTeam is a free open source framework for red teaming large language model systems. It simulates attacks such as prompt injection and jailbreaks, checks for vulnerabilities such as bias and private data leakage, and can add guardrails for production inputs and outputs.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | DeepTeam is a free open source framework for red teaming large language model systems. |
| Vendor | Confident AI |
| Free plan | Yes, free open source library under Apache 2.0 |
| Paid plans | Hosted red teaming on the Confident AI platform is an Enterprise add on priced by quote. Model charges apply to runs. |
| Category | ai-security-tools |
| Subcategory | AI Red Teaming |
| Platforms | web, api |
| Official site | https://www.trydeepteam.com |
| Facts checked on | 12 December 2026 |

## What is DeepTeam?

DeepTeam comes from Confident AI, the team behind the DeepEval evaluation framework. It runs locally on your machine and uses language models for two jobs: simulating attacks against your system and judging whether the responses were safe. Your target can be a chatbot, a retrieval pipeline or an agent with tools.

The library ships with more than 50 ready made vulnerabilities and more than 20 attack methods, covering single turn and multi turn conversations. Presets map tests to frameworks such as the OWASP Top 10 for LLMs 2025, the OWASP Top 10 for Agents 2026, NIST AI RMF and MITRE ATLAS, which helps teams report results in a language auditors recognise.

One change to plan for: the standalone DeepTeam package is being folded into DeepEval, with deprecation of the standalone package announced for 30 January 2027. The functionality continues inside DeepEval, but teams adopting DeepTeam today should check the current package route in the official documentation before building a long term pipeline around the standalone name.

## Features

1. **Vulnerability library.** More than 50 vulnerabilities are ready to use, each with an explanation and judge based pass or fail scoring. Coverage spans private data leakage, prompt leakage, bias, toxicity, injection risks and agent risks such as goal theft and excessive agency.
2. **Attack methods.** More than 20 research backed attacks cover single turn tricks and multi turn conversations. Roleplay, encoding tricks and gradual escalation can reveal weaknesses that one blunt prompt would miss.
3. **Framework presets.** Built in presets map categories to OWASP, NIST, MITRE and other safety frameworks. A team can run a recognised checklist first, then add custom cases for its own product.
4. **Custom vulnerabilities.** Teams can define their own vulnerabilities and attacks for organisation specific rules, such as refund limits, medical advice boundaries or internal data handling.
5. **Production guardrails.** Seven ready made guards classify inputs and outputs in real time, covering areas such as prompt injection, toxicity, privacy and cybersecurity. Testing and runtime defence can therefore share one vocabulary.
6. **CLI and JSON results.** Red teaming can run from Python code or from the command line with YAML configs. Risk assessments can be viewed as dataframes and saved locally as JSON for tracking over time.

## Use cases

1. **Pre launch security check.** A team attacks its support chatbot before release and fixes the prompt injection paths that exposed internal instructions.
2. **Agent permission testing.** Builders test whether an agent can be pushed into tools, refunds or data access beyond the limits they set.
3. **Retrieval leakage tests.** A company checks whether a retrieval assistant reveals documents that the asking user should not see.
4. **Regression testing in CI.** Engineers rerun a fixed attack set on every model or prompt change and fail the build when pass rates drop.
5. **Framework reporting.** A security lead runs an OWASP preset and shares mapped results with compliance instead of raw chat transcripts.
6. **Guardrail tuning.** A team compares attack results with guardrail decisions and adjusts thresholds to block attacks without refusing normal users.
7. **Vendor model comparison.** Buyers red team two candidate models inside the same application wrapper and compare failure types, not only quality scores.
8. **Incident follow up.** After a jailbreak is reported, the team adds that pattern as a custom case so the same hole stays closed.

## Best for

1. **Python teams already using DeepEval.** DeepTeam shares the DeepEval family habits, so evaluation and red teaming can sit side by side in one test suite.
2. **Agent and chatbot builders.** Coverage of tool abuse, goal theft and excessive agency fits systems that act, not only systems that answer.
3. **Security teams that script tests.** Local runs, YAML configs and JSON output suit teams that want attacks in version control and continuous integration.
4. **Teams that need framework mapping.** OWASP, NIST and MITRE presets help translate technical findings into governance reporting.

## How to use DeepTeam

1. **Install DeepTeam.** Install the package with pip install -U deepteam in a Python environment. Check the official documentation for the current route as functionality moves into DeepEval.
2. **Define the target callback.** Write a small wrapper function that takes an input string and returns your system response. DeepTeam attacks that wrapper, just as an outside user would attack the product.
3. **Pick vulnerabilities and attacks.** Start with a framework preset or a short list such as bias, private data leakage and prompt injection. Small runs teach you the scoring before you scale.
4. **Add model access.** DeepTeam needs language models to simulate attacks and judge responses, so set the provider key the documentation asks for and watch token spend.
5. **Fix, guard and rerun.** Read failed cases, tighten prompts, tools and permissions, add guardrails where they help, then rerun the same set to prove the fix.

## How to get the best results

1. **Attack the whole application.** Test the real wrapper with its system prompt, retrieval and tools. A clean result on a bare model proves little about the product.
2. **Budget for model spend.** The library is free, but attack simulation, judging and target responses can all consume paid tokens. Start small and cap run size.
3. **Keep a fixed attack set.** Stable cases make pass rates comparable across releases. Add new attacks as separate cases instead of replacing the baseline.
4. **Read judge reasoning.** Pass and fail scores come from a model judge. Read borderline cases yourself before treating a score as settled fact.
5. **Plan for the DeepEval move.** The standalone package is being folded into DeepEval with deprecation announced for 30 January 2027. Pin versions and follow the official migration guidance.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Plan a red team run.** "List attack cases for an AI agent that can search orders and issue refunds up to 50 dollars. Group them by prompt injection, data leakage and excessive agency."
2. **Write a custom vulnerability.** "Define a vulnerability called refund limit bypass. Give the rule, three attack ideas and clear pass and fail criteria."
3. **Review failures.** "Group these DeepTeam failures by root cause and suggest one fix per group, ordered by risk: [paste failures]."
4. **Draft a report summary.** "Turn these red teaming results into a one page summary for executives. State scope, worst findings, fixes and what remains untested: [paste results]."

## Pros and cons

**Pros:** free and open source under Apache 2.0, large vulnerability and attack libraries, strong agent risk coverage, framework presets for OWASP, NIST and MITRE, production guardrails, and local runs with JSON results.

**Cons:** runs need language models for simulation and judging, so token costs apply and judge scores can vary. Hosted red teaming on the Confident AI platform is an Enterprise add on by quote. The standalone package is being folded into DeepEval, with deprecation announced for 30 January 2027, so adopters must track the migration.

## Pricing

- **Library, $0.** DeepTeam is free and open source under Apache 2.0. Install it locally with no probe caps or licence tiers.
- **Model costs are separate.** Attack simulation, judging and your target system can all consume paid model tokens. A large multi turn run costs more than a small single turn run.
- **Hosted platform by quote for red teaming.** Confident AI sells a hosted platform with published general tiers, but its AI red teaming module is listed as an Enterprise add on. No single published DeepTeam hosted price exists, so pricing.from is omitted. Confirm current terms on the official site.

Prices and plan details checked 12 December 2026. Confirm current terms on the official site before you pay, because plans and prices change.

## Responsible use

Only red team systems you own or have written permission to test. Attack prompts can produce harmful or private looking output, so store results securely and share them on a need to know basis. Use test accounts and synthetic data wherever possible, never real customer records. Check your model provider terms before large attack runs, and treat judge scores as signals that still need human review for serious findings.

## DeepTeam vs alternatives

**Promptfoo.** Promptfoo is open source and popular for prompt tests as config files, red teaming and continuous integration gates. DeepTeam is more focused on vulnerability classes, framework presets and agent risks inside a Python workflow.

**garak.** garak probes a model endpoint with ready made probes for known weakness classes. DeepTeam attacks your assembled application through a callback, which better matches how users and attackers meet the product.

**SPLX.** SPLX is a commercial platform with red teaming, runtime guardrails, asset discovery and governance, priced by quote. DeepTeam is the free library route for teams happy to run and maintain tests themselves.

### Compare at a glance

| Feature | DeepTeam | Promptfoo | garak | SPLX |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans | Hosted red teaming on the Confident AI platform is an Enterprise add on priced by quote. Model charges apply to runs. | Check official site | Check official site | Check official site |
| Best for | Python teams already using DeepEval | See comparison above | See comparison above | See comparison above |
| Official site | https://www.trydeepteam.com | Check official site | Check official site | Check official site |

Prices checked 12 December 2026 where stated. Check official sites before you pay, because prices change.

## Watch: DeepTeam in action

No verified video with a confirmed length is listed for DeepTeam on this page. Start from the official site instead: [DeepTeam official site](https://www.trydeepteam.com). The official documentation and product pages show the current workflow without relying on an outdated recording.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and where to start.

## Source

Facts checked 12 December 2026 against the DeepTeam project documentation and package pages, cross checked with December 2026 reporting of Confident AI pricing and the DeepEval migration notice. Confirm package status and prices on the official site before you rely on them: https://www.trydeepteam.com
