---
id: TLS-1448
title: CSS Clamp Calculator
slug: css-clamp-calculator
description: "Work out the fluid size from CSS clamp() at any screen width. Enter the min, preferred and max sizes and see the computed size and bound."
category: web-development-tools
topics: [css, clamp, fluid typography, responsive design, css calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-clamp-calculator
faq:
  - q: "What does CSS clamp() do?"
    a: "clamp() sets a size that can grow and shrink between a minimum and a maximum. It takes three values: a minimum, a preferred value and a maximum."
  - q: "What is the preferred value in this tool?"
    a: "The preferred value is built from a vw part and a rem part, for example 2vw plus 1rem. The vw part grows with the screen width, and 1rem is 16 pixels in most browsers."
  - q: "When does the minimum bound apply?"
    a: "The minimum bound applies when the preferred value is smaller than the minimum. The browser then uses the minimum size, so text never gets too small."
  - q: "When does the maximum bound apply?"
    a: "The maximum bound applies when the preferred value is larger than the maximum. The browser then uses the maximum size, so text never gets too large."
  - q: "Can I use clamp() for spacing as well as text?"
    a: "Yes. clamp() works for any length in CSS, so you can use it for font size, padding, margins and gaps, not only for text."
---

Fluid type and spacing change smoothly as the screen gets wider, and CSS clamp() is the simple way to set that up. You give a minimum size, a preferred size that moves with the screen, and a maximum size. The browser picks the preferred size when it sits between the two limits, and it stops at the minimum or the maximum when the screen is very small or very large. This calculator shows the exact size at a screen width you choose, so you can check a clamp() value before you use it in your style sheet.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-0467}}

## How to use

Enter the minimum size in pixels, then the preferred size as a vw number and a rem number. Enter the maximum size in pixels and the viewport width in pixels. Press Calculate clamp size and read the preferred size, the computed size and which bound applies under the buttons. Press Try an example to fill in the worked example, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The preferred size is the vw part plus the rem part. One vw is one percent of the viewport width, so 2vw at a viewport of 1000 pixels is 20 pixels. One rem is 16 pixels in most browsers, so 1rem is 16 pixels. The preferred size is then 20 plus 16, which is 36 pixels. The clamp() rule compares that preferred size with the limits: if it is below the minimum, the minimum wins; if it is above the maximum, the maximum wins; if it sits between them, the preferred size wins.

## Worked example

Use a minimum of 16 pixels, a preferred value of 2vw plus 1rem, a maximum of 32 pixels and a viewport width of 1000 pixels. The preferred value is 2 percent of 1000, which is 20 pixels, plus 1rem, which is 16 pixels, giving 36 pixels in total. That is above the maximum of 32 pixels, so the maximum bound applies and clamp(16px, 2vw + 1rem, 32px) gives 32 pixels at that width. Try a viewport of 500 pixels and the preferred value is 10 plus 16, which is 26 pixels, so the preferred size applies and the answer is 26 pixels.

## What the result means

The result tells you the size the browser will actually use at the viewport width you entered. It also names the bound that applies: minimum, maximum or preferred. If the minimum applies, the text is at its smallest allowed size. If the maximum applies, it is at its largest allowed size. If the preferred size applies, the size is still moving with the screen. Change the viewport width to see how the size moves, and pick limits that keep your text easy to read on small and large screens.
