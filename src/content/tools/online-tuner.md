---
id: TLS-0375
title: Free Online Tuner for Guitar
slug: online-tuner
description: "Tune your guitar, violin or voice with this free online tuner. It listens through your microphone and shows the note you play and how far off it is."
category: image-and-design-utilities
topics: [online tuner, guitar tuner, pitch detection, musical notes, tuning]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: online-tuner
faq:
  - q: "How does the online tuner work?"
    a: "Press Start listening and allow the microphone. Play a note and the tool measures its pitch, finds the nearest musical note, and shows how many cents sharp or flat you are."
  - q: "What note is 440 hertz?"
    a: "440 hertz is the note A4. It is the standard pitch that orchestras tune to, and most tuners use it as a reference."
  - q: "What does it mean if my note is sharp or flat?"
    a: "Sharp means your note is a little higher than the true note, so tune down. Flat means your note is a little lower than the true note, so tune up."
  - q: "Can I tune a guitar, violin or voice with this tuner?"
    a: "Yes. It works for any clear single note, from guitar and violin to voice and wind instruments, as long as the room is quiet."
  - q: "Why does the tuner not hear my note?"
    a: "Check that the microphone is allowed in the browser, play the note clearly near the microphone, and keep background noise low. A quiet room gives the best reading."
---

A guitar that is out of tune sounds wrong even when you play the right notes. This free online tuner listens through your microphone, finds the note you play, and tells you if it is sharp, flat, or in tune.

## Try next

- {{link:TLS-1464}}
- {{link:TLS-1465}}

## How to use

Press Start listening and allow the microphone when the browser asks. Play one clear note on your guitar, violin, or another instrument. The tool shows the heard frequency, the nearest note, and how many cents you are off. Tune up if the note is flat and tune down if the note is sharp, then play the note again. Press the same button to stop listening. Press Try an example to check the tool with 445 hertz, which is A4 about 19.6 cents sharp. Press Clear to start again, Copy result to copy the reading, or Download result to save it as a text file.

## The logic

The tool reads the sound from your microphone and measures its pitch with the Web Audio API. It finds the note by comparing the heard frequency with A4 at 440 hertz, using the rule that each semitone multiplies the frequency by the twelfth root of two. It also works out the cents, which are small steps of pitch: 100 cents make one semitone. The chart under the result shows your heard frequency next to the nearest note frequency, so you can see how close they are.

## Worked example

Use the example: a heard frequency of 445 hertz. The nearest note is A4 at 440 hertz. The cents are 1200 times the log of 445 divided by 440, which is about 19.6 cents, so the note is sharp. Another case: 440 hertz is exactly A4, with 0 cents off, so it is in tune. A tone of 261.63 hertz is the note C4, the middle C on a piano.

## What the result means

The result tells you the heard frequency in hertz, the nearest note, that note's true frequency, and how many cents you are off. If the cents are between 5 below and 5 above, the note is in tune. If the cents are positive, the note is sharp, so tune down a little. If the cents are negative, the note is flat, so tune up a little. Check each string one at a time until every note sits near zero cents.
