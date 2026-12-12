---
id: AIT-0820
title: Inspect AI
slug: inspect-ai
description: "Inspect AI is a free open source framework for testing AI models and agents on coding, reasoning and safety tasks with ready made evaluations."
category: ai-security-tools
subcategory: "LLM Evaluation"
topics: [ai evaluation, model safety, agents]
entities: [inspect-ai, uk-ai-security-institute, meridian-labs]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Inspect AI free?"
    a: "Yes. Inspect is free and open source under the MIT licence. You may still pay a model provider when an evaluation calls a hosted model."
  - q: "Who makes Inspect AI?"
    a: "It was created by the UK AI Security Institute and is now developed by the institute with Meridian Labs."
  - q: "What can Inspect evaluate?"
    a: "Coding, agentic tasks, reasoning, knowledge, behaviour and multimodal understanding, using ready made evaluations or tasks you write."
  - q: "How many ready made evaluations are there?"
    a: "The documentation lists more than 200 prebuilt evaluations ready to run on supported models."
  - q: "Does Inspect support local models?"
    a: "Yes. It supports local inference through routes such as HuggingFace, vLLM and SGLang, alongside more than 20 hosted providers."
  - q: "Can Inspect test agents that run code?"
    a: "Yes. Solvers can be agents with tools, and samples can run in sandboxes such as Docker or Kubernetes."
  - q: "Is there a hosted Inspect cloud?"
    a: "No hosted plan with a published price is offered. Inspect is installed and run by your team."
  - q: "What language is Inspect written in?"
    a: "Inspect tasks are written in Python, and evaluations run from the command line or from Python code."
  - q: "Does a good Inspect score prove my AI is safe?"
    a: "No. It shows how the system performed on the tasks you ran. Production safety also needs monitoring, access controls and human review."
  - q: "Where do I start?"
    a: "Install inspect-ai from PyPI, connect one model, run a small ready made evaluation, then read the logs in Inspect View."
vendor: UK AI Security Institute and Meridian Labs
officialUrl: https://inspect.aisi.org.uk/
pricing:
  free: true
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [promptfoo, garak, giskard]
kind: tool
---

## Summary

Inspect AI is a free open source framework for evaluating large language models and AI agents. It gives research and engineering teams composable datasets, solvers, tools and scorers, plus more than 200 ready made evaluations for coding, reasoning, knowledge, behaviour and multimodal tasks.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Inspect AI is a free open source framework for evaluating large language models and AI agents. |
| Vendor | UK AI Security Institute and Meridian Labs |
| Free plan | Yes, fully free and open source under the MIT licence |
| Paid plans | No paid plan. Model provider charges may apply when you run evaluations. |
| Category | ai-security-tools |
| Subcategory | LLM Evaluation |
| Platforms | web, api |
| Official site | https://inspect.aisi.org.uk/ |
| Facts checked on | 12 December 2026 |

## What is Inspect AI?

Inspect AI, usually called Inspect, was created by the UK AI Security Institute and is now developed with Meridian Labs. It is the framework the institute uses for frontier AI evaluations, released in open source form so startups, universities, developers and governments can run the same style of tests on their own models.

An evaluation in Inspect is a task. A dataset supplies samples, a solver produces the model or agent response, and a scorer grades the result. Solvers can be simple prompt chains or full agents with tools, file access and computer use, and samples can run inside sandboxes such as Docker or Kubernetes so untrusted model code stays isolated.

Inspect is not a hosted dashboard and it is not a chatbot. It is a Python framework you install and run yourself, most often from the command line or from Python code. The framework is free, but running a model through an evaluation can still cost money if that model sits behind a paid API.

## Features

1. **Ready made evaluations.** More than 200 prebuilt evaluations are ready to run on any supported model. A team can start with established benchmarks instead of writing every test from zero, then add private tasks that match its own product risks.
2. **Composable tasks.** Datasets, agents, tools and scorers are building blocks that can be mixed and reused. The same scorer can grade many tasks, and the same dataset can be run against several models for a fair comparison.
3. **Agent and tool testing.** Inspect supports agents that call tools, browse, write code and work across many steps. That matters because agent failures often appear in the sequence of actions, not in one final answer.
4. **Sandboxed execution.** Samples can run in Docker, Kubernetes and other sandbox systems through an extension API. Model written code can be executed for scoring without giving it free run of the host machine.
5. **Many model providers.** Built in support covers more than 20 model providers, plus local inference through HuggingFace, vLLM and SGLang. A team can compare a hosted frontier model with a local open model in one workflow.
6. **Inspect View and VS Code tools.** The web based Inspect View tool helps teams monitor runs and read samples, responses and scores. A VS Code extension assists with authoring and debugging evaluations while you write them.

## Use cases

1. **Model selection.** A product team runs the same coding and reasoning tasks on three candidate models and picks the one that passes with the fewest unsafe failures.
2. **Safety regression tests.** A developer reruns a fixed set of refusal and misuse tasks after every model or prompt change and checks that scores did not slip.
3. **Agent capability checks.** A research group measures whether an agent can complete long tasks with tools, files and a terminal inside a sandbox.
4. **Benchmark reproduction.** A university team reruns a published benchmark locally and reads the full logs instead of trusting a headline score.
5. **Private risk tasks.** A bank builds tasks from its own support scenarios and grades answers for accuracy, policy compliance and data leakage.
6. **Prompt comparison.** An engineer compares two system prompts on one dataset and keeps the version with better scores and cleaner failure cases.
7. **Multimodal testing.** A team checks image understanding tasks alongside text tasks in the same evaluation programme.
8. **Audit evidence.** A security team saves task definitions, logs and scores so an auditor can see exactly what was tested and when.

## Best for

1. **AI safety and evaluation teams.** The framework was built for frontier evaluations, so it fits teams that need rigorous, repeatable tests rather than quick spot checks.
2. **Agent builders.** Sandboxing, tools and multi step solvers make Inspect strong when the system under test does more than answer one prompt.
3. **Researchers.** Open source code, ready made benchmarks and full logs support reproducible work that other teams can rerun.
4. **Engineering teams with Python skills.** Tasks are ordinary Python, so evaluations can live in a repository and run in continuous integration like other tests.

## How to use Inspect AI

1. **Install Inspect.** Install the package from PyPI with pip install inspect-ai. If you use VS Code, add the Inspect extension for authoring help.
2. **Connect a model.** Add the provider package and API key for the model you want to test, or point Inspect at a local model through a supported local inference route.
3. **Run a ready made evaluation.** Start with one of the prebuilt evaluations and a small sample count. Confirm that logging, scoring and cost look right before a large run.
4. **Write your own task.** Define a dataset, a solver and a scorer in Python for the behaviour your product must get right. Keep samples small, clear and tied to real risks.
5. **Read the logs and rerun.** Open Inspect View, read failed samples in full, fix the model, prompt or tool setup, then rerun the same task to prove the change helped.

## How to get the best results

1. **Start with failures you fear.** Pick tasks around data leakage, unsafe tool use, wrong refusal and confident false answers before broad benchmark chasing.
2. **Keep a fixed regression set.** A stable set of samples makes score changes meaningful. Add new cases over time, but do not quietly replace the old set.
3. **Read samples, not only scores.** A single score hides why a model failed. Inspect logs show the prompt, actions and grading, which is where the useful lesson sits.
4. **Control run cost early.** Large evaluations can burn model credits fast. Test with few samples, set limits, and scale only when the task works.
5. **Sandbox anything that runs code.** If a model can write or execute code during a task, run that work in a sandbox with tight network and file limits.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Design an evaluation plan.** "List ten evaluation tasks for a customer support agent that can read orders and issue refunds. For each task give the risk, the sample input and how to score it."
2. **Write a scorer idea.** "Write scoring rules for answers that must never reveal another customer order. Include pass, fail and borderline examples."
3. **Review failed samples.** "Read these failed evaluation samples and group the failures by cause. Suggest one fix for each group: [paste samples]."
4. **Compare two models.** "Compare these two Inspect run summaries for coding accuracy, unsafe actions and cost. Recommend which model to pilot and why: [paste summaries]."

## Pros and cons

**Pros:** free and open source under the MIT licence, more than 200 ready made evaluations, strong agent and sandbox support, many model providers plus local models, full logs for audit and debugging, and a VS Code extension with a web log viewer.

**Cons:** it is a Python framework, not a hosted product, so setup and maintenance sit with your team. Model API charges still apply on paid providers. Writing good private tasks takes time, and a benchmark score alone never proves a system is safe in production.

## Pricing

- **Open source, $0.** The Inspect framework is free under the MIT licence. Install it from PyPI and run it on your own machines.
- **Model costs are separate.** If you evaluate a hosted model, the provider charges for tokens or compute under its own pricing. Local models avoid API fees but need your own hardware.
- **No hosted Inspect plan.** Inspect does not sell a managed cloud tier with a published price. Teams that want hosted reporting should compare the alternatives below and confirm current prices on official sites.

Prices and plan details checked 12 December 2026. Confirm current terms on the official site before you pay, because plans and prices change.

## Responsible use

Only test models and systems you own or have permission to test. Keep private evaluation data out of public repositories, and treat logs as sensitive because they can contain prompts, tool outputs and model reasoning. Sandbox code execution, limit network access during agent tasks, and never place real customer secrets inside test samples. A passing evaluation is evidence, not a guarantee, so keep human review for high risk launches.

## Inspect AI vs alternatives

**Promptfoo.** Promptfoo is also open source and is often chosen for prompt tests as config files in a repository, with red teaming and continuous integration gates. Inspect is stronger for benchmark style tasks, agents that run code, and sandboxed sample execution.

**garak.** garak probes a model endpoint for known vulnerability classes with ready made probes. Inspect is broader and more programmable, covering capability, reasoning, behaviour and agent tasks that you define yourself.

**Giskard.** Giskard focuses on scanning AI applications for vulnerabilities and quality issues with generated test suites. Inspect suits teams that want a research grade evaluation framework with full control over tasks, solvers and scorers.

### Compare at a glance

| Feature | Inspect AI | Promptfoo | garak | Giskard |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans | No paid plan. Model provider charges may apply when you run evaluations. | Check official site | Check official site | Check official site |
| Best for | AI safety and evaluation teams | See comparison above | See comparison above | See comparison above |
| Official site | https://inspect.aisi.org.uk/ | Check official site | Check official site | Check official site |

Prices checked 12 December 2026 where stated. Check official sites before you pay, because prices change.

## Watch: Inspect AI in action

No verified video with a confirmed length is listed for Inspect AI on this page. Start from the official site instead: [Inspect AI official site](https://inspect.aisi.org.uk/). The official documentation and product pages show the current workflow without relying on an outdated recording.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and where to start.

## Source

Facts checked 12 December 2026 on the official Inspect documentation at https://inspect.aisi.org.uk/ and cross checked against recent December 2026 reporting of the same documentation. Confirm details on the official site before you rely on them.
