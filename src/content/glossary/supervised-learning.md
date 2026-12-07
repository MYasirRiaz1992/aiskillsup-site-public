---
id: GLS-0089
title: Supervised Learning
slug: supervised-learning
description: "Supervised learning trains a model on examples that already have the right answers. Learn how it works and see a simple example."
category: ai
topics: [supervised-learning, ai, machine-learning]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Supervised Learning
shortDefinition: "Training a model on examples that already have the right answers, so it learns to predict them."
related: [machine-learning, training-data, unsupervised-learning, reinforcement-learning]
faq:
  - q: "What does supervised mean here?"
    a: "It means a person, or a known result, supervises the training by giving the right answer for each example, so the model can learn from its mistakes."
  - q: "What is supervised learning used for?"
    a: "Sorting emails, predicting prices, spotting fraud, and recognising objects in photos. Any job where examples with known answers exist."
---

## What it means

Supervised learning is training a model on examples that already have the right answers. Each example has an input and a label, which is the correct output. The model makes a guess, checks it against the label, and corrects itself.

For example, to teach a model to sort emails, you show it thousands of emails, each marked as spam or not spam. The model learns which words and patterns point to spam. After training, it can sort new mail on its own.

Supervised learning is the most common type of machine learning. It works well when labelled examples exist, but labelling takes time and money, and the model can only learn what the labels teach it.

## Example

A bank wants a model that flags risky loans. It trains the model on 10,000 past loans, each marked as repaid or not repaid, with the income, age and loan size for each borrower. The model learns the patterns of risky loans and flags new applications that look similar.

## Common confusion

People mix supervised learning up with unsupervised learning. Supervised learning trains on examples that already have the right answer attached, such as photos labelled cat or dog. Unsupervised learning gets no answers and must find groups or patterns on its own. The labelled answers are the key difference.

## Learn more

To learn the basics of AI from the start, take {{link:CRS-0018}}.

## Related terms

- {{link:GLS-0071}}
- {{link:GLS-0086}}
- {{link:GLS-0090}}
- {{link:GLS-0091}}
