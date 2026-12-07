---
id: TLS-1106
title: Rock Paper Scissors
slug: rock-paper-scissors
description: "Play Rock Paper Scissors against the computer. Pick Rock, Paper, or Scissors, and see if you win, lose, or draw in seconds."
category: fun-and-games-tools
topics: [rock paper scissors, games, chance, fun]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: rock-paper-scissors
faq:
  - q: "How do I win at Rock Paper Scissors?"
    a: "Rock beats Scissors, Scissors beats Paper, and Paper beats Rock. The same pick on both sides is a Draw."
  - q: "What does the seed do?"
    a: "The seed is a starting number for the computer pick. The same seed always gives the same computer pick."
  - q: "Can I play without a seed?"
    a: "Yes. Leave the seed blank and the computer picks at random each round."
  - q: "Is there a best choice?"
    a: "No. Each choice wins against one choice and loses against one choice, so the game is fair."
  - q: "How does the score work?"
    a: "The tool counts your wins, computer wins, and draws across rounds until you press Clear."
---

Play Rock Paper Scissors against the computer. Pick Rock, Paper, or Scissors, and see if you win, lose, or draw.

## Try next

- {{link:TLS-1082}}
- {{link:TLS-1083}}

## How to use

Type a seed number if you want to repeat the same computer pick, or leave it blank for a random pick. Press Rock, Paper, or Scissors to play a round. The tool shows what the computer picked and who won. Press Play a round to play again with your last choice. Press Try an example to play Rock with seed 42. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

Rock beats Scissors, Scissors beats Paper, and Paper beats Rock. The same choice on both sides is a Draw. A computer pick with seed 42 is Rock, so a user pick of Rock gives a Draw.

## Worked example

Take a user pick of Rock and a computer pick of Rock with seed 42. Both picked Rock, so the result is a Draw. A user pick of Rock against Scissors wins, because Rock beats Scissors.

## What the result means

The result shows both picks and the winner. The score keeps count of your wins, computer wins, and draws.
