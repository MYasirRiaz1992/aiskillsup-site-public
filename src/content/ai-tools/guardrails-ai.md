---
id: AIT-0646
title: Guardrails AI
slug: guardrails-ai
description: "Guardrails AI is a free open source Python framework that checks language model inputs and outputs with reusable validators for safety and structure."
category: ai-security-tools
subcategory: LLM Guardrails
topics: [llm security, validation, guardrails]
entities: [guardrails-ai]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Guardrails AI free?
    a: Yes. The framework is free and open source under the Apache 2.0 licence. Validators install as standard Python packages, and you pay only for your own compute and model calls.
  - q: What does Guardrails AI do?
    a: It checks the inputs and outputs of a language model application. Validators detect risks such as personal data, toxic language and broken structure, then your app can fix, filter or retry.
  - q: What is a validator?
    a: A validator is a reusable check for one risk. You combine several validators into a guard that wraps a model call, so every reply passes the same checks.
  - q: Which language does it support?
    a: Guardrails AI is a Python framework. You install it with pip and call it from your own application code.
  - q: Does it work with any model?
    a: Yes. The guards sit around your model calls, so they work with hosted APIs and local models alike. Some validators use a model themselves and need their own keys.
  - q: What happened to the hosted service?
    a: The project discontinued hosted remote inferencing in 2026 and moved validators to standard pip packages. Validators that need a model now run on your own infrastructure.
  - q: Can Guardrails AI force structured output?
    a: Yes. It can validate structured data from a model against a schema and ask again when the output does not match, which helps when your app needs clean JSON.
  - q: Is it a replacement for security testing?
    a: No. Guardrails reduce risk at runtime, but you still need testing, monitoring and access control. A validator only catches the risks it was built to catch.
  - q: Who maintains Guardrails AI?
    a: The project is developed in the open. In September 2026 the team announced it had joined Harvey, and the open source framework remains available.
  - q: How is it different from Lakera?
    a: Guardrails AI is a free library you run yourself. Lakera is a hosted protection platform. The library gives control, the platform gives a managed service.
vendor: Guardrails AI
officialUrl: https://guardrailsai.com
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [lakera, enkrypt-ai, promptfoo]
kind: tool
---

## Summary

Guardrails AI is a free open source Python framework for checking what goes into and comes out of a language model. You build a guard from reusable validators, wrap your model calls with it, and every reply gets checked for risks such as personal data, toxic language and broken structure before your users see it.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Validates language model inputs and outputs with reusable checks |
| Vendor | Guardrails AI, team joined Harvey in September 2026 |
| Free plan | Yes, free and open source under the Apache 2.0 licence |
| Paid plans | No published price. The framework itself is free |
| Form | Python library, installed with pip |
| Validators | A hub of prebuilt validators, installed as standard packages |
| Official site | https://guardrailsai.com |
| Facts checked on | 12 December 2026 |

## What is Guardrails AI?

A language model will sometimes say the wrong thing in the wrong way. It may repeat personal data, produce toxic text, mention a competitor you told it to avoid, or return JSON that your code cannot parse. Guardrails AI exists to catch those moments in code, every time, instead of hoping the prompt alone will hold.

The framework has two jobs. The first is risk checking. Input guards inspect what users send, and output guards inspect what the model returns. Each check is a validator, a small reusable component aimed at one risk. The Guardrails Hub collects prebuilt validators, so you can pull in checks for personal data, toxicity, factual grounding and more instead of writing them from scratch. You combine validators into a guard, and the guard wraps your model call.

The second job is structure. Many applications need the model to return data in an exact shape, such as JSON with named fields. Guardrails can validate that shape and, when the output fails, ask the model again with guidance. That turns a flaky text reply into something your software can rely on.

When a validator fails, your application decides what happens next. Common actions include fixing the value, filtering the bad part, asking the model to try again, refusing to answer, or raising an error for a human to review. That choice is the heart of the design. The framework detects and measures risk. Your product decides the response, which keeps policy in your hands.

One change matters for new users. In 2026 the project moved validators to standard pip packages and discontinued its hosted remote inferencing service. Validators that need a model now run on your own infrastructure, with your own keys and compute. For most teams that is simpler and more private, but it does mean you operate everything yourself.

## Features

1. **Reusable validators.** Pick prebuilt checks from the hub for risks such as personal data, toxic language and competitor mentions. Each validator installs as a normal Python package.
2. **Input and output guards.** Check user prompts before they reach the model and check replies before they reach users. Both directions matter, because attacks come in and leaks go out.
3. **Structured output checks.** Validate model output against a schema and retry with guidance when it does not match. Your code gets clean data instead of hopeful text.
4. **Clear failure actions.** Fix, filter, retry, refuse or raise. You set the action per validator, so a mild issue can be cleaned while a serious one stops the reply.
5. **Works with your model.** Guards wrap your calls, so hosted APIs and local models both work. You are not locked to one provider.
6. **Custom validators.** Write your own check for a product specific rule and reuse it across services. Teams can share validators the same way they share code.

## Use cases

1. **Support chatbot safety.** Block replies that contain personal data or toxic language before a customer sees them, and log every block for review.
2. **Clean JSON for an app.** A feature needs structured fields from a model. Schema validation plus retry keeps the data shape steady.
3. **Brand rules.** Stop the model naming competitors or making claims your legal team has not approved, in marketing copy generation.
4. **Healthcare and finance drafts.** Flag output that needs human review, so a professional signs off before anything reaches a patient or client.
5. **Prompt injection defence in depth.** Input validators add a layer in front of the model, alongside access control and careful tool design.
6. **Education products.** Filter language that is not suitable for students, with different rules for different age groups.
7. **Data extraction pipelines.** Validate extracted fields from documents, and send failures to a review queue instead of a database.
8. **Internal copilots.** Keep answers inside policy, such as refusing to summarise documents the user has no right to see.

## Best for

1. **Python product teams.** The library drops into an existing service and behaves like ordinary code you can test.
2. **Teams with clear policy rules.** If you can state the rule, a validator can probably check it on every reply.
3. **Privacy conscious builders.** Running checks on your own infrastructure keeps data inside your boundary.
4. **Structured output work.** Schema checks and retries save hours of defensive parsing code.

## How to use Guardrails AI

1. **Install the framework.** Add the package with pip in your Python environment, then install the validator packages you need from the hub.
2. **Choose your risks.** List what must never reach users, such as personal data or toxic text, and what structure your code requires.
3. **Build a guard.** Combine the validators for those risks and set a failure action for each one, from quiet fixing to a hard refusal.
4. **Wrap your model calls.** Run user input through the input guard and model output through the output guard, in the same code path every time.
5. **Log and tune.** Record failures, review false alarms weekly, and adjust thresholds and actions until the guard helps more than it annoys.

## How to get the best results

1. **Start with two or three validators.** A small guard that runs on every reply beats a large guard nobody understands. Add checks as real failures appear.
2. **Match the action to the risk.** Fix small formatting issues silently. Refuse or escalate when personal data or safety is at stake.
3. **Test validators like code.** Keep examples of good and bad replies in your test suite, so a validator update cannot quietly weaken your guard.
4. **Watch latency and cost.** Validators that call a model add time and spend to every reply. Measure both before you ship to heavy traffic.
5. **Keep policy written down.** A short document that states each rule and its action helps new team members and auditors understand why the guard exists.

## Prompts to try

These four prompts help you design a guard. Replace the bracketed parts with your own details.

1. **Pick validators.** "My chatbot serves [users] and must never [risks]. Which Guardrails AI validators should I start with, and what action should each one take on failure?" Good for a first guard.
2. **Design a schema check.** "I need a model to return JSON with fields [fields]. Explain how to validate it and what the retry message should say." Good for structured output.
3. **Review a false alarm.** "This safe reply was blocked by a toxicity validator: [paste reply]. Explain likely causes and how to tune the check without weakening safety." Good for weekly tuning.
4. **Write a policy note.** "Draft a one page policy that lists our guardrail rules, failure actions and review process for [product]." Good for team and auditor clarity.

## Pros and cons

**Pros:** free and open source, reusable validators save writing checks from scratch, input and output coverage, strong structured output support, works with any model, and runs on your own infrastructure for privacy.

**Cons:** it is Python only, so other stacks need a service wrapper. You operate everything yourself since hosted inferencing ended. Model based validators add latency and cost. A guard only catches risks it knows, so it cannot replace testing, monitoring or access control.

## Pricing

Guardrails AI publishes no price for the framework, because the framework is free. Current coverage of the official site shows no formal pricing plan, and the hosted remote inferencing service was discontinued in 2026.

- **Open source framework, $0.** The core library and public validators under the Apache 2.0 licence, installed with pip.
- **Your running costs.** Compute for validators that run models, plus any model API calls those validators make. Budget per reply, not per seat.
- **Enterprise arrangements.** Older material mentions enterprise support, but no public price was verified on the official pages when this page was checked. Ask the project directly if you need a contract.

The honest summary is simple. The software costs nothing. The engineering time to choose validators, tune actions and review logs is the real investment, and it is usually money well spent.

## Responsible use

A guardrail is a seat belt, not a promise that nothing can go wrong. Keep human review for high risk decisions, and tell users when a reply was filtered or refused. Do not log sensitive content longer than you need to, because failure logs can contain the very data you were protecting. Review validator behaviour after every model change, since a new model fails in new ways. And never market a guarded chatbot as fully safe. Say what you check, how often you review, and how users can report a bad reply.

## Guardrails AI vs alternatives

**Lakera** is a hosted protection platform that blocks attacks in front of a live application. It suits teams that want a managed service and a dashboard. Guardrails AI suits teams that want a free library inside their own code, with full control of rules and data.

**Enkrypt AI** focuses on guardrails and risk controls for deployed systems as a platform. Guardrails AI is narrower and more hands on. You assemble the checks yourself, which is flexible but takes engineering time.

**promptfoo** tests your application before and after release, with evaluations and red teaming. Guardrails AI acts during each live reply. Testing finds weaknesses, guardrails reduce harm when a weakness is hit, and strong teams use both.

### Compare at a glance

| Feature | Guardrails AI | Lakera | Enkrypt AI | promptfoo |
| --- | --- | --- | --- | --- |
| Free plan | Yes, fully free | Check official site | Check official site | Yes |
| Paid plans from | None published | Check official site | Check official site | Check official site |
| Main job | Validate inputs and outputs in code | Block attacks at runtime | Platform guardrails and risk controls | Evaluate and red team applications |
| Form | Python library | Hosted platform | Hosted platform | Command line and library |
| Best for | Python teams wanting control | Managed production defence | Deployed system governance | Application test suites |

Prices and plans change. Check each official site before you buy.

## Watch: Guardrails AI in action

No verified video with a confirmed length was available when this page was checked, so no video is embedded here. The official site at https://guardrailsai.com links the documentation and the validator hub, with install commands and usage examples for each validator.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, validators, structured output, the end of hosted inferencing and how the library compares with hosted platforms.

## Source

Facts checked 12 December 2026 against the Guardrails AI site and repository as reported in current coverage. Re-check on the official site before publishing: https://guardrailsai.com
