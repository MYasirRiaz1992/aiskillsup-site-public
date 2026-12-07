---
id: TLS-1465
title: Drum Machine
slug: drum-machine
description: "Make drum beats in your browser with a free drum machine. Play kick, snare and hi-hat sounds, set the tempo, and try a simple four beat pattern."
category: fun-and-games-tools
topics: [drums, beat maker, music, tempo, rhythm]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: drum-machine
faq:
  - q: "What is a drum machine?"
    a: "A drum machine is a tool that plays drum sounds like kick, snare and hi-hat. You can play single sounds or a pattern, and set how fast the beat goes."
  - q: "What do kick, snare and hi-hat sound like?"
    a: "The kick is a low thump, the snare is a sharp crack, and the hi-hat is a short bright tick. Together they make the core of most drum beats."
  - q: "What is tempo in beats per minute?"
    a: "Tempo is how fast the beat goes, counted in beats per minute. A higher number means a faster beat. At 120 beats per minute, one beat lasts 0.5 seconds."
  - q: "What pattern does Play pattern use?"
    a: "It plays a four beat pattern: kick on beat 1, snare on beat 3, hi-hat on each beat, and a kick on beat 4 to close the bar."
  - q: "Does this tool need the internet or an audio file to work?"
    a: "No. The sound is made in the browser with the Web Audio API, and no audio file is loaded."
---

A drum machine is a fun way to learn rhythm and to try out beats. This free drum machine plays kick, snare and hi-hat sounds in your browser, and you can set the tempo and play a simple four beat pattern. It is useful for practice, for making a beat to play along with, or just for fun.

## Try next

- {{link:TLS-1440}}
- {{link:TLS-1441}}

## How to use

Set the tempo in beats per minute, then press Kick, Snare or Hi-hat to hear one sound. Press Play pattern to hear a four beat pattern at that tempo. Press Try an example to play the pattern at 120 beats per minute. The result shows what was played and how long one beat lasts. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

Tempo is counted in beats per minute, and one beat lasts 60 divided by the tempo in seconds. At 120 beats per minute, one beat lasts 0.5 seconds, and four beats last 2 seconds. The pattern plays kick on beat 1, snare on beat 3, hi-hat on each of the four beats, and a kick on beat 4. The sound is made in the browser with the Web Audio API, and no audio file is loaded. The kick is a low sine tone that drops in pitch, the snare is short noise with a tone, and the hi-hat is short high noise.

## Worked example

Set the tempo to 120 and press Play pattern. One beat lasts 60 divided by 120, which is 0.5 seconds, so the four beat pattern lasts 2 seconds. You hear the kick on beat 1, the hi-hat on each beat, the snare on beat 3, and the kick again on beat 4. Set the tempo to 60 and one beat lasts 1 second, so the same pattern takes 4 seconds and sounds half as fast.

## What the result means

The result tells you which sound or pattern was played, at what tempo, and how long one beat lasts. A higher tempo means shorter beats and a faster feel, while a lower tempo means longer beats and a slower feel. Use the pattern as a starting point, then change the tempo to hear how the same beat feels fast or slow.
