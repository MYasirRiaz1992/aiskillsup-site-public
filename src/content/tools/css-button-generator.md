---
id: TLS-0116
title: CSS Button Generator
slug: css-button-generator
description: Design a CSS button in seconds. Pick the text, colours, padding, round corners and border, see the live preview, then copy the ready CSS for your site.
category: web-development-tools
subcategory: ""
topics: [css, button, design, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-button-generator
faq:
  - q: "What does the CSS button generator do?"
    a: "It writes the CSS for one button. You set the text, the colours, the padding, the round corners and the border, and the tool gives you a ready rule you can paste into your style sheet."
  - q: "What does padding do?"
    a: "Padding is the space inside the button between the text and the edge. More padding makes the button bigger and easier to press, while less padding makes it small and tight."
  - q: "What does border radius do?"
    a: "Border radius rounds the corners of the button. A value of 0 keeps sharp square corners, a small value gives a gentle round edge, and a large value makes a pill shape."
  - q: "What happens if I set the border width to 0?"
    a: "The tool writes border none, so the button has no border at all. Set the width to 1 or more if you want a visible line around the button."
  - q: "Does the tool save or send my settings?"
    a: "No. The CSS is built in your browser only. Nothing you set is sent anywhere or saved to a server."
---

A good button is easy to spot and easy to press. Its colour should stand out from the page, its text should be easy to read, and it should have enough space inside so it does not look cramped. Writing the CSS by hand means setting the background, the text colour, the padding, the round corners and the border one by one. This tool puts all of those choices in one place and shows the button as you change each one.

## Try next

- {{link:TLS-0002}}
- {{link:TLS-0012}}

## How to use

Type the button text, pick the background colour and the text colour, set the padding top and bottom and left and right in pixels, set the border radius in pixels, then set the border width and border colour. The preview button changes at once, and the CSS appears in the box below. Press Copy result to copy the CSS, which you can paste into your style sheet. Press Download result to save it as a text file. Press Try an example to fill in a sample set of values. Press Clear to go back to the sample values. If you type a value outside the allowed range, the tool pulls it back inside the range, so the CSS is always valid.

## The logic

The tool reads your eight values and clamps each number to its safe range. Padding top and bottom stays between 0 and 40 pixels, padding left and right stays between 0 and 80 pixels, border radius stays between 0 and 50 pixels, and border width stays between 0 and 20 pixels. A blank or unclear value falls back to its plain default, and blank button text falls back to Click me. Colours that are not valid six digit hex colours fall back to their sample colours. The tool then writes one button rule with the background colour, text colour, padding, border radius and border, in that order. When the border width is 0, the border line reads border none instead of a zero width line.

## Worked example

Set these values in the tool:

```
Button text: Click me
Background colour: #2563eb
Text colour: #ffffff
Padding top and bottom: 12
Padding left and right: 24
Border radius: 8
Border width: 2
Border colour: #1e40af
```

The tool gives back exactly this:

```
.button {
  background-color: #2563eb;
  color: #ffffff;
  padding: 12px 24px;
  border-radius: 8px;
  border: 2px solid #1e40af;
}
```

The preview shows a blue button with white Click me text, gentle round corners and a darker blue border. The bars below the output show how large each value is next to its limit.

## What the result means

A result with a large padding makes a big roomy button, and a small padding makes a compact one. A border radius of 0 gives square corners, and a larger radius gives rounder corners. A border width of 0 means no border, while a width of 1 or more adds a visible line in the border colour. If the text is hard to read, pick a text colour with more contrast against the background colour, such as white text on a dark blue background.
