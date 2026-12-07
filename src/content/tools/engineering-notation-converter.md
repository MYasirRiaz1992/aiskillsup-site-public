---
id: TLS-0877
title: Engineering Notation Converter
slug: engineering-notation-converter
description: "Convert any number to engineering notation, with an exponent that is a multiple of three, for clear readings in science and engineering."
category: calculator-tools
topics: [engineering notation, numbers, science, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: engineering-notation-converter
faq:
  - q: "What is engineering notation?"
    a: "It is a way to write numbers as a mantissa times a power of ten, where the exponent is always a multiple of three, like 1.5 times 10 to the power 6."
  - q: "How is it different from scientific notation?"
    a: "Scientific notation lets the exponent be any number, so 1500000 is 1.5 times 10 to the power 6 there too, but 15000 is 1.5 times 10 to the power 4 in scientific notation and 15 times 10 to the power 3 in engineering notation."
  - q: "Why use multiples of three?"
    a: "They match the unit prefixes: kilo is 10 to the power 3, mega is 10 to the power 6, milli is 10 to the power minus 3 and micro is 10 to the power minus 6."
  - q: "Can the tool convert zero?"
    a: "Yes. Zero converts to 0 times 10 to the power 0."
  - q: "Can the tool convert negative numbers?"
    a: "Yes. The mantissa keeps the minus sign, and the exponent is worked out from the size of the number."
---

Convert a number to engineering notation. Type any number, and the tool shows it as a mantissa times a power of ten, with an exponent that is a multiple of three.

## Try next

- {{link:TLS-0867}}
- {{link:TLS-0842}}

## How to use

Type the number to convert. Press Convert to engineering notation. The tool shows the number, the engineering notation, the mantissa and the exponent. Press Try an example to convert 1500000. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool picks the exponent as the biggest multiple of three that fits the size of the number, then divides the number by that power of ten to get the mantissa. 1500000 converts to 1.5 times 10 to the power 6.

## Worked example

Take 1500000. The biggest multiple of three below its size is 6, so divide 1500000 by 10 to the power 6 to get a mantissa of 1.5. The answer is 1.5 times 10 to the power 6.

## What the result means

The result writes a big or small number in a tidy form that matches the unit prefixes engineers use. An exponent of 6 means millions, 3 means thousands and minus 3 means thousandths.
