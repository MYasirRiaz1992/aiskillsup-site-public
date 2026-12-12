---
id: AIT-0622
title: Enkrypt AI
slug: enkrypt-ai
description: "Enkrypt AI red teams and guards AI agents with runtime guardrails, MCP scanning and compliance reports. Free Explore plan, paid from $149 a month."
category: ai-security-tools
subcategory: AI Agent Security
topics: [red teaming, guardrails, mcp security]
entities: [enkrypt ai, anaconda]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Enkrypt AI free?"
    a: "Yes. Explore is free forever with 500 starting credits, 50 credits a month, guardrails, dashboards and API access. No card is required."
  - q: "How much does Enkrypt AI cost?"
    a: "Launch is $149 a month or $134 billed annually. Scale is $1,499 a month or $1,349 billed annually. Enterprise is custom."
  - q: "What are credits used for?"
    a: "Red team tests and platform actions consume credits. A full comprehensive red team assessment needs about 5,000 credits."
  - q: "What is MCP scanning?"
    a: "It checks MCP tool servers for risk before agents connect to them. Higher plans add a gateway and registry."
  - q: "Which frameworks does it map to?"
    a: "OWASP, NIST and the EU AI Act, with audit logs and reports on paid plans."
  - q: "Does it guard live traffic?"
    a: "Yes. Runtime guardrails screen production traffic and enforce policy, not only pre release tests."
  - q: "What happens if I run out of credits?"
    a: "You can buy more at your tier rate. Unused credits roll over up to twice the monthly allocation."
  - q: "Can it run in our VPC?"
    a: "Yes, on Enterprise, with RBAC, SIEM and identity integrations and custom retention."
  - q: "Who owns Enkrypt AI?"
    a: "Anaconda announced its acquisition of Enkrypt AI in August 2026. Check current terms before a long commitment."
  - q: "Is the free plan enough for production?"
    a: "It suits evaluation and spot checks. Production depth, compliance and audit features start on Launch."
vendor: Enkrypt AI
officialUrl: https://www.enkryptai.com/pricing
pricing:
  free: true
  from: 149
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [promptfoo, aikido-security, semgrep]
kind: tool
---

## Summary

Enkrypt AI is an AI security platform for agents and LLM applications. It combines automated red teaming before release with runtime guardrails, MCP server scanning and compliance mapping for OWASP, NIST and the EU AI Act. The Explore plan is free forever, and paid plans start at $149 a month.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI red teaming, runtime guardrails and MCP security |
| Vendor | Enkrypt AI |
| Free plan | Yes, Explore free forever with credits |
| Paid plans from | $149 a month, or $134 billed annually |
| Free credits | 500 to start, then 50 a month |
| Platforms | Web and API, VPC on Enterprise |
| Official site | https://www.enkryptai.com/pricing |
| Facts checked on | 12 December 2026 |

## What is Enkrypt AI?

Enkrypt AI covers the life of an AI agent, not one moment. Before release, automated red teaming attacks your model, chatbot or agent to find weaknesses such as prompt injection, data leakage and unsafe tool use. In production, runtime guardrails screen traffic and enforce policy. Risk dashboards and audit ready reports tie the two halves together for security and compliance teams.

Agent tooling gets specific attention. MCP server scanning checks the tool servers an agent connects to, and higher plans add an MCP gateway and registry, so tool access can be governed in one place. Compliance features map controls to OWASP, NIST and the EU AI Act, with audit logs and data export on paid plans.

Pricing runs on credits. The free Explore plan includes guardrails, risk dashboards, full API access and basic red team testing, but Enkrypt notes a full comprehensive red team assessment needs about 5,000 credits, so free is for spot checks and evaluation. Anaconda announced its acquisition of Enkrypt AI in August 2026, so ownership and packaging may change. Check the current terms before a long commitment.

## Features

1. **Automated red teaming.** Attacks are generated against your model, app or agent to find security and safety weaknesses.
2. **Runtime guardrails.** Live traffic is screened and policy is enforced while the agent runs in production.
3. **MCP server scanning.** Tool servers are checked for risk before an agent is allowed to use them.
4. **Compliance mapping.** Controls map to OWASP, NIST and the EU AI Act, with audit logs and export on paid plans.
5. **PII detection and masking.** Personal data in AI traffic can be detected and masked on the Launch plan and above.
6. **Risk dashboards.** Scores and findings are tracked over time so fixes can be proven, not assumed.

## Use cases

1. **Pre launch agent testing.** A startup red teams its support agent and fixes injection flaws before customers arrive.
2. **Governing MCP tools.** A platform team scans every MCP server before developers connect agents to them.
3. **Compliance evidence.** A regulated company produces audit reports mapped to NIST and EU AI Act controls.
4. **Runtime policy.** A product team blocks disallowed content and masks personal data in live responses.
5. **Release gating.** A CI pipeline stops a release when red team scores fall below the agreed line.
6. **Comparing models.** A team scores candidate models for safety before choosing one for production.
7. **Student research.** A researcher uses free credits to study guardrail behaviour on a test agent.
8. **Vendor review.** A security team assesses a third party agent before it touches company data.

## Best for

1. **Startups shipping agents.** Launch is built for a single production agent with compliance and audit features included.
2. **Regulated industries.** OWASP, NIST and EU AI Act mapping plus audit reports fit formal review.
3. **Platform teams.** MCP scanning and gateway features govern tool access across many agents.
4. **Individual developers.** The free Explore plan needs no card and suits evaluation and learning.

## How to use Enkrypt AI

1. **Start on Explore.** Create a free account. No credit card is required, and you receive 500 starting credits.
2. **Connect your agent.** Use the API to point Enkrypt at your model, chatbot or agent endpoint.
3. **Run a basic red team test.** Spend a small credit amount first and read the findings register before a full assessment.
4. **Turn on guardrails.** Apply runtime policy to live traffic, starting in monitor mode to see false positives.
5. **Review the dashboard.** Track risk scores and export evidence for your security or compliance review.

## How to get the best results

1. **Budget credits honestly.** A full red team assessment needs about 5,000 credits, so plan the paid tier around real test depth.
2. **Test the agent, not only the model.** Tool calls, retrieval and memory create attack paths a plain chat test misses.
3. **Fix and retest.** Close the loop by rerunning the same attacks after each fix and watching the score move.
4. **Start guardrails in monitor mode.** Measure false positives on real traffic before blocking users.
5. **Keep evidence.** Export audit logs and reports while they are fresh, especially before a compliance review.

## Prompts to try

These four prompts are ready to adapt. Replace the bracketed parts with your own details, and keep private data out of any test.

1. **Scope a red team test.** "Design a red team plan for an agent that can [tools] and must never [limits]." Good for test planning.
2. **Write a policy.** "Draft guardrail rules for a finance assistant that must not give personal advice." Good for policy drafting.
3. **Explain findings.** "Explain these red team findings by business risk and fix order: [paste findings]." Good for prioritising.
4. **Prepare for audit.** "List evidence an auditor would ask for under the EU AI Act for a customer chatbot." Good for preparation.

## Pros and cons

**Pros:** a free forever plan with API access, red teaming and runtime guardrails in one platform, specific MCP security features, published prices instead of quote only sales, and compliance mapping for major frameworks.

**Cons:** credits run out fast, and a full red team assessment needs far more than the free allowance. Launch at $149 a month is a real step up for a side project. Multi modal features, SSO and release gating sit on the $1,499 Scale plan. Ownership changed with the Anaconda acquisition, so packaging may shift.

## Pricing

Prices checked 12 December 2026 on the official Enkrypt AI pricing page, in US dollars.

- **Explore, $0 a month, free forever.** 500 credits to start and 50 credits a month. Security guardrails, risk dashboards, full API access, basic red team testing and community support. No credit card required. Data retention 7 days.
- **Launch, $149 a month or $134 billed annually.** 5,000 credits to start and 250 a month. Adds OWASP, NIST and EU AI Act compliance, custom policy guardrails, MCP server scanning, PII detection and masking, audit logs and email support.
- **Scale, $1,499 a month or $1,349 billed annually.** 10,000 credits to start and 1,000 a month. Adds multi modal red teaming and guardrails, MCP gateway and registry, compliance audit reports, SSO and CI/CD release gating.
- **Enterprise, custom.** RBAC, VPC or on premise deployment, SIEM and identity integrations, custom retention and SLAs.

Unused credits roll over up to twice the monthly allocation, and extra credits can be bought at your tier rate.

## Responsible use

Red team results are only as good as the test scope. Cover tool calls, retrieval, memory and multi turn attacks, not only single prompts. Guardrails can block legitimate users, so monitor false positives and provide an appeal path. Treat audit reports as evidence of process, not proof of safety. Keep API keys secret, review data retention on your plan, and confirm current ownership and terms before sending sensitive traffic.

## Enkrypt AI vs alternatives

**Promptfoo** is open source and developer led, strong for evaluation and red teaming in CI. Enkrypt AI adds hosted runtime guardrails, MCP governance and compliance reporting as a managed platform.

**Aikido Security** scans code, cloud and containers. Enkrypt AI tests and guards the AI behaviour itself, which code scanning cannot see.

**Semgrep** finds risky patterns in source code with custom rules. Enkrypt AI attacks the running agent and screens its live traffic, a different layer of defence.

### Compare at a glance

| Feature | Enkrypt AI | Promptfoo | Aikido Security | Semgrep |
| --- | --- | --- | --- | --- |
| Free plan | Yes, Explore with credits | Yes, open source | Yes | Yes |
| Paid plans from | $149 a month | Check official site | Check official site | Check official site |
| Main job | Red teaming and guardrails | AI evaluation | Code and cloud scanning | Static code rules |
| MCP security | Scanning and gateway | Not the focus | Not the focus | Not the focus |

Prices and plan details checked 12 December 2026. Check the official site before you pay, because prices and limits change.

## Watch: Enkrypt AI in action

No verified video is listed here yet. Start with the free Explore plan and a basic red team test on a staging agent, then read the findings before paying for depth. Official site: https://www.enkryptai.com/pricing

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main features, limits, safety and alternatives.

## Source

Facts and prices checked 12 December 2026 on the official Enkrypt AI pricing page: https://www.enkryptai.com/pricing
