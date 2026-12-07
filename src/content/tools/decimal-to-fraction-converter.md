---
id: TLS-0412
title: Decimal to Fraction Converter
slug: decimal-to-fraction-converter
description: "Turn a decimal into a simplified fraction in your browser. Type a decimal, see the fraction at once, and copy or save the result for your work."
category: all-mathematics-tools
subcategory: ""
topics: [decimal, fraction, convert, simplify, maths]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: decimal-to-fraction-converter
faq:
  - q: "What does the Decimal to Fraction Converter do?"
    a: "It turns a decimal into a fraction in its simplest form. You type a decimal, and the tool shows the fraction with the smallest whole numbers that mean the same value."
  - q: "What is 0.75 as a fraction?"
    a: "0.75 is 3 over 4. The tool scales 0.75 to 75 over 100, then divides both parts by 25 to reach 3 over 4, which cannot be made smaller."
  - q: "What is 0.333333 as a fraction?"
    a: "0.333333 is 333333 over 1000000. The two numbers share no common divider except 1, so the fraction stays as it is, and it is very close to one third."
  - q: "Does the tool work with whole numbers and decimals above 1?"
    a: "Yes. A whole number like 2 becomes 2 over 1, and a decimal like 1.25 becomes 5 over 4, which is one whole and one quarter."
  - q: "Does the tool send my numbers anywhere?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

Decimals are handy for calculators, but fractions often show the meaning more clearly. A half is easier to picture as 1 over 2 than as 0.5, and a quarter reads better as 1 over 4. This tool turns any decimal into its simplest fraction, so you can use the form that fits your work. Type a decimal and see the fraction at once.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-0467}}

## How to use

Type a decimal in the box, for example 0.75. The result updates at once, with the fraction in its simplest form. Two bars below the result show the numerator and the denominator side by side, with a note that says how much of one whole the decimal fills. Press Try an example to see 0.75, which equals 3 over 4. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If you type text that is not a number, the tool shows a plain message and asks for a valid decimal.

## The logic

The tool scales the decimal by 1,000,000, which is 10 to the power of 6, so it keeps up to 6 decimal places. For 0.75, scaling gives 750000 over 1000000. Then it finds the greatest common divider of the two numbers and divides both parts by it. For 750000 and 1000000, the greatest common divider is 250000, and dividing gives 3 over 4. For 0.333333, scaling gives 333333 over 1000000, and the two numbers share no common divider except 1, so the fraction stays as 333333 over 1000000.

## Worked example

Take 0.75. Scale it to 750000 over 1000000, divide both parts by 250000, and the answer is 3 over 4. Take 0.5. Scale it to 500000 over 1000000, divide both parts by 500000, and the answer is 1 over 2. Take 1.25. Scale it to 1250000 over 1000000, divide both parts by 250000, and the answer is 5 over 4. Take 2. Scale it to 2000000 over 1000000, divide both parts by 1000000, and the answer is 2 over 1.

## What the result means

The result line names the decimal you typed and the fraction it equals in its simplest form. Simplest form means the numerator and the denominator share no common divider except 1, so the fraction cannot be made smaller. A fraction below 1 means the decimal is less than one whole, a fraction of 1 over 1 means it equals one whole, and a fraction above 1 means the decimal is more than one whole. The bars help you see the parts: a numerator bar shorter than the denominator bar means a fraction below 1.
