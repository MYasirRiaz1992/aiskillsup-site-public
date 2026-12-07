---
id: TLS-0155
title: ASCII Table Reference
slug: ascii-table-reference
description: Look up any ASCII character by code, letter or name in a plain searchable table covering codes 0 to 127, with hex values too.
category: web-development-tools
subcategory: ""
topics: [ascii, characters, codes, text, reference]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: ascii-table-reference
faq:
  - q: "What is ASCII?"
    a: "ASCII is a standard list that gives each character a number from 0 to 127. For example, the capital letter A is code 65, and the digit 0 is code 48."
  - q: "How do I find a character?"
    a: "Type in the search box. You can type a code such as 65, a letter such as A, a name such as tab, or a hex value such as 0x41, and the table shows only the rows that match."
  - q: "What are the codes from 0 to 31?"
    a: "Codes 0 to 31 are control codes, not visible letters. They have names in words, such as Tab, Line feed and Escape, because they tell a device to do something rather than print a mark."
  - q: "What is the difference between code 65 and code 97?"
    a: "Code 65 is the capital letter A and code 97 is the small letter a. Upper and lower case letters have different codes in ASCII."
  - q: "Is this table a fixed list?"
    a: "Yes. The table is a fixed reference list written into the tool, with all 128 codes. It is not loaded from anywhere, and your search never leaves your device."
---

ASCII is the standard list that gives every basic character a number from 0 to 127. Programmers use it to turn letters into numbers and back again, and to read codes in files and data. This page is a plain searchable reference table for all 128 codes, with the character, the name in words and the hex value for each one.

## Try next

- {{link:TLS-0033}}
- {{link:TLS-0034}}

## How to use

Type in the search box to filter the table at once. You can type a code such as 65, a letter such as A, a name such as tab, or a hex value such as 0x41. The count above the table tells you how many of the 128 rows match, and the bars show matching rows against the total. Press Try an example to look up code 65. Press Copy result to copy the rows you see, or Download result to save them as a text file. Press Clear to empty the search box and show all 128 rows again.

## The logic

The table is a fixed reference list written into the tool, with one row for each code from 0 to 127. Each row holds the code, the character, the name in words and the hex value. When you type, the tool checks your text against all four parts of each row and keeps only the rows that match. Control codes 0 to 31 and code 127 have no visible character, so the table shows a dash for the character and gives the name in words instead, such as Backspace or Delete.

## Worked example

Type 65 in the search box. The table shows two rows: code 65, character A, name Capital letter A, hex 0x41, and code 101, character e, hex 0x65, because the search also matches the hex value. Type letter next and the table shows all the capital and small letters, because their names all hold the word letter. Clear the search and type 10 to see code 10, Line feed, which is the code that moves text to a new line.

## What the result means

Each row gives you four ways to name the same character: the decimal code, the character itself, the name in words and the hex value. Use the decimal code when a program asks for a number, and the hex value when a program or a colour code asks for hex. If your search shows no rows, check the spelling of the name or try the code number instead.
