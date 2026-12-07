---
id: GLS-0088
title: Overfitting
slug: overfitting
description: "Overfitting is when a model memorises its training data and fails on new examples. Learn how to spot it and how to fix it."
category: ai
topics: [overfitting, ai, machine-learning]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Overfitting
shortDefinition: "When a model memorises its training data so well that it fails on new examples."
related: [training-data, machine-learning, supervised-learning, parameter]
faq:
  - q: "How can I tell if a model is overfitting?"
    a: "It scores very well on training data but much worse on new test data. That gap is the clearest sign."
  - q: "How do I fix overfitting?"
    a: "Use more varied data, a simpler model, or stop training earlier. All three push the model to learn patterns instead of memorising."
---

## What it means

Overfitting happens when a model memorises its training data instead of learning the real patterns. It scores very well on the examples it trained on, but it fails on new examples it has never seen.

Think of a student who memorises past exam papers word for word. The student gets top marks on those papers, but fails a new exam with fresh questions, because nothing was really understood.

Overfitting is common with large models and small data. The fix is more varied training data, a simpler model, or stopping the training earlier. Teams always test a model on fresh data it never saw, so they can spot overfitting before the model goes live.

## Example

A team trains a model to spot spam emails using only 200 examples. The model reaches 100 percent on those 200 emails, but only 70 percent on new mail. It memorised the training set. The team adds 5,000 more varied examples, and the score on new mail rises to 95 percent.

## Common confusion

People mix overfitting up with good accuracy. A model that scores perfectly on its training data can still fail on new data. That is overfitting: it memorised the examples instead of learning the pattern. The real test is how the model does on data it has never seen.

## Learn more

To learn the basics of AI from the start, take {{link:CRS-0018}}.

## Related terms

- {{link:GLS-0086}}
- {{link:GLS-0071}}
- {{link:GLS-0089}}
- {{link:GLS-0085}}
