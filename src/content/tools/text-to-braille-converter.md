---
id: TLS-1435
title: Text to Braille Converter
slug: text-to-braille-converter
description: "Turn plain text into Grade 1 Braille letter by letter in your browser, with capital and number signs, free and instant, no font needed."
category: converter-tools
topics: [braille, text, converter, accessibility, alphabet]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: text-to-braille-converter
faq:
  - q: "What is Braille?"
    a: "Braille is a system of raised dots that blind people read by touch. Each letter, number and mark is written as a pattern of dots in a cell of six dot positions."
  - q: "What is Grade 1 Braille?"
    a: "Grade 1 Braille writes every letter one by one, with no shortcuts. This tool uses Grade 1 Braille, so it is easy to learn and to check letter by letter."
  - q: "What is Grade 2 Braille?"
    a: "Grade 2 Braille is contracted Braille. It uses shortcuts, where one cell can stand for a whole word or a group of letters. This tool does not use Grade 2 Braille."
  - q: "How are capital letters shown in Braille?"
    a: "A capital sign, dots 6, is placed before the letter. So the letter A is written as the capital sign followed by the cell for a."
  - q: "How are numbers shown in Braille?"
    a: "A number sign, dots 3, 4, 5 and 6, is placed before the digits. The digits then use the cells for the letters a to j, so 1 is the cell for a and 0 is the cell for j."
---

Braille lets blind readers read by touch, using patterns of raised dots. This converter turns plain text into Grade 1 Braille, letter by letter, so you can see how any word looks in Braille cells. This is Grade 1 Braille, not contracted Grade 2 Braille, so every letter is written out in full with no shortcuts.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Type your text in the box, then press Convert to Braille and read the Braille cells under the buttons. Press Try an example to convert the word Hello, or press Clear to start again. Press Copy result to copy the Braille, or Download result to save it as a text file.

## The logic

Each Braille cell has six dot positions, numbered 1, 2 and 3 down the left side and 4, 5 and 6 down the right side. Each letter has its own dot pattern: the letter A is dots 1, which is ⠁, and the letter B is dots 1 and 2, which is ⠃. A capital letter gets a capital sign, dots 6, placed before it. A run of digits gets a number sign, dots 3, 4, 5 and 6, placed before it, and then the digits use the cells for the letters a to j, so 1 is the cell for a. Common marks have their own cells too: a full stop is ⠲, a comma is ⠂, a question mark is ⠦ and an exclamation mark is ⠖. Spaces stay as spaces, and any character with no Braille cell is left as it is.

## Worked example

Type Hello and press Convert to Braille. The tool shows ⠠⠓⠑⠇⠇⠕. You can check the answer: the capital sign ⠠ comes first because H is a capital letter, then h is ⠓, e is ⠑, l is ⠇, l is ⠇ again, and o is ⠕. The number 1 becomes ⠼⠁, because the number sign ⠼ comes first and 1 uses the cell for a.

## What the result means

The result is your text written in Braille cells, one cell per letter. It shows the shape of Grade 1 Braille, which is the form used when learning Braille and when every letter must be clear. It is not contracted Grade 2 Braille, so it is longer than the Braille in most printed books, which uses shortcuts. The cells on screen are Unicode Braille characters, so they show the dot patterns but they are not raised dots you can feel. To make real Braille you can touch, the text must be printed with a Braille printer or embosser.
