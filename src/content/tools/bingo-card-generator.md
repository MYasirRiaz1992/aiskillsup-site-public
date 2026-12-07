---
id: TLS-0976
title: Bingo Card Generator
slug: bingo-card-generator
description: "Build a bingo card from your words, in a 5 by 5 grid with a free centre, using a seed so the same card can be made again for class games."
category: student-tools
topics: [bingo card, bingo, classroom game, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: bingo-card-generator
faq:
  - q: "What is a seed?"
    a: "It is a number that starts the shuffle. The same seed always gives the same card, so you can make the same card again."
  - q: "Why is the centre free?"
    a: "Bingo cards always have a free centre square. It counts as marked from the start, so a line through the middle is easier."
  - q: "How many words do I need?"
    a: "At least 24, one for each cell except the free centre. More words give more variety when you make new cards."
  - q: "Can every student get a different card?"
    a: "Yes. Give each student a different seed number, and each card will shuffle the words in a new order."
  - q: "How do you win bingo?"
    a: "Mark a full row, column or diagonal. The caller reads the words, and the first player with a full line shouts bingo."
---

Build a bingo card. Type the words and a seed number, and the tool shows a 5 by 5 card with a free centre.

## Try next

- {{link:TLS-0967}}
- {{link:TLS-0966}}

## How to use

Type at least 24 words separated by commas, then a seed number. Press Build bingo card. The tool shows the card with 25 cells and the centre marked FREE. Press Try an example to build the example card with seed 42. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool shuffles the words with a seeded shuffle, takes 24 of them and lays them in a 5 by 5 grid, with the centre cell marked FREE. A 5 by 5 card generates 25 cells.

## Worked example

Take 24 words with seed 42. The shuffle mixes the words, the first 24 fill the card, and the centre cell reads FREE.

## What the result means

The result is a bingo card you can print and play. Call out the words one by one, and the first player to mark a full row, column or diagonal wins.
