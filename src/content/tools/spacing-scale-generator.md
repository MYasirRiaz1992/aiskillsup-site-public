---
id: TLS-0331
title: Spacing Scale Generator
slug: spacing-scale-generator
description: "Make a clean spacing scale from one base value in your browser. Pick a base size and a step count, preview the steps, then copy or download the CSS."
category: image-and-design-utilities
subcategory: ""
topics: [spacing, scale, css, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: spacing-scale-generator
faq:
  - q: "What does the Spacing Scale Generator do?"
    a: "It builds a list of spacing values from one base size. You pick a base value in pixels and a step count, and the tool shows each step as the base times 1, 2, 3, 4, and so on."
  - q: "Does my work leave my browser?"
    a: "No. The scale is made in your browser and never sent anywhere. Nothing you type is uploaded or stored on a server."
  - q: "What do I get when I download the result?"
    a: "You get a CSS file with custom properties, one for each step, named space 1, space 2, space 3, and so on. You can paste those lines into your own style sheet."
  - q: "What happens if I enter a base of 0 or leave a field empty?"
    a: "The tool shows a plain message that asks for a base spacing above 0 and a step count from 1 to 12. It does not crash and it does not show a wrong scale."
  - q: "How many steps can I make?"
    a: "You can make from 1 to 12 steps. A base of 8 with 6 steps gives 8, 16, 24, 32, 40 and 48 pixels."
---

A steady spacing scale keeps a design tidy, because gaps and padding grow in even steps instead of random sizes. This tool builds that scale from one base value in your browser, shows each step as a bar, and gives you the result as CSS custom properties. The code is made in your browser and never sent anywhere.

## Try next

- {{link:TLS-0329}}
- {{link:TLS-0330}}

## How to use

Type a base spacing in pixels, for example 8, and a step count, for example 6. The scale updates at once, with a bar for each step and a preview box for each size. Press Try an example to load base 8 with 6 steps. Press Copy result to copy the CSS, or Download result to save it as a CSS file. Press Clear to start again, or press Escape on your keyboard to clear. If you enter a base of 0 or leave a field empty, the tool shows a plain message and asks for a base above 0 and a step count from 1 to 12.

## The logic

Each step is the base times its step number. Step 1 is the base times 1, step 2 is the base times 2, step 3 is the base times 3, and so on. The tool turns each value into a CSS custom property, so step 1 becomes space 1, step 2 becomes space 2, and each later step follows the same pattern. That is the whole rule, and it is why the steps always grow in even jumps.

## Worked example

Press Try an example. The base is 8 and the step count is 6, so the scale is 8, 16, 24, 32, 40 and 48 pixels. The CSS you copy starts with space 1 set to 8 pixels and ends with space 6 set to 48 pixels. With a base of 4 and 4 steps instead, the scale is 4, 8, 12 and 16 pixels.

## What the result means

The bars show how each step compares with the largest step, so you can see the even growth at a glance. The preview boxes show each size as a real width on the page. The CSS result is ready to paste into your own style sheet, where you can use a value like space 3 for padding or for the gap between two blocks. If the steps look too big, lower the base value. If you need more sizes, raise the step count up to 12.
