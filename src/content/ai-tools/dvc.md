---
id: AIT-0973
title: DVC
slug: dvc
description: "DVC is a free open source tool that versions large data files and models alongside Git, with pipelines and experiments for machine learning teams."
category: ai-industry-tools
subcategory: MLOps
topics: [data-versioning, mlops, pipelines]
entities: [dvc, lakefs, git]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is DVC?"
    a: "DVC stands for Data Version Control. It is a free open source tool for data management, machine learning pipeline automation and experiment management, and it works alongside Git."
  - q: "Is DVC free?"
    a: "Yes. DVC is free open source software under the Apache 2.0 licence. You pay for your own storage and compute, and there is no public paid DVC price."
  - q: "Does DVC replace Git?"
    a: "No. DVC works with Git rather than replacing it. Git tracks code and small metafiles, while DVC tracks large data files and models in cache and remote storage."
  - q: "Where does DVC store large files?"
    a: "Large data and models live in a local cache and in remote storage that you control, such as Amazon S3, Google Cloud, Azure or a server reached over SSH."
  - q: "What are dvc.yaml and .dvc files?"
    a: "They are small metafiles and placeholder files that sit in Git. They record which version of a data file or model belongs with a given state of your code and pipeline."
  - q: "Which operating systems does DVC support?"
    a: "DVC is platform agnostic and runs on Linux, macOS and Windows. It is also language independent, so your project does not have to be written in one set language."
  - q: "How do I use DVC?"
    a: "You can use the command line interface, the VS Code extension or the Python API. Common commands include dvc init, dvc add, dvc push, dvc pull, dvc checkout and dvc repro."
  - q: "Who looks after DVC now?"
    a: "DVC was created by Iterative. lakeFS acquired the open source project in November 2025 and now stewards it."
  - q: "Can DVC version files in cloud storage?"
    a: "Yes. DVC supports cloud versioning through a version_aware remote, so versions held by the cloud storage itself can be tracked from your project."
  - q: "What does DVC cost to run?"
    a: "The software itself costs nothing. Your costs are the storage and compute you choose to use, which you pay to your own cloud or server provider."
vendor: lakeFS
officialUrl: https://s.dvc.org/user-guide
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [mlflow, clearml, knime]
kind: tool
---

## Summary

DVC, short for Data Version Control, is a free open source tool for machine learning teams. Git tracks code well but struggles with large data files and trained models. DVC tracks those large files, keeps them in storage you control, and records in Git which data and model version belongs with each code version. It also automates pipelines and manages experiments, so old results can be reproduced.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Data management, machine learning pipeline automation and experiment management |
| Vendor | lakeFS, which acquired the open source project in November 2025 |
| Created by | Iterative |
| Price | Free open source software under the Apache 2.0 licence |
| Your costs | Your own storage and compute |
| Works with | Git, which it complements rather than replaces |
| Remote storage | Amazon S3, Google Cloud, Azure, SSH servers and more |
| Interfaces | Command line, VS Code extension and Python API |
| Platforms | Linux, macOS and Windows |
| Official site | https://s.dvc.org/user-guide |
| Facts checked on | 12 December 2026 |

## What is DVC?

DVC versions the things Git was never designed to hold. A machine learning project has small code files and very large data and model files. Putting huge files into Git makes the repository slow for everyone. Leaving them outside version control means nobody can say which data produced which model.

DVC splits the job. Git tracks code as normal, plus small metafiles such as dvc.yaml and .dvc placeholder files. The large files live in a local cache and in remote storage you choose, such as Amazon S3, Google Cloud, Azure or an SSH server. Move to an older commit and DVC fetches the matching data, so code and data travel together through history.

DVC also automates pipelines and manages experiments. You describe stages such as preparing data, training and evaluating, and DVC reruns stages when inputs change. Experiment management helps you try variations and compare outcomes.

DVC was created by Iterative. In November 2025 lakeFS acquired the open source project and now stewards it. It stays free under the Apache 2.0 licence, runs on Linux, macOS and Windows, is language independent, and offers a command line, a VS Code extension and a Python API.

## Features

1. **Data and model versioning.** DVC tracks large data files and trained models outside Git while small metafiles inside Git record exactly which version belongs with each commit. You get a full history of your data without bloating your repository.
2. **Remote storage you control.** Large files live in a local cache and in remote storage such as Amazon S3, Google Cloud, Azure or an SSH server. Your data stays in accounts and infrastructure that belong to you.
3. **Pipeline automation.** You define the stages of your machine learning pipeline, and DVC works out which stages need to run again when data or code changes. The dvc repro command rebuilds what is out of date.
4. **Experiment management.** DVC helps you run variations of a project, compare results and keep track of what you tried. This makes it easier to explain why a model looks the way it does.
5. **Cloud versioning support.** With a version_aware remote, DVC can work with versions held by cloud storage itself. This suits teams whose data already lives in cloud buckets with versioning turned on.
6. **Several ways to work.** Use the command line for everyday tasks, the VS Code extension inside your editor, or the Python API from your own scripts. The tool runs on Linux, macOS and Windows and does not depend on one programming language.

## Use cases

1. **Reproducing an old result.** A data scientist returns to a model from three months ago. She checks out the old commit, runs dvc checkout, and gets the exact data and model that produced the original result.
2. **Sharing a dataset with a team.** A team keeps one large training dataset in cloud storage. Each member pulls the version recorded in Git, so everyone trains on the same data instead of passing copies around by hand.
3. **Tracking model versions.** A small company trains a new model every week. DVC records each model version beside the code and data that created it, so any version can be recovered and compared later.
4. **Automating a training pipeline.** A pipeline prepares data, trains a model and evaluates it. When the raw data changes, dvc repro reruns only the stages affected by the change, which saves time and compute.
5. **Comparing experiments.** A researcher tries several settings for a model. Experiment management keeps each attempt organised, so the winning setup is easy to find and the losing ones are not lost.
6. **Working across machines.** A developer starts work on a laptop and finishes on a cloud server. The code moves through Git, and dvc pull brings the matching data and models to the new machine.
7. **Auditing what changed.** A manager asks why model quality dropped last month. The team looks through Git history and the DVC metafiles to see exactly which data version and pipeline stage changed.
8. **Keeping a repository light.** A project with huge files stays fast to clone because Git only holds code and small metafiles. New joiners download large data from remote storage only when they need it.

## Best for

1. **Machine learning teams that already use Git.** DVC builds on habits your team already has. Code stays in Git, and DVC adds the missing piece for data and models.
2. **Data scientists who need reproducibility.** If you must show which data and settings produced a result, DVC records that link for you as part of normal work.
3. **Teams with large datasets or models.** When files are too big for Git, DVC keeps them in storage you control while history stays clean and clone times stay short.
4. **Organisations that want open source tooling.** DVC is free under the Apache 2.0 licence, runs on Linux, macOS and Windows, and does not lock your data into a vendor platform.

## How to use DVC

1. **Install DVC and open your project.** DVC runs on Linux, macOS and Windows. Open a project that is already tracked by Git, since DVC is designed to work with Git rather than replace it.
2. **Initialise DVC in the repository.** Run `dvc init` once. This sets DVC up inside your Git project so it can start tracking large files and pipelines.
3. **Add a large file to tracking.** Run `dvc add` followed by the path to your data file or model. DVC stores the file in its cache and creates a small placeholder file that you commit to Git.
4. **Connect remote storage and push.** Point DVC at remote storage you control, such as Amazon S3, Google Cloud, Azure or an SSH server, then run `dvc push` to upload the tracked files. Teammates run `dvc pull` to download them.
5. **Reproduce and check out versions.** Describe your pipeline stages, then run `dvc repro` to rebuild stages when inputs change. When you move to another Git commit, run `dvc checkout` to bring back the data and model versions that match that commit.

## How to get the best results

1. **Commit the metafiles every time.** The dvc.yaml and .dvc files are the record that links code to data. If you forget to commit them, your history has gaps and old results stop being reproducible.
2. **Push data when you push code.** A commit that points at data nobody else can download helps no one. Make dvc push part of the same habit as pushing your Git commits.
3. **Keep pipelines in clear stages.** Small stages with clear inputs and outputs make it easy for DVC to rerun only what changed. One giant stage forces full reruns and wastes compute.
4. **Choose remote storage early.** Decide where large files will live before the project grows. Moving storage later is possible, but starting with Amazon S3, Google Cloud, Azure or an SSH server that suits your team saves effort.
5. **Use experiments instead of loose copies.** When you try a variation, record it as an experiment rather than copying folders by hand. You keep a clean trail of what was tried and what worked.

## Prompts to try

These four prompts are ready to adapt. They work as requests to an AI assistant or as a checklist for your own setup. Replace the bracketed parts with your own details.

1. **Plan a first setup.** "I have a Git repository with a large dataset at [path] and I store files in [cloud storage]. Give me the DVC commands to initialise the project, track the dataset and push it to remote storage, step by step." Good for a first project.
2. **Design a pipeline.** "My machine learning project has these stages: [list stages]. Show me how to describe them as a DVC pipeline so that dvc repro only reruns stages whose inputs changed." Good for automation.
3. **Recover an old version.** "I checked out an old Git commit and my data files no longer match it. Explain which DVC commands bring back the data and model versions for this commit, and what to check if a file is missing." Good for troubleshooting.
4. **Compare experiment habits.** "My team copies folders for every model experiment. Explain how DVC experiment management would organise this instead, and what we should record for each run." Good for cleaning up a messy workflow.

## Pros and cons

**Pros:** DVC is free under the Apache 2.0 licence, works with Git instead of replacing it, and keeps large files in storage you control. It covers data versioning, pipelines and experiments in one tool, runs on Linux, macOS and Windows, and offers a command line, a VS Code extension and a Python API.

**Cons:** DVC expects comfort with Git and the command line. It does not host your data, so you set up and pay for your own storage and compute. Teams wanting a visual hosted platform may prefer another tool. Habits matter too, since uncommitted metafiles or unpushed data leave holes in history.

## Pricing

DVC is free. It is open source software released under the Apache 2.0 licence, and there is no public paid DVC price. You do not pay lakeFS to use the tool itself.

You pay for your own infrastructure. Large files sit in remote storage you choose, such as Amazon S3, Google Cloud, Azure or an SSH server, and pipeline runs use compute you provide. Costs depend on how much data you keep and how often you run pipelines, so decide early how many old versions you truly need.

## Responsible use

Before you push data to remote storage, check it holds no private customer records, passwords or other material that should stay inside your systems. Control who can access the bucket or server, since anyone with access can download stored versions. Old versions remain until you remove them, so plan retention and follow your organisation rules for sensitive data.

## DVC vs alternatives

**MLflow** is best known for tracking experiments and managing the model life cycle. Teams often reach for it when experiment records and model management are the main need. DVC starts from data versioning with Git and adds pipelines and experiments, so it suits teams whose first problem is large data and reproducibility.

**ClearML** offers a broader platform approach to experiment tracking and pipeline work. It may appeal to teams that want more of the workflow managed in one place. DVC is lighter and stays close to Git, with your data in storage you control.

**KNIME** is a visual analytics platform where work is built by connecting steps on a canvas. It suits analysts who prefer a visual approach over code. DVC is aimed at developers and data scientists who already work in Git and the command line.

### Compare at a glance

| Feature | DVC | MLflow | ClearML | KNIME |
| --- | --- | --- | --- | --- |
| Main focus | Data versioning, pipelines and experiments with Git | Experiment tracking and model life cycle | Experiment tracking and pipeline platform | Visual analytics workflows |
| Free option | Yes, free open source under Apache 2.0 | Check official site | Check official site | Check official site |
| Paid plans from | No public paid price, you pay your own storage and compute | Check official site | Check official site | Check official site |
| Best for | Git based teams with large data and models | Teams focused on experiment records | Teams wanting a broader managed platform | Analysts who prefer visual building |
| Platforms | Linux, macOS and Windows | Check official site | Check official site | Check official site |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: DVC in action

No verified video is linked on this page yet. The official DVC user guide at https://s.dvc.org/user-guide walks through data versioning, pipelines and experiments with worked examples, and it is the safest place to see the tool in action.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what DVC is, the free licence, how it works with Git, remote storage, metafiles, supported platforms, everyday commands, stewardship by lakeFS, cloud versioning and running costs.

## Source

Facts checked 12 December 2026 against the official DVC user guide and December 2026 readings. Re-check on the official site before publishing: https://s.dvc.org/user-guide
