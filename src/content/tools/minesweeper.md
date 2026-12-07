---
id: TLS-1516
title: Minesweeper
slug: minesweeper
description: "Play Minesweeper free in your browser: a 9 by 9 board with 10 mines, plus Intermediate and Expert modes, flags, a timer, and a clear win or lose result."
category: fun-and-games-tools
topics: [minesweeper, game, puzzle, fun]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: minesweeper
faq:
  - q: "How do I play Minesweeper?"
    a: "Click a square to reveal it. If it is a mine, the game ends. If it is safe, it shows a number that tells you how many mines touch that square. Use those numbers to work out where the mines are."
  - q: "How do I flag a mine?"
    a: "Right click a square to place a flag, or turn on Flag mode and click the square. Click a flagged square again to remove the flag. Flags help you mark squares you think hold a mine."
  - q: "How do I win a game of Minesweeper?"
    a: "You win when you reveal every safe square on the board. You do not need to flag every mine, but flags help you keep track of the mines you have found."
  - q: "What are the difficulty levels?"
    a: "Beginner is a 9 by 9 board with 10 mines. Intermediate is a 16 by 16 board with 40 mines. Expert is a 16 by 30 board with 99 mines."
  - q: "Is my game sent anywhere?"
    a: "No. The game runs in your browser on your own device, and nothing you do in the game is sent or stored anywhere."
---

Minesweeper is a classic puzzle game. You open squares on a board, use the numbers to find the hidden mines, and try to clear every safe square without opening a mine. This version runs right in your browser, with three difficulty levels, flags, and a timer.

## Try next

- {{link:TLS-0943}}
- {{link:TLS-0039}}

## How to use

First, choose a difficulty from the list: Beginner, Intermediate, or Expert. A new board appears at once. Click a square to reveal it. If the square is safe and has no mines touching it, the game opens the empty squares around it for you. If it shows a number, that number tells you how many mines touch that square. Right click a square, or turn on Flag mode and click it, to place a flag where you think a mine is. Click a flagged square again to remove the flag. The line above the board shows the mine count, the flag count, and the time in seconds. Press New game to start a fresh board, or press Try an example to start a new Beginner game. Press Copy result to copy the score line, or Download result to save it as a text file.

## How it works

The Beginner board has 9 rows and 9 columns, which is 81 squares, and 10 of those squares hold mines placed at random. Intermediate has 16 rows and 16 columns with 40 mines, and Expert has 16 rows and 30 columns with 99 mines. Each safe square counts the mines in the eight squares around it, and that count is the number you see when you reveal it. A square with a count of zero opens its neighbours too, because none of them can be a mine on that edge. You win when every safe square is revealed, and you lose at once if you reveal a mine.

## Worked example

Start a Beginner game. Click a square near the middle of the board. If it shows the number 1, exactly one of the eight squares around it holds a mine, and the other seven are safe. If a square shows 0, the game opens the empty area around it, and the numbers on the edge of that area tell you where to look next. Flag a square when the numbers leave only one place for a mine, then reveal the safe squares around it and keep going until the board is clear.

## What the result means

The score line tells you how many mines the board holds, how many flags you placed, and how many seconds the game took. A win means you revealed all 71 safe squares on a Beginner board without opening a mine. A loss means you opened a mine, so try a new board and use the numbers more slowly next time.
