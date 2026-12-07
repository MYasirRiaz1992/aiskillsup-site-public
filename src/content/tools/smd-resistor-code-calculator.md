---
id: TLS-0807
title: SMD Resistor Code Calculator
slug: smd-resistor-code-calculator
description: "Read a 3 digit SMD resistor code and work out the resistance in ohms, kilohms and megohms for any part on your circuit board."
category: calculator-tools
topics: [smd resistor, resistor code, resistance, ohms, kilohms, electronics]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: smd-resistor-code-calculator
faq:
  - q: "How do I read a 3 digit SMD resistor code?"
    a: "The first two digits are the value and the third digit is the number of zeros to add after them. The result is in ohms."
  - q: "What does the code 103 give?"
    a: "The code 103 gives 10000 ohms, which is 10 k ohms, because 10 followed by 3 zeros is 10000."
  - q: "What does the code 472 give?"
    a: "The code 472 gives 4700 ohms, which is 4.7 k ohms, because 47 followed by 2 zeros is 4700."
  - q: "What about codes with a letter, like 01C?"
    a: "Codes with a letter use the EIA 96 system, where the digits pick a value from a table and the letter sets the multiplier. This tool reads plain 3 digit codes only, so a letter code needs an EIA 96 table."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the code and the resistance in ohms, kilohms and megohms as a plain text file."
---

Read a 3 digit SMD resistor code and work out the resistance. Type the 3 digit code printed on the resistor, and the tool shows the value in ohms and kilohms.

## Try next

- {{link:TLS-0783}}
- {{link:TLS-0792}}

## How to use

Type the 3 digit code printed on the resistor. Press Work out resistor value. The tool shows the resistance in ohms, kilohms and megohms. Press Try an example to work out the example for the code 103. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule that the first two digits are the value and the third digit is the number of zeros to add after them, and the result is in ohms. To change ohms into kilohms, divide by 1000. To change ohms into megohms, divide by 1000000.

## Worked example

Take the code 103. The first two digits are 10 and the third digit is 3, so add 3 zeros after 10 to get 10000 ohms. Divide 10000 by 1000 to get 10 k ohms.

## What the result means

The result tells you the resistance of the part in the units you need, so you can check it against a circuit diagram or a parts list. Ohms are used for small values, kilohms for middle values and megohms for large values, and all three lines in the result describe the same resistor.
