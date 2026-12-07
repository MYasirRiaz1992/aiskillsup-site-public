---
id: TLS-0806
title: Capacitor Code Calculator
slug: capacitor-code-calculator
description: "Read a 3 digit capacitor code and work out the capacitance in picofarads, nanofarads and microfarads for your circuit board."
category: calculator-tools
topics: [capacitor, capacitor code, capacitance, picofarad, nanofarad, microfarad]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: capacitor-code-calculator
faq:
  - q: "How do I read a 3 digit capacitor code?"
    a: "The first two digits are the value and the third digit is the number of zeros to add after them. The result is in picofarads."
  - q: "What does the code 104 give?"
    a: "The code 104 gives 100000 picofarads, which is 100 nanofarads or 0.1 microfarads, because 10 followed by 4 zeros is 100000."
  - q: "What does the code 102 give?"
    a: "The code 102 gives 1000 picofarads, which is 1 nanofarad, because 10 followed by 2 zeros is 1000."
  - q: "What if the code has a letter after it?"
    a: "A letter after the digits is the tolerance, not part of the value. Type only the 3 digits into the tool and check the tolerance letter on the capacitor data sheet."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the code and the capacitance in picofarads, nanofarads and microfarads as a plain text file."
---

Read a 3 digit capacitor code and work out the capacitance. Type the 3 digit code printed on the capacitor, and the tool shows the value in picofarads, nanofarads and microfarads.

## Try next

- {{link:TLS-0786}}
- {{link:TLS-0783}}

## How to use

Type the 3 digit code printed on the capacitor. Press Work out capacitor value. The tool shows the capacitance in picofarads, nanofarads and microfarads. Press Try an example to work out the example for the code 104. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule that the first two digits are the value and the third digit is the number of zeros to add after them, and the result is in picofarads. To change picofarads into nanofarads, divide by 1000. To change picofarads into microfarads, divide by 1000000.

## Worked example

Take the code 104. The first two digits are 10 and the third digit is 4, so add 4 zeros after 10 to get 100000 picofarads. Divide 100000 by 1000 to get 100 nanofarads, and divide 100000 by 1000000 to get 0.1 microfarads.

## What the result means

The result tells you the capacitance of the part in the units you need, so you can check it against a circuit diagram or a parts list. Picofarads are used for small values, nanofarads for middle values and microfarads for larger values, and all three lines in the result describe the same capacitor.
