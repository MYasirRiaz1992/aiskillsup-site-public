---
id: TLS-0657
title: Giveaway Winner Picker
slug: giveaway-winner-picker
description: "Pick one winner from a list of entries with a seeded draw that stays stable for the example. A real giveaway should use a fresh random draw instead."
category: seo-and-content-tools
topics: [giveaway, winner, contest, random, social media]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: giveaway-winner-picker
faq:
  - q: "How does the picker choose a winner?"
    a: "The tool takes your entries and your seed, turns the seed into a number, and uses that number to pick one entry. The same entries and the same seed always give the same winner."
  - q: "What is the seed for?"
    a: "The seed sets the starting point of the pick. Change the seed and the pick can change. Keep the seed the same and the result stays stable, which is handy for the worked example."
  - q: "Can I use this for a real giveaway?"
    a: "A real giveaway should use a fresh random draw, not a seeded pick that can be repeated. This tool is fine for practice and for a fair demo, but use a fresh draw when a real prize is at stake."
  - q: "How do I add entries?"
    a: "Type one entry per line, for example one name per line. Blank lines are skipped, so you can leave gaps between groups of entries."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you pick a winner and the tool saves the entry count, the seed and the winner as a plain text file."
---

Pick one winner from a list of entries. The pick is seeded and stable for the example, so the same entries and seed always give the same winner. A real giveaway should use a fresh random draw.

## Try next

- {{link:TLS-0602}}
- {{link:TLS-0612}}

## How to use

Type one entry per line and type a seed, then press Pick a winner. The tool shows the entry count, the seed and the winner, with a bar chart of the entries. Press Try an example to pick from Ali, Sara, Hassan and Bilal with the seed 7. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool reads the entries one line at a time and skips blank lines. It turns the seed text into a number with a simple string hash, then uses that number to start a small seeded random generator. The generator picks one position in the list, and the entry at that position is the winner. Because the seed sets the start, the same entries and seed always give the same winner.

## Worked example

Use the example: the entries are Ali, Sara, Hassan and Bilal, one per line, and the seed is 7. The tool picks one of the four entries as the winner. Press Try an example again with the same entries and seed and the same winner comes up, because the pick is seeded and stable. Change the seed to another number and the pick may change.

## What the result means

The result names one winner from your list and shows the entry count and the seed used, so anyone can repeat the same pick and check it. If the winner is not in your list, something went wrong with the entries, so check the lines and pick again. For a real prize, run a fresh random draw instead of a seeded pick.
