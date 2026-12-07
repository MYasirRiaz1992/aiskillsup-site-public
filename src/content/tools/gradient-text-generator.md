---
id: TLS-1461
title: Gradient Text Generator
slug: gradient-text-generator
description: "Build CSS gradient text from two colours, free in your browser. Pick the colours and direction, then copy the ready code for your site."
category: image-and-design-utilities
topics: [gradient text, css gradient, text effect, web design, colour gradient]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: gradient-text-generator
faq:
  - q: "What is gradient text?"
    a: "Gradient text is text filled with a smooth blend of two or more colours, instead of one flat colour. The blend runs across the letters from one side to the other."
  - q: "How do I use the CSS code on my site?"
    a: "Copy the code and paste it into the style rule for your text. The code sets a linear gradient as the background, clips it to the text, and makes the text colour clear so the gradient shows through."
  - q: "What colours work best for gradient text?"
    a: "Two colours that sit well together work best, such as red to blue or blue to purple. Strong contrast with the page background keeps the text easy to read."
  - q: "Does the code work in all browsers?"
    a: "The code includes both the plain background-clip line and the webkit line, so it works in modern browsers. Very old browsers show plain clear text, so check the page if you need older support."
  - q: "Can I change the sample text?"
    a: "Yes. Type your own words in the sample text box and press Generate gradient text again to see them with the gradient."
---

The Gradient Text Generator builds CSS code for text filled with a smooth blend of two colours. Pick the two colours and the direction, and the tool gives you the ready code to paste into your site. Gradient text is used for headings, logos and hero lines, where a plain colour looks flat and a colour blend adds life. The tool runs fully in your browser and the code it makes is plain CSS, so it works on any site.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-1440}}

## How to use

Pick the first colour and the second colour with the colour boxes. Pick the gradient direction from the list, and type your own sample text if you like. Press Generate gradient text and read the CSS under the buttons. The preview shows your sample text with the gradient. Press Try an example to build a red to blue gradient, or press Clear to start again. Press Copy result to copy the CSS, or Download result to save it as a CSS file.

## The logic

The code uses a linear gradient as the background of the text, then clips that background to the shape of the letters and makes the text colour clear. That is why the blend shows only inside the letters and not across the whole box. The direction sets which way the blend runs. A direction of 90 degrees runs left to right, 180 degrees runs top to bottom, and 45 or 135 degrees run on a slant. The tool writes the code in the same set order each time, so the output is easy to read and easy to paste.

## Worked example

Make gradient text from red to blue, left to right. Press Try an example and the tool sets red #FF0000, blue #0000FF and the direction 90 degrees for you. The code it gives is:

```
background: linear-gradient(90deg, #FF0000, #0000FF);
-webkit-background-clip: text;
background-clip: text;
color: transparent;
```

Paste those four lines into the style rule for your heading and the letters run from red on the left to blue on the right. Change the direction to 180 degrees and the blend runs from red at the top to blue at the bottom.

## What the result means

The result is a small block of CSS that turns plain text into gradient text. The first line sets the colour blend and its direction. The next two lines clip the blend to the letters, and the last line makes the plain text colour clear so the blend shows through. Use it on a heading or a short line of text, and keep the rest of the page plain so the gradient stands out. If the text is hard to read, pick two colours with more contrast against the page background.
