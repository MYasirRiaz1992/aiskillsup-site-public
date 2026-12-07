---
id: TLS-0335
title: Mesh Gradient Generator
slug: mesh-gradient-generator
description: "Make a mesh gradient as CSS code in your browser. Pick four colours, preview the soft blend, then copy or download the CSS and use it in your own design."
category: image-and-design-utilities
subcategory: ""
topics: [gradient, css, mesh, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: mesh-gradient-generator
faq:
  - q: "What does the Mesh Gradient Generator do?"
    a: "It makes a mesh gradient as CSS code from four colours you pick. Each colour sits in one corner and fades into the others, and the tool shows a preview and gives you CSS you can copy or download."
  - q: "Does my work leave my browser?"
    a: "No. The code is made in your browser and never sent anywhere. Nothing you pick is uploaded or stored on a server."
  - q: "What is a mesh gradient?"
    a: "A mesh gradient blends four soft colour spots that sit in the four corners of a shape. Where the spots meet, the colours mix into smooth new shades, with no hard edge between them."
  - q: "What do I get when I download the result?"
    a: "You get a CSS file with a background rule that holds four radial gradients, plus a plain background colour that matches the first colour. You can paste those lines into your own style sheet."
  - q: "What happens if I pick colours that look alike?"
    a: "The gradient still works, but the blend looks flat, because the four corners hold almost the same colour. Pick colours that differ from each other for a clear blend."
---

A mesh gradient blends four colours into one soft background, with no hard lines between them. This tool builds that gradient as CSS code in your browser, from four colours you pick, and shows a live preview of the blend. The code is made in your browser and never sent anywhere.

## Try next

- {{link:TLS-0332}}
- {{link:TLS-0333}}

## How to use

Pick four colours, one for each corner. The preview updates at once and shows the four colours blending into each other. Press Try an example to load blue, purple, amber and green. Press Copy result to copy the CSS, or Download result to save it as a CSS file. Press Clear to start again, or press Escape on your keyboard to clear. If you pick colours that look alike, the blend looks flat, so pick colours that differ from each other for a clear result.

## The logic

The tool places one radial gradient in each corner: top left, top right, bottom left and bottom right. Each gradient starts with its colour at full strength in its corner and fades to clear over a short distance, so the colours meet and mix in the middle. The four gradients stack in one background rule, and a plain background colour that matches the first colour sits behind them, so the shape still has a colour even where the gradients fade out.

## Worked example

Press Try an example. The four colours are blue, purple, amber and green. The CSS holds four radial gradients, one for each colour, in one background rule, plus a plain background colour of blue. The preview shows blue in the top left corner, purple in the top right, amber in the bottom left and green in the bottom right, with soft mixed shades where they meet.

## What the result means

The preview is the gradient exactly as the CSS draws it, so if the preview looks right, the code is right. The bars below it show the four colours in order, each with an equal share of the mix. If one colour takes over the whole preview, move it to a different corner or pick a softer shade of it. The CSS in the result box is ready to paste into your own style sheet, where you can use it as the background of a page section, a card or a banner.
