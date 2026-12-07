---
id: TLS-0370
title: Text to Speech
slug: text-to-speech
description: "Turn written text into spoken words in your browser. Pick a voice, rate and pitch, then listen. Your text never leaves your browser."
category: image-and-design-utilities
topics: [text to speech, voice, speaking, reading aloud, accessibility]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: text-to-speech
faq:
  - q: "Does my text leave my browser?"
    a: "No. The tool uses the speech synthesis built into your browser, and your text stays on your own device. Nothing is sent to a server."
  - q: "What voices can I choose from?"
    a: "The voices come from your browser and your device. The list shows every voice your browser offers, and you can pick any of them before you press Speak."
  - q: "What do rate and pitch do?"
    a: "Rate sets how fast the voice speaks, from 0.5 for half speed to 2 for twice as fast. Pitch sets how high or low the voice sounds, from 0 for the lowest to 2 for the highest."
  - q: "Can I stop the voice in the middle?"
    a: "Yes. Press Stop speaking at any time and the voice stops at once. Press Speak again to hear the text from the start."
  - q: "Can I save the spoken audio as a file?"
    a: "No, this tool speaks the text aloud but does not make an audio file. Use Copy result to copy the text and settings, or Download result to save them as a text file."
---

Some people learn better by listening than by reading. This free text to speech tool reads your words aloud in your browser. Type or paste any text, pick a voice, a rate and a pitch, then press Speak and listen.

## Try next

- {{link:TLS-1465}}
- {{link:TLS-0271}}

## How to use

Type or paste your text in the text box. Pick a voice from the voice list, which shows every voice your browser offers. Set the rate from 0.5 to 2, where 1 is normal speed, and the pitch from 0 to 2, where 1 is a normal pitch. Press Speak and your browser reads the text aloud. Press Stop speaking to stop the voice at any time. Press Try an example to hear the word Hello at rate 1 and pitch 1. Press Clear to start again, Copy result to copy the result text, or Download result to save it as a text file.

## The logic

The tool uses the speech synthesis built into your browser, called speechSynthesis. It takes your text, your chosen rate and your chosen pitch, and hands them to the browser as one spoken utterance. The rate is clamped to a range of 0.5 to 2, and the pitch is clamped to a range of 0 to 2, so a typed number outside those limits is pulled back inside. The tool also works out an estimated speaking time by counting your words and assuming about 150 words a minute at rate 1. The chart under the result shows two bars, one for the rate and one for the pitch, so you can compare your settings at a glance.

## Worked example

Speak the text Hello at rate 1 and pitch 1. The tool reads Hello at normal rate and normal pitch, which takes about 0.4 seconds for one word. Raise the rate to 2 and the same word takes about 0.2 seconds, because the voice speaks twice as fast. Lower the pitch to 0.5 and the voice sounds deeper, while the words stay the same.

## What the result means

The result shows the exact text that was spoken, the rate and the pitch that were used, and the estimated speaking time. If the voice sounds too fast, lower the rate toward 0.5. If it sounds too slow, raise the rate toward 2. If the voice sounds too high or too low, move the pitch closer to 1. Try a different voice from the list if the first voice does not suit your text.
