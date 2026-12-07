---
id: TLS-1519
title: Connect Four
slug: connect-four
description: "Play Connect Four in your browser. Drop red and yellow discs, take turns with a friend, and line up four discs in a row, column, or diagonal to win."
category: fun-and-games-tools
topics: [connect four, board game, two player game, strategy game, browser game]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: connect-four
faq:
  - q: "How do I drop a disc?"
    a: "Press a column button under the board, or press number keys 1 to 7 on your keyboard. The disc falls to the lowest free space in that column."
  - q: "Who moves first?"
    a: "Red moves first, then Yellow, and the players take turns until someone wins or the board is full."
  - q: "How do I win?"
    a: "Line up four of your discs in a row, in a column, or on a diagonal. The game checks every line of four after each move."
  - q: "What happens if a column is full?"
    a: "You cannot drop a disc in a full column. Pick a different column for your move."
  - q: "Can I play alone?"
    a: "The game is made for two players on one screen, but you can also play both sides yourself to practice spotting lines of four."
---

Connect Four is a classic two player board game. Players take turns dropping discs into a grid, and the first player to line up four discs in a row wins. This free Connect Four game runs in your browser, so two players can share one screen.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-1390}}

## How to use

Press a column button, or press number keys 1 to 7, to drop a disc into that column. Red moves first, then Yellow. The disc falls to the lowest free space in the column. Press Try an example to see a winning line, Clear to start a new game, Copy result to copy the game state, or Download result to save it.

## The logic

The board has 7 columns and 6 rows. A disc dropped in a column falls to the lowest empty row. After each move, the game checks every line of four cells in a row, in a column, and on both diagonals. If one player owns all four cells in any line, that player wins. If the board fills up with no winner, the game is a draw.

## Worked example

Use the example: Red drops in column 1, Yellow drops in column 2, and they repeat this three more times. After Red drops a fourth disc in column 1, Red owns four discs in a vertical line in column 1, so Red wins the game.

## What the result means

The result tells you whose turn it is, or who won. A win message names the winner and the line they made. A draw message means the board is full with no line of four. Start a new game with Clear to play again.
