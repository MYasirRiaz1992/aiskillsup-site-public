---
id: TLS-1430
title: Text to Octal Converter
slug: text-to-octal-converter
description: "Convert plain text to octal numbers free in your browser. Type any text and get the octal code for each letter with a clear worked example."
category: converter-tools
topics: [text, octal, character code, converter, encoding]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: text-to-octal-converter
faq:
  - q: "What is a char code?"
    a: "A char code is the number a computer uses for one character. The letter A has the code 65, B has 66, and the small letter a has 97."
  - q: "Why does the letter A become octal 101?"
    a: "A has the code 65. In octal, 65 is 1 times 64 plus 0 times 8 plus 1, which is written as 101."
  - q: "How are the codes separated?"
    a: "The codes are separated by a single space, one code for each character, in the same order as your text."
  - q: "What happens to spaces in my text?"
    a: "A space is a character too. It has the code 32, which is octal 40, so it appears as 40 in the answer."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Every letter and symbol on a computer has a number code. This tool turns plain text into octal numbers, one code for each character, so you can see how text is stored as numbers in base 8.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0012}}

## How to use

Type or paste text in the box. Press Convert to octal and read the answer under the buttons. Each character becomes one octal code, and the codes are separated by spaces. Press Try an example to convert the letter A, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Each character has a code number, called its char code. The letter A has the code 65, the letter B has the code 66, and the small letter a has the code 97. The tool takes the code of each character in turn and writes it in base 8, using only the digits 0 to 7. The codes are joined with a single space, so you can read each one on its own. Spaces in your text become the code 40, because a space has the code 32.

## Worked example

Enter the letter A and press Convert to octal. The tool shows octal 101. You can check the answer: A has the code 65, and 65 in octal is 1 times 64 plus 0 times 8 plus 1, which is 101. Try the text AB as well. A is 101 and B is 102, so the answer is 101 102.

## What the result means

The octal codes are the same text written as numbers in base 8. Each code stands for one character, in the same order as the text you typed. You can turn the codes back into text with an octal to text converter. If a code looks wrong, check that you typed the exact text, because a capital letter and a small letter have different codes.
