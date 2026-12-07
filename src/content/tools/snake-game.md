---
id: TLS-1099
title: Snake Game
slug: snake-game
description: "Play the snake game in your browser. Steer the snake with arrow keys, eat the food to grow, and do not hit the wall or yourself."
category: fun-and-games-tools
topics: [snake game, arcade game, games, play]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: snake-game
faq:
  - q: "What is the snake game?"
    a: "It is an arcade game where you steer a snake to eat food and grow without hitting a wall or its own tail."
  - q: "How do I steer the snake?"
    a: "Use the arrow keys on your keyboard to turn the snake left, right, up, or down."
  - q: "How do I score points?"
    a: "Each food you eat adds 1 point and makes the snake grow by one cell."
  - q: "When does the game end?"
    a: "The game ends when the snake hits a wall or its own tail."
  - q: "What units does the tool use?"
    a: "Cells for the length and points for the score."
---

Play the snake game in your browser. Steer the snake with arrow keys, eat the food to grow, and do not hit the wall or yourself.

## Try next

- {{link:TLS-1518}}
- {{link:TLS-1515}}

## How to use

Press Start game to start the snake. Use the arrow keys to steer it toward the food, marked with a star. Each food you eat makes the snake grow by one and adds 1 point. The game ends if the snake hits a wall or its own tail. Press Try an example to move the snake one step onto the food. Press Clear to stop and reset, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool moves the snake one cell at a time on a 10 by 10 grid. A snake with its head at (5, 5) moving right moves to (6, 5), and food at (6, 5) makes the snake grow to length 2 with a score of 1.

## Worked example

Take a snake with its head at (5, 5) moving right, with food at (6, 5). The snake moves to (6, 5), eats the food, and grows to length 2 with a score of 1.

## What the result means

The result is the snake length and points. A longer snake means you ate more food, and the game ends when the snake hits a wall or its tail.
