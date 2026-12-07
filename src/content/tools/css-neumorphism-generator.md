---
id: TLS-0115
title: CSS Neumorphism Generator
slug: css-neumorphism-generator
description: Build soft neumorphic shadows for cards and buttons. Pick a background colour, size and shape, see the live preview, then copy the ready CSS.
category: web-development-tools
subcategory: ""
topics: [css, shadow, design, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-neumorphism-generator
faq:
  - q: "What is neumorphism?"
    a: "Neumorphism is a soft design style where a card or button looks pressed out of the page. It uses two gentle shadows, one light and one dark, on a plain background of the same colour family."
  - q: "What does the shape choice do?"
    a: "Flat keeps the background plain with two shadows. Concave adds a gradient that makes the shape look pressed into the page. Convex adds the reverse gradient so the shape looks raised."
  - q: "What does intensity do?"
    a: "Intensity sets how far the two shadow colours move away from the background colour. A low intensity gives a faint soft look, and a high intensity gives a stronger shadow with more depth."
  - q: "Which background colour works best?"
    a: "A light grey works best, such as the sample colour #e0e5ec. Very dark or very bright colours leave little room for the light and dark shadows, so the soft effect is harder to see."
  - q: "Does the tool save or send my settings?"
    a: "No. The CSS is built in your browser only. Nothing you set is sent anywhere or saved to a server."
---

Neumorphism gives a card or a button a soft, pressed out look that feels calm and modern. It works with two shadows on a plain background, one light shadow on one side and one dark shadow on the other, so the shape seems to rise out of the page. Getting the two shadow colours right by hand means mixing colours and guessing numbers, which is slow work. This tool works out both shadow colours from your background colour and shows the result at once.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0057}}

## How to use

Pick a background colour, set the size in pixels, the shadow distance in pixels, the shadow blur in pixels and the intensity in percent, then pick a shape from the list. The preview box changes at once, and the CSS appears in the box below. Press Copy result to copy the CSS, which you can paste into your style sheet. Press Download result to save it as a text file. Press Try an example to fill in a sample set of values. Press Clear to go back to the sample values. If you type a value outside the allowed range, the tool pulls it back inside the range, so the CSS is always valid.

## The logic

The tool starts from your background colour and works out two shadow colours from it. The light shadow colour moves toward white by the intensity percent, and the dark shadow colour moves toward black by the same percent. With the sample background #e0e5ec and an intensity of 20, the light shadow is #e6eaf0 and the dark shadow is #b3b7bd. The dark shadow falls down and to the right by the distance you set, and the light shadow falls up and to the left by the same distance, with the blur you set. A flat shape keeps the plain background colour, a concave shape adds a gradient from the dark colour to the light colour, and a convex shape adds the same gradient the other way round.

## Worked example

Set these values in the tool:

```
Background colour: #e0e5ec
Size: 120
Shadow distance: 9
Shadow blur: 18
Intensity: 20
Shape: flat
```

The tool gives back exactly this:

```
background: #e0e5ec;
box-shadow: 9px 9px 18px #b3b7bd, -9px -9px 18px #e6eaf0;
```

The preview box is 120 pixels square on the same background colour, with a soft dark shadow at the bottom right and a soft light shadow at the top left. The bars below the output show how large each value is next to its limit.

## What the result means

A result with a higher distance pushes the shadows further out from the shape, and a higher blur makes the shadows softer and wider. A higher intensity makes the light shadow lighter and the dark shadow darker, so the shape stands out more. A flat shape looks like a plain card, a concave shape looks pressed in, and a convex shape looks raised. If the shadows are hard to see, raise the intensity a little or check that your background colour is a light grey, because the effect is strongest on light plain backgrounds.
