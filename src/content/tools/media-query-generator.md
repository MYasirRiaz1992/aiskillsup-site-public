---
id: TLS-0122
title: Media Query Generator
slug: media-query-generator
description: Build a media query for any screen size in seconds. Pick a breakpoint and a condition, then copy the query with a sample rule inside it.
category: web-development-tools
subcategory: ""
topics: [css, responsive design, media queries, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: media-query-generator
faq:
  - q: "What does the media query generator do?"
    a: "It builds a media query from a breakpoint and a condition you pick, with a sample rule inside it. You can copy the query into your style sheet and replace the sample rule with your own styles."
  - q: "What is a breakpoint?"
    a: "A breakpoint is a screen width or height, in pixels, where the layout changes. Common widths are 768 pixels for tablets and 1024 pixels for small laptops."
  - q: "What is the difference between min-width and max-width?"
    a: "Min-width applies the styles when the screen is at least that wide, so it suits a design that grows from small screens up. Max-width applies them when the screen is at most that wide, so it suits a design that shrinks from large screens down."
  - q: "When would I use min-height?"
    a: "Use min-height when the layout depends on how tall the screen is, such as a full screen section or a sticky panel that needs a minimum height to look right."
  - q: "Does the tool save or send my breakpoint?"
    a: "No. The query is built in your browser only. Nothing you type is sent anywhere or saved to a server."
---

A media query lets a page change its layout when the screen changes size. One set of styles can fit a phone, and another set can fit a wide desktop screen. This tool builds the query for you from a breakpoint and a condition.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0002}}

## How to use

Type a breakpoint in pixels, such as 768. Pick a condition from the list: min-width, max-width or min-height. The media query appears in the box below at once, with a sample rule inside it. Press Copy result to copy the query, or Download result to save it as a text file. Press Try an example to fill in 768 pixels with min-width. Press Clear to start again. If the breakpoint is missing, zero, negative or not a whole number, the tool shows a plain message that tells you what to fix. The query itself is the output, so there is nothing else to run.

## The logic

A media query has three parts: the word media, a condition in brackets, and a block of rules in braces. The condition here is the one you picked plus the breakpoint in pixels, such as min-width: 768px. The sample rule inside sets the width of a box to 100 percent, which is a common first step for a narrow screen layout. Replace that sample rule with your own styles, and keep as many rules as you need inside the same braces. The bar below the output shows the breakpoint as a share of a 1920 pixel wide screen.

## Worked example

Set the breakpoint to 768 and the condition to min-width. The tool gives back exactly this:

```
@media (min-width: 768px) {
  .box {
    width: 100%;
  }
}
```

The query applies when the screen is at least 768 pixels wide. Inside it, the sample rule makes a box take the full width. On a narrower screen the query does nothing, so the box keeps its normal style.

## What the result means

The query in the output box is ready to paste into your style sheet. Replace the sample rule with the styles you want at that screen size, and change the class name to match your own element. If the styles never apply, check that the breakpoint and the condition match the screen you are testing, and that the class name in the rule matches the class on your element. If the tool shows a message instead of a query, fix the breakpoint it names and try again.
