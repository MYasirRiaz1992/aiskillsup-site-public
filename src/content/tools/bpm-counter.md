---
id: TLS-0374
title: Free BPM Counter and Tap Tempo
slug: bpm-counter
description: "Find the tempo of any song with this free BPM counter. Tap along with the beat and the tool works out the beats per minute from your taps."
category: image-and-design-utilities
topics: [bpm counter, tempo, tap tempo, beats per minute, music tempo]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: bpm-counter
faq:
  - q: "What is BPM?"
    a: "BPM means beats per minute. It is the number of beats in one minute of music, and it tells you how fast or slow a song is."
  - q: "How many times should I tap?"
    a: "Tap at least 8 to 10 times for a steady result. More taps give a better average, because one early or late tap matters less."
  - q: "What does 120 BPM mean?"
    a: "It means 120 beats in one minute, so each beat is half a second apart. At 60 BPM each beat is one second apart."
  - q: "Should I tap on every beat or every bar?"
    a: "Tap on every beat, not every bar. If you tap once per bar in a song with four beats per bar, the answer will be four times too slow."
  - q: "Can I use this BPM counter for any song?"
    a: "Yes. It works for any song with a steady beat, from pop and rock to dance music, and it works for a metronome beat too."
---

You hear a song and you want to know how fast it is. This free BPM counter finds the tempo for you. Tap along with the beat and the tool works out the beats per minute from your taps.

## Try next

- {{link:TLS-1465}}
- {{link:TLS-1464}}

## How to use

Press the Tap here button on every beat of the song, or tap the space bar while the button is focused. Tap at least 8 times for a steady result. Press Work out BPM to see the tempo and the gaps between your taps. Press Try an example to check the tool with taps 0.5 seconds apart, which give 120 beats per minute. Press Clear to start again, Copy result to copy the tempo, or Download result to save it as a text file.

## The logic

The tool records the time of each tap in milliseconds. It works out the gap between each pair of taps, then takes the average gap. The tempo is 60000 divided by the average gap in milliseconds. Taps 0.5 seconds apart give 60000 divided by 500, which is 120 beats per minute. Taps 1 second apart give 60000 divided by 1000, which is 60 beats per minute. The chart under the result shows each gap as a bar, so you can see if any tap was early or late.

## Worked example

Use the example: taps at 0, 500, 1000, 1500 and 2000 milliseconds. The gaps are 500, 500, 500 and 500 milliseconds, so the average gap is 500 milliseconds. The tempo is 60000 divided by 500, which is 120 beats per minute. A slower case works too: taps at 0, 1000 and 2000 milliseconds give an average gap of 1000 milliseconds, so the tempo is 60 beats per minute.

## What the result means

The result tells you how many times you tapped, the average gap between taps in seconds, and the tempo in beats per minute. A tempo under 80 is slow, 80 to 120 is a common middle range for pop songs, and over 140 is fast, like dance music. If the gaps in the chart jump around a lot, tap again and try to stay with the beat, because a steady set of taps gives a truer tempo.
