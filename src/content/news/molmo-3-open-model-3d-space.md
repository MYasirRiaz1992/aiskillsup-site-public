---
id: NWS-0011
title: "Molmo 3 Gives Open Models a Sense of 3D Space"
slug: molmo-3-open-model-3d-space
description: "Allen Institute released Molmo 3, an open vision-language model that understands 3D space. It beats Gemini 4 Argon and GPT-6 Astra on depth tests."
category: ai-model-news
subcategory: ""
topics: [molmo, 3d-understanding, vision-language-models, open-weights, robotics]
entities: [molmo]
priority: P2
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
sourceName: Hugging Face
sourceUrl: https://huggingface.co/blog/allenai/molmo3
newsCategory: AI Model News
faq:
  - q: "Can I download Molmo 3?"
    a: "Yes. The 4B and 8B weights, training data and code are open."
  - q: "What is new in Molmo 3?"
    a: "3D understanding: depth, surface angles and point matching across camera views."
  - q: "Does it work for robots?"
    a: "As a policy backbone it matches Qwen models on standard robot tests."
---


## Summary

The Allen Institute for AI released Molmo 3 on 3 December, an open vision-language model that understands the 3D geometry of a scene, not just what it shows. It estimates depth, surface angles and point locations, and it beats closed models such as Gemini 4 Argon and GPT-6 Astra on depth tests.

## Key facts

- **What:** Molmo 3, an open vision-language model family from the Allen Institute for AI. Two sizes, 4 billion and 8 billion parameters.
- **When:** released 3 December 2026, with open weights, training data and code.
- **New skill:** 3D understanding and grounding. It estimates depth, surface orientation and the same point across views, even when hidden.
- **Results:** beats Gemini 4 Argon and GPT-6 Astra on point-to-depth and point-to-normal prediction.
- **Training:** 22.32 million unique training examples and 11 new datasets built for spatial skills.
- **Robotics:** as a vision-language-action policy backbone, Molmo 3 4B matches similarly sized Qwen models on standard robot tests.

## What happened

A vision-language model can describe a photo well and still fail to understand its 3D geometry. It may not know how far away an object is, which way a surface faces, or whether a point is visible from another angle. That gap matters for robotics, augmented reality and 3D reconstruction, where what counts is where things sit in space.

Molmo 3 closes that gap by combining a broad range of spatial skills in one model. It estimates the distance to an object, reads the orientation of a surface, and finds the same point across different camera views, even when that point is hidden.

The model builds on the pointing architecture from MolmoPoint, which uses special tokens to mark locations instead of writing coordinates as text. Ai2 added native segmentation, so Molmo 3 can outline whole objects without a separate model, and it can take depth maps as input. The data work is large: 11 new datasets drawn from 22.32 million unique training examples, and accepted surface-normal estimates carry a median error of just 0.79 degrees against laser scans.

### Molmo 3 8B at a glance

| Benchmark | Molmo 3 8B | Gemini 4 Argon |
|---|---|---|
| Depth-Eval | 83.0 | 62.0 |
| Normal-Eval | 74.7 | 56.6 |
| RefDepth-Eval | 79.9 | 64.1 |
| Distance-Eval | 76.0 | 58.3 |

The scores show a clear lead. On Depth-Eval, Molmo 3 8B scores 83.0 against 62.0 for Gemini 4 Argon. On Normal-Eval, 74.7 percent of its predictions fall within 11.25 degrees of the reference, against 56.6 percent.

## What it means

Open models can now do spatial work that used to need a closed model. For robotics and augmented reality, depth, surface angles and point matching are available in a model anyone can download and build on. The open data and code matter too: researchers can check how the model was trained.

But the lead needs context. The scores come from Ai2's own tests, with prompts and settings tuned for the competing models. Independent results have not been published yet.

> **Note:** All benchmark scores come from Ai2's own tests. Independent results have not been published yet.

## Frequently asked questions

**Can I download Molmo 3?**
Yes. The 4B and 8B weights, training data and code are open.

**What is new in Molmo 3?**
3D understanding: depth, surface angles and point matching across views.

**Does it work for robots?**
As a policy backbone it matches Qwen models on standard robot tests.

## Source

Allen Institute for AI, Molmo 3 launch post, 3 December 2026, as published on [Hugging Face](https://huggingface.co/blog/allenai/molmo3).
