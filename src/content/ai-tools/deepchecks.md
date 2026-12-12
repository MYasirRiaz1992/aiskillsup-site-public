---
id: AIT-0920
title: Deepchecks
slug: deepchecks
description: "Deepchecks tests AI models and data with open source checks for drift, leakage and quality, plus hosted LLM evaluation and monitoring."
category: ai-security-tools
subcategory: AI Evaluation and Monitoring
topics: [llm evaluation, model validation, data drift, ml monitoring]
entities: [deepchecks, check point]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Deepchecks free?
    a: "Yes. The Deepchecks testing library is open source under the AGPL 3.0 licence and costs nothing to install and run yourself. The hosted LLM evaluation product offers a free trial on its Basic plan."
  - q: Is Deepchecks open source?
    a: "The testing and monitoring projects on GitHub are open source under AGPL 3.0. Some monitoring enterprise components and the hosted LLM evaluation platform sit under a commercial licence."
  - q: What does Deepchecks test?
    a: "It tests data and models. Checks cover data integrity, distribution drift, leakage between training and test data, weak model segments and overall model performance."
  - q: Does Deepchecks evaluate LLM apps?
    a: "Yes. The hosted Deepchecks LLM Evaluation product scores LLM app and agent interactions with built in properties and your own prompt based metrics, and watches them in production."
  - q: How much does Deepchecks cost?
    a: "The open source library is free. Hosted plans named Basic, Scale and Enterprise do not publish dollar prices, so you need a trial or a quote from Deepchecks to know the cost."
  - q: Is Deepchecks still maintained?
    a: "The GitHub repository is public and not archived, and the hosted product is still sold. The open source package has been quiet, with version 0.19.1 shipped in December 2024, so test it in your own environment first."
  - q: Who owns Deepchecks now?
    a: "Check Point announced on 19 May 2026 that it had signed an agreement to acquire the Deepchecks team and intellectual property. The Deepchecks site and product continued under the Deepchecks name."
  - q: What data types does Deepchecks support?
    a: "The open source library supports tabular data, text data for natural language tasks, and computer vision data. The docs mark the text support as alpha and vision support as beta."
  - q: Can Deepchecks run in CI?
    a: "Yes. Checks and suites can run during research, in a CI pipeline before deployment, and in production monitoring, using the same checks at each stage."
  - q: What are DPUs in Deepchecks pricing?
    a: "DPUs are Deepchecks Processing Units, the unit used to meter hosted processing. Basic lists up to 5,000 DPUs a month and Scale lists 20,000, with no published dollar price for either plan."
vendor: Deepchecks
officialUrl: https://deepchecks.com
pricing:
  free: true
platforms: [web, python, linux, macos]
factsCheckedOn: 2026-12-12
alternatives: [evidently-ai, whylogs, deepeval]
kind: tool
---

## Summary

Deepchecks tests AI models and the data behind them. It runs checks for drift, leakage, bad labels and weak model performance before a model ships, and it keeps watching after launch. The testing library is open source and free to run yourself. A separate hosted product scores LLM apps and agents in production. In May 2026 Check Point agreed to acquire the Deepchecks team and intellectual property, and the product continued under its own name.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Validation checks for AI data and models, plus hosted LLM evaluation and monitoring |
| Vendor | Deepchecks |
| Free plan | Yes. Open source library at no cost, and a free trial for the hosted Basic plan |
| Paid plans | Basic, Scale and Enterprise for the hosted product, priced by quote |
| Licence | AGPL 3.0 for the open source projects, commercial licence for enterprise parts |
| Platforms | Web, Python, Linux and macOS |
| Official site | https://deepchecks.com |
| Facts checked on | 12 December 2026 |

## What is Deepchecks?

Deepchecks is a validation tool for machine learning and generative AI systems. Its core idea is simple. A check is one test for one possible problem. A suite is an ordered set of checks that run together and produce one report. You can add conditions to a check so each result passes, fails or warns on its own. That turns model quality from a feeling into a set of tests a team can repeat.

The open source library covers tabular, text and computer vision data. It examines data integrity, compares distributions, validates the training and test split, and evaluates model performance. The same checks run in research, in CI before deployment, and in production monitoring. Results come out as visual reports, Python or JSON values, or in the web interface.

The hosted product, Deepchecks LLM Evaluation, is a separate commercial platform. It scores LLM app and agent interactions against built in properties and your own prompt based metrics, with version comparison, debugging and production monitoring. For retrieval systems it judges whether retrieved documents cover what an answer needs and how well the answer stays grounded in context. A pentest environment probes an LLM app with malicious prompts for security and bias risks.

Two facts deserve plain words. The open source package has been quiet since version 0.19.1 in December 2024, though the repository is not archived. Check Point also announced on 19 May 2026 an agreement to acquire the Deepchecks team and intellectual property, while the product kept selling under its own name. Test it on your own stack before you build a long term process on it.

## Features

1. **Checks and suites.** Many ready made checks test one problem each, from conflicting labels to weak model segments. Suites group checks into one report, and conditions give each check a pass, fail or warning result.
2. **Data integrity and drift checks.** Deepchecks looks for broken or odd data, compares distributions between datasets, and flags drift and leakage between training and test data before those faults reach production.
3. **Model evaluation.** Performance checks show where a model does well and where it fails, including weak segments that an overall score can hide. You can compare models and data splits side by side.
4. **Tabular, text and vision support.** The library handles tabular data, text data for natural language tasks and computer vision data, with built in support for PyTorch and TensorFlow. The docs mark text support as alpha and vision as beta.
5. **LLM evaluation.** The hosted product scores LLM and agent interactions with built in properties and custom prompt based metrics. It covers retrieval quality, grounding in context, version comparison and production monitoring.
6. **CI and production monitoring.** The same checks run in research, in CI before deployment and in production. Monitoring sends results over time, supports alerts, and comes in open source self hosted and managed forms.

## Use cases

1. **Catching leakage before launch.** A data team runs train and test validation checks and finds rows shared across both sets. Fixing the split stops an inflated score from reaching a release decision.
2. **Watching for drift.** A bank monitors incoming application data each week. A drift check warns when the live distribution moves away from the training data, so the team retrains before accuracy falls.
3. **Finding weak segments.** A retailer sees a strong overall score but poor results for one region. Segment checks surface the weak group so the team can gather better data for it.
4. **Gating a deployment in CI.** A platform team adds a suite to its pipeline. The build fails when a condition fails, so a model with broken data never reaches production.
5. **Scoring a support chatbot.** A support team logs chatbot interactions to the hosted product. Properties for grounding and tone show which answers drift from the help centre content.
6. **Comparing two prompt versions.** A product team runs the same evaluation set against two versions of an agent. Version comparison shows which change helped and which one hurt.
7. **Checking retrieval quality.** A search team measures whether retrieved documents actually cover the facts an answer needs. Weak retrieval shows up before users complain about wrong answers.
8. **Probing an LLM app for abuse.** A security team runs the pentest environment against its assistant. Malicious prompts reveal where the app can be pushed into unsafe or biased output.

## Best for

1. **ML engineers with tabular models.** The open source checks for integrity, drift and leakage fit classic machine learning work and run in a notebook or pipeline at no cost.
2. **Teams shipping LLM apps.** The hosted evaluation product scores real interactions, compares versions and watches production behaviour in one place.
3. **Platform and MLOps teams.** One set of checks across research, CI and production gives a shared quality gate that different teams can read the same way.
4. **Security minded AI teams.** Grounding scores, abuse probes and production alerts help show that an agent behaves within bounds after launch.

## How to use Deepchecks

1. **Install the library.** Run pip install deepchecks in your Python environment. Add the nlp or vision extra if you work with text or image data, or install from conda forge instead.
2. **Wrap your data.** Create the Deepchecks dataset object for your data type, such as a tabular Dataset with your features, label and categorical columns named.
3. **Run a suite.** Import a ready made suite, such as the model evaluation suite, and run it with your training data, test data and model. Read the report in your notebook or save it as HTML.
4. **Add conditions and custom checks.** Set pass and fail thresholds that match your risk, and write custom checks for rules only your team knows. Keep the suite in version control with your model code.
5. **Move it into CI and production.** Run the suite in your pipeline so bad data blocks a deploy. For live systems, send data to Deepchecks Monitoring or log LLM interactions to the hosted evaluation product and set alerts.

## How to get the best results

1. **Start with one suite.** Run a ready made suite on real data before you write anything custom. The first report tells you which checks matter for your model and which ones only add noise.
2. **Set thresholds from your own history.** A drift score means little on its own. Compare it with past releases and set conditions at the point where quality actually suffered.
3. **Test the segments that matter.** Overall scores hide harm. Add segment checks for the regions, customer groups or input types where a failure would cost the most.
4. **Keep evaluation data honest.** For LLM scoring, build an evaluation set from real user questions, including hard and awkward ones. A set of easy questions gives a score that flatters the product.
5. **Pin versions and retest.** The open source package moves slowly, so pin the version you tested and rerun your suites after any upgrade. Check the licence duties before you ship it inside a product.

## Prompts to try

These four prompts suit the hosted LLM evaluation product and custom metric design. Replace the bracketed parts with your own details.

1. **Grounded answer metric.** "Score whether every factual claim in the answer is supported by the retrieved documents. Give 1 when all claims are supported and 0 when any claim is invented." Good for retrieval based assistants.
2. **Tone and policy metric.** "Score whether the reply stays polite, refuses disallowed requests, and offers a safe alternative. Explain any failure in one sentence." Good for customer facing chatbots.
3. **Weak segment hunt.** "Group these failed interactions by topic and user type. List the three groups with the worst scores and one example from each." Good for planning the next fix.
4. **Version comparison summary.** "Compare version [A] and version [B] on grounding, tone and task success. State which version wins on each measure and where the gap is largest." Good for release decisions.

## Pros and cons

**Pros:** a broad set of ready made checks for data integrity, drift, leakage and model performance. The same checks run in research, CI and production. The open source library is free and works in notebooks and pipelines. The hosted product adds LLM scoring, version comparison, retrieval checks and abuse probes. Reports are visual and also available as values for code.

**Cons:** the open source package has been quiet since version 0.19.1 in December 2024, so new Python and library versions may need care. Text support is alpha and vision support is beta. The AGPL 3.0 licence is strong copyleft, which can block use inside some commercial products. Hosted pricing is quote based with no published dollar figures, and usage is metered in DPUs that are hard to forecast before a trial. The Check Point acquisition adds uncertainty about the long term roadmap for the standalone product.

## Pricing

The open source library is free under the AGPL 3.0 licence. You install it with pip or conda and run it on your own machines. Open source monitoring supports one model per deployment. Enterprise monitoring components and premium features need a commercial licence.

The hosted LLM evaluation product lists three plans, and none of them publishes a dollar price. Prices checked 12 December 2026.

- **Basic.** Up to 3 seats, 1 AI application, up to 5,000 DPUs a month and 3 months of data retention. A free trial is offered. The price itself is not published.
- **Scale.** 5 seats, 3 AI applications and 20,000 DPUs a month, with premium support, premium compliance help and guided onboarding. Priced by quote.
- **Enterprise.** Custom seats, applications and DPUs, with enterprise security, an enterprise support package and a dedicated customer success team. Priced by quote.

DPUs are Deepchecks Processing Units, the unit that meters hosted processing. Run the free trial on real traffic before you budget, and confirm the current offer on the official pricing page.

## Responsible use

Validation scores are evidence, not proof. A passing suite means your chosen checks found no problem, not that the model is fair or safe for every user. Keep human review on high stakes decisions.

Mind the data you send. Hosted evaluation means prompts, retrieved documents and model answers leave your systems. Remove secrets and personal data where you can, and agree retention and access terms in writing. Read the AGPL 3.0 duties before you embed the open source library in a product you distribute, and take legal advice if the licence fit is unclear. Abuse probes should run only against systems you own or have written permission to test.

## Deepchecks vs alternatives

**Evidently AI** is the closest open source rival for ML monitoring and evaluation reports. Teams that want active open source development and broad report templates often start there. Deepchecks answers with its checks and suites model and a hosted LLM evaluation product. Check the official site for current Evidently AI pricing.

**whylogs** focuses on data profiling and logging for ML pipelines. It suits teams that want lightweight statistical profiles of data over time. Deepchecks goes further into model evaluation, leakage checks and LLM scoring. Check the official site for current whylogs pricing.

**DeepEval** is an open source framework for testing LLM outputs with metrics and test cases in code. It suits developers who want LLM tests inside their own test suite. Deepchecks adds tabular ML validation and a hosted monitoring platform around the scores. Check the official site for current DeepEval pricing.

## Compare at a glance

| Feature | Deepchecks | Evidently AI | whylogs | DeepEval |
| --- | --- | --- | --- | --- |
| Main focus | ML validation and LLM evaluation | ML monitoring and evaluation | Data profiling and logging | LLM output testing |
| Open source | Yes, AGPL 3.0 library | Yes | Yes | Yes |
| Tabular drift checks | Yes | Yes | Yes | No |
| LLM scoring | Hosted product | Yes | Limited | Yes |
| Production monitoring | Yes | Yes | Yes | Limited |
| Published price | Quote based, free trial | Check official site | Check official site | Check official site |

Check the official site of each tool before you choose, because features and prices change.

## Watch: Deepchecks in action

No video is embedded on this page. The official Deepchecks documentation includes quickstarts and an interactive checks demo that show a suite report on sample data, which is the fastest way to see the tool working before you install it.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free library, the licence, LLM evaluation, pricing, maintenance, ownership, data types, CI use and DPUs.

## Source

Facts checked 12 December 2026 against the official Deepchecks site at https://deepchecks.com, the official documentation at https://docs.deepchecks.com/en/stable/getting-started/welcome.html, the official GitHub repository at https://github.com/deepchecks/deepchecks, and the Check Point press release of 19 May 2026 at https://www.checkpoint.com/press-releases/check-point-launches-agentic-network-security-orchestration-platform-turning-months-of-manual-policy-work-into-minutes-of-verified-action/
