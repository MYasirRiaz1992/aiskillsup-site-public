---
id: TLS-0105
title: CSS Box Shadow Generator
slug: css-box-shadow-generator
description: Build a soft CSS box shadow in seconds. Set the offset, blur, spread and colour, see the live preview, then copy the ready CSS for your site.
category: developer-and-web-utilities
subcategory: ""
topics: [web, css, shadow, design]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-box-shadow-generator
faq:
  - q: "What does blur do?"
    a: "Blur softens the edge of the shadow. A blur of 0 gives a sharp edge, and a larger blur gives a soft, faded edge."
  - q: "What does spread do?"
    a: "Spread grows or shrinks the whole shadow. A positive spread makes it bigger, and a negative spread makes it smaller."
  - q: "What is an inset shadow?"
    a: "An inset shadow falls inside the box instead of outside it, which looks like the box is pressed into the page."
  - q: "Does the tool save anything?"
    a: "No. The shadow is built in your browser only, and nothing leaves your device."
---

A box shadow lifts a card or a button off the page and gives a flat design a little depth. A small soft shadow looks neat, while a large dark shadow looks heavy. Getting the numbers right by trial and error takes time, so this tool lets you set each value and see the result at once.

## How to use

Set the horizontal offset to move the shadow left or right, and the vertical offset to move it up or down. Blur softens the edge of the shadow, and spread grows or shrinks it. Pick the shadow colour, and tick the inset box if you want an inner shadow instead of an outer one. Press Generate shadow and the preview updates, with the ready CSS in the box below. Press Copy CSS to copy it for your site.

## Formula or logic

A box shadow is written as box-shadow, then four lengths and a colour: horizontal offset, vertical offset, blur and spread, all in pixels, then the colour. A positive vertical offset puts the shadow below the box, and a positive horizontal offset puts it to the right. Blur spreads the edge softly, while spread grows the whole shadow. The word inset at the start turns it into an inner shadow that falls inside the box instead of outside it.

## Worked example

Set the horizontal offset to 4, the vertical offset to 4, the blur to 8, the spread to 0 and the colour to black. Press Generate and the preview shows a small soft shadow down and to the right of the box. The CSS reads: box-shadow, 4 pixels, 4 pixels, 8 pixels, 0 pixels, black. Paste that line in your CSS and any element gets the same shadow.

## What the result means

The result is the CSS line that draws the shadow you see in the preview. A soft, light shadow lifts a card gently, while a dark, hard shadow makes it look heavy. If the shadow looks wrong, change one number at a time and watch the preview. Copy the CSS when the shadow looks right.

