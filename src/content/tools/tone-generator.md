---
id: TLS-0373
title: Free Online Tone Generator
slug: tone-generator
description: "Play a pure tone at any frequency with this free online tone generator. Choose a pitch in hertz, pick a wave shape and hear the note in your browser."
category: image-and-design-utilities
topics: [tone generator, frequency, hertz, pitch, sound test]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: tone-generator
faq:
  - q: "What is a tone generator?"
    a: "A tone generator plays a steady sound at one frequency. You choose the pitch in hertz and the tool plays it through your speakers or headphones."
  - q: "What note is 440 hertz?"
    a: "440 hertz is the note A4. It is the standard pitch that orchestras tune to, and it is the note most tuners use as a reference."
  - q: "What is the difference between the wave shapes?"
    a: "A sine wave sounds smooth and pure. A triangle wave is a little fuller, a square wave sounds buzzy, and a sawtooth wave sounds bright and sharp."
  - q: "Can I use this to test my hearing or my speakers?"
    a: "Yes. Play tones from low to high to check what you can hear and whether both speakers play. Keep the volume low at first and raise it slowly."
  - q: "Why does the tool show a note name for my frequency?"
    a: "Every frequency sits near a musical note. The tool finds the nearest note and shows how many cents sharp or flat your tone is from that note."
---

A single pure tone can tune an instrument, test a speaker, or help you learn pitch. This free online tone generator plays a tone at any frequency you choose, and it tells you which musical note that frequency is.

## Try next

- {{link:TLS-1464}}
- {{link:TLS-0001}}

## How to use

Type the frequency in hertz, for example 440. Choose the length in seconds and pick a wave shape. Press Play tone to hear it and see the note name. Press Try an example to check the tool with 440 hertz, which is the note A4. Press Clear to start again, Copy result to copy the tone details, or Download result to save them as a text file.

## The logic

The tool finds the note by comparing your frequency with A4 at 440 hertz. Each step of one semitone multiplies the frequency by the twelfth root of two, so the tool works out how many semitones away your tone is and names that note. It also works out the cents, which are small steps of pitch: 100 cents make one semitone. The chart under the result shows your tone next to C4, A4 and C5, so you can see where your pitch sits.

## Worked example

Use the example: 440 hertz. The nearest note is A4, and the tone is 0 cents from it, so it is exactly in tune with A4. Another case: 261.63 hertz is the note C4, the middle C on a piano. A tone of 445 hertz is still near A4, but it is about 19.6 cents sharp, so it sounds slightly higher than A4.

## What the result means

The result tells you the frequency you played, the nearest note, how far the tone is from that note in cents, the wave shape and the length. If the cents are near zero, your tone matches the note. If the cents are positive, the tone is sharp, which means higher than the note. If the cents are negative, the tone is flat, which means lower than the note.
