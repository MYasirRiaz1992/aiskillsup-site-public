---
id: TLS-0974
title: Word Search Generator
slug: word-search-generator
description: "Build a word search puzzle from your words, in a grid you can print and solve, with every word hidden across or down for class fun."
category: student-tools
topics: [word search, puzzle, vocabulary, classroom]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: word-search-generator
faq:
  - q: "What is a word search?"
    a: "It is a grid of letters with words hidden across or down. You find each word and circle it in the grid."
  - q: "What is a seed?"
    a: "It is a number that starts the puzzle. The same seed always gives the same grid, so the puzzle is repeatable."
  - q: "What if a word does not fit?"
    a: "The tool shows an error. Use a bigger grid, shorter words or fewer words, and try again."
  - q: "Can I print the puzzle?"
    a: "Yes. Press Download result to save the puzzle as a text file, then print it."
  - q: "What words work best?"
    a: "Short words of 3 to 8 letters work best. Long words need a big grid and may clash with other words."
---

Build a word search puzzle. Type the words, the grid size and a seed number, and the tool shows the puzzle grid.

## Try next

- {{link:TLS-0950}}
- {{link:TLS-0952}}

## How to use

Type the words separated by commas, the grid size and a seed number. Press Build word search puzzle. The tool shows the word count, the grid size, the cells and the grid. Press Try an example to build the example puzzle of 5 words in a 10 by 10 grid. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool places each word across or down in the grid using a seeded shuffle, then fills the empty cells with random letters. A puzzle with 5 words in a 10 by 10 grid generates a grid with 100 cells showing all 5 words.

## Worked example

Take 5 words, cat, dog, bird, fish and lion, in a 10 by 10 grid with seed 7. Each word is placed across or down, and the grid has 100 cells.

## What the result means

The result is a puzzle you can print and solve. The same seed always gives the same grid, so you can share the puzzle or make a new one with a new seed.
