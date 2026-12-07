---
id: TLS-0372
title: Free Online Metronome
slug: metronome
description: "Play a steady beat in your browser with this free online metronome. Set the tempo in beats per minute and practise guitar, piano or drums in time."
category: image-and-design-utilities
topics: [metronome, tempo, rhythm, beats per minute, music practice]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: metronome
faq:
  - q: "What is a metronome?"
    a: "A metronome is a tool that plays a steady beat at a set tempo. Musicians use it to practise in time, so every beat lands exactly when it should."
  - q: "What tempo should I start with?"
    a: "Start slow, around 60 to 80 beats per minute, until you can play the part cleanly. Then raise the tempo a little at a time until you reach the speed you want."
  - q: "What does 120 beats per minute mean?"
    a: "It means 120 beats in one minute, so each beat is half a second apart. At 60 beats per minute each beat is one second apart."
  - q: "Can I use this metronome for drums, guitar and piano?"
    a: "Yes. The beat works for any instrument or for singing, because the tempo is the same whatever you play."
  - q: "Does the metronome need sound on my device?"
    a: "Yes, you need sound turned on to hear the clicks. If sound is off, the tool still shows the beat times in the result."
---

Keeping time is the base of good music. This free online metronome plays a steady beat in your browser so you can practise guitar, piano, drums or singing in time. Set the tempo, press start, and play along with the clicks.

## Try next

- {{link:TLS-1464}}
- {{link:TLS-1465}}

## How to use

Type the tempo in beats per minute, for example 120. Choose how many beats to show, for example 8. Press Start metronome to hear the clicks and see the beat times. Press the same button again to stop. Press Try an example to check the tool at 120 beats per minute. Press Clear to start again, Copy result to copy the beat times, or Download result to save them as a text file.

## The logic

The tool works out the time between beats by dividing 60000 milliseconds by the beats per minute. At 120 beats per minute the gap is 60000 divided by 120, which is 500 milliseconds. At 60 beats per minute the gap is 1000 milliseconds, which is one second. It then lists the beat times by adding that gap again and again, so beat 1 is at 0, beat 2 is at 500, beat 3 is at 1000, and so on. The chart under the result shows each beat as a bar, so you can see the even spacing.

## Worked example

Use the example: 120 beats per minute with 8 beats to show. The time between beats is 60000 divided by 120, which is 500 milliseconds. The beat times are 0, 500, 1000, 1500, 2000, 2500, 3000 and 3500 milliseconds. A slower case works too: at 60 beats per minute the gap is 1000 milliseconds, so the beats land at 0, 1000, 2000 and 3000 milliseconds for the first four beats.

## What the result means

The result tells you the tempo you set, the time between beats in milliseconds, and the exact time of each beat. If the beat feels too fast, lower the beats per minute and the gap grows. If it feels too slow, raise the beats per minute and the gap shrinks. Practise at a tempo where you can play cleanly, then raise it a little at a time.
