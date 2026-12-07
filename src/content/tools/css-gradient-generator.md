---
id: TLS-0104
title: CSS Gradient Generator
slug: css-gradient-generator
description: Build a smooth CSS gradient in seconds. Pick two colours, a direction and a type, see the live preview, then copy the ready CSS for your site.
category: developer-and-web-utilities
subcategory: ""
topics: [web, css, gradient, design]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-gradient-generator
faq:
  - q: "What is the difference between linear and radial?"
    a: "A linear gradient blends in a straight line at an angle, while a radial gradient blends out from the middle in a circle."
  - q: "What does the angle mean?"
    a: "The angle sets the direction of a linear gradient. 90 degrees runs left to right, and 180 degrees runs top to bottom."
  - q: "Can I use the gradient on any element?"
    a: "Yes. Paste the background line in the CSS of a button, a card, a section or the whole page."
  - q: "Does the tool save anything?"
    a: "No. The gradient is built in your browser only, and nothing leaves your device."
---

A gradient blends one colour into another and gives a plain box, button or page background a smooth, modern look. Writing the CSS by hand means remembering the exact order of the angle and the colours, which is easy to get wrong. This tool builds the gradient for you and shows a live preview.

## How to use

Choose linear for a straight blend or radial for a blend that spreads out from the middle. For a linear gradient, set the angle in degrees: 90 degrees blends from left to right, 180 degrees blends from top to bottom, and 0 degrees blends from bottom to top. Pick the two colours with the colour pickers. Press Generate gradient and the preview updates at once, with the ready CSS in the box below. Press Copy CSS to copy it for your site.

## Formula or logic

A linear gradient is written as linear-gradient, then the angle in degrees, then the two colours in order. The first colour starts at one end and the second colour ends at the other end, with a smooth blend between them. A radial gradient is written as radial-gradient, then the word circle, then the two colours, with the first colour in the middle and the second colour at the edge. The colours use the hex values from the pickers, so the CSS matches the preview exactly.

## Worked example

Choose linear, set the angle to 90 degrees, pick blue for the first colour and purple for the second. Press Generate and the preview shows a smooth blend from blue on the left to purple on the right. The CSS reads: background, linear-gradient, 90 degrees, blue, purple. Paste that line in your CSS and any element gets the same blend.

## What the result means

The result is the CSS line that paints the blend you see in the preview. If the blend looks too sharp, pick colours that sit closer together. If it looks dull, pick colours further apart. Copy the CSS and paste it where you want the same blend.

