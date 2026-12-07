---
id: TLS-0107
title: CSS Text Shadow Generator
slug: css-text-shadow-generator
description: Set the offset, blur and colour of a text shadow and get the CSS at once. A live preview shows the effect, all in your browser, with nothing sent anywhere.
category: web-development-tools
subcategory: ""
topics: [css, text shadow, design, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-text-shadow-generator
faq:
  - q: "What does the text shadow generator do?"
    a: "It builds the CSS line that adds a shadow behind text. You set the horizontal offset, the vertical offset, the blur and the colour, and the tool gives you the text shadow line and a live preview."
  - q: "What does each offset do?"
    a: "The horizontal offset moves the shadow left or right, and the vertical offset moves it up or down. Positive values move it right and down, and negative values move it left and up."
  - q: "What does the blur value change?"
    a: "Blur softens the edge of the shadow. Zero gives a sharp copy of the letters, and a larger number spreads the shadow out until it looks like a soft glow."
  - q: "Which colours can I use?"
    a: "The picker gives a hex colour code such as #333333. If you type text that is not a hex code, the tool uses black, #000000, so the CSS always stays valid."
  - q: "Does the tool save or send my values?"
    a: "No. The CSS is built in your browser only. Nothing you type is sent anywhere or saved to a server."
---

A soft shadow behind text can lift it off the page and make a heading stand out, but the text shadow line has four parts that must sit in the right order. This tool lets you set each part in its own box, shows the effect on live text, and gives you the CSS to copy.

## Try next

- {{link:TLS-0002}}
- {{link:TLS-0057}}

## How to use

Type the horizontal offset and the vertical offset in pixels. A positive horizontal offset moves the shadow to the right, and a negative one moves it to the left. A positive vertical offset moves the shadow down. Type the blur in pixels: zero gives a sharp edge, and a larger number gives a softer shadow. Pick a colour with the colour picker. The preview text changes at once, and the CSS appears in the box below. Press Copy result to copy the CSS, or Download result to save it. Press Try an example to fill in 2, 3 and 4 pixels with a dark grey colour.

## The logic

The tool reads the horizontal offset, the vertical offset, the blur and the colour, then joins them into one text shadow line in that order. Offsets can be negative and are kept between minus 200 and 200 pixels. Blur cannot be negative, so a value below zero becomes zero, and values above 200 become 200. The colour must be a hex code such as #333333; any other text becomes black, #000000. The same four values are used to style the preview text, so what you see is what the CSS gives you.

## Worked example

Set the horizontal offset to 2, the vertical offset to 3, the blur to 4 and the colour to #333333. The tool gives back exactly this:

```
text-shadow: 2px 3px 4px #333333;
```

The shadow sits 2 pixels to the right and 3 pixels below the text, with 4 pixels of blur, in dark grey. The preview text shows a soft grey shadow that lifts the letters off the page. The bars show the two offsets and the blur next to each other.

## What the result means

One text shadow line means you can paste it into any CSS rule for a heading or a button. A small blur with a dark colour gives a crisp lift. A large blur with a light colour gives a soft glow. If the shadow is missing, check that the blur is not hiding it and that the colour is different from the text colour. If the shadow sits on the wrong side, flip the sign of the offset.
