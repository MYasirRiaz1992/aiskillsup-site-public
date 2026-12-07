---
id: TLS-0113
title: CSS Filter Generator
slug: css-filter-generator
description: Build CSS filters with simple sliders. Set blur, brightness, contrast, grey tones, sepia and hue, see the live preview, then copy the ready CSS.
category: web-development-tools
subcategory: ""
topics: [css, filter, design, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-filter-generator
faq:
  - q: "What does the CSS filter generator do?"
    a: "It builds one line of CSS that changes how an element looks. You move sliders for blur, brightness, contrast, grey tones, sepia and hue, and the tool writes the filter rule for you."
  - q: "What does blur do?"
    a: "Blur softens the element. A blur of 0 keeps it sharp, and a larger blur makes it look more and more out of focus."
  - q: "What does hue rotate do?"
    a: "Hue rotate shifts all the colours in the element around the colour wheel. A value of 180 degrees turns blue tones toward orange and green tones toward purple."
  - q: "How do I make a black and white effect?"
    a: "Set grayscale to 100 percent and leave the other sliders at their plain values. The preview turns grey, and the CSS keeps the effect when you use it on your own image or block."
  - q: "Does the tool save or send my settings?"
    a: "No. The CSS is built in your browser only. Nothing you set is sent anywhere or saved to a server."
---

A CSS filter can change a photo or a coloured block without any image editor. A little blur softens a background, more brightness lifts a dark photo, and a grey or sepia tone gives a picture an old photo feel. Setting six values by hand and guessing how they work together takes a long time. This tool gives you one slider for each value and a live preview, so you can see the change as you move each slider.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0027}}

## How to use

Move the sliders for blur, brightness, contrast, grayscale, sepia and hue rotate. Each slider shows its current value next to it, and the sample block changes at once. The CSS appears in the box below. Press Copy result to copy the CSS, which you can paste into your style sheet. Press Download result to save it as a text file. Press Try an example to fill in a sample set of values. Press Clear to go back to the sample values. If you type a value outside the allowed range, the tool pulls it back inside the range, so the CSS is always valid.

## The logic

The tool reads your six values and clamps each one to its safe range. Blur stays between 0 and 20 pixels, brightness and contrast stay between 0 and 200 percent, grayscale and sepia stay between 0 and 100 percent, and hue rotate stays between 0 and 360 degrees. A blank or unclear value falls back to its plain default, which is 0 for blur, grayscale, sepia and hue rotate, and 100 for brightness and contrast. The six parts are then joined in a fixed order inside one filter rule, and the same value is applied to the preview block so you see exactly what the CSS does.

## Worked example

Set these values in the tool:

```
Blur: 2
Brightness: 110
Contrast: 100
Grayscale: 0
Sepia: 0
Hue rotate: 0
```

The tool gives back exactly this:

```
filter: blur(2px) brightness(110%) contrast(100%) grayscale(0%) sepia(0%) hue-rotate(0deg);
```

The sample block looks a little softer from the 2 pixel blur and a little brighter from the 110 percent brightness, while the other values leave it unchanged. The bars below the output show how large each value is next to its limit.

## What the result means

A result with blur above 0 softens the element, and a larger blur softens it more. Brightness above 100 percent makes it lighter, and below 100 percent makes it darker. Contrast above 100 percent makes light parts lighter and dark parts darker. Grayscale at 100 percent removes all colour, sepia at 100 percent gives a warm brown tone, and hue rotate shifts every colour. If the preview looks unchanged, check that at least one value is away from its plain default, because plain values leave the element as it is.
