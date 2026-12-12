---
id: AIT-0621
title: Lakera
slug: lakera
description: "Lakera screens AI app and agent traffic for prompt attacks, data leaks and unsafe tool calls. Free Community plan with 10,000 requests a month."
category: ai-security-tools
subcategory: AI Guardrails
topics: [prompt injection, ai guardrails, agent security]
entities: [lakera, check point]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Lakera free?"
    a: "Yes. The Community plan is free with 10,000 screening requests a month and an 8,000 token prompt limit."
  - q: "How much does Lakera cost?"
    a: "Enterprise pricing is custom and quoted by sales. No public list price is published."
  - q: "What does Lakera screen?"
    a: "Prompts, model outputs, agent tool calls, tool responses and tool descriptions."
  - q: "What attacks does it detect?"
    a: "Prompt injection, jailbreaks, data leakage, content violations, malicious links and off policy agent behaviour."
  - q: "Who owns Lakera?"
    a: "Check Point completed its acquisition of Lakera in October 2025 and sells it as Check Point AI Guardrails."
  - q: "How do I integrate it?"
    a: "Call the Guard API from your server for each interaction and act on the flagging decision it returns."
  - q: "Can it run self hosted?"
    a: "Yes, on Enterprise. Community is SaaS hosted."
  - q: "Does it slow my app down?"
    a: "Lakera reports low latency screening. Measure the added time in your own stack before enforcing blocks."
  - q: "Is a guardrail enough on its own?"
    a: "No. Pair it with least privilege agent access, input validation and pre release red team testing."
  - q: "What happens at the free limit?"
    a: "Community caps at 10,000 requests a month. Larger volume needs an Enterprise plan."
vendor: Check Point
officialUrl: https://www.lakera.ai
pricing:
  free: true
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [promptfoo, aikido-security, gitguardian]
kind: tool
---

## Summary

Lakera is an AI security layer, now sold by Check Point as AI Guardrails after its acquisition of Lakera in October 2025. Its Guard API screens prompts, model outputs and agent tool calls for prompt attacks, data leakage, harmful content and malicious links. A free Community plan covers 10,000 screening requests a month.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Runtime screening of AI prompts, outputs and agent tool calls |
| Vendor | Check Point, through Lakera |
| Free plan | Yes, Community with 10,000 requests a month |
| Paid plans from | Enterprise by quote, no public list price |
| Prompt size limit | 8,000 tokens on Community |
| Platforms | API, SaaS or self hosted on Enterprise |
| Official site | https://www.lakera.ai |
| Facts checked on | 12 December 2026 |

## What is Lakera?

Most AI security tools test an application before release. Lakera works while the application runs. Your app sends each user prompt, model response, tool call and tool response to the Guard API, and Lakera returns a flagging decision your code can act on, such as blocking the request, warning the user or logging it for review.

The detectors cover prompt injection and jailbreak attempts, sensitive data leakage, content violations, malicious links and off policy agent behaviour. That last category matters more every year, because agents now call tools, read documents and act on instructions found inside untrusted content. Screening tool calls and tool responses, not only the first prompt, is the point of the design.

Check Point completed its purchase of Lakera on 22 October 2025 and sells the product as Check Point AI Guardrails, with a wider AI Agent Security tier that adds agent discovery and risk assessment. The Lakera name, docs and API remain in use, so existing integrations keep working. Deployment is SaaS on Community, with self hosting, SSO, role based access and SIEM integration on Enterprise.

## Features

1. **Guard API.** One API screens prompts, outputs, tool calls, tool responses and tool descriptions in real time.
2. **Prompt attack detection.** Detectors flag prompt injection and jailbreak attempts before the model acts on them.
3. **Data leakage checks.** Responses are screened for sensitive data leaving the application through the model.
4. **Agent runtime protection.** Tool calls are checked against policy, so a hijacked agent can be stopped mid task.
5. **Agent discovery.** The wider AI Agent Security tier finds agents across connected platforms and assesses their configuration risk.
6. **Dashboards and logs.** The platform shows screening requests, detections and analytics by project for tuning and review.

## Use cases

1. **Protecting a support chatbot.** A company screens customer prompts so attackers cannot extract the system prompt or other users data.
2. **Guarding a RAG assistant.** A team checks retrieved documents and answers for injected instructions and leaked records.
3. **Controlling an agent.** An operations agent has its tool calls screened before it can send email or change records.
4. **Testing before launch.** A developer uses the free Community plan to measure false positives on real traffic.
5. **Meeting audit needs.** A security team exports logs and analytics to show how AI traffic is monitored.
6. **Blocking malicious links.** A product flags model output that contains harmful or deceptive links before users see it.
7. **Multilingual moderation.** A global app screens content in several languages with one policy.
8. **Red team follow up.** Findings from offensive testing are turned into runtime rules that stay on in production.

## Best for

1. **AI product teams.** Teams shipping a chatbot or agent who need runtime protection, not only pre release testing.
2. **Security teams.** A central screening layer with logs and policy fits existing monitoring practice.
3. **Agent builders.** Tool call screening is built for agents that act, not only chat.
4. **Small teams starting out.** The free Community plan is enough to test detection on a real integration.

## How to use Lakera

1. **Create a free account.** Sign up for the Community plan and open the Guard console.
2. **Get an API key.** Create a project and copy the key into your server environment, never into client code.
3. **Call the Guard API.** Send each prompt and response to the guard endpoint and read the flagging decision.
4. **Decide the action.** Block, warn or log based on the result. Start in log only mode to measure false positives.
5. **Tune with real traffic.** Review dashboards and logs, adjust policy, then enforce blocking on the clearest attacks first.

## How to get the best results

1. **Screen both directions.** Check user input and model output. Attacks arrive in documents and tool results too.
2. **Log before you block.** A week of log only data shows your false positive rate before users feel it.
3. **Keep latency in budget.** Lakera reports low latency screening, but measure the added time in your own stack.
4. **Protect the API key.** Treat the key like any production secret and rotate it if it leaks.
5. **Pair with red teaming.** Runtime guardrails catch known patterns. Offensive testing finds the gaps they miss.

## Prompts to try

These four prompts are ready to adapt. Replace the bracketed parts with your own details, and keep private data out of any test.

1. **Plan the integration.** "Design a guardrail check for a chatbot that answers from [documents], including what to block and what to log." Good for a first design.
2. **Write test attacks.** "List 20 prompt injection tests for an assistant that must never reveal [secret type]." Good for evaluation.
3. **Tune false positives.** "These flagged prompts are legitimate users. Suggest policy changes that keep attacks blocked: [paste examples]." Good for tuning.
4. **Explain to leadership.** "Explain runtime AI guardrails to a non technical manager in 150 words." Good for a budget request.

## Pros and cons

**Pros:** a genuinely usable free plan, screening that covers agent tool calls as well as prompts, a simple API integration, dashboards and logs for tuning, and the backing of Check Point for enterprise deployment.

**Cons:** production pricing is quote only, so budgeting needs a sales conversation. Community caps requests at 10,000 a month and prompts at 8,000 tokens. Guardrails reduce risk but cannot catch every novel attack. Self hosting, SSO and SIEM integration sit on Enterprise.

## Pricing

Prices checked 12 December 2026. Lakera publishes a free tier and quotes Enterprise.

- **Community, $0 a month.** 10,000 screening requests a month, 8,000 token maximum prompt size, SaaS hosting, API access, dashboards, reports and community support.
- **Enterprise, custom.** Flexible request volume and prompt size, SSO, role based access control, SIEM integration, SaaS or self hosted deployment, EU or US data residency and enterprise support.

No public Enterprise list price is published, so confirm the quote in writing before you design around it. The free plan is the right way to measure detection quality and false positives on your own traffic first.

## Responsible use

Guardrails are one layer, not a guarantee. Keep least privilege access for agents, validate tool inputs in your own code, and never let a model output trigger an irreversible action without a check. Be careful with logs, because screening records can contain sensitive prompts. Tell users when content is blocked and give them a safe path to continue. Test with realistic attacks before launch and after every major prompt or model change.

## Lakera vs alternatives

**Promptfoo** is an open source evaluation and red teaming tool that tests prompts and models before release. Lakera protects traffic at runtime, so the two cover different moments.

**Aikido Security** scans code, cloud and containers and opens autofix pull requests. It does not screen live AI conversations, which is the whole job Lakera does.

**GitGuardian** finds leaked secrets in repositories and history. Lakera stops sensitive data leaking through model responses, a different leak path that still needs covering.

### Compare at a glance

| Feature | Lakera | Promptfoo | Aikido Security | GitGuardian |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 10k requests a month | Yes, open source | Yes | Yes |
| Paid plans from | Enterprise by quote | Check official site | Check official site | Check official site |
| Main job | Runtime AI screening | AI testing and red teaming | Code and cloud scanning | Secret detection |
| Agent tool calls | Screened | Tested | Not the focus | Not the focus |

Prices and plan details checked 12 December 2026. Check the official site before you pay, because prices and limits change.

## Watch: Lakera in action

No verified video is listed here yet. Use the official documentation quickstart instead and run the free Community plan against your own test prompts. Official site: https://www.lakera.ai

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main features, limits, safety and alternatives.

## Source

Facts checked 12 December 2026 on the official Lakera site and documentation, including the Check Point AI Guardrails product pages: https://www.lakera.ai
