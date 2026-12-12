---
id: AIT-0923
title: Argilla
slug: argilla
description: "Argilla is a free open source tool to curate datasets and collect human feedback for NLP and LLM projects, with a Python SDK and web UI."
category: ai-industry-tools
subcategory: Data Curation
topics: [dataset curation, human feedback, data annotation, llm evaluation]
entities: [argilla, hugging face]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Argilla free?"
    a: "Yes. Argilla is open source under the Apache License 2.0. You can deploy it for free on the Hugging Face Hub or run it yourself with Docker."
  - q: "What is Argilla used for?"
    a: "Argilla is used to build and curate datasets and collect human feedback for text classification, named entity recognition, RAG, preference tuning and multimodal projects."
  - q: "Who owns Argilla?"
    a: "Argilla joined Hugging Face in June 2024. The code remains open source, and the tool works closely with the Hugging Face Hub."
  - q: "Is Argilla still maintained?"
    a: "The project README says the original authors have moved on to new projects. No new features are planned, but bug fixes and patches will be published as needed."
  - q: "Does Argilla need coding?"
    a: "Some coding helps. You install the Python SDK with pip and define datasets in Python, while annotators work in the web interface."
  - q: "Can Argilla collect preference data for RLHF or DPO?"
    a: "Yes. You can ask people to rank or choose between model answers and export that preference data for later training work. Argilla collects the feedback. It does not train the model for you."
  - q: "What is semantic search in Argilla?"
    a: "Semantic search helps you find records by meaning rather than exact words, using vectors stored with the records. It helps you explore a dataset and find similar examples."
  - q: "Can I use Argilla with the Hugging Face Hub?"
    a: "Yes. You can deploy Argilla on the Hub, import datasets from the Hub, and push Argilla datasets back to the Hub with their settings and records."
  - q: "Can Argilla handle images?"
    a: "Argilla supports multimodal projects such as text to image work, as well as text and chat data. Check the current docs for the field types your task needs."
  - q: "What are the main limits of Argilla?"
    a: "You must host and look after your own deployment, some setup needs Python, and the project is in maintenance mode with no new features planned."
vendor: Hugging Face
officialUrl: https://argilla.io
pricing:
  free: true
platforms: [web, python, docker]
factsCheckedOn: 2026-12-12
alternatives: [label-studio, roboflow, evidently-ai]
kind: tool
---

## Summary

Argilla is a free open source tool for building high quality datasets. AI engineers set up a dataset in Python, and domain experts review records in a web interface and answer questions about each one. Teams use it to label text, check model answers, rank responses and clean data before training. It joined Hugging Face in June 2024. The project README says the original authors have moved on and no new features are planned, with bug fixes as needed, so plan for maintenance mode.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Dataset curation and human feedback collection |
| Vendor | Hugging Face |
| Licence | Apache License 2.0 |
| Free use | Yes, deploy on the Hugging Face Hub or with Docker |
| Main tasks | Text classification, named entity recognition, RAG review, preference tuning, multimodal review |
| Interfaces | Web interface and Python SDK |
| Current status | Maintenance mode, bug fixes and patches as needed, no new features planned |
| Official site | https://argilla.io |
| Facts checked on | 12 December 2026 |

## What is Argilla?

Argilla is a collaboration tool for AI engineers and domain experts building high quality datasets. Engineers define the dataset, its fields and its questions in code. Experts then open the web interface, read each record, and submit answers that become training or evaluation data.

The docs name text classification, named entity recognition, retrieval augmented generation, preference tuning and text to image work.
Argilla joined Hugging Face in June 2024. You can deploy Argilla on the Hugging Face Hub, install the Python SDK with pip, import datasets from the Hub, and push finished datasets back with their settings and records.

Argilla is not a model and does not train anything. It is not a managed labelling service either. You bring the data, questions and people. Argilla gives you the structure, interface and export path.
In December 2026 the GitHub README says the original authors have moved on, the codebase is mature and stable, no new features will be added, and bug fixes will be published as needed. The docs are live and you can still deploy it for free, but test your workflow before building a long term process on it.

## Features

1. **Datasets, records and questions.** Each record is one item to review. Fields show content, questions define the answers needed, and guidelines explain the task. Question types cover labels, ratings, rankings, text spans and free text.
2. **Annotation interface with queues.** Annotators work through records in a focus view or a bulk list view. Records move between pending, draft, submitted and discarded queues, so a team can see progress. Keyboard shortcuts speed up simple tasks.
3. **Model suggestions.** Records can carry model suggestions as prefilled answers, with a confidence score when provided. Annotators accept or correct them. This turns labelling into faster review.
4. **Filters, keyword search and semantic search.** Search and filters find the examples that matter. Semantic search uses record vectors to find similar items by meaning.
5. **Python SDK and Hub import and export.** Install the SDK with pip, connect to your server, and create datasets and records from Python. Datasets move to and from the Hub, disk or Python objects.
6. **Users, workspaces and guidelines.** Users and workspaces keep teams and projects separate. Annotation guidelines live with the dataset, where annotators can open them while they work.

## Use cases

1. **Cleaning a training dataset.** A team filters a large dataset, spots bad examples, and removes or corrects them before fine tuning.
2. **Collecting preference data.** Reviewers choose the better of two chatbot answers. Exported pairs can feed DPO or reward model work in an RLHF pipeline.
3. **Checking RAG answers.** Experts rate whether retrieved answers are correct and supported by sources.
4. **Text classification.** Support staff label messages by topic or urgency, correcting model suggestions.
5. **Named entity recognition.** Annotators mark names, places and organisations using span questions.
6. **Evaluating a new model version.** Reviewers rank answers from two model versions.
7. **Reviewing multimodal output.** Reviewers rate images or text and image pairs for quality and fit to the prompt.
8. **Building an open dataset with a community.** Deploy Argilla on the Hub, open a task to contributors, then push the dataset back to the Hub.

## Best for

1. **AI engineers who work in Python.** Dataset setup is code, records load from Python, and exports return to Python.
2. **Teams already on Hugging Face.** Hub deployment and dataset import and export remove much of the setup work.
3. **LLM teams that need human feedback.** Preference ranking, answer rating and RAG review are core uses in the docs.
4. **Projects that need to own their data.** The code is open source and you can run it with Docker on infrastructure you control.

## How to use Argilla

1. **Deploy the server.** Deploy free on the Hugging Face Hub, or run it with Docker on your own server.
2. **Install the Python SDK.** Run pip install argilla and connect the client to your server with your API key.
3. **Define the dataset.** Set the fields, questions and guidelines in Python.
4. **Load records and invite annotators.** Log records from a list, dictionary or Hub dataset, add suggestions if you have them, and share the workspace.
5. **Review, export and iterate.** Check disagreements and export records to Python, disk or the Hub.

## How to get the best results

1. **Write guidelines with examples.** Show worked examples, including a hard case.
2. **Start with a small pilot.** Label a few hundred records, check disagreement, and fix questions before scaling.
3. **Use suggestions, but audit them.** People tend to accept model suggestions.
4. **Filter for the examples that teach you most.** Find rare cases, low confidence predictions and near duplicates with search and filters.
5. **Export early and often.** Push a copy to the Hub or disk at each milestone.

## Prompts to try

Argilla itself is not a chatbot, so these prompts help you prepare the work around it. Paste them into your usual AI assistant and replace the bracketed parts.

1. **Draft annotation guidelines.** "Write annotation guidelines for labelling [type of text] into these categories: [list]. Include a definition, two examples and one hard case for each category." Good for a clear first draft.
2. **Design review questions.** "I need humans to judge chatbot answers about [topic]. Suggest five questions with rating scales that cover correctness, completeness and tone." Good for planning a dataset.
3. **Write a preference rubric.** "Write a short rubric for choosing the better of two AI answers to [type of question]. Cover accuracy, helpfulness and safety, in plain words." Good for RLHF or DPO data collection.
4. **Plan a pilot.** "Plan a pilot annotation round for [number] records with [number] reviewers. Include checks for disagreement and a list of fixes to make before scaling." Good for avoiding wasted labelling.

## Pros and cons

**Pros:** free and open source under the Apache License 2.0, built for human feedback on NLP and LLM data, a clean split between Python setup and web annotation, model suggestions that speed up review, semantic search and filters for exploring data, and close integration with the Hugging Face Hub for deployment and dataset sharing.

**Cons:** the project is in maintenance mode, with no new features planned and only bug fixes and patches promised. You host and maintain your own deployment unless you use the Hub route. Setup needs Python skills, so it is not a no code tool for the person creating the dataset. You must also find and manage your own annotators. Argilla gives you the workspace, not the workforce.

## Pricing

Argilla is free. The code is open source under the Apache License 2.0, and the official docs say you can deploy it for free on the Hugging Face Hub or with Docker. There is no Argilla subscription price to list, so this page does not invent one.

Free software still has costs around it. You pay for your own server and its upkeep, or check current Hugging Face terms for Hub resources. You also pay for annotator time. Budget for people and hosting, not a licence.

## Responsible use

Feedback data can contain private material. Keep it on infrastructure you control, limit workspace access, remove personal details where you can, and let annotators skip harmful content.

Treat labels as human judgement, not ground truth. Keep guidelines with the dataset, check for bias in who was asked, and state how a published dataset was collected.

## Argilla vs alternatives

**Label Studio** is a general data labelling tool that covers many data types, including text, images, audio and video. Argilla is narrower and deeper for text, chat and LLM feedback, with a Python first workflow.

**Roboflow** focuses on computer vision. It helps teams label images, manage vision datasets and train and deploy vision models. Argilla is the better fit for text and chat feedback.

**Evidently AI** focuses on evaluating and monitoring machine learning and LLM systems, with reports and tests on model behaviour. Argilla sits earlier in the loop, collecting the feedback that evaluation and training depend on.

### Compare at a glance

| Feature | Argilla | Label Studio | Roboflow | Evidently AI |
| --- | --- | --- | --- | --- |
| Main focus | Dataset curation and human feedback | General data labelling | Computer vision datasets | Model evaluation and monitoring |
| Best data types | Text, chat and multimodal records | Text, image, audio and video | Images and video | Model outputs and metrics |
| Setup style | Python SDK and web interface | Web interface with project setup | Web platform for vision work | Python library and reports |
| Free use | Yes, open source, Apache License 2.0 | Yes, open source edition | Free tier, check current terms | Yes, open source library |
| Hugging Face Hub link | Built in deployment and dataset sharing | Not the main path | Not the main path | Not the main path |
| Current status | Maintenance mode, bug fixes only | Active project | Active product | Active project |

Check each official site before you commit, because features and terms change.

## Watch: Argilla in action

No verified video is listed here, because none was checked for this page. The official docs include a quickstart and a demo of the annotation interface. Start there, since the interface has changed across versions.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering free use, the licence, ownership, maintenance status, coding needs, preference data, semantic search, the Hugging Face Hub, image support and main limits.

## Source

Facts checked 12 December 2026 against the official Argilla documentation, the Hugging Face documentation on Argilla, the Argilla announcement about joining Hugging Face, and the project README on GitHub, which states the maintenance status. Official site: https://argilla.io
