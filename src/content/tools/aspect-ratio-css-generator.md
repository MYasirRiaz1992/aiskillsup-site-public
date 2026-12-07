---
id: TLS-0131
title: Aspect Ratio CSS Generator
slug: aspect-ratio-css-generator
description: Build CSS aspect ratio code from any width and height, see the simplified ratio and a live preview box, then copy or download the CSS.
category: web-development-tools
subcategory: ""
topics: [css, aspect-ratio, layout, responsive, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: aspect-ratio-css-generator
faq:
  - q: "What is an aspect ratio?"
    a: "An aspect ratio is the shape of a box, written as width to height. A 16 to 9 box is wide, like a video, and a 1 to 1 box is a square."
  - q: "How is the ratio simplified?"
    a: "The tool divides the width and the height by their largest shared divisor. For 1920 by 1080 the shared divisor is 120, so the ratio becomes 16 to 9."
  - q: "What does the decimal ratio mean?"
    a: "The decimal is the width divided by the height. For 16 to 9 it is 1.78, which means the box is 1.78 times as wide as it is tall."
  - q: "Why use aspect ratio instead of fixed heights?"
    a: "A fixed height can stretch or squash a box on different screens. Aspect ratio keeps the same shape at any width, so videos and images never look warped."
  - q: "Does the tool change my page?"
    a: "No. The tool only builds the CSS in your browser. You paste the CSS into your own page, and nothing is sent anywhere."
---

A video box that is too tall on a phone or too short on a desktop looks wrong. The CSS aspect ratio property fixes the shape of a box, so it stays the same at any width. Type any width and height and this tool works out the simplest ratio, shows a live preview box in that shape, and builds the CSS for you.

## Try next

- {{link:TLS-0110}}
- {{link:TLS-0115}}

## How to use

Type the width and the height, for example 1920 and 1080. The simplified ratio, the decimal ratio and the CSS update as you type, and the preview box changes shape to match. Press Try an example to fill in 1920 by 1080. Press Copy result to copy the CSS, or Download result to save it as a file. Press Clear to empty the fields and start again.

## The logic

The tool finds the largest whole number that divides both the width and the height, then divides both by it. For 1920 by 1080 that number is 120, so the ratio becomes 16 to 9. The decimal is the width divided by the height, rounded to two places, so 1920 divided by 1080 is 1.78. The CSS sets aspect ratio to the simplified pair and width to 100 percent, so the box fills its parent and the browser works out the height from the ratio.

## Worked example

Type width 1920 and height 1080. The shared divisor is 120, so the simplified ratio is 16 to 9 and the decimal is 1.78. The tool builds this CSS, 4 lines in total:

```css
.ratio-box {
  aspect-ratio: 16 / 9;
  width: 100%;
}
```

Give your box the class ratio-box and it keeps the shape of a wide video at any screen width.

## What the result means

The simplified ratio is the shape in its shortest form, and the decimal tells you how much wider than tall the box is. The preview box shows the shape live, so you can see at once if it is wide, square or tall. The bars below the code compare the width and the height. If the ratio looks wrong, check that you typed the width first and the height second.
