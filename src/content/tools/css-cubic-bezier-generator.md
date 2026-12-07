---
id: TLS-0119
title: CSS Cubic Bezier Generator
slug: css-cubic-bezier-generator
description: Build a cubic-bezier easing curve with four numbers. See the dot move, then copy the value and a sample transition rule for your CSS.
category: web-development-tools
subcategory: ""
topics: [css, animation, easing, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-cubic-bezier-generator
faq:
  - q: "What does the cubic-bezier generator do?"
    a: "It builds a cubic-bezier easing value from four numbers you type, and shows a sample transition rule that uses it. You can also watch a dot move with the curve, so you can see how the motion feels before you use it."
  - q: "What do the four numbers mean?"
    a: "The four numbers are two control points for the curve. X1 and Y1 set the first point, and X2 and Y2 set the second point. Together they shape how fast the motion starts, speeds up and slows down."
  - q: "Why must X1 and X2 stay between 0 and 1?"
    a: "The X values mark time, from the start of the motion to the end, so they can only sit between 0 and 1. The Y values mark progress, and they may go a little past the start or the end, which is what makes an overshoot effect."
  - q: "What is the difference between ease and linear?"
    a: "Linear moves at the same speed from start to end. Ease starts slow, speeds up in the middle and slows down at the end, which looks more natural for most page motion."
  - q: "Does the tool save or send my numbers?"
    a: "No. The curve is built in your browser only. Nothing you type is sent anywhere or saved to a server."
---

Motion on a page feels better when it eases in and out instead of moving at one flat speed. The cubic-bezier function in CSS lets you shape that motion with four numbers, and this tool helps you build the value and see how it moves.

## Try next

- {{link:TLS-0002}}
- {{link:TLS-0012}}

## How to use

Type four numbers into the boxes: X1, Y1, X2 and Y2. X1 and X2 must sit between 0 and 1. Y1 and Y2 must sit between -2 and 2. The curve value and a sample transition rule appear in the box below at once. Press Play preview to watch the dot move with your curve. Press Copy result to copy the transition CSS, or Download result to save it as a text file. Press Try an example to fill in 0.25, 0.1, 0.25 and 1, which is the common ease curve. Press Clear to start again. If a number is missing or out of range, the tool shows a plain message that tells you what to fix.

## The logic

A cubic-bezier curve has two control points. The first point uses X1 and Y1, and the second point uses X2 and Y2. The curve starts at 0,0 and ends at 1,1, and the control points pull it into its shape. A Y value above 1 makes the motion pass the end point and come back, which looks like a small overshoot. A Y value below 0 makes it start by moving back a little. The preview dot uses the same curve math: its left position follows the X of the curve and its height follows the Y, so the dot speeds up and slows down just like the real motion would. The bars below the output show the size of each of the four numbers.

## Worked example

Type 0.25 for X1, 0.1 for Y1, 0.25 for X2 and 1 for Y2. The tool gives back exactly this:

```
.box {
  transition: all 0.5s cubic-bezier(0.25, 0.1, 0.25, 1);
}
```

The value is cubic-bezier(0.25, 0.1, 0.25, 1). The sample rule applies it to a box with a half second transition on all properties, so any change to that box eases with this curve. Press Play preview and the dot starts slow, moves faster in the middle and slows down near the end.

## What the result means

The transition rule in the output box is ready to paste into your style sheet. Change the class name, the property and the time to fit your own element. If the dot moves at one flat speed, try numbers that bend the curve more, such as a low Y1 and a high Y2. If the tool shows a message instead of CSS, check that X1 and X2 sit between 0 and 1 and that Y1 and Y2 sit between -2 and 2.
