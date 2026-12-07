---
id: TLS-0318
title: Color Shades Generator
slug: color-shades-generator
description: "Make 5 darker shades from any base colour in your browser. Pick a colour, see the shades as hex values, and copy or save the list as text."
category: image-and-design-utilities
subcategory: ""
topics: [color, shades, design, hex, palette]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: color-shades-generator
faq:
  - q: "What does the Color Shades Generator do?"
    a: "It makes 5 darker shades from a base colour you pick, and shows each shade as a hex value with a swatch."
  - q: "Does my colour leave my browser?"
    a: "No. The work happens in your browser and nothing is sent anywhere. The shades are made on your own device."
  - q: "How are the shades made?"
    a: "Each red, green and blue number is multiplied by 0.8, 0.6, 0.4, 0.2 and 0, in turn, and rounded to the nearest whole number."
  - q: "What happens if I type a hex value that is not valid?"
    a: "The tool shows a plain message and asks you to type a hex colour such as #ff0000. It does not crash and it does not show a wrong result."
  - q: "Can I copy or save the shades?"
    a: "Yes. Press Copy result to copy the 5 shades, or Download result to save them as a text file on your device."
---

One colour is rarely enough for a design. Darker shades of the same colour work well for headings, borders and shadows. This tool makes 5 darker shades from any base colour you pick and shows each one as a hex value with a swatch. The work happens in your browser and nothing is sent anywhere.

## Try next

- {{link:TLS-0315}}
- {{link:TLS-0297}}

## How to use

Pick a colour with the colour picker, or type a hex value such as #ff0000 in the hex box. The result updates at once, with the 5 shades in order from lightest to darkest, each with a swatch and a bar. Press Try an example to see the shades of pure red. Press Copy result to copy the shades, or Download result to save them as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If you type a hex value that is not valid, the tool shows a plain message and asks you to type a valid hex colour.

## The logic

A shade is the base colour made darker by scaling its red, green and blue numbers down. The tool multiplies each number by 0.8, then 0.6, then 0.4, then 0.2, then 0, and rounds each answer to the nearest whole number. A factor of 0.8 keeps most of the colour, so the shade is only a little darker. A factor of 0 gives 0 for every channel, so the last shade is always black, #000000.

## Worked example

Press Try an example. The base colour is pure red, #ff0000. The 5 shades are #cc0000, #990000, #660000, #330000 and #000000. The first shade takes 255 times 0.8, which is 204, and 204 in hex is cc, so the red channel becomes cc and the other channels stay 00. The next shades follow the same rule with 0.6, 0.4 and 0.2.

## What the result means

The list runs from the lightest shade to the darkest, so shade 1 is close to the base colour and shade 5 is black. Use the lighter shades for large areas and text that must stay readable, and the darker shades for borders, shadows and small accents. If a shade looks too dark to read text on, pick a lighter shade from the list, because the same text colour may work on one shade and fail on another.
