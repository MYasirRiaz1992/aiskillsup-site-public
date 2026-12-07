---
id: TLS-0108
title: CSS Flexbox Generator
slug: css-flexbox-generator
description: Build a flexbox layout in seconds. Pick the direction, alignment and gap, watch the three boxes move in the live preview, then copy the ready CSS.
category: developer-and-web-utilities
subcategory: ""
topics: [web, css, flexbox, layout]
entities: []
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-flexbox-generator
faq:
  - q: "What is the difference between justify and align?"
    a: "Justify content spreads boxes along the main direction, such as left to right in a row, while align items lines them up across that direction."
  - q: "When should I use wrap?"
    a: "Use wrap when the boxes should move to a new line on a narrow screen instead of squeezing onto one line."
  - q: "What does gap do?"
    a: "Gap sets the space between every pair of boxes, in both directions, without extra margins on the outer boxes."
  - q: "Does the tool save anything?"
    a: "No. The CSS is built in your browser only, and nothing leaves your device."
---

Flexbox is the CSS way of lining up boxes in a row or a column, centring them, and spacing them out evenly. It takes five short lines of CSS, but remembering which line does what is hard when you are learning. This tool builds those lines for you and shows three boxes moving in a live preview as you change each setting.

## How to use

Choose the direction: row lines the boxes up left to right, and column stacks them top to bottom. Justify content sets how the boxes spread along that direction, such as centred or spaced out. Align items sets how they line up across the direction. Wrap lets the boxes move to a new line when they run out of room. Set the gap in pixels for the space between boxes. Press Generate flexbox CSS and the preview updates, with the ready CSS in the box below. Press Copy CSS to copy it for your container.

## Formula or logic

The container needs display flex first, which turns it into a flex container. Flex direction sets the main direction. Justify content spreads the boxes along that direction, and align items lines them up across it. Flex wrap decides whether boxes stay on one line or move to the next line. Gap sets the space between every pair of boxes. The preview applies the same values to a box with three numbered children, so what you see is what the CSS does.

## Worked example

Choose row, justify content centre, align items centre, wrap off, and a gap of 16 pixels. Press Generate and the preview shows the three boxes in a row across the middle, with 16 pixels between them. The CSS reads: display flex, flex direction row, justify content centre, align items centre, flex wrap nowrap, gap 16 pixels. Paste those lines on your container and its children line up the same way.

## What the result means

The result is the CSS that lines up the boxes the way you see in the preview. If the boxes sit in the wrong place, change the direction or the justify setting first. A small gap keeps boxes neat, and a big gap spreads them out. Copy the CSS and paste it on your container.

