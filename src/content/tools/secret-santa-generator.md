---
id: TLS-1067
title: Secret Santa Generator
slug: secret-santa-generator
description: "Assign Secret Santa pairs for your group. Type the names and a seed, and get fair pairs at once where no one gives to themself."
category: calculator-tools
topics: [secret santa, gift, party, generator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: secret-santa-generator
faq:
  - q: "What is Secret Santa?"
    a: "It is a gift game where each person in a group gives a gift to one other person, picked at random."
  - q: "Why does the tool need a seed?"
    a: "The seed makes the draw the same every time for the same seed, so you can check the result again later."
  - q: "Can someone give to themself?"
    a: "No. Each person gives to the next person in the shuffled list, so no one is paired with themself."
  - q: "How many people do I need?"
    a: "At least two. The game works best with five or more people, so the pairs feel random."
  - q: "What units does the tool use?"
    a: "People for the count. The names and seed have no unit."
---

Assign Secret Santa pairs. Type the names and a seed, and the tool gives fair pairs where no one gives to themself.

## Try next

- {{link:TLS-0967}}
- {{link:TLS-0944}}

## How to use

Type the names separated by commas. Type a seed number, such as 42. Press Assign Secret Santa pairs. The tool shows the people, the pairs and who gives to whom. Press Try an example to assign the example pairs. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool shuffles the names with the seed, then each person gives to the next person in the shuffled list. A group of 10 people generates 10 pairs, and no one is paired with themself.

## Worked example

Take 10 names with the seed 42. The tool shuffles the names, then pairs each person with the next one in the list, so all 10 people give and all 10 people receive.

## What the result means

The result is a fair Secret Santa draw. The same seed always gives the same pairs, so you can share the seed to check the draw.
