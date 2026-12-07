---
id: NWS-0020
title: "EVA-Bench Tests Voice Agents in More Languages"
slug: eva-bench-multilingual-voice-agents
description: "ServiceNow AI extended EVA-Bench to nine languages. Six voice agents scored far below their English results, with Japanese and Korean the hardest."
category: ai-research-news
subcategory: ""
topics: [eva-bench, voice-agents, multilingual, benchmarks, servicenow]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Hugging Face
sourceUrl: https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual
newsCategory: AI Research News
faq:
  - q: "What does EVA-Bench test?"
    a: "It tests enterprise voice agents on 213 scenarios across airline service, medical HR and IT service, scoring accuracy and conversational experience."
  - q: "Which languages does the multilingual version cover?"
    a: "English, French, Spanish, Italian, German, Dutch, Japanese, Korean and Hindi, each in all three domains."
  - q: "How big is the gap outside English?"
    a: "Accuracy averages 17 points below English, and no system passes more than 12 percent of scenarios in every language."
---


## Summary

EVA-Bench, a benchmark for enterprise voice agents, now covers nine languages, not just English. ServiceNow AI and Hugging Face tested six voice agent systems on 213 scenarios per language. Every system scored lower outside English, with accuracy 17 points lower on average; Japanese and Korean proved hardest.

## Key facts

| Item | Detail |
|---|---|
| What | EVA-Multilingual, the multilingual EVA-Bench |
| Languages | 9: English, French, Spanish, Italian, German, Dutch, Japanese, Korean, Hindi |
| Scenarios | 213 enterprise scenarios in 3 domains |
| Systems | 6, incl. Grok Voice 3.0, Gemini 3.8 Live, Cartesia, ElevenAgents |
| Average gap | Accuracy 17 points below English, experience 11 below |
| Hardest | Japanese, 35 points below English, and Korean, 26 below |

## What happened

Most voice agent benchmarks, including the original EVA-Bench, test agents in English only. But enterprise voice agents often serve callers in many languages, where they face problems that never arise in English: confusing a letter with a digit that shares its pronunciation, or using a verb form that does not match its configured gender. An English-only test never presents these situations, so it cannot measure how well the agent handles them.

EVA-Multilingual covers all 213 enterprise scenarios in nine languages: English, French, Spanish, Italian, German, Dutch, Japanese, Korean and Hindi. Each scenario keeps its original task and business policies, so results stay comparable with English, while names and greetings are localized. The team also added language-aware guidance for its LLM judges from native-speaker linguists.

EVA scores accuracy (EVA-A) and conversational experience (EVA-X). Six systems were tested: Grok Voice 3.0, Gemini 3.8 Live, Gemini 3.8 Live Extended Thinking (Low), GPT Realtime 2.1, Cartesia Managed Agents and ElevenAgents. Every system scored lower outside English, with accuracy 17 points below English and experience 11 below.

In Japanese, Cartesia Managed Agents and ElevenAgents fell from 0.86 and 0.79 to 0.32 and 0.26, behind Gemini 3.8 Live Extended Thinking (Low) at 0.50. Japanese and Korean were hardest, 35 and 26 points below English on accuracy. No system passed more than 12 percent of scenarios in every language; Cartesia passes 86 percent in English but only 7 percent in all nine. On experience, ElevenAgents alone was consistent, passing 71 percent in all nine.

## What it means

For anyone buying or building a voice agent, an English score is not a reliable guide to other languages. A system that leads in English can fall to the middle of the pack in Japanese or Korean, so buyers should test in the languages their callers actually speak.

The failures are practical. A Japanese agent that writes a digit when the caller specified a letter updates the wrong record. A French agent using masculine verb forms with a female persona sounds wrong to native speakers.

> **Note:** The results cover only the six systems tested, using simulated callers and scenarios adapted from English originals. They do not cover tonal languages like Mandarin or right-to-left scripts like Arabic.

## Frequently asked questions

### What does EVA-Bench test?

It tests enterprise voice agents on 213 scenarios across airline service, medical HR and IT service, scoring accuracy and conversational experience.

### Which languages does the multilingual version cover?

English, French, Spanish, Italian, German, Dutch, Japanese, Korean and Hindi, each in all three domains.

### How big is the gap outside English?

Accuracy averages 17 points below English, and no system passes more than 12 percent of scenarios in every language.

## Source

Hugging Face, "EVA-Bench Goes Multilingual: What English Scores Don't Tell You", as published on [Hugging Face](https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual).
