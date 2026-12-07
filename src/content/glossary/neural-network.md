---
id: GLS-0073
title: Neural Network
slug: neural-network
description: "A neural network is a computer model built from layers of small units, inspired by the brain. Learn how it learns and see a simple example."
category: ai
topics: [neural-network, ai, deep-learning]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Neural Network
shortDefinition: "A computer model made of layers of small units that learn patterns from data."
related: [deep-learning, machine-learning, transformer, parameter]
faq:
  - q: "Is a neural network like a real brain?"
    a: "It takes the idea of brain cells passing signals to each other, but it is a much simpler maths model. It does not think or feel."
  - q: "What do the layers do?"
    a: "Each layer turns the input into a slightly more useful form. Early layers find simple details, later layers combine them into answers."
---

## What it means

A neural network is a computer model built from layers of small units, called neurons, that pass signals to each other. The idea is loosely inspired by the brain, but the model is really just maths.

Each connection between units has a number, called a weight. During training, the network sees an example, makes a guess, and checks how wrong the guess was. It then changes the weights a little, so the next guess is closer. After many examples, the weights settle into values that make good guesses.

Neural networks are the building blocks of almost all modern AI. A small network can sort numbers, while a large one with many layers can write text, recognise speech, or spot objects in photos.

## Example

A student builds a tiny neural network to tell handwritten digits apart. It is trained on thousands of images of the numbers 0 to 9, each marked with the right answer. After training, the student writes a new 7 on paper, scans it, and the network reads it as 7.

## Common confusion

People mix a neural network up with the human brain. A neural network borrows the idea of connected units from the brain. But it is only maths running on a computer, not a living brain. It has no thoughts, feelings, or awareness.

## Learn more

To learn the basics of AI from the start, take {{link:CRS-0018}}.

## Related terms

- {{link:GLS-0072}}
- {{link:GLS-0071}}
- {{link:GLS-0092}}
- {{link:GLS-0085}}
