---
id: TLS-1096
title: Tic Tac Toe
slug: tic-tac-toe
description: "Play tic tac toe in your browser. Two players take turns on a 3 by 3 board, and the first to get three in a row wins the game."
category: fun-and-games-tools
topics: [tic tac toe, games, board games, play]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: tic-tac-toe
faq:
  - q: "How many players play tic tac toe?"
    a: "Two players play, X and O, taking turns."
  - q: "Who goes first?"
    a: "X always goes first in a new game."
  - q: "How do you win?"
    a: "Get three of your marks in a row, a column, or a diagonal."
  - q: "What is a draw?"
    a: "A draw means the board filled up with no three in a row for either player."
  - q: "What units does the tool use?"
    a: "Marks for the count. The winner has no unit."
---

Play tic tac toe in your browser. Two players take turns on a 3 by 3 board, and the first to get three in a row wins the game.

## Try next

- {{link:TLS-1518}}
- {{link:TLS-1515}}

## How to use

Press New game to clear the board. Click a cell to place X, then the next player clicks a cell to place O. Take turns until one player gets three in a row, or the board fills up for a draw. Press Try an example to play a game where X wins the top row. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool checks all 8 winning lines after each move: 3 rows, 3 columns, and 2 diagonals. A board with X in the whole top row gives X wins.

## Worked example

Take a game where X plays cells 1, 2, and 3, and O plays cells 4 and 5. X has the whole top row, so X wins with 3 X marks and 2 O marks.

## What the result means

The result is who won the game. X wins means X got three in a row, and a draw means the board filled up with no winner.
