---
id: TLS-0673
title: EAN and UPC Validator
slug: ean-and-upc-validator
description: "Check an EAN-13 or UPC-A code with its check digit. Type the code to see if it is valid, and learn which check digit the code should have."
category: finance-and-everyday-calculators
topics: [ean, upc, barcode, check digit, validator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: ean-and-upc-validator
faq:
  - q: "What is a check digit?"
    a: "A check digit is the last digit of an EAN or UPC code. It is worked out from the other digits, so it catches typing mistakes when the code is read or typed."
  - q: "Which codes does the tool check?"
    a: "The tool checks EAN-13 codes with 13 digits and UPC-A codes with 12 digits. Type the full code with all its digits."
  - q: "What if my code has letters or spaces?"
    a: "The tool shows a clear error. EAN and UPC codes use digits only, so remove letters, spaces and other marks and try again."
  - q: "Does the tool check if my code belongs to a real product?"
    a: "No. The tool checks the format and check digit only. It does not check whether the code is registered to a real product."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you check a code and the tool saves the code, its kind and the check result as a plain text file."
---

Check an EAN-13 or UPC-A code with its check digit. Type the code to see if it is valid, and the tool tells you which check digit the code should have. It checks the format and check digit only, and does not check whether the code is registered to a real product.

## Try next

- {{link:TLS-0659}}
- {{link:TLS-0641}}

## How to use

Type a code with 12 digits for UPC-A or 13 digits for EAN-13, then press Check code. The tool shows the kind of code and whether the check digit is right, with a bar chart of the given check digit and the expected check digit. Press Try an example to check the EAN-13 code 5901234123457. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

For EAN-13, add the digits in odd positions and add the digits in even positions times 3, using the first 12 digits. The check digit is 10 minus the total mod 10, then mod 10 again. For UPC-A, add the digits in odd positions times 3 and add the digits in even positions, using the first 11 digits. The check digit is 10 minus the total mod 10, then mod 10 again. The code is valid when the last digit matches the check digit worked out from the other digits.

## Worked example

Use the example: the code is 5901234123457, an EAN-13 code. The first 12 digits give a total of 83 by the EAN-13 rule, and 10 minus 3 is 7, so the check digit should be 7. The last digit of the code is 7, so the code is valid. Change the last digit to 8 and the code is not valid, because the check digit should still be 7. A UPC-A example is 036000291452, which is valid with a check digit of 2, while 036000291453 is not valid.

## What the result means

The result tells you if the code has the right check digit. A valid result means the code is well formed and its check digit matches, which is a good sign that the code was typed right. A not valid result means the last digit is wrong, so check the code again and fix the last digit or retype the whole code. A valid result does not mean the code belongs to a real product.
