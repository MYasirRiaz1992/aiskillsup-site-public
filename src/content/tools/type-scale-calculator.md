---
id: TLS-0329
title: Type Scale Calculator
slug: type-scale-calculator
description: "Enter a base font size and a scale ratio to build a 6 step type scale in your browser. See each size in pixels, with bars that show how it grows."
category: image-and-design-utilities
subcategory: ""
topics: [type, scale, font, typography]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: type-scale-calculator
faq:
  - q: "What does the Type Scale Calculator do?"
    a: "It builds a type scale from a base font size and a scale ratio. You enter the base size and the ratio, and the tool shows the font sizes for 6 steps in pixels."
  - q: "What is a modular type scale?"
    a: "It is a set of font sizes where each size is the last size times the same ratio. That keeps the sizes in a steady rhythm, so headings and body text look planned together."
  - q: "What base size and ratio should I start with?"
    a: "Start with a base of 16 pixels, which is the usual body text size, and a ratio of 1.25. That gives sizes from 16 pixels up to about 48.83 pixels in 6 steps."
  - q: "Does the work happen in my browser?"
    a: "Yes. All the work happens in your browser on your own device, and nothing is sent anywhere."
  - q: "What happens if I enter a size or ratio that is not valid?"
    a: "The tool shows a plain message that asks for a base size above 0, a ratio above 0, and a step count of 1 or more. It does not crash and it does not show a wrong scale."
---

Headings that grow in a steady rhythm look better than sizes picked at random. This tool builds a type scale from a base font size and a scale ratio, so your headings and body text fit together. All the work happens in your browser, and nothing is sent anywhere.

## Try next

- {{link:TLS-0330}}
- {{link:TLS-0331}}

## How to use

Type a base font size in pixels, for example 16, and a scale ratio, for example 1.25. Leave the step count at 6, or change it if you want more or fewer sizes. The scale updates at once, with each size in pixels and a bar that shows how it grows. Press Try an example to see the scale for base 16 and ratio 1.25. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear.

## The logic

The tool uses the standard modular scale rule. Each size is the base size times the ratio to the power of the step. Step 1 is the base size itself, step 2 is the base times the ratio, step 3 is the base times the ratio squared, and so on. Each size is rounded to 2 decimal places, so the numbers stay easy to use in a style sheet.

## Worked example

Press Try an example. The base is 16 pixels and the ratio is 1.25, with 6 steps. The sizes are 16, 20, 25, 31.25, 39.06 and 48.83 pixels. Step 2 is 16 times 1.25, which is 20. Step 3 is 16 times 1.25 to the power of 2, which is 25. Step 6 is 16 times 1.25 to the power of 5, which is 48.83 after rounding.

## What the result means

The list gives you a ready set of font sizes to use in a design. Use the smallest size for body text, the middle sizes for subheadings, and the largest sizes for main headings. The bars show how fast the sizes grow: a larger ratio makes the steps jump more, while a ratio close to 1 makes them grow slowly. If the largest size feels too big, use a smaller ratio or fewer steps.
