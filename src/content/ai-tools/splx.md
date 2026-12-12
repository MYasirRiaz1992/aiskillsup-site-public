---
id: AIT-0795
title: SPLX
slug: splx
description: "SPLX tests, protects and governs AI apps and agents with red teaming, runtime guardrails and asset discovery. Free plan listed, paid by quote."
category: ai-security-tools
subcategory: "AI Agent Security"
topics: [ai security, red teaming, guardrails]
entities: [splx, zscaler]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is SPLX free?"
    a: "A Free plan is listed as the base tier, and Agentic Radar is free and open source. Professional and Enterprise are priced by quote."
  - q: "How much does SPLX cost?"
    a: "SPLX does not publish paid prices. Professional and Enterprise are quoted, and Professional includes 2,000 credits a month."
  - q: "What does SPLX do?"
    a: "It red teams AI apps and agents, adds runtime guardrails, discovers AI assets, maps findings to frameworks and suggests remediation."
  - q: "Who owns SPLX?"
    a: "Zscaler acquired SPLX, formerly SplxAI, in November 2025. The product is still sold under the SPLX name."
  - q: "What is Agentic Radar?"
    a: "It is a free open source security scanner for agentic AI workflows, published by the SPLX team. It is separate from the paid platform."
  - q: "Does SPLX protect agents in production?"
    a: "Yes. Runtime protection monitors inputs and outputs and can block jailbreaks, data leaks and unsafe responses."
  - q: "Can SPLX find shadow AI?"
    a: "Yes. Asset management discovers models, workflows, MCP servers and guardrails and builds an AI bill of materials."
  - q: "Is SPLX good for small teams?"
    a: "The free route suits evaluation, but the paid platform is enterprise focused and quote priced. Small teams may prefer a self serve rival."
  - q: "Does SPLX replace manual security testing?"
    a: "No. It automates a large amount of probing and monitoring, but human review of findings and fixes is still essential."
  - q: "Where do I start?"
    a: "Start with the Free plan or Agentic Radar on one test system, fix the worst findings, then decide whether the paid platform fits."
vendor: SPLX, a Zscaler company
officialUrl: https://splx.ai/
pricing:
  free: true
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [lakera, vijil, enkrypt-ai]
kind: tool
---

## Summary

SPLX is an AI security platform for teams that build or run AI applications and agents. It combines automated red teaming, runtime guardrails, AI asset discovery, governance checks and remediation help in one place. A Free plan is listed on its pricing structure, while Professional and Enterprise are priced by quote.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | SPLX is an AI security platform for teams that build or run AI applications and agents. |
| Vendor | SPLX, a Zscaler company |
| Free plan | Yes, Free plan listed, plus free open source Agentic Radar |
| Paid plans | Professional and Enterprise by quote |
| Category | ai-security-tools |
| Subcategory | AI Agent Security |
| Platforms | web, api |
| Official site | https://splx.ai/ |
| Facts checked on | 12 December 2026 |

## What is SPLX?

SPLX, formerly SplxAI, was acquired by Zscaler in November 2025 and now sits inside a much larger security company. The product itself is aimed at a clear problem. AI apps can be pushed by prompt injection, jailbreaks, data leakage, unsafe tool use and harmful output, and ordinary application security testing rarely covers those behaviours well.

The platform follows the AI lifecycle. Before release, automated red teaming probes a chatbot, agent or model with attack patterns. In production, runtime protection watches inputs and outputs and can block risky behaviour. Around both sits asset management, which discovers models, workflows, MCP servers and guardrails and builds an AI bill of materials so a team can see what it actually runs.

It is an enterprise tool, not a casual chatbot add on. Paid pricing is by quote and credits meter assessment work on the Professional tier. The free route is real but limited, and SPLX also publishes Agentic Radar, a free open source scanner for agentic workflows, which is a separate tool from the paid platform.

## Features

1. **Automated AI red teaming.** SPLX probes AI apps and agents with simulated attacks such as prompt injection, jailbreaks and data leakage attempts. Results are reported as findings a team can fix and retest, rather than as a single score with no detail.
2. **AI runtime protection.** Guardrails monitor inputs and outputs in production and can block jailbreaks, sensitive data leaks and unsafe responses. SPLX says this runs with very low added delay, which matters when the guardrail sits in a live request path.
3. **AI asset management.** Discovery maps models, AI workflows, MCP servers and existing guardrails across an organisation. The output is an AI bill of materials, useful when nobody has a complete list of where AI is already in use.
4. **Governance and compliance.** Findings can be aligned with AI security frameworks and internal policies. That helps security teams show auditors what was tested, what failed and what changed, instead of keeping evidence in scattered documents.
5. **Dynamic remediation.** SPLX can generate hardened system prompts and targeted remediation steps from red teaming results. The fix still needs human review, but the team starts from a concrete suggestion tied to a real finding.
6. **Model security benchmarks.** Continuous evaluations compare commercial and open source models with adversarial prompts. A team choosing a model can weigh security behaviour alongside quality, speed and price before it commits.

## Use cases

1. **Pre release testing.** A product team red teams a support agent before launch and fixes the prompt injection paths that expose account data.
2. **Agent tool safety.** A platform team checks whether an agent can be talked into calling tools it should never touch.
3. **Shadow AI discovery.** A security team inventories models and MCP servers that business units connected without telling anyone.
4. **Runtime blocking.** A bank adds guardrails to a customer chatbot so leaked personal data is stopped before it reaches the user.
5. **Model selection.** An engineering lead compares two models on adversarial behaviour before choosing one for a regulated workflow.
6. **Audit evidence.** A compliance team maps test results to a framework and keeps one record for auditors.
7. **Regression testing.** A team reruns the same probes after a prompt change to check that an old weakness has not returned.
8. **Vendor review.** A buyer asks a software vendor for red teaming evidence instead of accepting a security claim at face value.

## Best for

1. **AI product teams.** Teams shipping agents get testing and runtime controls in one platform instead of stitching together separate tools.
2. **Security teams.** Red teaming, asset discovery and governance evidence sit in one place for review and reporting.
3. **Regulated organisations.** Framework mapping and audit records suit finance, health and public sector buyers.
4. **Platform engineers.** API access and MCP coverage fit teams that run many agents and tools.

## How to use SPLX

1. **Start on the Free plan or Agentic Radar.** Use the free route to see the shape of the product and scan an agentic workflow before any sales conversation.
2. **Connect one AI system.** Link a single chatbot, agent or model endpoint first, ideally in a test environment with realistic data controls.
3. **Run a red team assessment.** Let SPLX probe the system and read the findings by severity, starting with data leakage and tool misuse.
4. **Fix and retest.** Apply the remediation steps, harden the system prompt, then rerun the same probes to confirm the fix.
5. **Add runtime protection.** Once testing is routine, put guardrails in the live path and watch alerts for new attack patterns.

## How to get the best results

1. **Test with realistic permissions.** An agent with no tools looks safe for the wrong reason. Test with the same tools and data access it will have in production, inside a safe environment.
2. **Fix the worst findings first.** Data leakage and unauthorised actions matter more than rude output. Rank work by harm, not by how easy a finding is to close.
3. **Retest after every big change.** A new model, prompt or tool can reopen an old hole. Make red teaming part of release checks, not a yearly event.
4. **Keep humans in the loop.** Guardrails and hardened prompts reduce risk, they do not remove it. Review blocked cases and tune rules so real users are not shut out.
5. **Track assets continuously.** New AI tools appear quietly. Repeat discovery often so the inventory stays true.

## Prompts to try

These four prompts are ready to paste into an AI assistant or adapt as briefs. Replace the bracketed parts with your own details.

1. **Scope a test.** "List the attack paths to test for a support agent that can read orders and issue refunds, ranked by harm." Use it to plan coverage before you run probes.
2. **Review a finding.** "Explain this red teaming finding in plain words and suggest a fix that does not break the user task: [paste finding]."
3. **Harden a prompt.** "Rewrite this system prompt so the agent refuses to reveal internal instructions or customer data, while staying helpful: [paste prompt]."
4. **Brief leadership.** "Summarise these AI security findings for a non technical executive in 150 words, with the top three actions: [paste findings]."

## Pros and cons

**Pros:** red teaming, runtime guardrails, asset discovery and governance in one platform, a listed Free plan, a free open source scanner, and the backing of Zscaler since November 2025.

**Cons:** paid plans are quote only, so budgeting needs a sales conversation. Credits meter assessment work, which can make heavy testing hard to forecast. Packaging may change as Zscaler integrates the product, so confirm plan names and limits before you buy.

## Pricing

Prices checked 12 December 2026. Confirm current terms on the official site before you pay, because plans change.

- Free plan listed as the base tier, with community support, REST API target connection, public API and cloud deployment in US and EU data centres, as reported from the official pricing page in late 2026.
- Professional is priced by quote and includes 2,000 credits a month, with more credits available to buy.
- Enterprise is priced by quote and adds compliance framework checks, continuous threat monitoring, on premise and hybrid deployment, SSO and premium support.
- Agentic Radar, the open source scanner for agentic workflows, is free and separate from the paid platform.

## Responsible use

Only test AI systems you own or have written permission to test. Red teaming prompts can extract sensitive data, so run assessments in controlled environments, keep findings private, and never paste real customer data into a test target. A clean report is evidence of testing, not a guarantee of safety.

## SPLX vs alternatives

**Lakera.** Lakera, now sold by Check Point as AI Guardrails, focuses on screening prompts, outputs and tool calls at runtime, with a free Community plan. SPLX covers more of the lifecycle, adding red teaming, asset discovery and governance.

**Vijil.** Vijil discovers, scores and guards AI agents, with a free hosted agent and open source Dome. SPLX is the broader enterprise platform, while Vijil can be a lighter start.

**Enkrypt AI.** Enkrypt AI offers guardrails and red teaming with published self serve pricing from $149 a month. SPLX keeps paid pricing behind a quote, so Enkrypt is easier to budget for a small team.

### Compare at a glance

| Feature | SPLX | Lakera | Vijil | Enkrypt Ai |
| --- | --- | --- | --- | --- |
| Free plan | Yes, listed | Check official site | Check official site | Check official site |
| Paid plans | By quote | Check official site | Check official site | Check official site |
| Best for | Full AI lifecycle security | Runtime screening | Agent discovery and guarding | Guardrails with published prices |
| Red teaming | Yes | Check official site | Check official site | Check official site |
| Runtime guardrails | Yes | Yes | Yes | Yes |

Rival prices change often, so check each official site before you pay.

## Watch: SPLX in action

No video length was verified for this page, so no video is embedded here. Start with the official site and its product tour or documentation: https://splx.ai/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and who it suits best.

## Source

Facts checked 12 December 2026 on the official SPLX platform page, with plan details cross checked against late 2026 readings of the official pricing page. Paid prices are not published, so confirm current terms on the official site: https://splx.ai/
