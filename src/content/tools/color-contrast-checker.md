---
id: TLS-0317
title: Color Contrast Checker
slug: color-contrast-checker
description: Check the contrast ratio between any two colours and see if the text passes WCAG AA and AAA, with a live preview of the text on the background.
category: image-and-design-utilities
topics: [color, contrast, accessibility, design]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: color-contrast-checker
faq:
  - q: "What is a good contrast ratio for normal text?"
    a: "A ratio of 4.5 to 1 or higher passes WCAG AA for normal text, which is the level most websites aim for. A ratio of 7 to 1 or higher passes AAA, the strictest level."
  - q: "What is the highest contrast ratio possible?"
    a: "The highest ratio is 21 to 1, which is black text on a white background, or white text on a black background. No pair of colours can score higher than that."
  - q: "Does the checker work for large text too?"
    a: "Large text needs less contrast than normal text. For large text, AA needs a ratio of 3 to 1 and AAA needs 4.5 to 1. This tool reports the AA and AAA result for normal text, so a fail here may still pass for large headings."
  - q: "Why does colour alone not decide if text is readable?"
    a: "Colour is only part of readability. Font size, font weight, and the background pattern also matter. A passing ratio is a strong start, but you should still read the text yourself to check it looks clear."
  - q: "Is my colour choice sent anywhere?"
    a: "No. The check runs in your browser, and the colours you enter never leave your device."
---

Good text colour is not a matter of taste alone. If the text is too close in brightness to its background, many readers struggle to read it, including people with low vision. This tool measures the contrast ratio between a foreground colour and a background colour using the WCAG formula, and tells you in plain words if the pair passes AA and AAA.

## Try next

- {{link:TLS-0313}}
- {{link:TLS-0315}}

## How to use

First, pick a foreground colour and a background colour with the colour pickers, or type the HEX codes by hand, like #000000 for black and #ffffff for white. Then press Check contrast. The tool shows a preview box with sample text in your colours, a bar for the ratio, and a line that says the ratio and whether it passes AA and AAA. Press Copy result to copy that line, or Download result to save it as a text file. Press Try an example to check black on white, or press Clear to start again.

## How it works

The tool turns each colour into its relative luminance, which is a measure of how bright the colour looks to the human eye. For each colour channel, the value is first divided by 255, then adjusted with a curve that matches how eyes see brightness, and the three channels are combined with weights for red, green, and blue. The contrast ratio is the brighter luminance plus 0.05 divided by the darker luminance plus 0.05. A ratio of 4.5 to 1 or more passes AA for normal text, and a ratio of 7 to 1 or more passes AAA.

## Worked example

Check black text on a white background. Set the foreground to #000000 and the background to #ffffff, then press Check contrast. The preview box shows black sample text on white, the bar fills to the top of the scale, and the line reads Ratio 21:1, passes AA and AAA. That is the highest score any colour pair can get.

## What the result means

The ratio tells you how far apart the two colours are in brightness. A high ratio means the text stands out clearly from its background, which is what you want for body text. A ratio below 4.5 to 1 fails AA for normal text, so you should darken the text or lighten the background until it passes. A ratio between 4.5 and 7 passes AA but not AAA, which is fine for most sites, while 7 and above meets the strictest level.
