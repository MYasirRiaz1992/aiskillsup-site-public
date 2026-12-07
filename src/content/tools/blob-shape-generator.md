---
id: TLS-0334
title: Blob Shape Generator
slug: blob-shape-generator
description: "Make a random blob shape as SVG code in your browser. Pick how many points the blob has, preview the shape, then copy or download the code for your design."
category: image-and-design-utilities
subcategory: ""
topics: [svg, blob, shape, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: blob-shape-generator
faq:
  - q: "What does the Blob Shape Generator do?"
    a: "It makes a random blob shape as SVG code. You pick how many points the blob has and a colour, and the tool shows a preview and gives you SVG code you can copy or download."
  - q: "Does my work leave my browser?"
    a: "No. The code is made in your browser and never sent anywhere. Nothing you pick is uploaded or stored on a server."
  - q: "Why does the shape change each time I press Try an example?"
    a: "Each press picks new random radii for the points, using the built in random number tool in your browser. A new set of radii gives a new blob shape, even with the same point count."
  - q: "What do I get when I download the result?"
    a: "You get an SVG file with the blob shape inside it. You can open it in a browser or use it as a soft background shape on your own page."
  - q: "What happens if I enter a point count outside the allowed range?"
    a: "The tool shows a plain message that asks for a point count from 3 to 12. It does not crash and it does not show a broken shape."
---

A blob is a soft, round shape with no straight edges, and it works well behind a photo, a heading or a card. This tool makes a random blob as SVG code in your browser, with the point count and colour you pick, and shows a live preview. The code is made in your browser and never sent anywhere.

## Try next

- {{link:TLS-0332}}
- {{link:TLS-0333}}

## How to use

Type a point count from 3 to 12 and pick a colour. Press Try an example to make a random blob with 8 points in blue. Each press of Try an example makes a new random shape, so press it again until you like the shape you see. Changing the point count also makes a new random shape. Press Copy result to copy the SVG code, or Download result to save it as an SVG file. Press Clear to start again, or press Escape on your keyboard to clear. If you enter a point count below 3 or above 12, the tool shows a plain message and asks for a count in that range.

## The logic

The tool places one point for each count you pick around a circle, and gives each point a random distance from the centre, between 50 and 100 pixels. It then joins the points with smooth curves, one curve per point, and closes the shape back at the first point. Because each point sits at a different distance, the outline bulges out in some places and pulls in at others, which is what makes the soft blob look. The random distances come from the built in random number tool in your browser.

## Worked example

Press Try an example. The point count is 8, so the tool picks 8 random radii and joins 8 points with 8 smooth curves. With the fixed radii 60, 80, 55, 90, 70, 85, 65 and 75, the path starts at the first point and holds exactly 8 curve segments, one for each point. Press Try an example again and the radii change, so the same 8 points make a different blob.

## What the result means

The preview is the blob exactly as the SVG code draws it, so if the preview looks right, the code is right. The bars below it show the radius of each point, so you can see which points push out far and which ones pull in close. If the shape looks too spiky, use fewer points. If it looks too plain, use more points, or press Try an example again for a new random set of radii. The SVG code in the result box is ready to copy into your own page.
