---
id: TLS-1431
title: Octal to Text Converter
slug: octal-to-text-converter
description: "Convert octal numbers back to plain text free in your browser. Type octal codes separated by spaces and read the matching text in seconds."
category: converter-tools
topics: [octal, text, character code, converter, decoding]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: octal-to-text-converter
faq:
  - q: "What is an octal code?"
    a: "An octal code is a character code written in base 8. It uses only the digits 0 to 7, and each code stands for one character."
  - q: "Why does octal 101 become the letter A?"
    a: "Octal 101 means 1 times 64 plus 0 times 8 plus 1, which is 65. The number 65 is the code for the letter A."
  - q: "How do I type more than one code?"
    a: "Type the codes with a single space between them, for example 101 102. Each code becomes one character."
  - q: "What if a code has an 8 or a 9 in it?"
    a: "Then it is not a valid octal code, because octal uses only the digits 0 to 7. The tool will show an error."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Every letter and symbol on a computer has a number code. This tool turns octal codes back into plain text, one character for each code, so you can read text that was stored as numbers in base 8.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0012}}

## How to use

Type octal codes in the box, with a single space between codes. Use only the digits 0 to 7 in each code. Press Convert to text and read the answer under the buttons. Press Try an example to convert octal 101, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Each octal code is a character code written in base 8. The tool reads each code in turn and works out its plain decimal value. For example, octal 101 means 1 times 64 plus 0 times 8 plus 1, which is 65. Then it turns that number into the character with that code. The code 65 is the letter A, 66 is B, and 97 is the small letter a. The characters are joined in the same order as the codes.

## Worked example

Enter octal 101 and press Convert to text. The tool shows the letter A. You can check the answer: 101 in octal is 1 times 64 plus 0 times 8 plus 1, which is 65, and 65 is the code for A. Try 101 102 as well. The codes are 65 and 66, so the answer is AB.

## What the result means

The text answer is the plain reading of the octal codes you typed. Each code becomes one character, in the same order as the codes. If the tool shows an error, check that every code uses only the digits 0 to 7 and that the codes are separated by spaces. A code with an 8 or a 9 in it is not a valid octal code.
