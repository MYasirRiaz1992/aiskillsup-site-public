---
id: TLS-1518
title: Breakout Game
slug: breakout-game
description: "Play Breakout in your browser. Move the paddle with arrow keys or buttons, bounce the ball, break every brick, and keep the ball in play to win."
category: fun-and-games-tools
topics: [breakout game, arcade game, paddle game, browser game, bricks]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: breakout-game
faq:
  - q: "How do I move the paddle?"
    a: "Use the Left and Right arrow keys on your keyboard, or press the Move left and Move right buttons below the game."
  - q: "How do I win?"
    a: "Break every brick on the screen. Each brick is worth 10 points."
  - q: "What happens if I miss the ball?"
    a: "You lose one life. You start with three lives, and the game ends when they are gone."
  - q: "Does the ball speed up?"
    a: "The ball keeps the same speed through the game, so you can learn its rhythm and plan your paddle moves."
  - q: "Can I play on my phone?"
    a: "Yes. The Move left and Move right buttons work by touch, so you can play without a keyboard."
---

Breakout is a classic arcade game. You move a paddle, bounce a ball, and break bricks, one by one. This free Breakout game runs in your browser, with arrow keys or on screen buttons to move the paddle.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Press Start to launch the ball. Move the paddle with the Left and Right arrow keys, or press the Move left and Move right buttons. Bounce the ball into the bricks to break them. You have three lives. If the ball passes the paddle, you lose a life. Press Try an example to set up a practice game, Clear to reset, Copy result to copy the score, or Download result to save it.

## The logic

The ball moves in a straight line until it hits something. Hitting a side wall or the top flips its direction. Hitting the paddle sends it back up. Hitting a brick removes the brick, adds 10 points, and flips the ball. If the ball reaches the bottom, you lose one of three lives. Break every brick to win.

## Worked example

Start a game and watch the ball. A ball at the left edge moving left hits the wall and bounces back to the right, because the wall flips its sideways direction. A ball falling onto the paddle bounces back up, because the paddle flips its vertical direction. Each brick you break adds 10 points to your score.

## What the result means

The result shows your score, your lives left, and how many bricks are left. A rising score means you are breaking bricks. When the brick count reaches zero, you win. When your lives reach zero, the game is over.
