---
id: TLS-0120
title: CSS Specificity Calculator
slug: css-specificity-calculator
description: Paste any CSS selector and see its specificity as three numbers. Learn why one rule wins over another and fix clashes in your style sheet.
category: web-development-tools
subcategory: ""
topics: [css, selectors, specificity, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-specificity-calculator
faq:
  - q: "What does the specificity calculator do?"
    a: "It reads a CSS selector and counts its parts into three numbers, written as (a, b, c). Those numbers tell you how strong the selector is when two rules fight over the same element."
  - q: "What do the three numbers mean?"
    a: "The first number counts IDs. The second counts classes, attribute selectors and pseudo-classes. The third counts element names and pseudo-elements. A higher number further left wins first."
  - q: "Does a class beat an element?"
    a: "Yes. One class beats any number of elements, because the class count sits in the middle number and the element count sits in the last number. Ten elements still lose to one class."
  - q: "How do pseudo-classes and pseudo-elements differ here?"
    a: "A pseudo-class such as hover counts in the middle number, with classes. A pseudo-element such as before counts in the last number, with elements."
  - q: "Does the tool save or send my selector?"
    a: "No. The count is worked out in your browser only. Nothing you type is sent anywhere or saved to a server."
---

Two CSS rules can target the same element, and when they set the same property only one of them wins. Specificity is the score that decides the winner, and this tool works it out for any selector you type.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Type a CSS selector into the box, for example a class name, an ID, or a full chain of selectors. The three numbers appear at once in the counts above the output, and the full result shows in the box below. Press Copy result to copy the result, or Download result to save it as a text file. Press Try an example to check the selector from the worked example below. Press Clear to start again. If the box is empty, the tool shows a plain message that asks you to type a selector, instead of failing.

## The logic

The tool uses the standard rule. IDs count in a, the first number. Classes, attribute selectors and pseudo-classes count in b, the second number. Element names and pseudo-elements count in c, the third number. The tool counts double colon pseudo-elements first, then the older single colon forms before and after, then IDs, then classes, then attribute selectors, then pseudo-classes, and last it looks for element names left between the combinators such as spaces and the greater than sign. The star selector counts as nothing. To compare two selectors, look at a first: the bigger a wins. If a is tied, look at b, and if b is tied, look at c. The bars below the output show the three counts side by side.

## Worked example

Type this selector into the box:

```
#main .nav a
```

The tool gives back exactly this:

```
Specificity: (1, 1, 1)
1 ID, 1 class, 1 element.
```

The ID main counts as 1 in a. The class nav counts as 1 in b. The element a counts as 1 in c. So the result is (1, 1, 1). A selector with one ID beats any selector with no ID, no matter how many classes or elements it has.

## What the result means

A bigger score means a stronger selector. If your style is not showing, check the score of the rule that wins against it: the winner usually has a bigger first or second number. If you want a rule to win, add a class or an ID to its selector rather than adding more element names, because element names add the least weight. If the tool shows a message instead of a result, the box is empty, so type a selector and try again.
