---
id: AIT-0128
title: Whisper
slug: whisper
description: "Whisper is OpenAI's open source speech model that turns audio into text in 99 languages. Free to run yourself, with a hosted API from $0.006 a minute."
category: ai-audio-tools
subcategory: ""
topics: [transcription, speech-to-text, open-source]
entities: [whisper, openai]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Whisper free?"
    a: "Yes. The open source model is free under the MIT licence, and you run it on your own hardware. The hosted OpenAI API is paid, at $0.006 a minute for whisper-1."
  - q: "What is the difference between Whisper and whisper-1?"
    a: "Whisper is the open model you download and run yourself. whisper-1 is OpenAI's hosted API version of it, which you call over the internet and pay for by the minute."
  - q: "Is whisper-1 shutting down?"
    a: "Yes. OpenAI deprecated whisper-1 on 26 August 2026 and removes it from the API on 26 February 2027. The open source weights on GitHub are not affected."
  - q: "What should I use instead of whisper-1?"
    a: "OpenAI recommends gpt-transcribe for recorded audio at $0.0045 a minute, and gpt-live-transcribe for live audio. Or keep running the open source large-v3 model yourself."
  - q: "How many languages does Whisper support?"
    a: "Whisper transcribes speech in 99 languages, and it can translate speech from any of them into English text."
  - q: "Can Whisper translate speech?"
    a: "Yes, with the translate task. Use the medium or large model for translation, because the faster turbo model was not trained for it."
  - q: "Can Whisper run offline?"
    a: "Yes. The open source model runs entirely on your own machine with no internet connection, so no audio ever leaves your computer."
  - q: "How accurate is Whisper?"
    a: "On the Hugging Face Open ASR Leaderboard dated October 2026, large-v3 averages about 7 percent word error rate on English, and turbo about 7.6 percent. Accuracy drops on noisy audio and heavy accents."
  - q: "What file formats does Whisper accept?"
    a: "The API accepts mp3, mp4, mpeg, mpga, m4a, wav and webm, with a 25 MB limit per file. Run locally, it uses ffmpeg, so it handles almost any audio or video file."
  - q: "Does Whisper work for live transcription?"
    a: "The reference model works on files, not live streams. For live use, run a streaming wrapper such as whisper.cpp, or use OpenAI's gpt-live-transcribe API model."
vendor: OpenAI
officialUrl: https://openai.com/index/whisper/
pricing:
  free: true
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [descript, captions, veed]
kind: tool
---

## Summary

Whisper is OpenAI's open source speech recognition model. It turns spoken audio into written text in 99 languages, translates speech into English, and marks word level timestamps. The code and weights are free under the MIT licence, so you can run it on your own machine, and OpenAI also sells a hosted API version by the minute.

## Key facts

| | |
|---|---|
| What it does | Speech recognition, translation into English, language detection, timestamps |
| Vendor | OpenAI |
| Free plan | Yes, the open source model is free to run yourself |
| Paid plans from | No monthly plan, hosted API from $0.006 a minute |
| Languages | 99 |
| Current model | large-v3, with large-v3-turbo for speed |
| Platforms | Web API, macOS, Windows, Linux |
| Official site | https://openai.com/index/whisper/ |
| Facts checked on | 6 December 2026 |

> **Note:** OpenAI deprecated the hosted whisper-1 API model on 26 August 2026 and removes it on 26 February 2027. The open source model is not affected. If you use the API, plan the move to gpt-transcribe now.

## What is Whisper?

Whisper is an automatic speech recognition system built by OpenAI and released in September 2022. It is a Transformer model trained on 680,000 hours of multilingual audio collected from the internet, with the large-v3 model trained on far more. One model does four jobs: transcribe speech in the source language, translate speech into English, identify the language being spoken, and detect where speech occurs.

Whisper is open source, which is unusual for OpenAI. The code and the model weights are free under the MIT licence, so anyone can download them, run them locally, and build products on top of them. That is why Whisper became the default starting point for speech to text in thousands of apps, from podcast tools to meeting recorders to subtitle generators.

Whisper is not a recording app and it is not a chatbot. It takes an audio file and returns text. It does not understand meaning, answer questions, or hold a conversation. It also is not perfect: weakly supervised training means it can output words that were never spoken, most often during silence or music, so check the transcript before you publish it.

> **Tip:** Start with the turbo model for English transcription. It is roughly 8 times faster than large, needs about 6 GB of video memory, and its accuracy is close to large-v3. Switch to large only when you need translation or the last bit of accuracy.

## Features

1. **Transcription in 99 languages.** Whisper transcribes speech in the language it hears, from English and Spanish to Hindi, Arabic, Japanese and Swahili, with no language setting needed in most cases.
2. **Speech translation into English.** Give it audio in another language and it writes out the English translation directly, with no separate translation step.
3. **Language identification.** Whisper detects which language is spoken in the first 30 seconds of audio, so you do not need to tag the language yourself.
4. **Word level timestamps.** The model marks when each word was spoken, which is what subtitle files and searchable transcripts are built from.
5. **Six model sizes.** Tiny, base, small, medium, large and turbo trade accuracy against speed and memory, from a 39 million parameter model that runs on a laptop to the 1.55 billion parameter large-v3.
6. **Many output formats.** Transcripts come out as plain text, SRT and VTT subtitles, TSV or JSON, ready for video editors, search indexes and documents.

## Use cases

1. **Meeting notes.** A team records a call, runs it through Whisper, and gets a searchable transcript with timestamps instead of handwritten notes.
2. **Podcast transcripts.** A podcaster turns each episode into text for show notes, search engines and listeners who prefer reading.
3. **Subtitles for video.** A video creator generates SRT files from the audio track, then edits the timing and wording in a subtitle editor.
4. **Interview research.** A journalist transcribes hours of interviews and searches the text for quotes instead of replaying the audio.
5. **Lecture notes.** A student records a lecture, transcribes it, and turns the text into study notes and flashcards.
6. **Multilingual translation.** A researcher translates a foreign language interview into English text in one step, with no separate translator.
7. **Accessibility.** A company adds accurate captions to training videos and webinars so deaf and hard of hearing staff can follow along.
8. **Voice apps and products.** A developer builds transcription into an app, using the open model locally or the API, without paying a per seat licence.

## Best for

1. **Developers.** The open weights, the simple API and the huge ecosystem of ports make Whisper the easiest serious speech model to build with.
2. **Privacy first teams.** Run it locally and no audio ever leaves your machine, which matters for medical, legal and internal recordings.
3. **Budget conscious creators.** The model itself costs nothing, so the only cost is the computer time, which is often far cheaper than a subscription transcription service.
4. **Multilingual projects.** 99 languages in one model beats buying a separate service per language, especially for mixed language recordings.

## How to use Whisper

1. **Install it.** On your own machine, run `pip install -U openai-whisper` in Python, and make sure ffmpeg is installed. Or sign up for an OpenAI API key to use the hosted version.
2. **Pick a model size.** Use turbo for fast English transcription, base or small for quick drafts on a weak machine, and large for the best accuracy or translation.
3. **Run it on a file.** From the command line, type `whisper interview.mp3 --model turbo --language en --output_format srt` and wait for the transcript.
4. **Check the output.** Read through the transcript, fix names and numbers, and watch for hallucinated phrases during silence or music.
5. **Use the text.** Import the SRT file into your video editor for subtitles, paste the text into your notes, or feed it to a search index.

## How to get the best results

1. **Use clean audio when you can.** A close microphone and a quiet room do more for accuracy than any model size. Background music and crosstalk are the biggest causes of errors.
2. **Tell it the language.** Whisper usually detects the language itself, but passing `--language en` removes the guesswork and speeds things up on short clips.
3. **Match the model to the job.** Turbo is the default for English. For translation, use medium or large, because turbo was not trained for the translate task.
4. **Split long files.** The model reads audio in 30 second windows. Very long files work, but splitting a 3 hour recording into parts makes errors easier to find and fix.
5. **Always proofread names and numbers.** Whisper is strong on ordinary speech and weak on proper nouns, dates and figures. Check those by ear before you publish.

## Prompts to try

Whisper has no prompt box, so these three commands are ready to run. Replace the file names with your own.

1. **Transcribe an interview.** `whisper interview.mp3 --model turbo --language en --output_format srt` A fast transcript with subtitles you can drop straight into a video editor.
2. **Translate a lecture.** `whisper lecture.mp3 --model large --task translate --output_format vtt` English text from a non English lecture, with timestamps for study notes.
3. **Batch transcribe a folder.** `for f in *.mp3; do whisper "$f" --model base --output_format txt; done` One plain text transcript per file, good for a whole season of recordings.

## Pros and cons

**Pros:** free and open source under the MIT licence, 99 languages in one model, runs fully offline for privacy, word level timestamps, a huge ecosystem of ports and tools, and accuracy close to paid services on clean audio.

**Cons:** it can hallucinate words that were never spoken, especially in silence or music. The hosted whisper-1 API is being removed in February 2027, so API users must migrate. Running large models needs a good GPU, and the command line setup is not friendly for non technical users. There is no built in editor, speaker labels in the base model, or real time mode.

## Pricing

Whisper has no monthly plan. The open source model costs nothing to download and run, and you pay only for the hardware you run it on. The hosted API is priced per minute of audio. Prices checked 6 December 2026.

- **Self hosted, $0.** Download the code and weights free under the MIT licence. Your only cost is your own computer or cloud GPU time.
- **whisper-1 API, $0.006 a minute.** That is $0.36 an hour of audio. Deprecated 26 August 2026, removed from the API on 26 February 2027.
- **gpt-transcribe API, $0.0045 a minute.** That is $0.27 an hour. This is the model OpenAI recommends for recorded audio now.
- **gpt-4o-mini-transcribe API, about $0.003 a minute.** The cheapest hosted option, also removed on 26 February 2027.

OpenAI's free tier accounts can call whisper-1 at a limited rate, but the newer transcription models do not support free tier accounts at all. You pay from the first minute.

### Cost per hour of audio at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Whisper cost per hour of audio: self-hosted 0 dollars, gpt-transcribe 0.27 dollars, whisper-1 0.36 dollars">
<title>Whisper cost per hour of audio</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Self-hosted</text>
<rect x="115" y="10" width="4" height="18" fill="#2563eb" />
<text x="125" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">gpt-transcribe</text>
<rect x="115" y="50" width="225" height="18" fill="#2563eb" />
<text x="346" y="62" font-size="14" fill="#0f1e3d">$0.27</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">whisper-1</text>
<rect x="115" y="90" width="300" height="18" fill="#7c3aed" />
<text x="421" y="102" font-size="14" fill="#0f1e3d">$0.36</text>
<text x="0" y="170" font-size="12" fill="#64748b">Cost per hour of audio, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** Whisper can invent words that were never spoken, and peer reviewed research found that about 1 percent of transcriptions contained a whole phrase that was never said. Never use a raw Whisper transcript as evidence in a legal, medical or safety decision without checking it against the audio.

Do not record people without their consent, and follow the recording laws where you live. Do not use transcripts of private conversations to mislead or embarrass anyone. Check transcripts before publishing, especially names, dates and numbers. If you send audio to a hosted API, remember the audio leaves your machine, so do not upload sensitive material to a service you do not trust.

## Whisper vs alternatives

**Descript** is the friendlier choice for creators who want to edit by transcript. It transcribes in more than 25 languages, identifies speakers, and lets you cut video by deleting text. Whisper is the better choice for developers and for bulk transcription, because it is free, open and runs offline.

**Captions** is a phone first video app that records, captions and dubs talking head video in more than 100 languages. It is built for creators filming on a phone. Whisper is built for transcription itself, and it fits into any workflow rather than owning it.

**VEED** is an online video editor with auto subtitles, translation and a full editing timeline. It is the better pick when the transcript is one step inside a video project. Whisper is the better pick when you need raw transcription at scale, in many languages, with no subscription.

### Compare at a glance

| | Whisper | Descript | Captions | VEED |
|---|---|---|---|---|
| Free plan | Yes, open source | Yes | Yes | Yes |
| Paid plans from | No monthly plan, API $0.006 a minute | $24 a month | $9.99 a month | $25 a month |
| Best for | Developers and private transcription | Editing video by editing text | Phone video with captions | Online video editing with subtitles |
| Languages | 99 | 25 plus | 100 plus | Not stated |
| Word level timestamps | Yes | Yes | Yes | Yes |
| Runs offline | Yes | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Whisper in action

Two videos, both checked 6 December 2026:

- **How to Transcribe Audio to Text on Your Own PC with OpenAI Whisper** (YouTube, Jeremy Morgan). A hands on walkthrough of installing Whisper locally and transcribing a file, with no API key and no cloud upload. [Watch on YouTube](https://www.youtube.com/watch?v=OOS_J8hZZ3Y)
- **How to Use OpenAI Whisper for Accurate Speech-to-Text Transcription** (YouTube, Mathew K Analytics). A lesson on calling Whisper through the OpenAI Python API, including the code and a small project that transcribes audio and then summarises it. [Watch on YouTube](https://www.youtube.com/watch?v=v2gtwoQFnTw)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, whisper-1, the shutdown date, the replacement models, languages, translation, offline use, accuracy, file formats and live transcription.

## Source

Facts and prices checked 6 December 2026 against OpenAI's pricing page as reported by independent roundups dated October and November 2026, and the Whisper model cards on Hugging Face. The hosted whisper-1 price of $0.006 a minute and its removal date of 26 February 2027 come from OpenAI's own deprecation notice. Re-check on the official site before publishing: https://openai.com/index/whisper/
