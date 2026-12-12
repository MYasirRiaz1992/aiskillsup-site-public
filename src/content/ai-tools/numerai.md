---
id: AIT-0750
title: Numerai
slug: numerai
description: "Numerai is a free data science tournament where you build stock prediction models and can stake NMR on your scores. No subscription needed."
category: ai-finance-tools
subcategory: AI Investing Tournaments
topics: [investing, machine learning, data science]
entities: [numerai]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Numerai free?"
    a: "Yes. The dataset, submissions and scoring are free. Staking NMR is optional, and Numerai advises starting without staking."
  - q: "What is NMR?"
    a: "NMR is the Numerai utility token. You can stake it on your own predictions to earn more NMR when scores are positive, or lose part of it when scores are poor."
  - q: "What do I actually predict?"
    a: "You predict a target that measures future stock performance. In Classic v6 the target looks 60 business days ahead."
  - q: "How often are rounds?"
    a: "New live data is released each day from Tuesday to Saturday, and you submit predictions for the stocks in that live set."
  - q: "How is my model scored?"
    a: "On correlation with the target and on Meta Model Contribution, which measures how much your predictions improve the combined Meta Model."
  - q: "How long until I see results?"
    a: "Scores resolve slowly. Twenty day rounds resolve after about four weeks and sixty day rounds after about twelve weeks."
  - q: "Do I need to code?"
    a: "Yes, in practice. You train a model in a language such as Python and upload predictions through the site or the API. Official examples help you start."
  - q: "Does the hedge fund use my predictions?"
    a: "Only staked predictions are combined into the Meta Model that the Numerai hedge fund trades. Unstaked models are scored but not traded."
  - q: "Can I lose money on Numerai?"
    a: "Only if you stake. A poor score burns part of your staked NMR, and the token price itself can fall. Unstaked participation costs nothing."
  - q: "Is Numerai financial advice?"
    a: "No. It is a data science tournament. It does not tell you what to buy or sell for your own portfolio."
vendor: Numerai
officialUrl: https://numer.ai
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [kavout, nexustrade, tradytics]
kind: tool
---

## Summary

Numerai is a data science tournament for stock market prediction. Numerai gives you a free dataset, you build a machine learning model on it, and Numerai scores your predictions against real future returns. You can take part and get scored for free. Staking NMR, the Numerai token, is optional and is where money can be earned or lost.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Stock prediction tournament for machine learning models |
| Vendor | Numerai |
| Free plan | Yes. Dataset, submissions and scoring are free |
| Paid plans | No subscription. Optional NMR staking can earn or burn tokens |
| Platforms | Web, with Python tools and an API |
| Official site | https://numer.ai |
| Facts checked on | 12 December 2026 |

## What is Numerai?

Numerai runs a tournament and a hedge fund. The tournament is the part you join. Each row of the free dataset describes a stock at a point in time. The features describe what was known about that stock then, and the target measures how the stock performed later. Your job is to train a model that predicts the target well on new live data.

The current Classic data is version 6. Its target looks 60 business days ahead. New live data arrives each day from Tuesday to Saturday, and you submit a prediction for each stock in the live set. Numerai scores submissions on correlation with the target and on Meta Model Contribution, which measures how much your predictions improve the combined model.

Only staked predictions are combined into the Meta Model that the Numerai hedge fund trades. That is why staking exists. It gives participants skin in the game, so the fund can trust the signal. If you do not stake, your model is still scored in the same way, which makes the free route a clean test of your skill before any money is at risk.

## Features

1. **Free dataset.** A high quality tabular dataset of the global stock market, provided at no cost, with training and live files.
2. **Any model you like.** Use any language or framework. The official example uses Python with LightGBM, pandas and the numerapi package.
3. **Live rounds.** New live data from Tuesday to Saturday. You generate fresh predictions and upload them through the site or the API.
4. **Two scores.** Correlation measures how well you predict the target. Meta Model Contribution measures what you add to the combined model.
5. **Optional staking.** Stake NMR on your own predictions to earn more NMR when scores are positive, or lose part of the stake when they are not.
6. **Meta Model.** Staked predictions are combined into one ensemble that the Numerai hedge fund uses to trade.

## Use cases

1. **Learning machine learning on real data.** A student trains a first model on a dataset with a real, delayed answer instead of a tidy classroom target.
2. **Testing a modelling idea.** A data scientist tries a new feature set or model type and gets an honest live score over the following weeks.
3. **Building a track record.** A quant hobbyist keeps submitting each round and builds a public history that cannot be edited after the fact.
4. **Comparing model designs.** A researcher runs two models side by side and compares correlation and Meta Model Contribution over time.
5. **Practising Python pipelines.** A developer automates downloads, training and uploads with numerapi, the same skills used in production data work.
6. **Studying market prediction.** A finance student sees how hard stock prediction is when the target is 60 business days ahead.
7. **Earning NMR with skill.** A confident modeller stakes a small amount and earns NMR when the model keeps scoring well.
8. **Joining a data science community.** Participants share notebooks and ideas through the official onboarding, docs and Discord.

## Best for

1. **Data scientists.** The whole product is built for people who train models. The dataset, scoring and API speak your language.
2. **Quant hobbyists.** You get a live market problem with no data bill and no broker account needed to start.
3. **Students.** Free data, free scoring and worked examples make it a strong practice ground.
4. **Patient experimenters.** Scores resolve over weeks, so it suits people who iterate slowly and keep notes.

## How to use Numerai

1. **Sign up at numer.ai.** Create an account and work through the official onboarding tutorials first.
2. **Download the data.** Install numerapi, pandas and pyarrow, then download the Classic v6 features and training files.
3. **Train a first model.** Start from the official LightGBM example. Keep it simple and note your validation score.
4. **Create API keys.** Make an API key in your account so your script can upload predictions for your model.
5. **Submit live predictions.** Download the live data, predict for every stock in it, rank the predictions and upload the file. Repeat each round.

## How to get the best results

1. **Start without staking.** Numerai itself advises this. Predict and get scored for free until your model proves itself over several rounds.
2. **Guard against overfitting.** Stock data is noisy. A model that looks perfect on training data often fails live. Prefer simple models and honest validation.
3. **Automate the routine.** Script the download, training and upload steps so a missed day does not break your record.
4. **Watch both scores.** Correlation alone is not the whole story. Meta Model Contribution shows whether you add anything new to the ensemble.
5. **Stake small if you stake.** A bad round burns part of the stake. Treat early staking as tuition, not income.

## Prompts to try

These four prompts are ready to adapt. Replace the bracketed parts with your own details. Where the tool has no chat box, use the prompt with your usual AI assistant to plan the work, then do the work inside Numerai.

1. **Plan my first model.** "I am new to Numerai Classic v6. Give me a step by step plan for a first LightGBM model, including how to validate it without leaking future data." Good for a structured start.
2. **Explain the scores.** "Explain correlation and Meta Model Contribution in Numerai in plain words, with a small example of each." Good for reading your results.
3. **Review my pipeline.** "Here is my training script: [paste code]. Point out data leakage risks and slow steps." Good before your first live submission.
4. **Design an experiment.** "Suggest three model changes I can test one at a time on tabular stock data, and how to judge each change fairly." Good for steady improvement.

## Pros and cons

**Pros:** genuinely free to enter and get scored, a real live market problem, any language or framework, worked examples and an API, and a track record that builds over time.

**Cons:** feedback is slow because rounds resolve over weeks, the problem is hard and noisy, staking puts real token value at risk, and rewards come in NMR rather than cash. It is not a tool for picking stocks for your own portfolio.

## Pricing

Numerai has no subscription. The dataset, submissions and scoring are free. The only money involved is optional staking. If you stake NMR on your predictions, positive scores earn more NMR and negative scores burn part of the stake. Numerai advises starting without staking. Because there is no paid plan price, no starting price is listed for this tool.

## Responsible use

Do not stake money you cannot afford to lose. A staked position can lose value when scores are poor, and NMR is a crypto token whose price moves on its own. Numerai is a modelling tournament, not financial advice and not a way to choose investments for yourself. Keep your API keys private, since they can submit on your behalf.

## Numerai vs alternatives

**Kavout** rates stocks with machine learning for investors who want ready made signals. Numerai is the opposite direction. You build the model and Numerai scores it.

**NexusTrade** helps traders build and test strategies in a friendlier interface. Numerai expects code and patience, and rewards modelling skill rather than strategy rules.

**Tradytics** sells options flow and trading dashboards. Numerai sells nothing to participants. It is a tournament with a free dataset and optional staking.

### Compare at a glance

| Feature | Numerai | Kavout | NexusTrade | Tradytics |
| --- | --- | --- | --- | --- |
| Free plan | Yes, full scoring | Check official site | Check official site | Check official site |
| You build the model | Yes | No | Partly | No |
| Main job | Prediction tournament | Stock ratings | Strategy building | Options flow data |
| Money at risk | Only if you stake NMR | Subscription | Subscription | Subscription |

Prices and limits change. Check the official site before you pay.

## Watch: Numerai in action

No verified video is listed for Numerai yet. Start with the official docs and onboarding at numer.ai, which include worked examples you can run.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free dataset, staking, scoring, rounds and who it suits.

## Source

Facts checked 12 December 2026 on the official site: https://numer.ai Dataset, scoring and staking details from the official Numerai docs, checked 12 December 2026.
