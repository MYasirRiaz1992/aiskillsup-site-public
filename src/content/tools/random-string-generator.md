---
id: TLS-0147
title: Random String Generator
slug: random-string-generator
description: Generate a random string of the length you pick, from lowercase, uppercase, digits and symbols. Made in your browser, free and private.
category: web-development-tools
subcategory: ""
topics: [random string, generator, text, developer tools, random]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: random-string-generator
faq:
  - q: "How do I make a random string?"
    a: "Pick a length from 1 to 128, tick the character sets you want, and press Generate string. The result appears in the box at once."
  - q: "Which character sets can I pick?"
    a: "Lowercase letters from a to z, uppercase letters from A to Z, digits from 0 to 9, and symbols such as exclamation mark, at sign and hash."
  - q: "Does each picked set always appear in the result?"
    a: "Yes. The tool picks one character from each set you ticked first, then fills the rest at random, so every picked set shows up at least once."
  - q: "Can I use the result as a password?"
    a: "Only for accounts that do not matter much. The tool uses the built-in random generator, so it is not for passwords that protect important accounts."
  - q: "Does the tool save or send the string it makes?"
    a: "No. The string is made in your browser with the built-in random generator, and it never leaves your device."
---

Random strings are useful in many small jobs: test data, sample codes, file names and placeholder text all need a string that no one can guess. Picking letters by hand is slow and easy to repeat, so this tool builds the string for you. You pick the length and the character sets, and the tool makes a fresh random string each time you press the button.

## Try next

- {{link:TLS-0040}}
- {{link:TLS-0025}}

## How to use

Type a length from 1 to 128 in the Length box. Tick the character sets you want: lowercase letters, uppercase letters, digits and symbols. Press Generate string to make a new string. Press Try an example to make a 16 character string from letters and digits. Press Copy result to copy the string, or Download result to save it as a text file. Press Clear to empty the box and reset the length to 16. If you pick a length smaller than the number of sets you ticked, the tool shows a plain error and asks for a longer length.

## The logic

The tool builds the string in two steps. First it picks one character at random from each character set you ticked, so every picked set is sure to appear in the result. Then it fills the rest of the string with characters picked at random from all the picked sets joined together. Finally it shuffles the whole string, so the characters from the first step are spread through the result instead of sitting at the start. All the picks come from the built-in random generator in your browser. The length must be a whole number from 1 to 128, and at least one character set must be ticked.

## Worked example

Set the length to 16, tick lowercase, uppercase and digits, and leave symbols unticked. Press Generate string and you get a 16 character string with at least one lowercase letter, at least one uppercase letter and at least one digit, because the tool takes one character from each picked set first. The exact string changes each time you press the button, but the length stays 16 and the mix always covers the three sets you picked.

## What the result means

The result is a fresh random string of the length you asked for, using only the character sets you ticked. The bar chart shows how many lowercase letters, uppercase letters, digits and symbols the string holds, and the total character count. If a set you ticked shows a count of zero, press Generate string again, because the tool guarantees at least one character from each picked set, so a zero means something went wrong with that run.
