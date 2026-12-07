---
id: TLS-0365
title: Audio Trimmer
slug: audio-trimmer
description: "Trim an audio file in your browser. Pick a start time and an end time, keep only that part of the sound, and download it as a WAV file."
category: image-and-design-utilities
topics: [audio trimmer, trim audio, cut audio, WAV file, audio tools]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: audio-trimmer
faq:
  - q: "What does an audio trimmer do?"
    a: "An audio trimmer keeps only the part of a sound you pick. You set a start time and an end time, and everything outside those times is cut away."
  - q: "Which audio files can I trim?"
    a: "You can trim any audio file your browser can decode, such as MP3 or WAV. The tool reads the sound into memory, cuts it, and saves the result as a WAV file."
  - q: "What if my end time is past the end of the clip?"
    a: "The tool shows an error and does not trim. Pick an end time that is inside the clip, for example 5 seconds for a 10 second clip."
  - q: "Does trimming change the sound quality?"
    a: "No. Trimming only cuts the sound, it does not change the part you keep. The result is saved as a WAV file, which keeps the sound without compression."
  - q: "How do I save the trimmed audio?"
    a: "Choose an audio file, type the start and end times, and press Trim audio. Then press Download result to save the trimmed clip as a WAV file."
---

Long recordings often have silence at the start or a part you do not need at the end. This free audio trimmer cuts your sound to the exact part you want in your browser and saves it as a WAV file.

## Try next

- {{link:TLS-1464}}
- {{link:TLS-0001}}

## How to use

Choose an audio file from your device, then type the start time in seconds and the end time in seconds, for example 2 and 5. Press Trim audio and the tool keeps only the sound between those two times. Press Try an example to trim a 10 second clip from 2 seconds to 5 seconds and get a 3 second output. Press Clear to start again, Copy result to copy the result text, or Download result to save the trimmed clip as a WAV file.

## The logic

The tool decodes your audio file with the Web Audio API into raw sound samples, with one number per sample. It works out which samples sit between your start time and your end time by multiplying each time by the sample rate, then it slices out only those samples. The kept samples are written as a WAV file with a 44 byte header, the same way the MP3 to WAV converter writes one. The chart under the result shows two bars, one for the sound you kept and one for the sound you removed, so you can see how much of the clip is left.

## Worked example

Take a clip that is 10 seconds long. Set the start time to 2 seconds and the end time to 5 seconds and press Trim audio. The tool keeps the sound from 2 seconds to 5 seconds, which is 3 seconds long, and removes the other 7 seconds. If you set the start time to 0 and the end time to 10, the whole clip is kept and nothing is removed.

## What the result means

The result tells you the start time, the end time, and the length of the trimmed clip in seconds. A 3 second output from a 10 second clip means 7 seconds were cut away, so check that the kept part holds the sound you wanted. If the result is too short, move the start time earlier or the end time later and trim again. If the tool shows an error, the end time was before the start time or past the end of the clip.
