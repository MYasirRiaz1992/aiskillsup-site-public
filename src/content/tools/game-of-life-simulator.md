---
id: TLS-1515
title: Game of Life Simulator
slug: game-of-life-simulator
description: "Run Conway's Game of Life in your browser. Place live cells, step through generations, and watch patterns like blinkers and gliders grow and change."
category: all-mathematics-tools
topics: [game of life, cellular automata, conway, simulation, patterns]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: game-of-life-simulator
faq:
  - q: "What is the Game of Life?"
    a: "The Game of Life is a cellular automaton invented by John Conway in 1970. It is a grid of cells that live or die by simple rules, and it can make patterns that move, grow, and repeat."
  - q: "How do I place cells?"
    a: "Click any square on the grid to turn a cell on or off. You can also press Random cells to fill the grid with a random pattern."
  - q: "What is a blinker?"
    a: "A blinker is three live cells in a row. It flips between horizontal and vertical every step, so it has a period of 2."
  - q: "What is a glider?"
    a: "A glider is a small pattern of five live cells that moves across the grid as it steps, shifting one square diagonally every four generations."
  - q: "Can a pattern grow forever?"
    a: "Some patterns, like glider guns, keep making new cells and grow without end, while others settle down or die out. Try different starting patterns to see what happens."
---

Conway's Game of Life is a simple simulation that makes complex patterns from a few rules. Cells on a grid live, die, or are born based on their neighbors. This free Game of Life simulator runs in your browser, so you can place cells, step through generations, and watch patterns grow, move, or blink.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Click a square on the grid to place or remove a live cell. Press Next step to move one generation ahead, Run to keep stepping, or Stop to pause. Press Random cells to fill the grid, Try an example to place a blinker, or Clear to empty the grid. Copy result copies the step count and live cell count, and Download result saves it as a text file.

## The logic

Each cell has eight neighbors. A live cell with two or three live neighbors stays alive, and a live cell with fewer than two or more than three live neighbors dies. A dead cell with exactly three live neighbors becomes alive. These three rules run at the same time for every cell, and the result is the next generation.

## Worked example

Use the example: a horizontal blinker of three live cells in a row. After one step, the three cells form a vertical line, because the middle cell stays alive and the cells above and below it are born. After two steps, the pattern is horizontal again. The blinker has a period of 2, so it flips back and forth forever.

## What the result means

The result shows the step number and how many live cells are on the grid. If the count stays the same and the pattern repeats, you have found a stable pattern or an oscillator like the blinker. If the count grows, the pattern is spreading. If the count falls to zero, every cell has died.
