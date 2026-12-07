---
id: TLS-0333
title: SVG Wave Generator
slug: svg-wave-generator
description: "Make a smooth SVG wave shape in your browser. Pick the width, height, wave count and colour, preview the shape, then copy or download the SVG code."
category: image-and-design-utilities
subcategory: ""
topics: [svg, wave, shape, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: svg-wave-generator
faq:
  - q: "What does the SVG Wave Generator do?"
    a: "It makes a smooth wave shape as SVG code. You pick the width, height, wave count and colour, and the tool shows a preview and gives you SVG code you can copy or download."
  - q: "Does my work leave my browser?"
    a: "No. The code is made in your browser and never sent anywhere. Nothing you pick is uploaded or stored on a server."
  - q: "What do I get when I download the result?"
    a: "You get an SVG file with the wave shape inside it. You can open it in a browser or place it on your own page, for example as a divider between two sections."
  - q: "How does the wave count change the shape?"
    a: "Each wave adds one full rise and fall across the width. One wave gives a single gentle curve, while 3 waves give three curves side by side in the same width."
  - q: "What happens if I enter a size outside the allowed range?"
    a: "The tool shows a plain message that asks for a width from 100 to 2000, a height from 20 to 600 and a wave count from 1 to 10. It does not crash and it does not show a broken shape."
---

A wave shape makes a soft divider between two parts of a page, much softer than a straight line. This tool draws that wave as SVG code in your browser, with the width, height, wave count and colour you pick, and shows a live preview. The code is made in your browser and never sent anywhere.

## Try next

- {{link:TLS-0332}}
- {{link:TLS-0334}}

## How to use

Type a width in pixels, a height in pixels and a wave count, then pick a colour. The preview updates at once and shows the wave at full width. Press Try an example to load a wave 600 pixels wide and 120 pixels high with 3 waves in blue. Press Copy result to copy the SVG code, or Download result to save it as an SVG file. Press Clear to start again, or press Escape on your keyboard to clear. If you enter a size outside the allowed range, the tool shows a plain message and asks for a width from 100 to 2000, a height from 20 to 600 and a wave count from 1 to 10.

## The logic

The tool builds one SVG path. It starts at the bottom left corner, goes up to the middle of the left edge, then draws one smooth curve for each wave across the width. Each curve uses two control points that pull it up and then down, so the line rises and falls in a smooth arc. After the last wave, the path drops to the bottom right corner and closes along the bottom edge, so the shape below the wave line is filled with your colour.

## Worked example

Press Try an example. The width is 600 pixels, the height is 120 pixels and the wave count is 3, so the wave line crosses the middle at 120 pixels high with three rises and falls. The SVG code holds a view box of 600 by 120, a path that starts at the bottom left corner, and a fill colour of blue. Change the wave count to 1 with the same size, and the same width holds a single long curve instead of three short ones.

## What the result means

The preview is the wave exactly as the SVG code draws it, so if the preview looks right, the code is right. The bars below it show the width, the height, the wave count and the height of the wave line itself. If the wave looks too flat, raise the height. If it looks too busy, lower the wave count. The SVG code in the result box is ready to copy into your own page, where it works as a divider or as a decorative shape.
