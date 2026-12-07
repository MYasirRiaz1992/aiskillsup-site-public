---
id: NWS-0012
title: "Ash Shrinks a Robot Brain to Run on the Edge"
slug: ash-compact-robot-model-edge
description: "Multiverse Computing released Ash, a compact robot model about 60 percent smaller than pi0.5. It scores higher on public benchmarks and runs on the edge."
category: ai-model-news
subcategory: ""
topics: [ash, robot-models, physical-ai, edge-ai, vision-language-action]
entities: [ash]
priority: P2
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
sourceName: Hugging Face
sourceUrl: https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model
newsCategory: AI Model News
faq:
  - q: "Where can I get Ash?"
    a: "On Hugging Face, as Ash-Droid and Ash-Libero."
  - q: "Can it run on a Raspberry Pi?"
    a: "Yes. Ash answers in 7.1 seconds on a Pi 5, against 16.9 for pi0.5."
  - q: "Is Ash free to use?"
    a: "Free for any use under 20 million dollars in annual revenue."
---


## Summary

Multiverse Computing released Ash on 4 December, a compact robot model built to run inside the robot instead of the cloud. It is about 60 percent smaller than the model it comes from, yet it scores higher on public robot benchmarks and runs in about half the time.

## Key facts

- **What:** Ash, a compact vision-language-action model from Multiverse Computing. Two versions: Ash-Droid and Ash-Libero.
- **When:** released 4 December 2026 on Hugging Face, built with CompactifAI compression.
- **Base model:** Physical Intelligence's pi0.5, a leading open robot model, 3.62 billion parameters.
- **Size:** Ash-Droid: 1.51 billion parameters, 58.3 percent fewer. Ash-Libero: 1.46 billion, 59.7 percent fewer.
- **Speed:** on an Nvidia H200, Ash-Droid answers in 17.1 milliseconds against 30.2 for pi0.5, and peak memory falls from 7.3 to 3.6 gigabytes.
- **Edge:** pi0.5 does not fit on a Jetson Orin Nano Super. Ash runs there in 230 milliseconds, and on a Raspberry Pi 5 in 7.1 seconds.
- **Licence:** free for any use under 20 million dollars in annual revenue. Above that, free for non-commercial use, with a commercial licence available.

## What happened

A language model can live in a data center. A robot model usually cannot: it must answer several times per second on the computer inside the robot, next to the cameras and the motors. The cloud is the usual workaround, but it ties every decision to a network link.

The best open robot models were built on large GPUs. Pi0.5, from Physical Intelligence, has 3.62 billion parameters. That is a lot for embedded hardware.

The answer is Ash, a compact vision-language-action model, or VLA. A VLA takes camera images and a written instruction and outputs robot movements. Multiverse built Ash from pi0.5 with its CompactifAI technology. Ash-Droid is the generalist, trained on real-robot data, and Ash-Libero is the specialist, trained on simulated tabletop tasks.

On MolmoSpaces, Ash-Droid scores 30.8 percent against 20.5. On RoboLab, 41.8 against 30.6. On LIBERO-PRO, 58.1 against 53.7.

### Ash at a glance

| | pi0.5 | Ash-Droid |
|---|---|---|
| Parameters | 3.62B | 1.51B |
| Weights file | 7.47 GB | 3.02 GB |
| MolmoSpaces | 20.5% | 30.8% |
| Latency on H200 | 30.2 ms | 17.1 ms |

The gains hold across hardware. On an Nvidia RTX 5080, latency falls from 53.6 to 25.7 milliseconds. On a Jetson Orin Nano Super, pi0.5 does not fit at all, while Ash runs in 230 milliseconds. Ash works out of the box on DROID or LIBERO setups.

## What it means

Robots can now carry a serious model on board instead of borrowing one from the cloud. That removes the network link from every decision, which matters in real time. It also lowers the hardware bar for smaller labs, schools and hobbyists.

But context matters. The scores are from Multiverse's own runs, and independent tests have not been published yet. Speed is also relative: 7.1 seconds per step on a Raspberry Pi is far too slow for a fast control loop.

> **Note:** The benchmark scores are from Multiverse's own runs of both models. Independent tests have not been published yet.

## Frequently asked questions

**Where can I get Ash?**
On Hugging Face.

**Can it run on a Raspberry Pi?**
Yes. Ash answers in 7.1 seconds on a Pi 5, against 16.9 for pi0.5.

**Is Ash free to use?**
Yes, under 20 million dollars in annual revenue.

## Source

Multiverse Computing, Ash launch post, 4 December 2026, as published on [Hugging Face](https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model).
