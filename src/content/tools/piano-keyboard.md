---
id: TLS-1464
title: Piano Keyboard
slug: piano-keyboard
description: "Play piano notes in your browser with a free online piano keyboard. Press the keys, hear middle C and each note, and learn the note names and pitch."
category: fun-and-games-tools
topics: [piano, keyboard, music, notes, pitch]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: piano-keyboard
faq:
  - q: "What is middle C?"
    a: "Middle C is the note C4, the C near the middle of a piano keyboard. It sounds at 261.63 Hz, and it is the note most beginners learn first."
  - q: "How do I play a note?"
    a: "Press one of the key buttons on the page, or type a note name like C4 in the box and press Play note."
  - q: "What notes can I play?"
    a: "You can play the notes from C4 to C5, which is one full octave plus the next C. Each key shows its note name."
  - q: "What does the Hz number mean?"
    a: "Hz, or hertz, is the pitch of the note. A higher number means a higher sound. Middle C is 261.63 Hz and the A above it, A4, is 440 Hz."
  - q: "Does this tool need the internet or an audio file to work?"
    a: "No. The sound is made in the browser with the Web Audio API, and no audio file is loaded."
---

A piano keyboard is a good way to learn note names and pitch. This free piano keyboard lets you press keys and hear the notes right in your browser, from middle C up to the next C. Each note shows its name and its pitch in hertz, so you can learn which note sounds higher and which sounds lower, and how the notes of a scale fit together.

## Try next

- {{link:TLS-1440}}
- {{link:TLS-1441}}

## How to use

Press any key button on the page to hear that note. Or type a note name in the box, for example C4, and press Play note. Press Try an example to play middle C. The result shows the note name and its pitch in hertz. Press Clear to start again, Copy result to copy the note and its pitch, or Download result to save them as a text file.

## The logic

Each note has a set pitch, measured in hertz. The note A4 is the reference pitch at 440 Hz. Other notes are worked out from it: each step up by one semitone multiplies the pitch by the twelfth root of 2, and each step down divides it by the same amount. Middle C, C4, sits nine semitones below A4, which gives 261.63 Hz. The sound is made in the browser with the Web Audio API, and no audio file is loaded.

## Worked example

Press Try an example, or type C4 and press Play note. The tool plays middle C and shows that C4 is 261.63 Hz. Press A4 and the tool shows 440 Hz. Press C5 and the tool shows 523.25 Hz, which is exactly twice the pitch of C4, because C5 is one octave above middle C. The C major scale, C4, D4, E4, F4, G4, A4, B4 and C5, rises in pitch at each step.

## What the result means

The result tells you the note you played and its pitch in hertz. A higher hertz number means a higher sound. Use it to learn note names, to check the pitch of a note, or to play simple tunes by pressing the keys in order. The keyboard covers one octave from C4 to C5, which is enough for many simple songs.
