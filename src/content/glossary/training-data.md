---
id: GLS-0086
title: Training Data
slug: training-data
description: "Training data is the text, images and examples an AI model learns from. Learn why the quality of the data decides the quality of the model."
category: ai
topics: [training-data, ai, machine-learning]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Training Data
shortDefinition: "The examples, text, images and sounds that an AI model learns from during training."
related: [machine-learning, supervised-learning, bias-in-ai, parameter]
faq:
  - q: "Where does training data come from?"
    a: "From books, websites, photos, recorded speech, and labelled examples made by people. The source and the quality vary a lot."
  - q: "Can bad training data make a bad model?"
    a: "Yes. If the data has errors, missing groups, or unfair labels, the model learns those faults and repeats them in its answers."
---

## What it means

Training data is the material an AI model learns from. For a text model it is books, articles and websites. For an image model it is photos with labels. For a speech model it is recorded voices with written text.

The quality of the training data decides the quality of the model. Good data is varied, correct, and covers the cases the model will meet. Poor data teaches the model wrong patterns, gaps, and unfair bias.

Collecting training data is a large part of building AI. Teams clean the data, remove duplicates and errors, check the licences, and add labels where needed. This work takes time, but skipping it always shows up later in bad answers.

## Example

A team builds a model to spot skin disease from photos. They collect 100,000 photos, each checked by a doctor, from many skin tones and ages. Because the data covers many people, the model works well for everyone, not only for the group with the most photos.

## Common confusion

People mix training data up with the model's knowledge. Training data is the raw text and examples the model learned from. The model does not store those texts like a library. It stores patterns it found in them, so it cannot quote a training document back word for word.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0071}}
- {{link:GLS-0089}}
- {{link:GLS-0104}}
- {{link:GLS-0085}}
