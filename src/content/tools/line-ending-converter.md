---
id: TLS-0161
title: Line Ending Converter
slug: line-ending-converter
description: "Convert text between LF, CRLF and CR line endings. See how many of each ending your text has, then copy or download the converted text."
category: web-development-tools
subcategory: ""
topics: [line endings, text, lf, crlf, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: line-ending-converter
faq:
  - q: "What is a line ending?"
    a: "It is the hidden mark at the end of each line of text. LF is used on Unix and Mac, CRLF is used on Windows, and CR was used on old Mac systems."
  - q: "Why do line endings matter?"
    a: "Some programs and tools expect one kind of ending. If the endings do not match, a file can look wrong or a script can fail, so converting them fixes the problem."
  - q: "What does the tool count?"
    a: "It counts how many LF, CRLF and CR endings your text has before it converts anything, so you can see what mix you started with."
  - q: "Does the tool change my words?"
    a: "No. It only changes the marks at the ends of the lines. Your words, spaces and order stay exactly the same."
  - q: "Does the tool send my text anywhere?"
    a: "No. The conversion happens in your browser and your text never leaves your own device."
---

Text files can use three kinds of line endings: LF, CRLF and CR. Windows, Mac and Unix systems have used different ones over the years, so a file made on one system can look wrong on another. This tool counts each kind of ending in your text and converts them all to the kind you pick, so the file works where you need it.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Paste your text in the box, then pick the line ending you want: LF, CRLF or CR. The tool shows the counts of each ending type in your text and puts the converted text in the second box as you type. Press Try an example to see a text with mixed endings converted to LF. Press Copy result to copy the converted text, or Download result to save it as a text file. Press Clear to start again. The conversion happens in your browser and your text is never sent anywhere.

## The logic

The tool first counts the endings: it finds each CRLF pair, then counts the CR marks that are left, then counts the LF marks that are left. To convert, it first changes every ending to LF, which gives one clean base, then changes each LF to the ending you picked. So a CRLF becomes one LF and then one CRLF again if you pick CRLF, and a lone CR becomes one LF and then one LF if you pick LF. The bars show the count of each ending type in the text you pasted.

## Worked example

Press Try an example. The text has four lines: the first ends with CRLF, the second ends with LF, and the third ends with CR. The counts show LF 1, CRLF 1, CR 1, and total line endings 3. With LF picked, the converted text has all three endings changed to LF, and the words stay the same.

## What the result means

The counts tell you what mix of endings your text had before the change. If one count is high and the others are zero, your text already used one kind all the way through. If the counts are mixed, the text came from more than one system or editor, and the conversion makes it uniform. The converted text is the same text with one kind of ending on every line, ready to paste into the file or program that needs it.
