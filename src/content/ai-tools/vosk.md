---
id: AIT-1014
title: Vosk
slug: vosk
description: "Vosk is a free open source toolkit for offline speech recognition in more than 20 languages, with small models for phones, Raspberry Pi and servers."
category: ai-audio-tools
subcategory: Speech Recognition
topics: [speech-recognition, offline, transcription]
entities: [vosk, alpha-cephei, kaldi]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Vosk free?"
    a: "Yes. Vosk is open source under the Apache License 2.0, so you can download and use the toolkit without paying a licence fee. Check the licence of the exact model you plan to use, because model licences can differ."
  - q: "Does Vosk work offline?"
    a: "Yes. Offline use is the main point of Vosk. After you install the toolkit and download a language model, recognition can run on your own device or server without sending audio to a cloud service."
  - q: "How many languages does Vosk support?"
    a: "The official site says Vosk supports more than 20 languages and dialects. The list includes English, Indian English, German, French, Spanish, Portuguese, Chinese, Russian, Hindi, Japanese and many others."
  - q: "How large are Vosk models?"
    a: "The official site says portable per language models are about 50 MB each. The models page also lists small models and much bigger server models, so check the size of the exact model before you download it."
  - q: "What devices can run Vosk?"
    a: "Vosk is made to scale from small devices such as Raspberry Pi and Android phones up to large server clusters. The official install page also covers Linux, macOS, Windows and iOS, with iOS available on request."
  - q: "Which programming languages can I use with Vosk?"
    a: "The official GitHub page lists bindings for Python, Java, Node.js, C sharp, C plus plus, Rust, Go and others. Python is the simplest start for most people because it installs with pip."
  - q: "Can Vosk transcribe a file?"
    a: "Yes. The official install page shows a vosk transcriber command line tool that can turn a media file into a text file or an SRT subtitle file, and can list the languages it supports."
  - q: "Can Vosk identify speakers?"
    a: "Yes. Vosk supports speaker identification beside simple speech recognition, and the models page lists a speaker identification model that should work for all languages."
  - q: "Is Vosk accurate enough for every job?"
    a: "No tool is right for every job. Small models trade some accuracy for speed and size, and big server models are made for higher accuracy transcription. Test Vosk on your own recordings before you rely on it."
  - q: "What is the difference between Vosk and Whisper?"
    a: "Both can be used for speech recognition without a paid cloud account. Vosk is known for small models, streaming results and use on light devices. Whisper is often chosen for general transcription quality. Test both on your own audio."
vendor: Alpha Cephei
officialUrl: https://alphacephei.com/vosk
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, android, ios]
factsCheckedOn: 2026-12-12
alternatives: [whisper, deepgram, assemblyai]
kind: tool
---

## Summary

Vosk is a free open source speech recognition toolkit from Alpha Cephei. It turns spoken words into text on your own device or server, so your audio does not need to leave the machine. The official site says it supports more than 20 languages and dialects, works offline even on lightweight devices such as Raspberry Pi, Android and iOS, and installs in Python with a simple pip command. It is a toolkit for builders more than a finished app for casual users, but a command line transcriber makes a first test easy.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Offline speech recognition and transcription |
| Vendor | Alpha Cephei |
| Free | Yes, open source under the Apache License 2.0 |
| Languages | More than 20 languages and dialects, per the official site |
| Model size | Portable per language models are about 50 MB each, with bigger server models also available |
| Platforms | Linux, macOS, Windows, Android, iOS and Raspberry Pi |
| Programming bindings | Python, Java, Node.js, C sharp, C plus plus, Rust, Go and others |
| Official site | https://alphacephei.com/vosk |
| Facts checked on | 12 December 2026 |

## What is Vosk?

Vosk is a speech recognition toolkit. That means it gives developers the building blocks to add voice input, dictation, subtitles or transcription to their own software. It is not a website where you upload a file and wait for a result, and it is not a phone app with a record button. You install it, download a model for the language you need, and run recognition where you choose.

The official site says it supports more than 20 languages and dialects, including English, Indian English, German, French, Spanish, Portuguese, Chinese, Russian, Hindi and Japanese, with more named on the site. It works offline on lightweight devices. Portable per language models are about 50 MB each, while bigger server models serve jobs where accuracy matters more than size. It also provides a streaming API, quick vocabulary reconfiguration and speaker identification.

The code lives on GitHub in the alphacep vosk-api repository. When checked on 12 December 2026, that repository was public, was not archived, and carried the Apache License 2.0. The repository describes Vosk as an offline open source speech recognition toolkit that scales from small devices like Raspberry Pi or an Android smartphone to big clusters. It also names the kinds of jobs it is meant for, such as chatbots, smart home appliances, virtual assistants, subtitles for movies, and transcription for lectures and interviews.

That range is the appeal. The same toolkit can power voice commands on a small board, dictation in an Android app, or transcription on your own server, with private audio staying on hardware you control. The trade off is that setup, model choice, updates and testing are yours. There is no support desk and no hosted account.

## Features

1. **Offline recognition.** Audio is processed on your device or server after setup. This suits places with weak internet, private recordings, and products that must keep working when the network drops.
2. **More than 20 languages and dialects.** The list covers English, Spanish, Chinese, Russian and Hindi, plus languages many cloud tools serve less well. You download the model you need.
3. **Small portable models.** Per language models are about 50 MB each, according to the official site. The models page says a small model typically needs about 300 MB of memory in runtime and can run on smartphones and Raspberry Pi boards.
4. **Streaming results.** Vosk provides a streaming API, so text can appear while a person is still speaking instead of only after a full recording ends. That matters for live captions, voice control and chat style interfaces.
5. **Reconfigurable vocabulary.** You can narrow or adjust the words the recogniser expects, which can help accuracy when commands come from a known set, such as device controls or a fixed list of names and terms.
6. **Speaker identification and many bindings.** Bindings exist for Python, Java, Node.js, C sharp, C plus plus, Rust, Go and others, so teams can use it in their current stack.

## Use cases

1. **Voice control on a Raspberry Pi.** A workshop assistant listens for a small set of commands, with no cloud account or live connection.
2. **Offline dictation in an Android app.** Speech input for field workers who may be far from a reliable signal.
3. **Private interview transcription.** Sensitive interviews are transcribed locally, keeping recordings off third party servers.
4. **Subtitles for videos.** The transcriber tool makes an SRT file from a video, ready for hand editing.
5. **Lecture and meeting notes.** A talk becomes searchable text on your own machine.
6. **Smart home voice commands.** A home project listens for commands such as turning lights on or off.
7. **Telephony and call tools.** The websocket or gRPC server options add recognition to phone systems you control.
8. **Language learning and accessibility aids.** A practice tool or caption aid in a language cloud services support poorly.

## Best for

1. **Developers who need offline speech.** If audio must stay local or the product must work without internet, Vosk was built for exactly that job.
2. **Small device projects.** Raspberry Pi boards, Android phones and other light hardware are a stated target, helped by the small model size.
3. **Privacy careful teams.** Local processing keeps recordings under your control, which can simplify how you handle consent, storage and access.
4. **Builders who want no per minute bill.** Open source software has no usage fee, though you still pay for your own hardware, time and support.

## How to use Vosk

1. **Check the official site and models page.** Read the installation page and note the size and licence of the model for your language.
2. **Install the toolkit.** For Python, the official page gives a simple pip install command for Linux, Raspbian on Raspberry Pi 3 and 4, macOS and Windows.
3. **Download a language model.** Models are separate from the toolkit. Pick a small model for a first test or a bigger server model for higher accuracy.
4. **Run a first transcription.** Use the vosk transcriber tool on a short clear recording, or a Python example from GitHub. Sample audio should be PCM 16 kHz 16 bit mono, or converted with ffmpeg.
5. **Test on real audio and tune.** Try your own voices and room noise. For fixed commands, set a limited vocabulary. If accuracy is weak, try a bigger model.

## How to get the best results

1. **Match the model to the job.** A small model is right for commands and light devices. A big server model is right for careful transcription, but the models page warns that big models can need up to 16 GB of memory.
2. **Feed it clean audio.** A close microphone, a quiet room and clear speech help every recogniser. Keep the sample format the examples expect, and convert files properly instead of hoping the tool will guess.
3. **Use the right language model.** English models include US English and Indian English options. Picking the closest match for your speakers can matter more than small tweaks elsewhere.
4. **Limit the vocabulary when you can.** For voice commands, a known word list gives the recogniser fewer chances to guess wrong. The official site highlights quick vocabulary reconfiguration as a core strength.
5. **Measure before you commit.** Run the same set of your recordings through a small model, a big model and any rival tool. Count the errors that matter for your use, such as names, numbers and commands, not just overall feel.

## Prompts to try

Vosk is a toolkit, not a chatbot, so it does not take written prompts in the usual sense. These example tasks and commands, taken from the shape of the official install page, are the honest equivalent for a first session.

1. **Transcribe a file to text.** Run the vosk transcriber tool with your media file as input and a text file as output. Good for a quick check of accuracy on a short recording.
2. **Make a subtitle file.** Run the same tool with SRT as the output type. Good for video work where timing matters and you plan to edit by hand.
3. **Transcribe in another language.** Run the tool with a language option, such as French in the official example, on a matching recording. Good for testing a second language model.
4. **List supported languages.** Run the tool with its list languages option before you download models. Good for confirming that your language is covered and seeing how it is named.

## Pros and cons

**Pros:** free and open source under a permissive licence, works fully offline, small models suit phones and Raspberry Pi boards, more than 20 languages and dialects, streaming results, reconfigurable vocabulary, speaker identification, and bindings for many programming languages.

**Cons:** it is a toolkit, so setup and integration are on you. Small models give up some accuracy for size and speed. Big models need serious memory and a strong server. Model quality and licences vary by language, so each model needs its own check. There is no hosted service or support plan from the project itself, and iOS is available on request rather than as a simple public download.

## Pricing

Vosk is free. The toolkit is open source under the Apache License 2.0, as shown on the official GitHub repository when checked on 12 December 2026. There is no subscription, no per minute charge and no account to open.

Free software still has costs around it. You provide the computer, phone, board or server, and you spend your own time on setup, testing and maintenance. If you run big server models, you may need a stronger machine, since the models page says big models can require up to 16 GB of memory.

One caution matters for commercial use. The toolkit licence is Apache License 2.0, but the models page lists a licence for each model, and they are not all the same. Many models are Apache 2.0, while some listed models carry other licences such as AGPL, LGPL or Creative Commons terms. Read the licence line for the exact model you plan to ship, and keep a record of it with your project files.

## Responsible use

Offline processing helps privacy, but it does not remove your duties. Tell people when you record them, get consent where required, and store recordings and transcripts as personal data. Transcripts can be wrong on names, numbers and noisy audio, so check important text before acting on it. Use speaker identification only for a clear lawful purpose, and never treat a match as proof of identity alone.

## Vosk vs alternatives

**Whisper** is the rival most people test first for general transcription and is often praised for accuracy on varied audio. Vosk answers with smaller models, streaming results and a design for light devices and fixed vocabularies. For long mixed recordings on a desktop, test Whisper on the same files.

**Deepgram** is a cloud speech service. It removes model and server work, but needs an internet connection and a paid account for real use, and audio leaves your control. Vosk keeps audio local with no usage fee, but you run everything.

**AssemblyAI** is also a cloud API service for transcription and related audio features. It suits teams that want a managed service. Vosk suits teams that cannot send audio out or must work offline.

### Compare at a glance

| Feature | Vosk | Whisper | Deepgram | AssemblyAI |
| --- | --- | --- | --- | --- |
| Where it runs | Your device or server | Your device or server in typical local use | Cloud API | Cloud API |
| Works offline | Yes | Yes in local use | No | No |
| Price model | Free open source toolkit | Free open source model family | Paid cloud usage, check official site | Paid cloud usage, check official site |
| Model size | About 50 MB per language for portable models | Varies by model | Managed by the provider | Managed by the provider |
| Best for | Light devices, streaming, fixed vocabularies, private audio | General transcription quality tests | Managed cloud transcription at scale | Managed cloud transcription with API features |
| Setup effort | You install and integrate it | You install and integrate it | API keys and integration | API keys and integration |

Check each official site before you choose, because cloud prices, limits and features change.

## Watch: Vosk in action

No video is included on this page, because no video was verified for length and content during the check on 12 December 2026. The official installation page links to a video about the Python examples, and the official site is the safest place to find current demos and documentation.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, offline use, languages, model size, devices, programming bindings, file transcription, speaker identification, accuracy and the difference from Whisper.

## Source

Facts checked on 12 December 2026 against the official Vosk site at https://alphacephei.com/vosk, its installation and models pages, and the official GitHub repository at https://github.com/alphacep/vosk-api. Re-check the official site and the licence of your chosen model before you build on it.
