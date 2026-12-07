---
id: TLS-0340
title: Brand Color Palette Builder
slug: brand-color-palette-builder
description: "Build a brand colour palette with up to five colours you pick. See the colours as swatches with hex values, then copy the palette to use in a design."
category: image-and-design-utilities
subcategory: ""
topics: [brand, color, palette, hex, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: brand-color-palette-builder
faq:
  - q: "What does the Brand Color Palette Builder do?"
    a: "It lets you pick up to 5 colours and shows them as a palette, with a swatch and a hex value for each colour. You can copy the palette or save it as a text file."
  - q: "How many colours can a palette hold?"
    a: "A palette can hold up to 5 colours. If you try to add a sixth colour, the tool shows a plain message and asks you to remove one first."
  - q: "Can I add the same colour twice?"
    a: "No. If a colour is already in the palette, the tool shows a plain message and does not add it again."
  - q: "What happens if I type a colour that is not valid?"
    a: "The tool shows a plain message and asks you to type a valid hex colour, for example #2563eb. It does not crash and it does not add a wrong colour."
  - q: "How do I copy my palette?"
    a: "Press Copy result to copy a line like Brand palette, followed by the hex values. Press Download result to save the same line as a text file."
---

A brand needs a small set of colours that work together, for a website, a logo, and social posts. This tool lets you pick up to 5 colours, shows them as swatches with their hex values, and lets you copy the palette to use in a design. The work happens in your browser, and nothing is sent anywhere.

## Try next

- {{link:TLS-0321}}
- {{link:TLS-0326}}

## How to use

Pick a colour with the colour picker, or type a hex colour in the text box, for example #2563eb. Press Add colour to palette to add it. The palette shows below, with a swatch and a hex value for each colour, and a Remove button under each one. Press Try an example to load a palette with 3 colours. Press Copy result to copy the palette, or Download result to save it as a text file. Press Clear to empty the palette and start again, or press Escape on your keyboard to clear.

## The logic

A palette is a list of hex colours, and it can hold at most 5. When you add a colour, the tool first checks that the hex value is valid, with 3 or 6 hex digits, with or without the # sign. A 3 digit value is expanded to 6 digits, so #f00 becomes #ff0000. Then it checks that the colour is not already in the palette, and that the palette has fewer than 5 colours. Only then does it add the colour to the list. Removing a colour takes it out of the list, so you can add a different one.

## Worked example

Press Try an example. The palette loads 3 colours: #2563eb, #7c3aed, and #16a34a. The result line says the palette has 3 colours and lists them in order. Add #f59e0b next and the palette has 4 colours. Add #dc2626 and it has 5, which is full. Try to add one more and the tool shows a plain message that the palette already has 5 colours. Remove #dc2626 and you can add a different colour in its place.

## What the result means

The result line names how many colours the palette has and lists their hex values in order. The swatches let you see the colours side by side, so you can judge if they work together. If two colours look too close, remove one and try a different shade. If the palette feels full, use it as it is, with one colour for the main area and the rest for highlights and text.
