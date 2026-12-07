---
id: TLS-0106
title: CSS Border Radius Generator
slug: css-border-radius-generator
description: Set each corner of a box and get the border radius CSS at once. A preview shows the shape, and it all runs in your browser, with nothing sent anywhere.
category: web-development-tools
subcategory: ""
topics: [css, border radius, design, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-border-radius-generator
faq:
  - q: "What does the border radius generator do?"
    a: "It builds the CSS line that rounds the corners of a box. You set each corner on its own, pick a unit, and the tool gives you the border radius line and a live preview of the shape."
  - q: "In which order do the four values go?"
    a: "Clockwise from the top left: top left, top right, bottom right, bottom left. That is the order CSS uses, and the preview box follows the same order."
  - q: "Which unit should I pick?"
    a: "Pixels are the most direct choice for a fixed size. Percent rounds relative to the size of the box, so 50 percent on a square gives a circle. Em and rem scale with the text size of the page."
  - q: "Why is a value capped at 500?"
    a: "Very large values add nothing to the shape once the corner is fully round, and they make the CSS harder to read. The cap keeps the numbers short while the preview still shows the full rounding."
  - q: "Does the tool save or send my values?"
    a: "No. The CSS is built in your browser only. Nothing you type is sent anywhere or saved to a server."
---

Rounded corners make a box, a card or a button look softer and friendlier, but writing the right border radius values by hand means a lot of guessing. This tool lets you set each corner of a box on its own, shows you the shape at once, and gives you the CSS to copy into your own stylesheet.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0001}}

## How to use

Type a number into each of the four corner boxes: top left, top right, bottom right and bottom left. Pick a unit: px, percent, em or rem. The preview box changes shape at once, and the CSS appears in the box below. Press Copy result to copy the CSS, or Download result to save it as a CSS file. Press Try an example to fill in 10, 20, 30 and 40 pixels. A value below zero becomes zero, and a value above 500 becomes 500, so the shape always stays sane. The tool runs in your browser only, and nothing is sent anywhere.

## The logic

The tool reads the four corner numbers and the unit you picked, then joins them into one border radius line in clockwise order: top left, top right, bottom right, bottom left. Each number is kept as typed, with the unit added after it. Empty boxes count as zero. Values below zero are raised to zero, and values above 500 are lowered to 500. The same four values are used to shape the preview box, so what you see is what the CSS gives you.

## Worked example

Set the corners to 10, 20, 30 and 40 pixels, in clockwise order from the top left. The tool gives back exactly this:

```
border-radius: 10px 20px 30px 40px;
```

The top left corner rounds by 10 pixels, the top right by 20, the bottom right by 30 and the bottom left by 40. The preview box shows a gentle slope of rounding from the top left to the bottom right. The bars show each corner value next to the others.

## What the result means

One border radius line means you can paste it into any CSS rule for a box, a card or a button. Equal values on all four corners give a box with the same rounding everywhere. A large value on one corner and zero on the others gives a single soft corner. A value of 50 percent on a square box gives a circle. If the preview looks flat, check that the numbers are above zero and that the unit matches what you meant.
