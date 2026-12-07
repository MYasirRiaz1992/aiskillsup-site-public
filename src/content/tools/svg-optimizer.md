---
id: TLS-0311
title: SVG Optimizer
slug: svg-optimizer
description: "Make SVG code smaller in your browser by removing comments and extra spaces. Paste SVG code, see how many characters you saved, copy or download it."
category: image-and-design-utilities
subcategory: ""
topics: [svg, optimizer, code, minify, vector]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: svg-optimizer
faq:
  - q: "What does the SVG Optimizer do?"
    a: "It makes SVG code smaller by removing comments, taking out the spaces between tags, and turning runs of spaces into a single space. You paste SVG code and copy or download the smaller code."
  - q: "Does my code leave my browser?"
    a: "No. Your code never leaves your browser. The clean up happens on your own device, and nothing is sent to a server."
  - q: "Does it check whether my SVG is valid?"
    a: "No. It is a simple optimizer and it does not check whether the SVG is valid. If your SVG code has a mistake in it, the mistake stays in the smaller code too, so test the result before you use it."
  - q: "What happens if I paste text that is not SVG code?"
    a: "The tool shows a plain message that the text does not look like SVG code and asks you to paste SVG code. It does not crash and it does not show a broken result."
  - q: "How much smaller will my SVG code get?"
    a: "That depends on the code. Code with lots of comments and extra spaces shrinks a lot, while code that is already tidy shrinks only a little. The tool shows the number of characters saved and the percent saved."
---

SVG files can carry comments and extra spaces that add size without changing the picture. This tool removes them in your browser, shows how much smaller the code got, and lets you copy or download the result. It is a simple optimizer and it does not check whether the SVG is valid.

## Try next

- {{link:TLS-0285}}
- {{link:TLS-0278}}

## How to use

Paste your SVG code in the text box. The result updates as you type, with the original size, the new size and the amount saved shown below it. Press Try an example to see a sample SVG code made smaller. Press Copy result to copy the smaller SVG code, or Download result to save it as an SVG file. Press Clear to start again, or press Escape on your keyboard to clear. If you paste empty text or text that is not SVG code, the tool shows a plain message and asks you to paste SVG code.

## The logic

The tool works on the text itself, in three steps. First it removes every comment, which is text between an opening marker and a closing marker. Then it removes the spaces and line breaks between a closing angle bracket and the next opening angle bracket, so tags sit next to each other. Then it turns any run of two or more spaces into a single space. It counts the characters before and after, and works out the percent saved from those two numbers.

## Worked example

Press Try an example. The sample code is `<svg><!-- note --><rect  x="1"   y="2" /></svg>`. The tool removes the comment, then turns the double and triple spaces into single spaces. The result is `<svg><rect x="1" y="2" /></svg>`. The sample starts at 47 characters and ends at 31 characters, so it saves 16 characters, which is about 34 percent.

## What the result means

The result is the smaller SVG code, ready to copy or download. The bars under it tell you the original size in characters, the new size in characters, the number of characters saved, and the percent saved. A small percent is normal for tidy code, and it does not mean the tool failed. If the result looks wrong, check that the code you pasted was full SVG code, because the tool only removes comments and spaces and does not fix mistakes.
