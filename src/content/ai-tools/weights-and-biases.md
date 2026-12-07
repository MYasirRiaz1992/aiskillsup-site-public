---
id: AIT-0236
title: Weights and Biases
slug: weights-and-biases
description: "Weights and Biases tracks machine learning experiments, versions models and traces LLM apps. Free for personal use, Pro from $60 a month."
category: ai-coding-tools
topics: [mlops, experiment-tracking, llm-observability]
entities: [weights-and-biases, coreweave]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Weights and Biases free?
    a: "Yes, for personal use. The free plan covers up to 5 model seats, 5 GB of storage a month and 1 GB of Weave data ingestion a month. Pro starts at $60 a month."
  - q: What is Weights and Biases used for?
    a: "It tracks machine learning experiments, versions data and models, runs hyperparameter sweeps, and traces and evaluates LLM applications with Weave."
  - q: Who owns Weights and Biases now?
    a: "CoreWeave announced the acquisition in March 2025 for a reported $1.7 billion, and the deal closed on 5 May 2025. The platform stays open and works across cloud providers."
  - q: How much does Weights and Biases Pro cost?
    a: "Pro costs $60 a month flat for up to 10 seats, with 100 GB of storage and 1.5 GB of Weave ingestion. It is limited to early-stage teams with fewer than 50 employees."
  - q: What is Weave?
    a: "Weave is the LLM observability part of Weights and Biases. It traces prompts, tool calls and model outputs, runs evaluations with scorers, and tracks prompt versions."
  - q: How do I start tracking an experiment?
    a: "Install wandb with pip, log in with an API key, then add wandb.init and wandb.log to your training script. Runs appear in the web dashboard within seconds."
  - q: What are Sweeps?
    a: "Sweeps run hyperparameter search for you. You define the search space and the method, and W&B runs the trials and ranks them by the metric you choose."
  - q: Is there an academic plan?
    a: "Yes. Qualified academic teams get a free plan with 200 GB of storage, 25 GB of Weave ingestion a month and up to 100 seats."
  - q: Can I self-host Weights and Biases?
    a: "A personal self-hosted server is free for one seat and does not allow corporate use. Teams that need self-hosting buy the custom Enterprise plan."
  - q: What is the difference between Weights and Biases and MLflow?
    a: "Weights and Biases is a hosted service with a polished dashboard, sweeps and Weave built in. MLflow is free open-source software you run yourself, with no hosted dashboard unless you pay a cloud provider."
vendor: Weights and Biases
officialUrl: https://wandb.ai
pricing:
  free: true
  from: 60
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-06
alternatives: [mlflow, langsmith, deepnote]
kind: tool
---

## Summary

Weights and Biases, known as W&B, is the workbench where machine learning teams track experiments, version models and watch LLM applications in production. You add a few lines to your training script, and every run, metric and model version lands in a shared dashboard your team can read. It is free for personal use, with Pro from $60 a month.

## Key facts

| | |
|---|---|
| What it does | Experiment tracking, model registry and LLM observability |
| Vendor | Weights and Biases, owned by CoreWeave since May 2025 |
| Free plan | Yes, 5 seats, 5 GB storage a month, 1 GB Weave ingestion a month |
| Paid plans from | $60 a month flat for Pro, up to 10 seats |
| Current owner | CoreWeave, acquired for a reported $1.7 billion |
| Platforms | Web, Linux, macOS, Windows |
| Official site | https://wandb.ai |
| Facts checked on | 6 December 2026 |

## What is Weights and Biases?

Weights and Biases is a platform for machine learning development. It started as experiment tracking: log your hyperparameters, metrics and model files, and W&B keeps a permanent record of every run. Over time it grew into a full workbench with hyperparameter sweeps, dataset and model versioning, a model registry, reports, and Weave for tracing and evaluating LLM applications.

The core idea is simple. A training run without a record is lost work. W&B records the code version, the config, the metrics over time and the artifacts, so any result can be reproduced and compared. Teams at OpenAI, Meta and Toyota use it, and it reports more than a million users.

> **Tip:** Log a config dict with every run, not just metrics. When a result looks odd six months later, the config is what tells you why it happened.

## Features

1. **Experiment tracking.** Log metrics, parameters and system stats with `wandb.log`, then compare runs side by side in charts and tables.
2. **Sweeps.** Define a hyperparameter search space and a method, and W&B runs the trials and ranks them by your chosen metric.
3. **Artifacts.** Version datasets, models and files with lineage, so you always know which data trained which model.
4. **Model Registry.** Promote model versions through stages, link them to runs, and load a version by name in production code.
5. **Weave.** Trace LLM prompts, tool calls and outputs, run evaluations with built-in scorers, and version prompts across releases.
6. **Reports and dashboards.** Build shared reports with live charts, tables and notes, so a result becomes a document your team can read.

## Use cases

1. **Comparing training runs.** A researcher runs ten variants of a model and picks the best one from a single dashboard instead of a spreadsheet.
2. **Hyperparameter search.** An engineer defines a sweep over learning rate and batch size, and W&B finds the best combination overnight.
3. **Model versioning.** A team registers each trained model, tags the production version, and rolls back by moving the tag.
4. **LLM evaluation.** A developer traces prompts through an agent, scores the answers with judges, and catches regressions before release.
5. **Dataset lineage.** A data scientist versions a dataset, so a model trained last month can be retrained on the exact same data.
6. **Team review.** A lead opens a report with live charts and leaves comments, so review happens in the same place as the work.
7. **Reproducibility audits.** A regulated team shows the full history of a model, from data version to hyperparameters to evaluation scores.
8. **Inference hosting.** A team serves open-weight models through W&B Serverless Inference and pays per token.

## Best for

1. **Machine learning teams.** Shared dashboards, sweeps and a registry make team work faster than notebooks and spreadsheets.
2. **LLM application developers.** Weave tracing and evaluation cover the part of the job that classic trackers miss.
3. **Researchers.** The academic plan is free, with 200 GB of storage and up to 100 seats for qualified teams.
4. **Solo developers.** The free plan covers personal projects with five seats and enough storage for early work.

## How to use Weights and Biases

1. **Create a free account.** Sign up at wandb.ai and copy your API key from settings. No card is needed for the free plan.
2. **Install the library.** Run `pip install wandb` in your project environment, then `wandb login` and paste your key.
3. **Start a run.** Call `wandb.init(project="my-project", config={...})` at the top of your training script.
4. **Log as you train.** Call `wandb.log({"loss": loss, "accuracy": acc})` inside the training loop, or once at the end for final scores.
5. **Review in the dashboard.** Open the project in the web app, compare runs, save the best model as an artifact, and share the report with your team.

```python
import wandb

wandb.init(project="image-classifier", config={
    "learning_rate": 0.001,
    "batch_size": 32,
    "epochs": 10,
})

for epoch in range(10):
    loss, accuracy = train_one_epoch()
    wandb.log({"loss": loss, "accuracy": accuracy})

wandb.finish()
```

## How to get the best results

1. **Log the full config.** Learning rate, batch size, seed, data version and model name all belong in the config, so a run is reproducible from the dashboard alone.
2. **Name runs clearly.** A run named `resnet50-lr-0.001-aug-v2` tells you more than `run-42`. Use the name field, not the auto-generated one.
3. **Use sweeps for tuning.** Hand-tuning one parameter at a time wastes runs. A sweep explores the space properly and ranks results for you.
4. **Version your datasets.** Log the dataset as an artifact. When data changes, the lineage shows which model trained on which version.
5. **Watch Weave ingestion.** Tracing LLM apps logs every prompt and completion, and overage costs $0.10 per MB on Pro. Sample traces in production instead of logging everything.

## Prompts to try

These three prompts are ready to paste into a coding assistant. Replace the bracketed parts with your own details.

1. **Add tracking to a script.** "Add Weights and Biases tracking to this PyTorch training script: initialise a run with the hyperparameters as config, log loss and accuracy each epoch, and save the best model as an artifact." Good for instrumenting an existing script.
2. **Set up a sweep.** "Write a W&B sweep config that searches learning rate from 0.0001 to 0.01 and batch size over 16, 32 and 64, using Bayesian search and early stopping on validation loss." Good for tuning without hand-running trials.
3. **Trace an LLM app.** "Show me how to add Weave tracing to a Python agent that calls an LLM, logs each prompt and tool call, and runs an evaluation with a hallucination scorer over a test dataset." Good for shipping an LLM feature with observability.

## Pros and cons

**Pros:** the standard experiment tracker with a polished dashboard, sweeps and a model registry built in, Weave covers LLM tracing and evaluation in the same platform, a genuinely useful free plan, a free academic plan, and wide framework support with one-line integrations.

**Cons:** the free plan caps storage at 5 GB a month and Weave ingestion at 1 GB, and overage is expensive at $0.10 per MB. Pro is limited to early-stage teams under 50 employees, so larger companies must buy Enterprise. Weave has no standalone plan, so a team that only ships LLM apps still buys the whole platform. The hosted service means your experiment data lives on W&B servers unless you pay for Enterprise self-hosting.

## Pricing

Weights and Biases bills per plan, plus metered overage. Prices checked 6 December 2026.

- **Free, $0.** Up to 5 model seats, 5 GB of storage a month, 1 GB of Weave ingestion a month, community support. Extra storage costs $0.03 per GB, extra Weave ingestion $0.20 per MB.
- **Pro, $60 a month flat.** Up to 10 seats, 100 GB of storage, 1.5 GB of Weave ingestion a month, priority email and chat support, 30-day free trial. Only for early-stage teams with fewer than 50 employees. Extra storage $0.03 per GB, extra Weave ingestion $0.10 per MB.
- **Enterprise, custom.** Single-tenant hosting, SSO, audit logs, HIPAA support and custom limits, priced by sales.
- **Academic, $0.** Free for qualified academic teams: 200 GB of storage, 25 GB of Weave ingestion a month, up to 100 seats.
- **Self-hosted Personal, $0.** One seat for personal use only, no corporate use. Teams that need self-hosting buy Enterprise.

W&B Serverless Inference is billed per token on top of the plan, across about 20 open-weight models.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Weights and Biases monthly prices: Free 0 dollars, Pro 60 dollars">
<title>Weights and Biases monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="50" width="300" height="18" fill="#2563eb" />
<text x="100" y="62" font-size="14" fill="#0f1e3d">$60 / mo</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Academic</text>
<rect x="70" y="90" width="4" height="18" fill="#2563eb" />
<text x="80" y="102" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Enterprise</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">Custom</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Pro is a flat $60 for up to 10 seats.</text>
</svg>

## Responsible use

> **Note:** Experiment logs can contain model weights, dataset samples and prompt text. Check what your runs log before you share a project link, and keep API keys out of training scripts and public repositories.

Do not log passwords, customer data or medical records as run artifacts. Use private projects for work that contains personal data, and check your team sharing settings before you invite outside collaborators. When you evaluate an LLM with W&B judges, remember the judge is itself a model, so spot-check its scores against human review before you ship. If your organisation needs data residency or single-tenant hosting, buy Enterprise rather than working around the hosted service.

## Weights and Biases vs alternatives

**MLflow** is free open-source software you run yourself, with experiment tracking, a model registry and LLM tracing in version 3. W&B wins on the hosted dashboard, sweeps and Weave, all ready in minutes. MLflow wins on cost and control, because the licence is $0 and your data stays on your own servers.

**LangSmith** is built for LLM applications, with tracing, evaluation and prompt management as the core. W&B wins when you also train classic models and want one platform for both. LangSmith wins when your work is only LLM apps and you want the deepest tracing tools.

**Deepnote** is a collaborative notebook platform with AI features, not a tracker. W&B wins for experiment records, sweeps and model versions. Deepnote wins when your team works in shared notebooks and wants the analysis and the code in one place.

### Compare at a glance

| | Weights and Biases | MLflow | LangSmith | Deepnote |
|---|---|---|---|---|
| Free plan | Yes, 5 seats, 5 GB a month | Yes, free forever | Yes, free tier | Yes, free tier |
| Paid plans from | $60 a month flat (Pro) | None, self-hosted | Usage based | From $0, paid plans vary |
| Best for | ML teams, LLM tracing with Weave | Cost and control, self-hosted | LLM apps only | Shared notebooks |
| Hyperparameter sweeps | Yes, built in | No, use external tools | No | No |
| Model registry | Yes | Yes | No | No |
| Self-host | Enterprise only | Yes, free | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Weights and Biases in action

Two videos, both checked 6 December 2026:

- **Better tracking for your deep learning training, Wandb.ai (Weights and Biases)** (YouTube, sentdex). A beginner-friendly walkthrough of installing wandb, logging runs and reading the dashboard, with TensorFlow examples. [Watch on YouTube](https://www.youtube.com/watch?v=LQvRhQwDOm0)
- **Instrumenting Weights and Biases in Your Training Script with fastai** (YouTube, Weights and Biases MLOps course). Shows how to add W&B to a training script in a few lines, log hyperparameters and track data lineage with artifacts. [Watch on YouTube](https://www.youtube.com/watch?v=e5jFGxaSO5E)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, use cases, the CoreWeave acquisition, Pro pricing, Weave, getting started, Sweeps, the academic plan, self-hosting and MLflow.

## Source

Facts and prices checked 6 December 2026 against the Weights and Biases pricing page, with independent roundups used only to cross-check the Pro price and the CoreWeave acquisition details. Re-check on the official site before publishing: https://wandb.ai
