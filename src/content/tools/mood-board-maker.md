---
id: TLS-0342
title: Mood Board Maker
slug: mood-board-maker
description: "Make a simple mood board in your browser. Pick up to six colours, add short text notes, and download the finished board as a PNG image."
category: image-and-design-utilities
subcategory: ""
topics: [mood, board, colours, design, notes, inspiration]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: mood-board-maker
faq:
  - q: "What does the Mood Board Maker do?"
    a: "It arranges up to six colours and your short text notes into a mood board drawn on a canvas. You can see the board at once and download it as a PNG image."
  - q: "Does my mood board leave my browser?"
    a: "No. The board is made in your browser on your own device, and nothing is sent anywhere. Your colours and notes stay with you."
  - q: "How many colours and notes can I add?"
    a: "You can pick up to six colours and add as many short notes as fit, one note per line. At least one colour and one note are needed to download the board."
  - q: "What size is the downloaded image?"
    a: "The board is 900 by 600 pixels, and it downloads as a PNG image you can share or use in a design."
  - q: "What happens if I pick no colour?"
    a: "The tool shows a plain message and asks you to pick at least one valid colour. It does not draw an empty board, and it does not crash."
---

A mood board brings the feel of a project together in one place: the colours, and a few short words about the mood. This tool makes one in your browser from up to six colours and short text notes. The colours appear as blocks on a canvas, with the notes written below them, and the finished board downloads as a PNG image. The board is made in the browser, and nothing is sent anywhere.

## Try next

- {{link:TLS-0335}}
- {{link:TLS-0332}}

## How to use

Pick up to six colours with the colour pickers, or type hex values in the boxes, for example #2563eb. Type your short notes in the notes box, one note per line, for example Calm blue for trust. The board draws at once on the canvas below. Press Try an example to see a board with three colours and three notes. Press Copy result to copy a short summary of the board, or Download result to save the board as a PNG image. Press Clear to start again, or press Escape on your keyboard to clear. If you pick no colour or add no note, the tool shows a plain message.

## The logic

A mood board is a grid of colour blocks with text notes under it. The tool takes up to six valid colours and puts them in rows of three, each block 280 by 180 pixels with a small gap between blocks. A colour typed as a short 3 digit hex, like #f00, is expanded to the full 6 digit form #ff0000, so every block shows the right colour. Each note is written on its own line below the blocks, in dark text on a white board, so the notes stay easy to read. The canvas is 900 by 600 pixels, which fits the two rows of blocks and the notes.

## Worked example

Pick #2563eb, #7c3aed and #facc15 as the first three colours, and add the notes Calm blue for trust, Warm purple for ideas, and Sunny yellow for energy. The board shows three colour blocks in one row, blue, purple and yellow, each with its hex value written on it, and the three notes written below in order. Add a fourth colour and it starts a second row of blocks under the first row.

## What the result means

The result line tells you how many colours and notes the board holds, and the canvas shows the board itself. The colour blocks let you see at a glance whether the colours work together, and the notes remind you what each colour is meant to say. If the board looks too busy, use fewer colours or shorter notes. The downloaded PNG is the same board you see on the page, 900 by 600 pixels.
