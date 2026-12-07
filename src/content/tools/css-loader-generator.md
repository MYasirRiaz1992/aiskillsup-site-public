---
id: TLS-0117
title: CSS Loader Generator
slug: css-loader-generator
description: Build a small CSS loading spinner in seconds. Pick a style, size, colour and speed, see the animated preview, then copy the CSS and HTML snippet.
category: web-development-tools
subcategory: ""
topics: [css, loader, animation, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-loader-generator
faq:
  - q: "What does the CSS loader generator do?"
    a: "It builds a small loading animation in pure CSS. You pick a style, a size, a colour and a speed, and the tool gives you the CSS and the short HTML snippet to add to your page."
  - q: "Which loader style should I pick?"
    a: "A spinner is a plain turning ring and suits most pages. Dots suit a chat or a search box, and bars suit a music or data page. All three are small and light, so pick the one that fits your page."
  - q: "What does the speed value mean?"
    a: "Speed is the time for one full turn of the animation in seconds. A speed of 1 means one turn each second, a speed of 0.5 means a fast turn, and a speed of 2 means a slow turn."
  - q: "Where do I put the HTML snippet?"
    a: "Put the div from the snippet in the place on your page where the loader should show, and put the CSS in your style sheet. When your content is ready, you can hide the div."
  - q: "Does the tool save or send my settings?"
    a: "No. The CSS is built in your browser only. Nothing you set is sent anywhere or saved to a server."
---

A loader tells a visitor that the page is still working while content loads. Without one, a blank page can look broken, and a visitor may leave before the content appears. A small spinning ring, a row of bouncing dots or a set of growing bars is enough to show that something is on the way. This tool builds that animation in pure CSS, with no image and no extra code to add.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0027}}

## How to use

Pick a loader style from the list, set the size in pixels, pick a colour, and set the speed in seconds per turn. The preview animates at once, and the CSS plus the HTML snippet appear in the box below. Press Copy result to copy both parts, which you can paste into your style sheet and your page. Press Download result to save them as a text file. Press Try an example to fill in a sample set of values. Press Clear to go back to the sample values. If you type a value outside the allowed range, the tool pulls it back inside the range, so the CSS is always valid.

## The logic

The tool reads your four values and clamps each one to its safe range. Size stays between 16 and 120 pixels, and speed stays between 0.2 and 5 seconds per turn. A blank or unclear value falls back to its plain default, and a colour that is not a valid six digit hex colour falls back to the sample blue #2563eb. The spinner is a round border with only the top edge in your colour, turning with a rotate animation. The dots are three small circles that bounce in turn, each one delayed a little after the last. The bars are three small blocks that grow and shrink in turn. Each style writes its own rule, its own keyframes and its own short div, so you only get the code for the style you picked.

## Worked example

Set these values in the tool:

```
Loader style: spinner
Size: 40
Colour: #2563eb
Speed: 1
```

The tool gives back exactly this:

```
.loader-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e5e7eb;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: loader-spin 1s linear infinite;
}
@keyframes loader-spin {
  to {
    transform: rotate(360deg);
  }
}

<!-- HTML to add to your page -->
<div class="loader-spinner"></div>
```

The preview shows a 40 pixel ring turning once each second, with the top edge in blue and the rest of the ring in light grey. The bars below the output show how large the size and speed values are next to their limits.

## What the result means

A result with a larger size makes a bigger loader, and a smaller size makes a neat small one. A speed below 1 makes a fast turn, and a speed above 1 makes a slow calm turn. The spinner turns in a full circle, the dots bounce up and down in turn, and the bars grow and shrink in turn. If the preview does not move, check your browser motion settings, because the tool stops the animation when reduced motion is turned on.
