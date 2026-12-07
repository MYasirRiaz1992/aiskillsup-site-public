---
id: AIT-0237
title: MLflow
slug: mlflow
description: "MLflow is a free open-source platform for tracking experiments, registering models and tracing LLM apps. No paid tier, Apache 2.0 licence."
category: ai-coding-tools
topics: [mlops, experiment-tracking, llm-evaluation]
entities: [mlflow, databricks]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is MLflow free?
    a: "Yes. MLflow is 100 percent open source under the Apache 2.0 licence. Every feature in the current release is free, and there is no paid tier. You pay only for the servers you run it on."
  - q: What is MLflow used for?
    a: "MLflow tracks machine learning experiments, versions models in a registry, serves models as APIs, and traces and evaluates LLM applications and agents."
  - q: Who maintains MLflow?
    a: "MLflow is a Linux Foundation project. It was created by Databricks, and Databricks, Amazon SageMaker AI and Azure Machine Learning offer it as a managed service."
  - q: What is the current MLflow version?
    a: "Version 3.18.0, published on 4 November 2026. Version 3 added GenAI tracing, LLM evaluation with judges, a prompt registry and an AI Gateway."
  - q: How do I start tracking an experiment?
    a: "Install MLflow with pip, start the tracking server with mlflow server, then wrap your code in mlflow.start_run and log parameters, metrics and artifacts."
  - q: What is MLflow autologging?
    a: "Autologging records parameters, metrics and models automatically for supported frameworks, with one line like mlflow.sklearn.autolog. It covers more than 60 frameworks."
  - q: What is the MLflow Model Registry?
    a: "The registry gives a model a name and numbered versions, with tags and aliases. Code loads a model by name and alias, so promoting a version is a pointer change, not a code change."
  - q: Does MLflow work with LLM applications?
    a: "Yes. MLflow 3 traces prompts, retrievals, tool calls and responses, evaluates answers with LLM judges, versions prompts, and routes requests through an AI Gateway."
  - q: Where does MLflow store its data?
    a: "Metadata goes in a backend store such as SQLite, PostgreSQL, MySQL or SQL Server, and large files go in an artifact store such as a local folder, Amazon S3 or Azure Blob Storage."
  - q: What is the difference between MLflow and Weights and Biases?
    a: "MLflow is free software you run yourself, with no hosted dashboard unless you pay a cloud provider. Weights and Biases is a hosted service with a polished dashboard, sweeps and Weave, starting at $60 a month for Pro."
vendor: Linux Foundation
officialUrl: https://mlflow.org
pricing:
  free: true
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-06
alternatives: [weights-and-biases, langsmith, deepnote]
kind: tool
---

## Summary

MLflow is a free open-source platform for managing the machine learning lifecycle. It records every experiment run, versions models in a registry, serves models as APIs, and, since version 3, traces and evaluates LLM applications and agents. There is no paid tier. The licence is Apache 2.0, and the only cost is the server you run it on.

## Key facts

| | |
|---|---|
| What it does | Experiment tracking, model registry, serving, LLM tracing and evaluation |
| Vendor | Linux Foundation project, created by Databricks |
| Free plan | Yes, free forever, every feature included |
| Paid plans from | None, the licence is $0 |
| Current version | 3.18.0, published 4 November 2026 |
| Platforms | Linux, macOS, Windows, Docker |
| Official site | https://mlflow.org |
| Facts checked on | 6 December 2026 |

## What is MLflow?

MLflow is an open-source platform for machine learning operations. It started as a tracker for training runs: wrap your code in `mlflow.start_run()`, log parameters, metrics and files, and MLflow keeps a permanent record. It grew into a registry for versioned models, a packaging format for serving them, and, since version 3, a full GenAI surface for tracing, evaluating and serving LLM applications and agents.

MLflow is vendor-neutral. The same client code talks to a tracking server on your laptop, a shared server on PostgreSQL and S3, or managed MLflow on Databricks, SageMaker AI or Azure Machine Learning. That neutrality is the point. You can move between clouds without rewriting your tracking code.

> **Tip:** Start with the local file store for your first project, then move to a database-backed tracking server when a second person needs to see your runs. The client code does not change.

## Features

1. **Experiment tracking.** Log parameters, metrics, code versions and artifacts per run, then compare runs side by side in the tracking UI.
2. **Autologging.** One line records parameters, metrics and models automatically for more than 60 frameworks, including scikit-learn, XGBoost, PyTorch, Keras and Spark.
3. **Model Registry.** Name a model, version it, tag it and move aliases like `champion` and `challenger`, so promotion is a pointer change.
4. **GenAI tracing.** Trace prompts, retrievals, tool calls and responses across services, built on OpenTelemetry, with token and cost tracking per request.
5. **LLM evaluation.** Run evaluation datasets through your app and score answers with built-in or custom LLM judges, including hallucination and relevance scorers.
6. **Prompt Registry and AI Gateway.** Version prompt templates with immutable versions and aliases, and route requests across providers through one OpenAI-compatible API with fallbacks, budgets and guardrails.

## Use cases

1. **Tracking training runs.** A data scientist logs every hyperparameter and metric, so the best run from last month can be found and reproduced in minutes.
2. **Model versioning.** A team registers each trained model, promotes the best version to production with an alias, and rolls back by moving the alias.
3. **Serving models.** A team deploys a logged model as a REST API with `mlflow models serve`, or builds a Docker image for Kubernetes.
4. **Tracing an agent.** An engineer traces an agent's prompts, tool calls and retrievals, finds where it fails, and fixes the exact step.
5. **Evaluating an LLM app.** A team runs a dataset through a new prompt version and compares judge scores against the old version before release.
6. **Prompt management.** A product team versions prompts in the registry, tests a new version on a sample, and rolls it out with an alias.
7. **Auditing a model.** A regulated team shows the full history of a model: data, code, parameters, metrics and evaluation scores, all in one place.
8. **Routing LLM traffic.** A platform team puts one gateway in front of several providers, with fallbacks when one provider fails and budgets per team.

## Best for

1. **Teams that want control.** Your data stays on your own servers, under the Apache 2.0 licence, with no vendor lock-in.
2. **Mixed stacks.** Python, TypeScript, Java and R clients all write to one server, so a mixed team shares one record.
3. **Classic ML and LLM apps together.** One tool covers experiment tracking, the registry and GenAI tracing, instead of two tools and two bills.
4. **Budget-conscious teams.** The licence is $0 and every feature is included, so the only cost is the server you run.

## How to use MLflow

1. **Install MLflow.** Run `pip install mlflow` in your project environment. No account or API key is needed.
2. **Start the tracking server.** Run `mlflow server` for a local server, or point the client at a shared server with `mlflow.set_tracking_uri`.
3. **Set an experiment.** Call `mlflow.set_experiment("my-experiment")` so runs land in the right place.
4. **Log a run.** Wrap training in `with mlflow.start_run():` and log parameters, metrics and the model. Or call `mlflow.sklearn.autolog()` and let MLflow log it all.
5. **Review and register.** Open the tracking UI, compare runs, then register the best model and give it an alias for production.

```python
import mlflow
import mlflow.sklearn
from sklearn.ensemble import RandomForestClassifier

mlflow.set_experiment("churn-model")
mlflow.sklearn.autolog()

with mlflow.start_run():
    model = RandomForestClassifier(n_estimators=100)
    model.fit(X_train, y_train)
    accuracy = model.score(X_test, y_test)
    mlflow.log_metric("accuracy", accuracy)
```

## How to get the best results

1. **Use a database-backed server for shared work.** The local file store is fine for one person. A team needs PostgreSQL as the backend store and S3 or Azure Blob as the artifact store.
2. **Turn on autologging early.** One line captures parameters, metrics and the model. Add it before your first run, not after you lose a result.
3. **Name experiments clearly.** An experiment named `churn-v2-features` beats `Default` when you search for a run six months later.
4. **Use aliases, not version numbers, in code.** Load `models:/churn@champion` so promotion means moving an alias, not editing code and redeploying.
5. **Evaluate prompts before release.** Run the evaluation dataset on every prompt change. A prompt that looks better in a demo can score worse on the full set.

## Prompts to try

These three prompts are ready to paste into a coding assistant. Replace the bracketed parts with your own details.

1. **Add tracking to a script.** "Add MLflow tracking to this scikit-learn training script: set an experiment, enable autologging, log accuracy and F1, and register the model with the alias champion." Good for instrumenting an existing script.
2. **Trace an LLM agent.** "Show me how to add MLflow tracing to a Python agent that calls an LLM and a search tool, log token usage per request, and export the traces as OpenTelemetry." Good for debugging an agent in production.
3. **Evaluate a prompt change.** "Write an MLflow evaluation that runs a dataset of 50 questions through two prompt versions, scores the answers with a relevance judge, and prints a comparison table." Good for shipping a prompt change with evidence.

## Pros and cons

**Pros:** free under Apache 2.0 with every feature included, vendor-neutral across clouds, one tool for classic ML and LLM apps, autologging for more than 60 frameworks, a registry with aliases, and OpenTelemetry-compatible tracing that exports anywhere.

**Cons:** you run the server, the database and the artifact store yourself, which is real operations work. The tracking UI is plainer than a hosted dashboard, and there is no built-in hyperparameter sweep tool, so you pair it with an external optimiser. Upgrades can need a database migration and a maintenance window, and some features, such as review queues, exist only in Databricks managed MLflow.

## Pricing

MLflow publishes no price list, because there is nothing to sell. Prices checked 6 December 2026.

- **Self-hosted MLflow, $0 licence.** Apache 2.0, free at any scale. You pay only for the server, the database and the storage you run it on.
- **Managed MLflow on Databricks, usage based.** The MLflow licence is still $0. You pay Databricks for the compute and workspace, billed by Databricks.
- **Managed MLflow on SageMaker AI, usage based.** The licence is $0. You pay Amazon for the tracking server and storage you use.
- **Managed MLflow on Azure Machine Learning, usage based.** The licence is $0. You pay Microsoft for the workspace resources.

There is no licence fee anywhere, so the chart below shows the licence cost for each way of running MLflow.

### Licence cost at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of MLflow licence cost: self-hosted 0 dollars, Databricks managed 0 dollars licence, SageMaker managed 0 dollars licence">
<title>MLflow licence cost</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Self-hosted</text>
<rect x="110" y="10" width="4" height="18" fill="#2563eb" />
<text x="120" y="22" font-size="14" fill="#0f1e3d">$0 licence</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Databricks</text>
<rect x="110" y="50" width="4" height="18" fill="#2563eb" />
<text x="120" y="62" font-size="14" fill="#0f1e3d">$0 licence</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">SageMaker</text>
<rect x="110" y="90" width="4" height="18" fill="#2563eb" />
<text x="120" y="102" font-size="14" fill="#0f1e3d">$0 licence</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Azure ML</text>
<rect x="110" y="130" width="4" height="18" fill="#7c3aed" />
<text x="120" y="142" font-size="14" fill="#0f1e3d">$0 licence</text>
<text x="0" y="170" font-size="12" fill="#64748b">Licence cost per month. Managed options bill compute and storage separately.</text>
</svg>

## Responsible use

> **Note:** MLflow logs can contain model weights, dataset samples and prompt text. Restrict who can read your tracking server, and keep the server behind authentication. MLflow ships basic HTTP auth, so turn it on before you expose a shared server.

Do not log passwords, customer data or medical records as run artifacts. Use private experiments for work that contains personal data. When you evaluate an LLM with judges, remember the judge is itself a model, so spot-check its scores against human review before you ship. Keep your tracking server backed up, because the experiment history is the record of your work, and a lost database means lost results.

## MLflow vs alternatives

**Weights and Biases** is a hosted service with a polished dashboard, sweeps and Weave built in, starting at $60 a month for Pro. MLflow wins on cost and control: the licence is $0 and your data stays on your own servers. W&B wins when you want a hosted dashboard in minutes with no server to run.

**LangSmith** is built for LLM applications, with tracing, evaluation and prompt management as the core. MLflow wins when you also train classic models and want one platform for both. LangSmith wins when your work is only LLM apps and you want the deepest tracing tools.

**Deepnote** is a collaborative notebook platform with AI features, not a tracker. MLflow wins for experiment records, model versions and serving. Deepnote wins when your team works in shared notebooks and wants the analysis and the code in one place.

### Compare at a glance

| | MLflow | Weights and Biases | LangSmith | Deepnote |
|---|---|---|---|---|
| Free plan | Yes, free forever | Yes, 5 seats, 5 GB a month | Yes, free tier | Yes, free tier |
| Paid plans from | None, licence is $0 | $60 a month flat (Pro) | Usage based | From $0, paid plans vary |
| Best for | Cost and control, self-hosted | ML teams, LLM tracing with Weave | LLM apps only | Shared notebooks |
| Hyperparameter sweeps | No, use external tools | Yes, built in | No | No |
| Self-host | Yes, free | Enterprise only | No | No |
| LLM tracing | Yes, OpenTelemetry | Yes, Weave | Yes | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: MLflow in action

Two videos, both checked 6 December 2026:

- **Advancing AI, Beginners Guide to MLflow** (YouTube, Advancing Analytics, via the Databricks community). A companion recording to the MLOps Gym guide, covering Tracking and the Model Registry with a Databricks walkthrough. [Watch on YouTube](https://www.youtube.com/watch?v=xsHPiIuEC1I)
- **Tutorial: Managing the end-to-end machine learning lifecycle with MLflow** (YouTube, PyCon DE and PyData 2019). A full hands-on tutorial on tracking, packaging and deploying models with MLflow. [Watch on YouTube](https://www.youtube.com/watch?v=6z0_n8kxh-g)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, use cases, who maintains MLflow, the current version, getting started, autologging, the Model Registry, LLM applications, data storage and Weights and Biases.

## Source

Facts checked 6 December 2026 against mlflow.org and the MLflow documentation, with independent reviews used only to cross-check the current release number. Re-check on the official site before publishing: https://mlflow.org
