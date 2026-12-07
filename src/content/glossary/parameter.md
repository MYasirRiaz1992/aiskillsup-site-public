---
id: GLS-0085
title: Parameter
slug: parameter
description: "A parameter is one of the numbers an AI model tunes while it learns. Learn what parameters do, why bigger is not always better, and see an example."
category: ai
topics: [parameter, ai, neural-network]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Parameter
shortDefinition: "One of the numbers inside an AI model that training adjusts so the model learns patterns."
related: [neural-network, training-data, large-language-model, overfitting]
faq:
  - q: "How many parameters does a big model have?"
    a: "Large language models have billions of parameters. A small model may have millions, and a large one can have over a trillion."
  - q: "Does more parameters mean a better model?"
    a: "Not always. More parameters can learn more, but they also need more data and more computing power, and they can memorise instead of learning."
---

## What it means

A parameter is one of the numbers inside an AI model that training adjusts as the model learns. In a neural network, the parameters are the weights on the connections between units. Training changes them little by little until the model gives good answers.

The number of parameters is often used to describe the size of a model. A model with a few million parameters is small. A model with hundreds of billions is huge, and it can learn far more complex patterns.

More parameters do not always mean a better model. A huge model needs a huge amount of good training data. Without it, the model can memorise the data instead of learning the patterns, and it will fail on new examples.

## Example

A team trains two models to sort customer emails. One has 10 million parameters and one has 1 billion. The small model learns the job well from 50,000 emails. The huge model does no better, because the data is too small for it, and it only memorises the examples.

## Common confusion

People mix parameters up with data. Data is the text and examples a model learns from. Parameters are the numbers inside the model that change during learning. A model with more parameters is not always better, because what matters is how well those numbers were trained.

## Learn more

To learn how large language models work inside, take {{link:CRS-0022}}.

## Related terms

- {{link:GLS-0073}}
- {{link:GLS-0086}}
- {{link:GLS-0074}}
- {{link:GLS-0088}}
