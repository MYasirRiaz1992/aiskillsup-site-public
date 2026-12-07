---
id: NWS-0015
title: "VisionPsy2 Brings Strong Vision AI to Phones"
slug: visionpsy2-sub-1b-vision-model-phones
description: "Tether AI Research released VisionPsy2, a sub-1B vision-language model that beats larger models on 26 benchmarks and runs on a phone in under 4 seconds."
category: ai-model-news
subcategory: ""
topics: [visionpsy2, vision-language-models, on-device-ai, open-weights, edge-ai]
entities: [visionpsy2, qwen]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Hugging Face
sourceUrl: https://huggingface.co/blog/qvac/visionpsy2-blog
newsCategory: AI Model News
faq:
  - q: "Can I run VisionPsy2 on my phone?"
    a: "Yes. The 850M model answers in under 4 seconds using 1.2 GB of memory."
  - q: "What can it do?"
    a: "Read documents and charts, reason about images, and follow instructions."
  - q: "Is it free to use?"
    a: "Yes. Both models are open under Apache 2.0 for research and education."
---


## Summary

Tether AI Research released VisionPsy2, a family of tiny vision-language models built to run on a phone. The 850 million parameter flagship averages 69.30 across 26 benchmarks, the best score of any model under 4 billion parameters the team tested, and it answers in under 4 seconds using 1.2 GB of memory.

## Key facts

| Item | Detail |
|---|---|
| What | VisionPsy2, two open vision-language models from Tether AI Research, 850M and 490M parameters |
| When | Announced 3 December 2026 |
| Score | VisionPsy2-850M averages 69.30 across 26 multimodal benchmarks |
| Speed | Under 4 seconds per answer, 1.2 GB of memory on a Galaxy S26+ |
| Smaller model | VisionPsy2-490M keeps 88 percent of the performance at 2.9 seconds and 0.8 GB |
| Access | Apache 2.0 open weights in safetensors and GGUF, runs in Transformers, vLLM and llama.cpp |

## What happened

Running a vision-language model on an edge device has meant choosing between poor quality and poor performance. Small models struggle with basic tasks, and even 2 to 4 billion parameter models overheat mobile chips, drain battery life, and take several seconds to answer. VisionPsy2 was built to break that trade off, with two models made for edge execution: the flagship VisionPsy2-850M and the ultra compact VisionPsy2-490M.

The flagship punches far above its weight. It averages 69.30 across 26 multimodal benchmarks, the highest score of any vision-language model below 4 billion parameters the team evaluated. It outperforms models up to 5.3 times its size, including Qwen3.5-2B, LFM3-VL-2B, LFM2.5-VL-3B, Ministral-3-3B and Gemma4-E4B, and it performs on par with InternVL3.5-4B at 5.6 times fewer parameters.

The smaller model is a feat of compression. Using depth pruning, width pruning and vocabulary surgery, followed by distillation based recovery, the team cut 44 percent of the parameters from Qwen3.5-0.8B, and the resulting VisionPsy2-490M still scores higher than the original, 60.98 against 59.70. It outperforms every competing model up to 1.1 billion parameters the team evaluated, as well as models up to 7 times its size.

On real tasks, the 850M model reads documents, charts and text in images on par with 2 billion parameter models, scoring 95.6 on DocVQA and 81.2 on ChartQA. It follows detailed instructions better than most models up to 4 billion parameters, with 58.4 on MM-IFEval, and it rarely invents objects that are not there, with 88.1 on POPE. Both models are open under Apache 2.0, and they run in Transformers and vLLM on servers, and in llama.cpp and the QVAC SDK on device.

## What it means

The practical point is privacy. Camera feeds, screenshots, documents and IDs are among our most sensitive data, and VisionPsy2 shows that a sub-1B model can process them locally, without sending a single image to the cloud. That makes it a candidate for the perception layer of local AI on phones and wearables.

The benchmark lead needs context. All scores come from Tether's own evaluation suite, run through its VLMEvalKit pipeline. Independent results have not been published yet.

> **Note:** All benchmark scores come from Tether's own tests. Independent results have not been published yet.

## Frequently asked questions

### Can I run VisionPsy2 on my phone?

Yes. The 850M model answers in under 4 seconds using 1.2 GB of memory.

### What can it do?

Read documents and charts, reason about images, follow instructions.

### Is it free to use?

Yes. Both models are open under Apache 2.0 for research and education.

## Source

Tether AI Research, VisionPsy2 launch post, 3 December 2026, as published on [Hugging Face](https://huggingface.co/blog/qvac/visionpsy2-blog).
