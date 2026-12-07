---
id: TLS-0371
title: Speech to Text
slug: speech-to-text
description: "Turn spoken words into written text in your browser. Speak into your microphone and see your words appear as plain text you can copy."
category: image-and-design-utilities
topics: [speech to text, dictation, voice typing, transcription, accessibility]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: speech-to-text
faq:
  - q: "How does this tool turn my speech into text?"
    a: "It uses the speech recognition built into your browser. You speak into your microphone, the browser recognises your words, and the tool shows them in the result area as plain text."
  - q: "Which browser works best for this tool?"
    a: "Chrome works best, because its built in speech recognition is the most complete. Other browsers may not support speech recognition at all, and the tool will tell you if that is the case."
  - q: "Does my audio leave my browser?"
    a: "The audio never leaves your browser except through the browser's own speech service, which is what turns your speech into text. No audio is sent to this website or stored anywhere here."
  - q: "Can I speak in a language other than English?"
    a: "Yes. Pick your language from the language list before you press Start listening. The list includes English, Urdu, Hindi and Spanish."
  - q: "What if the tool gets some words wrong?"
    a: "Speak slowly and clearly, in a quiet room, close to your microphone. Then press Copy result and fix any small mistakes in the copied text before you use it."
---

Typing long notes takes time, and sometimes speaking is simply easier. This free speech to text tool turns your spoken words into written text in your browser. Press Start listening, speak into your microphone, and watch your words appear as plain text you can copy.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0270}}

## How to use

Pick your language from the language list, then press Start listening and allow microphone access when your browser asks. Speak clearly into your microphone and your words appear in the result area as plain text, with the newest words added as you speak. Press Stop listening when you are done. Press Try an example to see how recognised text looks in the result area. Press Clear to start again, Copy result to copy the recognised text, or Download result to save it as a text file.

## The logic

The tool uses the speech recognition built into your browser, called SpeechRecognition, and it works best in Chrome. When you press Start listening, the browser opens your microphone and starts to recognise your speech. Each piece of speech comes back as a result with a transcript and a mark that says if it is final or still changing. The tool joins the final pieces into the full text, keeps the newest changing piece as a preview, and cleans up extra spaces. The chart under the result shows two bars, one for the number of words and one for the number of characters, so you can see at a glance how much text you have spoken.

## Worked example

Press Try an example to see the recognised text hello world. The tool shows hello world in the result area as plain text, counts 2 words and 11 characters, and the chart shows a bar for the words and a bar for the characters. Speak a longer sentence of your own, such as hello, my name is Ali, and the tool shows the full sentence the same way, with the word count and character count updated to match.

## What the result means

The recognised text is the plain text version of what you said, ready to copy into a note, an email or a document. The word count and the character count tell you how much you have spoken. If some words are wrong, speak more slowly and clearly and try again in a quiet room. The tool works best in Chrome, so if your browser shows an error about speech recognition, open this page in Chrome and try again.
