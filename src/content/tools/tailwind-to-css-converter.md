---
id: TLS-0123
title: Tailwind to CSS Converter
slug: tailwind-to-css-converter
description: Paste Tailwind classes and get plain CSS back in seconds. This converter covers the common classes only, and it lists any class it does not cover.
category: web-development-tools
subcategory: ""
topics: [tailwind, css, converter, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: tailwind-to-css-converter
faq:
  - q: "What does the Tailwind to CSS converter do?"
    a: "It reads a list of Tailwind classes, such as flex, p-4 and bg-blue-500, and writes the matching plain CSS rules, such as display flex, padding 1rem and a blue background colour. You can copy the CSS into any stylesheet."
  - q: "Does it cover every Tailwind class?"
    a: "No. It covers the common classes only, such as layout, spacing, colours, text size, weight, rounding and shadow. Classes it does not know are listed as not covered, so you can write those rules by hand."
  - q: "What happens to a class the converter does not know?"
    a: "The class is left out of the CSS and added to the not covered list, with a note at the end of the result. The known classes still convert, so one unknown class does not stop the rest."
  - q: "Can I paste classes with extra spaces or line breaks?"
    a: "Yes. The tool splits the input on any white space, so classes on separate lines or with extra spaces still convert in the order you pasted them. A class pasted twice is only converted once."
  - q: "Does the tool save or send my classes?"
    a: "No. The conversion happens in your browser only. Nothing you paste is sent anywhere or saved to a server."
---

Tailwind classes are short names for CSS rules, but they only work inside a project that has Tailwind set up. If you want the same look in plain CSS, you need to know which rule each class stands for. This tool reads the classes you paste and writes the matching plain CSS, so you can use the styles in any page or stylesheet without Tailwind.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0012}}

## How to use

Paste your Tailwind classes into the top box, separated by spaces or line breaks. The CSS appears in the box below at once, with no button to press. The counts show how many classes were covered and how many were not covered. Press Copy result to copy the CSS, or Download result to save it as a text file. If the box is empty, the tool shows a plain message that asks you to paste some classes, instead of failing. Your classes stay on your own device the whole time, because the tool runs in your browser only and nothing is sent anywhere.

## The logic

The converter splits the input on white space and reads each class once, in the order it appears. Each known class maps to one or more CSS rules from a fixed list. Layout classes map to display, position, flex direction and alignment. Spacing classes use the standard scale, so p-4 becomes padding 1rem and mt-2 becomes margin-top 0.5rem. Colour classes map to fixed hex values, so bg-blue-500 becomes background-color #3b82f6 and text-white becomes color #ffffff. Text size, weight, rounding and shadow classes map to their matching rules in the same way. A class with no match is added to the not covered list, and a note naming those classes is added at the end of the result. The converter covers the common classes only, not every Tailwind class.

## Worked example

Paste these classes into the box:

```
flex items-center justify-center p-4 bg-blue-500 text-white rounded font-bold
```

The tool gives back exactly this:

```
.css-output {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background-color: #3b82f6;
  color: #ffffff;
  border-radius: 0.25rem;
  font-weight: 700;
}
```

Each class becomes one CSS rule. Flex becomes display flex, items-center becomes align-items center, and justify-center becomes justify-content center. The p-4 class becomes padding 1rem, bg-blue-500 becomes background-color #3b82f6, and text-white becomes color #ffffff. Rounded becomes border-radius 0.25rem and font-bold becomes font-weight 700. The count shows 8 classes covered and 0 not covered.

## What the result means

A result with all classes covered means the CSS is ready to paste into a stylesheet, under the class name of your choice. A result with a not covered note means some classes need rules written by hand, so read the note, add those rules yourself, and keep the converted rules as they are. If the tool shows the message asking you to paste some classes, the box is empty, so paste your classes and try again.
