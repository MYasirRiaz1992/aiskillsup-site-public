---
id: TLS-1083
title: Dice Roller
slug: dice-roller
description: "Roll dice in your browser. Type how many dice you want, add a seed to repeat the same roll, and see each die and the total fast."
category: fun-and-games-tools
topics: [dice roller, dice, games, chance]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: dice-roller
faq:
  - q: "What is a dice roller?"
    a: "It is a tool that rolls dice by chance and shows each die and the total."
  - q: "How many dice can I roll?"
    a: "You can roll 1 to 10 dice at once."
  - q: "What does the seed do?"
    a: "The seed is a starting number for the roll. The same seed always gives the same dice, so you can repeat a roll."
  - q: "Can I use it for board games?"
    a: "Yes. Use it when you play board games and need dice fast."
  - q: "What units does the tool use?"
    a: "Dice for the count. The faces and total have no unit."
---

Roll dice in your browser. Type how many dice you want, and the tool rolls them and shows each die and the total.

## Try next

- {{link:TLS-1515}}
- {{link:TLS-1522}}

## How to use

Type how many dice you want, such as 2. Type a seed number if you want to repeat the same roll later, or leave it blank for a fresh roll. Press Roll the dice. The tool shows each die and the total. Press Try an example to roll 2 dice with seed 42. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses a seeded random generator. Each die gives a number from 1 to 6. A roll of 2 dice with seed 42 gives 2 and 1, a total of 3.

## Worked example

Take 2 dice with seed 42. The tool gives 2 and 1, a total of 3. Use the same seed again and you get 2 and 1 again.

## What the result means

The result is the face of each die and the total. Every face from 1 to 6 has the same chance, so the roll is fair.
