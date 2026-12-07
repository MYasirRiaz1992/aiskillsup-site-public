---
id: TLS-1077
title: Random Number Generator
slug: random-number-generator
description: "Pick a random number in any range you choose. Type the lowest and highest number, add a seed to repeat the same draw, and get your number fast."
category: fun-and-games-tools
topics: [random number, random, numbers, chance]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: random-number-generator
faq:
  - q: "What is a random number?"
    a: "It is a number picked by chance from a range, so no one can guess it before the draw."
  - q: "What does the seed do?"
    a: "The seed is a starting number for the draw. The same seed always gives the same result, so you can repeat a draw."
  - q: "Can I pick a number without a seed?"
    a: "Yes. Leave the seed blank and the tool picks a fresh random number each time."
  - q: "Can the lowest and highest number be the same?"
    a: "No. The lowest number must be below the highest number, so the range has at least two numbers."
  - q: "What units does the tool use?"
    a: "Whole numbers for the range and the result. The number has no unit."
---

Pick a random number in any range you choose. Type the lowest and highest number, and the tool picks one number from that range.

## Try next

- {{link:TLS-0967}}
- {{link:TLS-0944}}

## How to use

Type the lowest number and the highest number, such as 1 and 100. Type a seed number if you want to repeat the same draw later, or leave it blank for a fresh draw. Press Pick a random number. The tool shows your number, the range, and the seed. Press Try an example to pick a number from 1 to 100 with seed 42. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses a seeded random generator. With seed 42, the first draw from 1 to 100 gives 26. A range of 1 to 100 with seed 42 gives 26.

## Worked example

Take a range of 1 to 100 with seed 42. The tool gives 26. Use the same seed again and you get 26 again, so you can repeat the same draw any time.

## What the result means

The result is one random number from your range. Every number in the range has the same chance of being picked, so the result is fair.
