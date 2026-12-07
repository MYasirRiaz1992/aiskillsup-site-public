---
id: TLS-1362
title: Significant Figures Calculator
slug: significant-figures-rounding-assistant
description: "Round any number to a chosen count of significant figures or decimal places. Type a number and see the rounded value and how many figures it has."
category: all-mathematics-tools
topics: [significant figures, rounding, decimal places, precision, numbers]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: significant-figures-rounding-assistant
faq:
  - q: "What are significant figures?"
    a: "Significant figures are the digits in a number that carry real meaning about its size. In 3.14159, all six digits are significant. In 0.004567, the four digits 4, 5, 6 and 7 are significant, and the leading zeros only show the place value."
  - q: "Do leading zeros count as significant figures?"
    a: "No. Leading zeros only place the decimal point, so they never count. In 0.004567 there are 4 significant figures, not 7."
  - q: "Do trailing zeros count as significant figures?"
    a: "After a decimal point, yes. In 3.140 the zero counts, so the number has 4 significant figures. In a whole number with no decimal point, like 100, trailing zeros do not count unless the number is written with a decimal point."
  - q: "What is the difference between significant figures and decimal places?"
    a: "Decimal places count digits after the decimal point, wherever the number starts. Significant figures count digits from the first non zero digit. Rounding 0.004567 to 2 decimal places gives 0.00, but rounding it to 2 significant figures gives 0.0046."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Significant figures tell you how precise a number is. When you measure something, you only trust a few digits, so you round the rest away. Rounding to significant figures keeps the most meaningful digits and drops the rest, while rounding to decimal places keeps a fixed number of digits after the point. This calculator does both, and it also counts how many significant figures your number already has, so you can check homework, tidy up lab results, or write an answer to the right precision.

## Try next

- {{link:TLS-0407}}
- {{link:TLS-1317}}

## How to use

Type a number, for example 3.14159. Choose what to round to, Significant figures or Decimal places. Type how many places you want, for example 3. Press Calculate answer and read the rounded value and the count of significant figures under the buttons. Press Try an example to round 3.14159 to 3 significant figures, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

To count significant figures, start at the first non zero digit and count every digit after it, including zeros that sit between digits or after a decimal point. Leading zeros never count. To round to n significant figures, keep the first n significant digits and look at the next digit: if it is 5 or more, round the last kept digit up, and if it is less than 5, leave it as it is. To round to n decimal places, keep n digits after the decimal point and use the same rule on the next digit.

## Worked example

Round 3.14159 to 3 significant figures. The first three significant digits are 3, 1 and 4, and the next digit is 1, which is less than 5, so the answer is 3.14. Now round 0.004567 to 2 significant figures. The first two significant digits are 4 and 5, and the next digit is 6, which is 5 or more, so the 5 rounds up to 6 and the answer is 0.0046. The number 0.004567 has 4 significant figures, because the three leading zeros do not count.

## What the result means

The rounded value is your number written to the precision you asked for, and the count tells you how many significant figures the original number had. A smaller count means a rougher answer, which is fine when your measurement is rough, but you should not round a precise answer to 2 significant figures when the question needs 4. If the rounded value looks very different from the original, check that you picked significant figures and not decimal places, because the two give very different answers for small numbers like 0.004567.
