---
id: NWS-0025
title: "Microsoft Releases MAI Transcribe 2.5"
slug: microsoft-mai-transcribe-2-5
description: "Microsoft released MAI Transcribe 2.5, a faster and more accurate speech-to-text model with 10,000-term keyword biasing, 65 languages and $0.10 per hour."
category: ai-model-news
subcategory: ""
topics: [speech-recognition, transcription, diarization, speech-to-text]
entities: [microsoft]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Microsoft AI
sourceUrl: https://microsoft.ai/news/mai-transcribe-2-5/
newsCategory: AI Model News
faq:
  - q: "How accurate is MAI Transcribe 2.5?"
    a: "It averages a 4.5% word error rate on FLEURS across 64 languages, the lowest of the models tested."
  - q: "How fast is MAI Transcribe 2.5?"
    a: "It transcribes an hour of audio in under 6 seconds, about 7.5 times faster than Scribe v3."
  - q: "How much does MAI Transcribe 2.5 cost?"
    a: "$0.10 per hour of audio, available through Microsoft Foundry, OpenRouter, Microsoft Labs and Vercel."
---


## Summary

Microsoft has released MAI Transcribe 2.5, a new speech-to-text model that is faster and more accurate than its predecessor. It cuts word errors by 23% against version 2, handles 65 languages with automatic detection, and transcribes an hour of audio in under 6 seconds for $0.10 per hour.
## Key facts

| Item | Detail |
|---|---|
| What | MAI Transcribe 2.5, Microsoft's new speech-to-text model |
| Accuracy | Word error rate down 23% against version 2 on 60 languages |
| Benchmark | First on FLEURS across 64 languages, average WER 4.5% |
| Diarization | Word Diarization Error Rate down 66% in complex meetings |
| Speed | An hour of audio in under 6 seconds |
| Keyword biasing | 10,000 terms, about 10 times most rivals |
| Price | $0.10 per hour of audio |
| Available | Microsoft Foundry, OpenRouter, Microsoft Labs, Vercel |
## What happened

Microsoft released MAI Transcribe 2.5 today, a faster and more accurate successor to MAI Transcribe 2. The model supports 65 languages with automatic language detection, so a recording can switch languages without the user setting anything first.

Accuracy improved across the board. On 60 languages, the word error rate is down 23% relative to version 2. Speaker diarization, the task of telling who said what, improved further: the Word Diarization Error Rate fell 66% in complex meetings with overlapping speakers.

On the FLEURS benchmark across 64 languages, MAI Transcribe 2.5 ranks first with an average word error rate of 4.5%, ahead of Scribe v3, Gemini 3.5 Transcribe and GPT-Transcribe. It also posts the lowest error rate on WildASR, a benchmark built from real-world noisy recordings.

Speed is the other headline. The model transcribes an hour of audio in under 6 seconds. In tests by Artificial Analysis, it runs 7.5 times faster than Scribe v3, 8.7 times faster than GPT-Transcribe and 3.7 times faster than Gemini 3.5 Transcribe.

The model also supports keyword biasing for up to 10,000 terms, about 10 times what most rivals allow, which helps it get names, product terms and jargon right. Pricing is $0.10 per hour of audio, and the model is available now through Microsoft Foundry, OpenRouter, Microsoft Labs and Vercel.
## What it means

Transcription is becoming a commodity measured in seconds and cents, and Microsoft is competing on both at once. The combination of top-ranked accuracy, very high speed and a low price puts pressure on specialised transcription providers that charge several times more per hour.

For developers, the practical effect is that live captioning, meeting notes and voice search can run on a model that is both cheaper and more accurate than the previous generation. The 10,000-term keyword biasing matters most for specialised work, where getting a product name or a medical term wrong is the difference between a useful transcript and a useless one.

> **Note:** Benchmark figures come from Microsoft and Artificial Analysis; real-world accuracy varies with audio quality, accents and background noise.
## Frequently asked questions

### How accurate is MAI Transcribe 2.5?

It averages a 4.5% word error rate on FLEURS across 64 languages, the lowest of the models tested.

### How fast is MAI Transcribe 2.5?

It transcribes an hour of audio in under 6 seconds, about 7.5 times faster than Scribe v3.

### How much does MAI Transcribe 2.5 cost?

$0.10 per hour of audio, available through Microsoft Foundry, OpenRouter, Microsoft Labs and Vercel.

## Source

Microsoft AI, "Microsoft Releases MAI Transcribe 2.5", as published on [Microsoft AI](https://microsoft.ai/news/mai-transcribe-2-5/).
