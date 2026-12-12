---
id: AIT-0896
title: whylogs
slug: whylogs
description: "whylogs is a free open source library by WhyLabs for profiling data, checking quality and spotting drift in machine learning pipelines."
category: ai-security-tools
subcategory: AI Monitoring
topics: [data logging, data drift, model monitoring, data quality]
entities: [whylogs, whylabs]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is whylogs free?"
    a: "Yes. whylogs is an open source library. You can install it with pip and use it in your own projects without paying WhyLabs."
  - q: "What does whylogs do?"
    a: "It creates compact statistical summaries of a dataset. These summaries are called profiles. You can compare profiles over time to spot drift and data quality problems."
  - q: "Do I need a WhyLabs account to use whylogs?"
    a: "No. You can create, store and compare profiles in your own environment. A WhyLabs account was for the hosted platform, and WhyLabs has said the company is discontinuing operations."
  - q: "Which languages does whylogs support?"
    a: "The documentation covers Python and Java environments. It also describes use with Apache Spark and other tools in data and machine learning pipelines."
  - q: "What kinds of data can whylogs profile?"
    a: "The documentation lists tabular data, image data, text data and embeddings. Tabular data from a pandas dataframe is the most common starting point."
  - q: "Does whylogs store my raw data?"
    a: "A profile holds summary statistics rather than the full raw dataset. You still need to check what each profile contains before you share it outside your team."
  - q: "What is data drift?"
    a: "Data drift means the data arriving today looks different from the data a model saw before. A change in values, missing data or categories can hurt model results."
  - q: "Can whylogs check data quality rules?"
    a: "Yes. You can set data constraints on a profile. A failed constraint can warn you, fail a test or stop a pipeline, depending on how you wire it into your system."
  - q: "Can whylogs profiles be merged?"
    a: "Yes. Profiles are mergeable. Smaller profiles from parts of a dataset or from different time periods can be combined into a larger summary."
  - q: "Is whylogs a full monitoring platform?"
    a: "No. whylogs is the logging and profiling library. Dashboards, alerts and long term storage need your own tools or another platform built around the profiles."
vendor: WhyLabs
officialUrl: https://whylabs.ai/
pricing:
  free: true
platforms: [python, java]
factsCheckedOn: 2026-12-12
alternatives: [evidently-ai, arize-ai, langfuse]
kind: tool
---

## Summary

whylogs is a free open source library from WhyLabs for logging data in machine learning systems. Instead of saving every raw row for later checks, it creates a compact statistical summary of a dataset, called a profile. Comparing profiles from different days, batches or model versions helps a team spot data drift, missing values and quality problems before they damage model results. It is a tool for engineers and data scientists, not a chat website. You add it to Python or Java code and run it where your data already lives. One point needs to be clear. WhyLabs has announced that the company is discontinuing operations, while whylogs continues as an open source project. The library is live and free, but you should not plan around a hosted WhyLabs service or company support.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Creates statistical profiles of datasets for drift and quality checks |
| Vendor | WhyLabs |
| Free | Yes, open source library |
| Install | pip install whylogs for Python |
| Data types | Tabular data, images, text and embeddings |
| Environments | Python and Java, with Apache Spark use in the docs |
| Official site | https://whylabs.ai/ |
| Documentation | https://whylogs.readthedocs.io/en/latest/ |
| Facts checked on | 12 December 2026 |

## What is whylogs?

whylogs calls itself an open standard for data logging. Machine learning models depend on data, and data changes. A supplier changes a file format. A sensor sends empty values. Customer behaviour shifts with the season. A new app release sends a category the model has never seen. The model code may be unchanged, yet its answers get worse because the input no longer looks like the training data.

Storing every raw record for later questions can be costly and can create privacy and security risks. whylogs reads data where it is processed and records summary statistics instead. A profile can capture distributions, counts, missing values and other measures for each feature. The documentation says profiles are efficient, customizable and mergeable. Efficient means compact. Customizable means you can choose metrics for your data and questions. Mergeable means profiles from separate batches, machines or time periods can be combined into one summary.

whylogs does not train a model or make predictions. It helps you prove what data a model saw, notice when that data changes, and judge whether a problem came from the model, the pipeline or the outside world. For AI security, that record matters. A model you cannot observe is hard to defend, debug or improve with confidence.

## Features

1. **Data profiles.** One call in Python can turn a pandas dataframe into a summary of its columns, values and distributions, ready to save and compare over time.
2. **Drift checks.** Compare new data with a reference profile from training data or a healthy period. A clear shift is an early warning that results may suffer.
3. **Data constraints.** Set rules data should obey, such as a value staying above a limit. A failed rule can warn you, fail a test or stop a pipeline.
4. **Profile visualization.** With the visualization extra, you can build notebook reports, including drift reports that compare a target profile with a reference.
5. **Several data types.** The documentation lists tabular data, image data, text data and embeddings, with examples for each.
6. **Pipeline integrations.** Examples and integrations cover tools such as AWS S3, Apache Airflow, Apache Spark, MLflow and Google Cloud Storage.

## Use cases

1. **Watching live model inputs.** Profile each day of production data and compare it with training data, so a sudden feature change triggers checks early.
2. **Checking a pipeline change.** Profile output after an extract job changes. A jump in missing values is fixed before the model uses bad data.
3. **Finding training and serving mismatch.** Profile training data and live service data the same way. Differences reveal a bug in one path.
4. **Validating partner files.** Constraints check ranges and formats when a supplier file arrives, so a broken file is rejected with a clear report.
5. **Exploring large data.** A profile gives summary statistics for a table too large to inspect row by row in a notebook.
6. **Tracking experiments.** Save a profile with each experiment run, so the team can tell whether a better score came from the model or from different data.
7. **Auditing for governance.** Dated profiles act as evidence of what data was used, without keeping another full copy of sensitive records.
8. **Monitoring text and embeddings.** Profile incoming text features or embeddings to spot a new user group, a broken encoder or changed source content.

## Best for

1. **Machine learning engineers** who want monitoring close to production data and model inputs.
2. **Data engineers** who need clear quality checks on files and tables moving between systems.
3. **Data scientists** who compare training, validation and live data and want experiment records they can trust.
4. **Teams with privacy limits** who want to study data change with less need to move raw records, while still guarding profiles as internal data.

## How to use whylogs

1. **Install the library.** In Python, run `pip install whylogs`. Add the visualization extra later if you want notebook reports.
2. **Load a sample.** Start with a small pandas dataframe that looks like real model input, so the first test is fast and easy to read.
3. **Create a profile.** Import whylogs and pass the dataframe to the log function, as shown in the documentation quickstart.
4. **Save a reference.** Profile trusted data, such as training data or a healthy week, and keep it with a clear name and date.
5. **Compare and set rules.** Profile new data on a schedule, compare it with the reference, add constraints, and send warnings where your team already looks.

## How to get the best results

1. **Profile what the model sees.** Take the profile after cleaning and feature steps, not only from a raw source table.
2. **Choose the reference with care.** A baseline from a broken week makes healthy data look strange. Note why you chose it.
3. **Start with strong rules.** Begin with missing values, valid ranges and key categories. Too many noisy alerts teach people to ignore them.
4. **Label every profile.** Record date, dataset, model version and pipeline version, or later comparisons lose their meaning.
5. **Treat drift as a question.** Some drift is natural. Check model results, business events and recent releases before retraining.

## Prompts to try

whylogs has no chat box, so use these with an AI coding assistant. Replace the bracketed parts with your details.

1. **First profile.** "Write Python code that loads [file name] into pandas, creates a whylogs profile and prints a short summary for each column."
2. **Drift check plan.** "Design a daily whylogs drift check for a model that predicts [outcome]. List the reference profile, comparison steps and alerts."
3. **Constraint ideas.** "Suggest data constraints for a table with these columns: [column names and meanings]. Explain what failure each one catches."
4. **Explain a change.** "A profile shows [feature] changed from [old summary] to [new summary]. List likely causes and the first checks to run."

## Pros and cons

**Pros:** free and open source, with no purchase process to start. Profiles are compact and mergeable, which suits large and distributed data. Profiling near the data can reduce copying raw records into a monitoring system. It covers tables, text, images and embeddings, and each dated profile is easy to explain to auditors.

**Cons:** it is a library, not a complete platform, so storage, scheduling, dashboards and alerts are yours to provide or connect. It needs engineering skill. Support is the main caution, since WhyLabs is discontinuing operations even though the code was open sourced. Pin versions and be ready to maintain or replace it.

## Pricing

whylogs is free as an open source library. There is no licence fee to install it from PyPI and run it in your own environment. Real costs are engineering time, compute for profiling and storage for profiles, which depend on your data volume and infrastructure.

Do not budget for a hosted WhyLabs plan from old pages. WhyLabs has announced that the company is discontinuing operations and the complete platform has been open sourced. If you need hosted dashboards, alerting or support, price that with a current provider or plan to run open source parts yourself.

## Responsible use

A summary can still reveal facts about people or a business, especially with rare categories or small groups. Treat profiles as internal data, limit access, and review a profile before sharing it with a vendor or in a public report.

Monitoring also needs an owner. Name who acts on each important alert, agree what change is serious, and record the action taken. If drift affects decisions about credit, hiring, health or access to a service, involve the people responsible for fairness and legal review. whylogs can show that data changed. It cannot decide whether a model should keep running.

## whylogs vs alternatives

**Evidently AI** suits teams that want evaluation and monitoring reports for machine learning and language model systems with less building. whylogs fits better when compact mergeable profiles and logging close to the data are the main need.

**Arize AI** offers a stronger vendor platform feel for AI observability. It may suit teams wanting a shared interface for debugging. whylogs suits teams wanting a free library they control.

**Langfuse** focuses on tracing language model applications, including prompts and responses. It shows what an app did on each request. whylogs shows how data changed over time. Some teams use both kinds of tool.

### Compare at a glance

| Feature | whylogs | Evidently AI | Arize AI | Langfuse |
| --- | --- | --- | --- | --- |
| Main job | Data profiles for drift and quality | Evaluation and monitoring reports | AI observability platform | Language model tracing |
| Form | Open source library | Open source with cloud options | Vendor platform | Open source and cloud options |
| Focus | Tables, text, images, embeddings | Model and language model outputs | AI apps and models | Prompts, responses, traces |
| Hosted service | No company service to rely on | Check current plans | Yes, vendor led | Check current plans |
| Best for | Logging in your own pipeline | Reports with less building | Platform interface | Debugging language model requests |

Check each official site before you choose, because features, licences and plans change.

## Watch

No verified video is listed on this page. Use the official documentation and examples for setup, and check the date and version on any video found elsewhere before following it.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, profiles, accounts, languages, data types, raw data, drift, constraints, merging and platform limits.

## Source

Facts checked on 12 December 2026 against the official WhyLabs site at https://whylabs.ai/ and the whylogs documentation at https://whylogs.readthedocs.io/en/latest/ . The WhyLabs site states that the company is discontinuing operations and that whylogs will continue as an open source standard for data logging.
