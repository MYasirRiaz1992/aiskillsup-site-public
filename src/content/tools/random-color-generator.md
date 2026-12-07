---
id: TLS-0325
title: Random Color Generator
slug: random-color-generator
description: "Make random hex colours in your browser with the built in crypto tool. Pick how many you want, see each colour as a swatch, then copy or save the palette."
category: image-and-design-utilities
subcategory: ""
topics: [color, random, hex, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: random-color-generator
faq:
  - q: "What does the Random Color Generator do?"
    a: "It makes random hex colours in your browser. You pick how many colours you want, and the tool shows each one as a swatch with its hex value."
  - q: "How are the colours made?"
    a: "The colours are made in your browser with the built in crypto tool, which picks random bytes for the red, green and blue parts of each colour. Nothing is sent anywhere."
  - q: "Can I get the same colour twice?"
    a: "Yes, it can happen by chance, because each colour is picked on its own. With 5 colours the chance is very low, but a repeat is still a fair random result."
  - q: "How many colours can I make at once?"
    a: "You can make 1, 3, 5 or 10 colours at once. Pick a count from the list, then press Try an example to make a fresh set."
  - q: "How do I keep a colour I like?"
    a: "Press Copy result to copy the list of hex colours, or Download result to save it as a text file. Then paste the hex value into your design tool."
---

Stuck for a colour? This tool makes random hex colours in your browser, shows each one as a swatch, and lets you copy or save the palette. The colours are made on your own device, and nothing is sent anywhere.

## Try next

- {{link:TLS-0315}}
- {{link:TLS-0297}}

## How to use

Pick how many colours you want from the list: 1, 3, 5 or 10. Press Try an example to make a fresh set, and the colours show at once as swatches with their hex values. Change the count to make a bigger or smaller set. Press Copy result to copy the list, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. A fresh set is made for you when the page first loads.

## The logic

Each hex colour holds a red, green and blue number from 0 to 255. The tool asks the built in crypto tool in your browser for random bytes, one for each of the three numbers, then turns those numbers into a hex colour such as #a3f27c. Each colour is made on its own, so one colour tells you nothing about the next. The crypto tool is the same random source browsers use for security work, so the picks are fair and not a fixed pattern.

## Worked example

Pick 5 colours and press Try an example. You might get a set such as #e84a5f, #2f9e44, #1971c2, #f08c00 and #7048e8, or a wholly different set, because every press makes a new random set. Each hex value has 6 hex digits after the # sign: the first two give red, the middle two give green, and the last two give blue. Copy the list to keep a set you like, because the next press makes a new one.

## What the result means

The result line lists every colour in the set as a hex value, and the swatches let you see them. A set with colours that sit far apart on the wheel looks bright and varied, while a set that lands close together looks calm. If you like only one colour in a set, copy that single hex value and use it on its own. If you want a set that works together, make a few sets and keep the one that looks best to you.
