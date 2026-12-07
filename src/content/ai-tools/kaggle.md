---
id: AIT-0240
title: Kaggle
slug: kaggle
description: "Kaggle is Google's free platform for data science competitions, public datasets and cloud notebooks with free GPUs and TPUs. No paid plan exists."
category: ai-coding-tools
topics: [data-science, competitions, notebooks]
entities: [kaggle, google]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Kaggle free?
    a: "Yes. Kaggle is completely free, including its notebooks, datasets, competitions and GPU and TPU access. There is no paid plan. A verified phone number is needed before GPUs and internet access work."
  - q: How much free GPU time does Kaggle give?
    a: "About 30 GPU hours a week, with two NVIDIA T4 cards, plus about 20 TPU hours a week. The quota resets on Saturday at 00:00 UTC. One session runs for up to 12 hours on GPU and 9 hours on TPU."
  - q: What happened to the Kaggle P100 GPU?
    a: "Kaggle retired the NVIDIA Tesla P100 on 15 September 2026. Notebooks that ask for a P100 now run on the two T4 GPUs instead. The free TPU is now a TPU v5e-8."
  - q: What is a Kaggle competition?
    a: "A contest where you build a model on a training dataset and submit predictions for a test set. A public leaderboard scores your work. Beginner contests include Titanic, House Prices and Digit Recognizer."
  - q: Can I use Kaggle notebooks without a GPU?
    a: "Yes. CPU notebooks are free with 4 cores and about 30 GB of RAM. You turn the GPU or TPU on under Settings, then Accelerator, when your code needs it."
  - q: How big can a Kaggle dataset be?
    a: "Each dataset can be up to 200 GB, and your private datasets are capped at 200 GB in total. Public datasets attach to a notebook in one click under the /kaggle/input/ folder."
  - q: Can a Kaggle notebook run on a schedule?
    a: "Yes. Save and Run All runs the whole notebook as its own session, and notebooks can be set to rerun daily, weekly or monthly. Interactive sessions stop after about 20 minutes idle."
  - q: What is Kaggle Learn?
    a: "Kaggle Learn is a set of short free hands-on courses in Python, pandas, data visualisation and machine learning. Each one runs in the browser with exercises in a notebook."
  - q: Does Kaggle work for team projects?
    a: "Yes, up to a point. You can share notebooks and datasets, fork other people's public work and discuss in forums. It is not a private team workspace, and private datasets have the 200 GB total cap."
  - q: What is the difference between Kaggle and Google Colab?
    a: "Both are free Google notebook services. Kaggle publishes a clear weekly GPU quota of about 30 hours, keeps 20 GB of files and can schedule runs. Colab is quicker to open from Google Drive and has paid plans for faster GPUs, but its free limits are unpublished."
vendor: Google
officialUrl: https://www.kaggle.com
pricing:
  free: true
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [google-colab, hugging-face, deepnote]
kind: tool
---

## Summary

Kaggle is Google's free home for data science. It combines public datasets, cloud notebooks with free GPUs and TPUs, machine learning competitions and short courses in one place. There is no paid plan at all, which makes it the most generous free GPU notebook service you can open in a browser.

## Key facts

| | |
|---|---|
| What it does | Data science competitions, public datasets, cloud notebooks and free courses |
| Vendor | Google |
| Free plan | Yes, everything is free, no paid plan exists |
| Paid plans from | None |
| Free GPU | Two NVIDIA T4 cards, about 30 hours a week |
| Free TPU | TPU v5e-8, about 20 hours a week |
| Platforms | Web |
| Official site | https://www.kaggle.com |
| Facts checked on | 6 December 2026 |

## What is Kaggle?

Kaggle is where data scientists practise in public. It started in 2010 as a competition platform and Google bought it in 2017. Today it has four parts that work together: competitions, datasets, notebooks and courses.

A competition gives you a training dataset and asks you to predict something, like which Titanic passengers survived, or what a house will sell for. You build a model, submit predictions, and a leaderboard scores you against everyone else. Winning is hard, but the real value is the public notebooks: thousands of people publish their full working code, so a beginner can read exactly how a good solution was built.

The notebooks are Jupyter notebooks that run in Kaggle's cloud. They come with Python, pandas, scikit-learn, TensorFlow and PyTorch already installed, and a public dataset attaches in one click. You can turn on a free GPU or TPU, and the notebook keeps 20 GB of saved files between sessions.

Kaggle is not a general cloud service. It is a learning and competition platform with a free GPU attached. It does not host web apps, run databases or deploy models to production.

> **Tip:** Before you spend a single GPU hour, read the top public notebooks for your competition. The best ones explain the data, not just the model, and that is where most of the score comes from.

## Features

1. **Competitions.** Featured, research and beginner contests with public leaderboards, prize money on some, and medals and titles for top finishers.
2. **Public datasets.** Hundreds of thousands of datasets, from classic teaching sets to real world data, each with a preview and a one click attach to notebooks.
3. **Cloud notebooks.** Free Jupyter notebooks with 4 CPU cores, about 30 GB of RAM and 20 GB of saved disk, plus free GPU and TPU accelerators.
4. **Free GPU and TPU.** Two NVIDIA T4 cards for about 30 hours a week, and a TPU v5e-8 for about 20 hours a week, with the quota resetting every Saturday.
5. **Kaggle Learn.** Short free courses in Python, pandas, visualisation, machine learning and deep learning, each with hands-on exercises.
6. **Models and code sharing.** Publish notebooks, fork other people's work, and discuss approaches in forums where grandmasters answer questions.

## Use cases

1. **Learning data science.** A beginner takes the free Python and pandas courses, then works through the Titanic competition end to end.
2. **Practising machine learning.** A student trains a model on a public dataset, reads the top notebooks, and improves the score step by step.
3. **Trying a GPU model.** A developer tests a small neural network on two free T4 cards without renting cloud hardware.
4. **Finding data for a project.** A researcher downloads a public dataset, or attaches it to a notebook in one click, instead of scraping it.
5. **Building a portfolio.** A job seeker publishes clean, well explained notebooks that show real work to employers.
6. **Benchmarking a model.** A team runs the same notebook on a public dataset to compare two approaches on identical data.
7. **Running a scheduled notebook.** An analyst sets a notebook to rerun weekly, refreshing a report from a dataset that updates.
8. **Learning from grandmasters.** A newcomer studies winning solutions in forums and notebooks to learn feature engineering and validation.

## Best for

1. **Beginners in data science.** Free courses, free notebooks and beginner competitions make it the cheapest place to start.
2. **Students.** A free GPU, public datasets and no setup mean coursework can run in a browser.
3. **Competition players.** Leaderboards, medals and titles reward real skill, and the community shares working code.
4. **Anyone without a GPU.** About 30 free GPU hours a week beats buying hardware for small experiments.

## How to use Kaggle

1. **Create an account.** Sign up at kaggle.com with a Google account or email. Verify your phone number to unlock GPUs and internet access in notebooks.
2. **Take one short course.** Open Kaggle Learn and finish the Python course, or pandas if you already know Python. Each exercise runs in the browser.
3. **Open a notebook.** Go to Code, then New Notebook. Write Python in the cells and run them. A dataset attaches under `/kaggle/input/`, so loading it is one line of pandas.
4. **Turn on the GPU.** Under Settings, then Accelerator, choose GPU T4 x2 or TPU. Check what you got with `nvidia-smi` in a cell, and watch your hours with `kaggle quota`.
5. **Join a beginner competition.** Start with Titanic or House Prices. Read the top public notebooks, build your own model, and submit predictions to see your score.

## How to get the best results

1. **Spend GPU hours on training, not exploring.** Do your data exploration on CPU, then switch the accelerator on only when you train a model. The quota lasts much longer.
2. **Save your work in /kaggle/working.** Only that folder is saved between sessions. Anything else is scratch space and disappears when the session ends.
3. **Use Save and Run All for long jobs.** It runs the whole notebook as its own session and keeps going after you close the tab, within the 12 hour limit.
4. **Validate like the leaderboard does.** Split your data the same way the competition splits it, or your local score will lie to you.
5. **Read before you code.** The top notebooks for a competition usually explain the data better than any course. Copy the thinking, not just the code.

## Prompts to try

These three prompts are for working with a language model alongside your Kaggle notebook. Replace the bracketed parts with your own details.

1. **Understand a dataset.** "I am working with this Kaggle dataset: [paste dataset name and column list]. Explain what each column means, which ones are likely to predict [target], and what data quality problems I should check first." Good for the first hour with a new dataset.
2. **Plan a competition entry.** "I am entering the Kaggle [competition name] competition. My data has [rows] rows and these features: [list]. Suggest a modelling plan: which model to try first, how to validate, and two feature engineering ideas." Good for a starting plan before you write code.
3. **Debug a notebook error.** "This code in my Kaggle notebook fails with this error: [paste code and error]. Explain the cause in plain words and give a fixed version." Good for a fast second pair of eyes when you are stuck.

## Pros and cons

**Pros:** completely free with no paid plan, a published GPU quota of about 30 hours a week, huge public dataset library, beginner competitions and free courses, notebooks that schedule and run with the tab closed.

**Cons:** the GPU is shared, so in busy times you may wait in a queue. The 12 hour session limit and 20 GB disk cap rule out large training jobs. Phone verification is required for GPUs. It is not a deployment platform, and private datasets are capped at 200 GB in total.

## Pricing

Kaggle is free. There is no paid plan, no subscription and no per-hour charge. Prices checked 6 December 2026.

- **Free, $0.** Everything is included: notebooks, datasets, competitions, courses, models and community. The free GPU is two NVIDIA T4 cards for about 30 hours a week, and the free TPU is a TPU v5e-8 for about 20 hours a week.
- **Extra GPU hours, $0.** An experimental promotion links a Colab Pro or Pro+ subscription to a Kaggle account for an extra 15 or 30 GPU hours a week. That promotion is run by Google and may change, so check your account settings for the current offer.

The weekly quota resets on Saturday at 00:00 UTC. Your exact quota and what is left of it are in your account settings.

### Free weekly compute at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Kaggle free weekly compute: GPU hours 30, TPU hours 20, longest session 12 hours, saved disk 20 GB">
<title>Kaggle free weekly compute</title>
<text x="0" y="22" font-size="13" fill="#0f1e3d">GPU hours</text>
<rect x="110" y="10" width="300" height="18" fill="#2563eb" />
<text x="416" y="22" font-size="14" fill="#0f1e3d">30 / week</text>
<text x="0" y="62" font-size="13" fill="#0f1e3d">TPU hours</text>
<rect x="110" y="50" width="200" height="18" fill="#2563eb" />
<text x="316" y="62" font-size="14" fill="#0f1e3d">20 / week</text>
<text x="0" y="102" font-size="13" fill="#0f1e3d">Max session</text>
<rect x="110" y="90" width="120" height="18" fill="#2563eb" />
<text x="236" y="102" font-size="14" fill="#0f1e3d">12 h</text>
<text x="0" y="142" font-size="13" fill="#0f1e3d">Saved disk</text>
<rect x="110" y="130" width="200" height="18" fill="#7c3aed" />
<text x="316" y="142" font-size="14" fill="#0f1e3d">20 GB</text>
<text x="0" y="170" font-size="12" fill="#64748b">Free weekly allowances, checked 6 December 2026. Units differ per bar, as labelled.</text>
</svg>

## Responsible use

> **Note:** Kaggle notebooks run code other people wrote, and public datasets can contain personal data. Never run a notebook that asks for your password or API keys, and check a dataset's licence and contents before you use it in a real project.

Do not upload personal data about other people to a public dataset or notebook. Do not use competition data outside the competition's rules, and do not create multiple accounts to get more GPU hours. Check any dataset for bias before you train on it, and credit the people who made the data you use.

## Kaggle vs alternatives

**Google Colab** is the other free Google notebook. It opens faster from Google Drive and has paid plans for faster GPUs, but its free limits are unpublished and it cannot schedule runs. Kaggle publishes its quota, keeps 20 GB of files and runs notebooks on a schedule, so it is the more predictable free option.

**Hugging Face** is where models and datasets are hosted, with Spaces for demos and Inference Endpoints for serving. It is a model hub, not a competition platform. You will often use both: find a model on Hugging Face, then test it in a Kaggle notebook.

**Deepnote** is a collaborative notebook for teams, with real-time editing and a nicer interface for shared work. Kaggle wins for learning and competitions, with its free GPU quota and public datasets. Deepnote wins when a team needs to edit one notebook together.

### Compare at a glance

| | Kaggle | Google Colab | Hugging Face | Deepnote |
|---|---|---|---|---|
| Free plan | Yes, everything free | Yes, free tier | Yes, free tier | Yes, free tier |
| Paid plans from | None | $9.99 a month (Pro) | $9 a month (PRO) | $39 a month (Pro, per editor) |
| Best for | Competitions, free GPU, learning | Quick notebooks from Drive | Models and datasets | Team notebooks |
| Free GPU | Two T4s, about 30 h a week | One T4, quota unpublished | None, pay per use | Limited free GPU |
| Scheduled runs | Yes, daily, weekly, monthly | No, removed March 2026 | No | Yes |
| Files kept | 20 GB saved disk | None on the machine, use Drive | Datasets hosted | Project files kept |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Kaggle in action

Two videos, both checked 6 December 2026:

- **How to Get Started with Kaggle, Beginner's Guide to Kaggle** (YouTube). A beginner friendly walkthrough of the account, datasets, notebooks and your first competition. [Watch on YouTube](https://www.youtube.com/watch?v=L06VjxRv7Lg)
- **Kaggle Data Science Competition Course, Solve Three Challenges Step by Step** (YouTube, freeCodeCamp). A two hour course that works through three competitions from data exploration to leaderboard submission. [Watch on YouTube](https://www.youtube.com/watch?v=BV03sQ0srcU)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, GPU hours, the retired P100, competitions, CPU notebooks, dataset size, scheduled runs, Kaggle Learn, team projects and Google Colab.

## Source

Facts checked 6 December 2026 against Kaggle's notebook and GPU documentation as reported by independent guides dated October and November 2026. Re-check on the official site before publishing: https://www.kaggle.com
