---
id: AIT-0241
title: Google Colab
slug: google-colab
description: "Google Colab is Google's free cloud notebook for Python and machine learning with free GPU and TPU access. Paid plans from $9.99 a month."
category: ai-coding-tools
topics: [notebooks, machine-learning, python]
entities: [google-colab, google]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Google Colab free?
    a: "Yes. The free tier gives you a cloud notebook with a T4 GPU and a TPU when one is available, for sessions of up to 12 hours. Google does not publish the exact free usage limits."
  - q: How much does Colab Pro cost?
    a: "Colab Pro costs $9.99 a month in the US and gives 100 compute units a month. Colab Pro+ costs $49.99 a month and gives 600 compute units, priority GPUs and background execution."
  - q: What is a compute unit in Colab?
    a: "A compute unit is Colab's currency for machine time. Faster GPUs use units faster: 100 units buy roughly 80 to 90 hours on a T4 or about 18 hours on an A100, measured by independent users in 2026. Google does not publish a rate table."
  - q: How long can a Colab session run?
    a: "Free sessions run for at most 12 hours and disconnect after about 90 minutes idle. Pro and Pro+ sessions run for up to 24 hours, and only Pro+ keeps running with the browser closed."
  - q: Which GPUs does Colab give you?
    a: "The free tier gives a T4 GPU when one is available. Paid plans can get L4 and A100 GPUs. The H100 and the G4, an RTX PRO 6000 with 96 GB, are Pro+ only since August 2026. No GPU is guaranteed."
  - q: Do compute units expire?
    a: "Yes. Compute units expire 90 days after they are issued, whichever plan they came from. Check your balance in the notebook under Tools, then View resources."
  - q: Can Colab run notebooks on a schedule?
    a: "No. Google switched scheduling off in consumer Colab in March 2026. If you need scheduled runs, Kaggle notebooks can rerun daily, weekly or monthly."
  - q: How do I save my work in Colab?
    a: "Notebooks are stored in Google Drive, and you can share them like Google Docs. Mount Drive in a cell with drive.mount, and your files stay in Drive when the machine is recycled."
  - q: Is Colab included in Google AI Pro?
    a: "Yes. Google AI Pro at $19.99 a month and Google AI Ultra at $99.99 a month and above bundle Colab compute units with Gemini access, NotebookLM and Google One storage. Paying for both can duplicate the same benefits."
  - q: What is the difference between Colab and Kaggle?
    a: "Colab opens faster from Google Drive and has paid plans for faster GPUs, but its free limits are unpublished. Kaggle publishes a clear weekly GPU quota of about 30 hours, keeps 20 GB of files and can schedule runs."
vendor: Google
officialUrl: https://colab.research.google.com
pricing:
  free: true
  from: 9.99
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [kaggle, hugging-face, deepnote]
kind: tool
---

## Summary

Google Colab is Google's free cloud notebook for Python and machine learning. You open a notebook in your browser, write code, and run it on Google's hardware, including a free GPU or TPU, with nothing to install. Paid plans from $9.99 a month buy more compute and longer sessions.

## Key facts

| | |
|---|---|
| What it does | Cloud Jupyter notebooks for Python and machine learning, with free GPU and TPU |
| Vendor | Google |
| Free plan | Yes, free tier with T4 GPU and TPU when available |
| Paid plans from | $9.99 a month (Colab Pro, 100 compute units) |
| Longest free session | 12 hours |
| Platforms | Web |
| Official site | https://colab.research.google.com |
| Facts checked on | 6 December 2026 |

## What is Google Colab?

Google Colab, short for Colaboratory, is a hosted Jupyter notebook service. You write Python in cells, run them, and see the output right in the browser. The difference from a notebook on your own computer is the hardware: Google runs your code on a cloud machine, and you can ask for a GPU or a TPU under Runtime, then Change runtime type.

The free tier is the reason most people open Colab. It gives a T4 GPU with about 15 GB of memory when one is available, and a TPU v5e-1, for sessions of up to 12 hours. Google does not publish how much free usage you get, and the limit moves with your recent use and overall demand. A session disconnects after about 90 minutes idle, and the machine is recycled when the session ends, so nothing is kept on it.

Colab is deeply tied to Google Drive. Notebooks live in Drive, you share them like Google Docs, and you mount Drive inside a notebook to read and write files. It comes with TensorFlow, PyTorch, pandas and most data science libraries already installed.

Colab is not a production platform. It is a notebook for learning, experimenting and prototyping. It does not host web apps, run jobs on a schedule, or guarantee a specific GPU.

> **Tip:** Run `!nvidia-smi` in a cell as soon as you connect. It tells you which GPU you actually got and how much memory is free, so you know whether your model will fit before you start training.

## Features

1. **Free GPU and TPU.** A T4 GPU and a TPU v5e-1 on the free tier, when available, with no setup and no card.
2. **Zero setup notebooks.** Python, TensorFlow, PyTorch and pandas are preinstalled. Open a notebook and start coding in seconds.
3. **Google Drive built in.** Notebooks live in Drive, files mount with one line of code, and sharing works like Google Docs.
4. **Compute units on paid plans.** Pro and Pro+ buy a monthly budget of compute units that spend faster on faster GPUs, with no reserved hardware.
5. **Background execution on Pro+.** Only Pro+ keeps a notebook running for up to 24 hours after you close the browser tab.
6. **Gemini in Colab.** Paid plans include an expanded Gemini allowance inside Colab, for code help and explanations while you work.

## Use cases

1. **Learning Python and machine learning.** A student opens a notebook, runs the examples and learns without installing anything.
2. **Trying a GPU model.** A developer tests a small neural network on a free T4 before deciding whether to rent hardware.
3. **Teaching a class.** A teacher shares one notebook link and every student runs the same code on the same hardware.
4. **Prototyping a model.** A data scientist builds a first version in Colab, then moves the working code to a production system.
5. **Running a small language model.** An engineer loads an open model on the free T4 and tests prompts before fine tuning.
6. **Analysing a spreadsheet.** An analyst uploads a CSV, explores it with pandas and charts, and shares the notebook with the team.
7. **Fine tuning on a budget.** A hobbyist buys Colab Pro for $9.99 a month and fine tunes a small model with about 80 to 90 T4 hours.
8. **Collaborating on a notebook.** Two people edit the same notebook at once, with comments and shared Drive files.

## Best for

1. **Beginners.** The fastest way to run Python with a GPU: open a link, sign in with Google, and code.
2. **Students and teachers.** Free notebooks that run anywhere, with no installs and easy sharing.
3. **Quick experiments.** A few GPU hours on a T4, without signing up for a cloud account.
4. **Google Drive users.** Notebooks, data and sharing all live in the Drive you already use.

## How to use Google Colab

1. **Open colab.research.google.com.** Sign in with any Google account. No card is needed for the free tier.
2. **Create a notebook.** Click New notebook, or open any `.ipynb` file from Drive or GitHub. The notebook opens in your browser.
3. **Pick your hardware.** Go to Runtime, then Change runtime type, and choose CPU, T4 GPU or TPU. Run `!nvidia-smi` in a cell to confirm the GPU.
4. **Mount Google Drive.** Run `from google.colab import drive` and then `drive.mount('/content/drive')` to read and save files that survive the session.
5. **Write and run code.** Type Python in a cell and press Shift and Enter to run it. Install extra packages with `!pip install`, and save the notebook to Drive when you finish.

## How to get the best results

1. **Save to Drive early.** Nothing on the Colab machine survives the session. Mount Drive first and write outputs there, or you will lose them.
2. **Check the GPU before training.** Run `!nvidia-smi` first. If you got a slower card than expected, restart the runtime and try again.
3. **Keep sessions short.** Free sessions cap at 12 hours and disconnect after about 90 minutes idle. Break long jobs into steps and save checkpoints to Drive.
4. **Watch your compute units.** On a paid plan, open Tools, then View resources, to see your balance and burn rate. An A100 spends units about five times faster than a T4.
5. **Do not rely on a specific GPU.** No GPU is guaranteed, even on paid plans. Write code that checks the hardware and adapts, instead of assuming an A100.

## Prompts to try

These three prompts are for working with a language model alongside your Colab notebook. Replace the bracketed parts with your own details.

1. **Explain a notebook error.** "This code in my Google Colab notebook fails with this error: [paste code and error]. Explain the cause in plain words and give a fixed version that runs on a T4 GPU." Good for a fast fix when you are stuck.
2. **Plan a training run.** "I want to fine tune [model name] on [dataset] in Google Colab Pro with 100 compute units. Tell me if it fits in a T4 with 15 GB, how long it should take, and what to save to Drive as checkpoints." Good for a budget check before you spend units.
3. **Turn a notebook into a report.** "Summarise the results of this Colab notebook in plain English for a non technical manager: [paste key outputs]. Include the main finding, one number that matters, and one limitation." Good for sharing results with people who do not code.

## Pros and cons

**Pros:** free GPU and TPU with no setup, notebooks live in Google Drive, preinstalled libraries, easy sharing and collaboration, paid plans from $9.99 a month.

**Cons:** free usage limits are unpublished and change, no GPU is guaranteed, free sessions cap at 12 hours with a 90 minute idle disconnect, nothing is saved on the machine, and scheduling was removed from consumer Colab in March 2026.

## Pricing

Google Colab has a free tier and three paid options, plus bundled Google AI plans. Prices checked 6 December 2026.

- **Free, $0.** A T4 GPU and a TPU when available, sessions of up to 12 hours, about 90 minutes idle disconnect. Usage limits are dynamic and unpublished.
- **Pay As You Go, $9.99 per 100 compute units.** One-off purchase, no subscription. Also sold as 500 units for $49.99. Faster GPUs and a standard Gemini allowance, no background execution.
- **Colab Pro, $9.99 a month.** 100 compute units a month, faster GPUs and high memory machines when available, larger Gemini quota, sessions up to 24 hours.
- **Colab Pro+, $49.99 a month.** 600 compute units a month, priority for premium GPUs, background execution for up to 24 hours, the largest Gemini quota. The H100 and G4 GPUs are Pro+ only.
- **Google AI Pro, $19.99 a month.** Bundles a monthly compute unit allotment with Gemini 4 Pro access, NotebookLM Pro and Google One storage. Google AI Ultra at $99.99 a month and above bundles more.

Compute units expire 90 days after they are issued. Independent measurements from 2026 put 100 units at roughly 80 to 90 hours on a T4 and about 18 hours on an A100. Google does not publish a rate table.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Google Colab monthly prices: Free 0 dollars, Pro 9.99 dollars, Pro+ 49.99 dollars">
<title>Google Colab monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="50" width="60" height="18" fill="#2563eb" />
<text x="136" y="62" font-size="14" fill="#0f1e3d">$9.99</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Pro+</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$49.99</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Pay As You Go is $9.99 per 100 units.</text>
</svg>

## Responsible use

> **Note:** A Colab notebook runs on a shared machine that Google recycles. Never put passwords, API keys or private customer data in a notebook you share, and never paste a secret into a cell. Use environment variables or a secrets manager instead.

Do not use Colab to mine cryptocurrency or to run workloads that break Google's terms, and do not share a notebook that contains personal data about other people. Check any dataset's licence before you use it, and remember that free GPU access is a shared resource: long idle sessions take capacity from other learners.

## Google Colab vs alternatives

**Kaggle** is the other free Google notebook, and the more predictable one. It publishes a weekly GPU quota of about 30 hours, keeps 20 GB of files and can schedule runs. Colab is quicker to open from Drive and has paid plans for faster GPUs, but its free limits are unpublished.

**Hugging Face** is where models live. You will often download a model from Hugging Face and run it in Colab, or demo it in a Space. Hugging Face does not give you a free GPU notebook, so it complements Colab rather than replacing it.

**Deepnote** is a collaborative notebook built for teams, with real-time editing, scheduled runs and shared apps. Colab wins for a quick free GPU and Drive integration. Deepnote wins when a team needs to edit one notebook together and run it on a schedule.

### Compare at a glance

| | Google Colab | Kaggle | Hugging Face | Deepnote |
|---|---|---|---|---|
| Free plan | Yes, free tier | Yes, everything free | Yes, free tier | Yes, free tier |
| Paid plans from | $9.99 a month (Pro) | None | $9 a month (PRO) | $39 a month (Pro, per editor) |
| Best for | Quick GPU notebooks from Drive | Competitions, free GPU, learning | Models and datasets | Team notebooks |
| Free GPU | One T4, quota unpublished | Two T4s, about 30 h a week | None, pay per use | Limited free GPU |
| Longest session | 12 h free, 24 h paid | 12 h GPU, 9 h TPU | Not applicable | Depends on plan |
| Scheduled runs | No, removed March 2026 | Yes, daily, weekly, monthly | No | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Google Colab in action

Two videos, both checked 6 December 2026:

- **Getting Started with Google Colab, Your Quick Start Guide for LLM Work** (YouTube, ReadyTensor). Set up Colab, check GPU access, mount Google Drive and run your first LLM experiment. [Watch on YouTube](https://www.youtube.com/watch?v=Wfo7BVetk5w)
- **Google Colab Tutorial for Beginners** (YouTube, Studyopedia). A full beginner course: first program, pandas and NumPy, libraries, GPU and TPU runtime types, files and sharing. [Watch on YouTube](https://www.youtube.com/watch?v=iMlMfrXJYSg)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free tier, Colab Pro pricing, compute units, session length, GPU types, expiring units, scheduling, saving work, Google AI Pro and Kaggle.

## Source

Facts and prices checked 6 December 2026 against Google's Colab pricing page and FAQ as reported by independent pricing guides dated November and December 2026. Re-check on the official site before publishing: https://colab.research.google.com
