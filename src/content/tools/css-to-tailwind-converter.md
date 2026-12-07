---
id: TLS-0124
title: CSS to Tailwind Converter
slug: css-to-tailwind-converter
description: Paste plain CSS and get Tailwind classes back in seconds. This converter covers the common classes only, and it lists any rule it does not cover.
category: web-development-tools
subcategory: ""
topics: [css, tailwind, converter, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-to-tailwind-converter
faq:
  - q: "What does the CSS to Tailwind converter do?"
    a: "It reads plain CSS rules, such as display flex and padding 1rem, and writes the matching Tailwind classes, such as flex and p-4. You can paste the classes into a Tailwind project and get the same look."
  - q: "Does it cover every CSS rule?"
    a: "No. It covers the common classes only, such as layout, spacing, colours, text size, weight, rounding and shadow. Rules with no Tailwind match are listed as not covered, so you can keep them as plain CSS."
  - q: "What happens to a rule the converter does not know?"
    a: "The rule is left out of the class list and added to the not covered list, with the full rule shown in the status line. The known rules still convert, so one unknown rule does not stop the rest."
  - q: "Can I paste a full CSS rule with a selector and braces?"
    a: "Yes. If you paste a block such as a selector followed by braces, the tool reads only the rules inside the braces and ignores the selector, so the classes still come out in the same order."
  - q: "Does the tool save or send my CSS?"
    a: "No. The conversion happens in your browser only. Nothing you paste is sent anywhere or saved to a server."
---

Plain CSS and Tailwind classes describe the same styles in two different ways, and moving from one to the other by hand takes time. If you have CSS that you want to use inside a Tailwind project, you need the class name for each rule. This tool reads the CSS rules you paste and writes the matching Tailwind classes, in the same order, so you can paste them straight into your markup.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0027}}

## How to use

Paste your CSS declarations into the top box, one rule per line, each ending with a semicolon. You can also paste a full rule with a selector and braces, and the tool reads only the rules inside the braces. The Tailwind classes appear in the box below at once, with no button to press. The counts show how many rules were covered and how many were not covered. Press Copy result to copy the classes, or Download result to save them as a text file. If the box is empty, the tool shows a plain message that asks you to paste some CSS, instead of failing. Your CSS stays on your own device the whole time, because the tool runs in your browser only and nothing is sent anywhere.

## The logic

The converter first takes the text inside the braces if braces are present, then splits it on semicolons into single rules. Each rule is split at the first colon into a property and a value, and both are read in lower case with extra spaces removed. Each known pair maps to one Tailwind class from a fixed list. Layout values map to display, position, flex direction and alignment classes. Spacing values use the standard scale in reverse, so padding 1rem becomes p-4 and margin-top 0.5rem becomes mt-2. Colour values map back to their names, so background-color #3b82f6 becomes bg-blue-500 and color #ffffff becomes text-white. Text size, weight, rounding and shadow values map in the same way. A rule with no match is added to the not covered list. The converter covers the common classes only, not every CSS rule.

## Worked example

Paste these CSS rules into the box:

```
display: flex;
align-items: center;
justify-content: center;
padding: 1rem;
background-color: #3b82f6;
color: #ffffff;
border-radius: 0.25rem;
font-weight: 700;
```

The tool gives back exactly this:

```
flex items-center justify-center p-4 bg-blue-500 text-white rounded font-bold
```

Each rule becomes one class. Display flex becomes flex, align-items center becomes items-center, and justify-content center becomes justify-center. Padding 1rem becomes p-4, background-color #3b82f6 becomes bg-blue-500, and color #ffffff becomes text-white. Border-radius 0.25rem becomes rounded and font-weight 700 becomes font-bold. The count shows 8 rules covered and 0 not covered.

## What the result means

A result with all rules covered means the class list is ready to paste into your markup. A result with a not covered note means some rules have no Tailwind match, so read the note and keep those rules as plain CSS beside the classes. If the tool shows the message asking you to paste some CSS, the box is empty, so paste your CSS and try again.
