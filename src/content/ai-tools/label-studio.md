---
id: AIT-0239
title: Label Studio
slug: label-studio
description: "Label Studio is HumanSignal's free open source data labelling platform for text, images, audio, video and LLM evaluation. Hosted plans from $99 a month."
category: ai-coding-tools
topics: [data-labeling, machine-learning, annotation]
entities: [label-studio, humansignal]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Label Studio free?
    a: "Yes. The Community Edition is free and open source under the Apache 2.0 licence. You install it on your own machine or server and there is no user limit. Paid hosted plans start at $99 a month."
  - q: What kinds of data can Label Studio label?
    a: "Text, images, audio, video, time series, HTML and LLM responses. One project can mix several types, and the labelling interface is configured with XML tags for each task."
  - q: How do I install Label Studio?
    a: "Install it with pip using the command pip install label-studio, then run label-studio start. It opens in your browser at localhost:8080. Docker images are also available."
  - q: What does Label Studio Starter Cloud cost?
    a: "Starter Cloud costs $99 a month and includes one user. Each extra user is $49 a month, up to 12 users in total. It is hosted by HumanSignal and adds role based access and quality workflows."
  - q: Can Label Studio pre-label data with a model?
    a: "Yes. You can connect a machine learning backend that supplies predictions, so annotators correct model output instead of starting from a blank page. Ready made backends include Segment Anything for image and video masks."
  - q: What is LLM as a judge in Label Studio?
    a: "It is a workflow where a large language model scores or compares model outputs, and a human reviews the scores. It is an Enterprise feature, used to evaluate prompts and responses at scale."
  - q: Does Label Studio work offline?
    a: "Yes. The Community Edition runs entirely on your own infrastructure, so your data never leaves your network. That is one reason regulated teams choose it."
  - q: What formats can I export from Label Studio?
    a: "You can export annotations in JSON and other common formats, including COCO for object detection and CSV for text tasks. Exports keep the task data and the labels together."
  - q: Who makes Label Studio?
    a: "HumanSignal, a San Francisco company founded in 2019 as Heartex and renamed in June 2023. It also sells Label Studio Enterprise and HumanSignal Services, a data creation service launched in November 2025."
  - q: What is the difference between Label Studio and Roboflow?
    a: "Label Studio is a general purpose labeller for many data types, including text and audio. Roboflow is built for computer vision only, with dataset hosting and model training included. Pick Label Studio for mixed data and Roboflow for image only pipelines."
vendor: HumanSignal
officialUrl: https://labelstud.io
pricing:
  free: true
  from: 99
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-06
alternatives: [roboflow, hugging-face, langsmith]
kind: tool
---

## Summary

Label Studio is an open source platform for labelling the data that machine learning models learn from. You set up a project, import raw text, images, audio or video, and your team marks up each item so a model can train on it. The Community Edition is free, and hosted plans start at $99 a month.

## Key facts

| | |
|---|---|
| What it does | Data labelling and model evaluation for text, images, audio, video and time series |
| Vendor | HumanSignal |
| Free plan | Yes, Community Edition, free and open source, Apache 2.0 licence |
| Paid plans from | $99 a month (Starter Cloud) |
| Current version | 1.23.2, released 29 September 2026 |
| Platforms | Web, Linux, macOS, Windows, Docker |
| Official site | https://labelstud.io |
| Facts checked on | 6 December 2026 |

## What is Label Studio?

Label Studio is the workbench where training data gets made. A model is only as good as the examples it learns from, and Label Studio is the tool teams use to create those examples by hand. An annotator opens a task, sees a piece of data, and adds the labels the project needs: a box around a car in a photo, a sentiment tag on a review, a transcript for a voice clip, or a ranking of two chatbot answers.

The key idea is that the labelling interface is a configuration, not a fixed product. You describe the task in a short XML template, and Label Studio builds the interface from it. The same tool can draw bounding boxes on images, tag spans in a contract, transcribe audio, or show a prompt with two model answers and ask a reviewer which one is better. That flexibility is why it is used for both classic machine learning and for evaluating large language models.

Label Studio is made by HumanSignal, founded in 2019 as Heartex and renamed in June 2023. The company reports more than 250,000 users, and the open source project has around 28,700 stars on GitHub. Version 1.23.2 shipped on 29 September 2026.

Label Studio is not a labelling service. It does not supply annotators. It is the software your team uses to label data, and if you want people to do the labelling for you, HumanSignal sells that separately as HumanSignal Services, launched in November 2025.

> **Tip:** Start with a small pilot of 20 to 50 tasks and label them twice, by two different people. Where they disagree, your instructions are unclear. Fix the instructions before you label a thousand tasks the wrong way.

## Features

1. **Configurable labelling interface.** XML templates define the task: choices, text spans, boxes, polygons, audio regions, ratings and free text. One tool covers many data types.
2. **Multimodal projects.** Text, images, audio, video, time series, HTML and LLM responses can live in the same project, with tasks that mix types.
3. **Machine learning backend.** Connect a model that pre-labels tasks, so annotators correct predictions instead of starting from nothing. Ready made backends include Segment Anything for masks.
4. **Quality workflows.** Reviewers check a sample of completed work, annotators can be compared against each other, and agreement scores show where the team disagrees.
5. **LLM evaluation.** Show two model answers side by side and collect a human ranking, or use an LLM as a judge with human review. Built for the evaluation work behind chatbots and agents.
6. **Import and export.** Pull data from local files, cloud storage or an API, and export finished labels in JSON, CSV, COCO and other common formats.

## Use cases

1. **Training a text classifier.** A support team labels 5,000 tickets by topic, then trains a model that routes new tickets automatically.
2. **Labelling images for object detection.** A robotics team draws boxes around tools in warehouse photos to train a vision model.
3. **Transcribing and tagging audio.** A call centre team transcribes calls and marks the reason for each call, building data for a speech model.
4. **Evaluating a chatbot.** A product team ranks pairs of chatbot answers, creating the preference data used to fine tune the model.
5. **Preparing RAG test data.** A team labels which documents answer which questions, so they can measure a retrieval system honestly.
6. **Labelling time series.** An energy company marks anomalies in sensor data so a monitoring model can learn what a fault looks like.
7. **Building a named entity dataset.** A legal team tags names, dates and clauses in contracts to train an extraction model.
8. **Synthetic data review.** A team generates question and answer pairs with a model, then uses Label Studio to check and fix them before training.

## Best for

1. **Machine learning engineers.** A free, self-hosted labeller that plugs into a training pipeline and exports clean JSON.
2. **Data teams in regulated industries.** The Community Edition keeps sensitive data inside your own network, with no third party seeing it.
3. **LLM evaluation teams.** Pairwise ranking and LLM as a judge workflows are built in, not bolted on.
4. **Small teams with mixed data.** One tool for text, images, audio and video beats four separate labellers.

## How to use Label Studio

1. **Install it.** Create a Python environment and run `pip install label-studio`. Then start it with `label-studio start`. It opens in your browser at localhost:8080.
2. **Create a project.** Give the project a name, pick the data type, and import your files. A CSV, a folder of images or a cloud bucket all work.
3. **Configure the labelling interface.** Use a template or write a short XML config that says what the annotator should do, for example choose one label from a list, or draw a box on the image.
4. **Label a pilot batch.** Label 20 to 50 tasks yourself first. Check the results, fix the instructions where they are unclear, and only then invite the team.
5. **Assign, review and export.** Invite annotators, watch agreement scores, have a reviewer check a sample, then export the finished labels in JSON or COCO format for training.

## How to get the best results

1. **Write instructions with examples.** A one line label definition is not enough. Show two or three examples of each label, including a borderline case, so annotators agree.
2. **Label twice on a sample.** Double labelling 10 percent of tasks and measuring agreement finds bad instructions early, when they are cheap to fix.
3. **Use pre-labelling.** Connect a model backend so annotators correct predictions. It is faster than labelling from scratch, and the corrections become training data too.
4. **Keep tasks small.** One decision per task beats five. Short tasks are faster, less tiring and easier to check.
5. **Review before you export.** A reviewer pass on a random sample catches systematic mistakes, like one annotator who misunderstood a label, before they poison the dataset.

## Prompts to try

These three prompts are for the LLM as a judge and pre-labelling workflows in Label Studio. Replace the bracketed parts with your own details.

1. **Draft a labelling guide.** "Write a labelling guide for a team tagging customer support tickets. Define 6 categories: [list your categories]. For each one, give a one sentence definition and two example tickets, one clear and one borderline." Good for turning a rough idea into instructions annotators can follow.
2. **Pre-label with a model.** "Read this product review and choose one sentiment label: positive, negative or mixed. Quote the exact phrase that decides it: [paste review]." Good for a first pass that a human then checks.
3. **Judge two answers.** "Two chatbot answers are below. Pick the better one for a user who asked [paste question]. Score each from 1 to 5 on accuracy and helpfulness, and give one reason for the winner: Answer A: [paste]. Answer B: [paste]." Good for building preference data for evaluation.

## Pros and cons

**Pros:** free and open source with no user limit, one tool for many data types, self-hosted so data stays in your network, strong LLM evaluation features, active development with regular releases.

**Cons:** the Community Edition needs a technical person to install and run it, there is no built-in annotator workforce, advanced features like LLM as a judge and auto-labelling sit behind paid plans, and the interface can feel complex on a first project.

## Pricing

Label Studio has a free open source edition and two paid Starter editions, plus custom Enterprise. Prices checked 6 December 2026.

- **Community Edition, $0.** Free forever, Apache 2.0 licence, self-hosted on your own infrastructure, unlimited users. Support comes from the community on Slack and GitHub.
- **Starter Cloud, $99 a month.** Hosted by HumanSignal, includes one user. Each extra user is $49 a month, up to 12 users. Adds role based access, quality workflows and a support portal.
- **Starter On-Prem, $499 a month.** Self-hosted paid edition, includes the first user. Each extra user is $99 a month, up to 20 users. A 10 percent discount applies on an annual subscription.
- **Enterprise, custom pricing.** Cloud or on-prem, with SSO, SCIM 2.0, SOC 2 and HIPAA reporting, LLM as a judge, auto-labelling and the highest priority support. Available on AWS Marketplace.
- **HumanSignal Services, priced per project.** Human annotators and project managers create custom datasets after a scoping call. No published rate card.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Label Studio monthly prices: Community 0 dollars, Starter Cloud 99 dollars, Starter On-Prem 499 dollars">
<title>Label Studio monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Community</text>
<rect x="110" y="10" width="4" height="18" fill="#2563eb" />
<text x="120" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Cloud</text>
<rect x="110" y="50" width="60" height="18" fill="#2563eb" />
<text x="176" y="62" font-size="14" fill="#0f1e3d">$99</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">On-Prem</text>
<rect x="110" y="90" width="300" height="18" fill="#7c3aed" />
<text x="416" y="102" font-size="14" fill="#0f1e3d">$499</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Enterprise is custom priced.</text>
</svg>

## Responsible use

> **Note:** Labels are only as fair as the people who make them. If your annotators share the same blind spot, the model learns it. Check labelled data for bias before training, especially on anything that affects hiring, lending, policing or medical decisions.

Do not use Label Studio to label personal data without a legal basis, and keep sensitive data on the self-hosted edition where it never leaves your network. Make sure annotators know what they are labelling and give them a way to flag harmful or disturbing content. Check exported labels before training, and keep a record of who labelled what, so a bad batch can be traced and fixed.

## Label Studio vs alternatives

**Roboflow** is the computer vision specialist. It hosts datasets, augments images and trains models in one place, which Label Studio does not do. Pick Roboflow when every task is an image. Pick Label Studio when the work mixes text, audio and video, or when you need the data to stay on your own servers.

**Hugging Face** is where models and datasets live, not a labeller. You can load a public dataset from Hugging Face into Label Studio in a few clicks, and the two work well together. Hugging Face does not replace the labelling interface itself.

**LangSmith** is for watching and testing LLM applications after they are built. Label Studio is for building the labelled data that trains and evaluates them. Teams often use both: Label Studio makes the evaluation set, LangSmith runs it against the live application.

### Compare at a glance

| | Label Studio | Roboflow | Hugging Face | LangSmith |
|---|---|---|---|---|
| Free plan | Yes, open source | Yes, free tier | Yes, free tier | Yes, free tier |
| Paid plans from | $99 a month (Starter Cloud) | $39 a month (Core) | $9 a month (PRO) | $39 a month (Plus) |
| Best for | Mixed data labelling, LLM evaluation | Computer vision datasets | Models and datasets | LLM app testing |
| Self-hosted | Yes, free | No | Partial, open source tools | No, Enterprise only |
| Data types | Text, image, audio, video, time series | Image and video only | Text, image, audio, video | LLM traces and prompts |
| Pre-labelling | Yes, ML backend | Yes, auto-label | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Label Studio in action

Two videos, both checked 6 December 2026:

- **Installing Label Studio Plus Overview of Basic Features** (YouTube). A walkthrough of installing Label Studio and the main features of the labelling interface. [Watch on YouTube](https://www.youtube.com/watch?v=A0cob_f5BmM)
- **Auto-labeling Image Tasks with Label Studio** (YouTube, HumanSignal). How to use LLM prompts to pre-label image captions, with a human reviewing the results. [Watch on YouTube](https://www.youtube.com/watch?v=v7xv_30mhTM)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, data types, installation, Starter Cloud pricing, pre-labelling, LLM as a judge, offline use, export formats, the vendor and Roboflow.

## Source

Facts and prices checked 6 December 2026 against the official Label Studio and HumanSignal sites as reported by independent pricing roundups dated November 2026. Re-check on the official site before publishing: https://labelstud.io
