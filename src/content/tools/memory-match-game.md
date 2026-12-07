---
id: TLS-1095
title: Memory Match Game
slug: memory-match-game
description: "Play a memory match game with 16 cards and 8 pairs. Flip two cards at a time, match the pairs, and win when all 8 pairs match."
category: fun-and-games-tools
topics: [memory game, matching game, games, memory]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: memory-match-game
faq:
  - q: "How many cards are in the game?"
    a: "The game has 16 cards with 8 pairs to match."
  - q: "What happens when two cards do not match?"
    a: "The two cards flip back face down, so you must remember where they were."
  - q: "What does the seed do?"
    a: "The seed is a starting number for the shuffle. The same seed always gives the same deck, so you can repeat a game."
  - q: "How do I win?"
    a: "Match all 8 pairs. When the last pair matches, you win."
  - q: "What units does the tool use?"
    a: "Pairs for the count and percent for the score."
---

Play a memory match game with 16 cards and 8 pairs. Flip two cards at a time, match the pairs, and win when all 8 pairs match.

## Try next

- {{link:TLS-0974}}
- {{link:TLS-0976}}

## How to use

Press New game to shuffle the cards. Click a card to flip it, then click a second card. If the two cards match, they stay face up and you score 1 point. If they do not match, they flip back. Find all 8 pairs to win. Press Try an example to start a seeded game and match the first pair. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool builds a deck of 16 cards with 8 pairs, shuffled with a seeded random generator. Matching two equal cards scores 1 point, and matching all 8 pairs wins the game.

## Worked example

Take a new game with seed 42. The deck starts Mango, Orange, Banana, Lemon, Orange, and more. The first matching pair is Orange at positions 2 and 5. Flip those two cards and you score 1 of 8 pairs.

## What the result means

The result is how many pairs you matched so far. A score of 100 percent means you matched all 8 pairs and won the game.
