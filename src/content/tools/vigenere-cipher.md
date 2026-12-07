---
id: TLS-0235
title: Vigenere Cipher
slug: vigenere-cipher
description: "Scramble text with the Vigenere cipher using a keyword you choose, or unscramble it again. Each letter shifts by a keyword letter."
category: web-development-tools
subcategory: ""
topics: [cipher, vigenere, encryption, keyword, letters]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: vigenere-cipher
faq:
  - q: "What is the Vigenere cipher?"
    a: "It is a classic cipher that scrambles text with a keyword. Each letter of your text is shifted by the matching letter of the keyword, and the keyword repeats until the text is done."
  - q: "How do I unscramble a Vigenere message?"
    a: "Type the scrambled text, type the same keyword that was used to scramble it, choose Decrypt, and press Run cipher. Each letter moves back by the matching keyword letter."
  - q: "What happens to spaces and numbers?"
    a: "They stay the same. Only letters move, and spaces and numbers do not use up a keyword letter. Capital letters stay capital, and small letters stay small."
  - q: "Is the Vigenere cipher safe for real secrets?"
    a: "No. It is an old simple cipher for fun and learning, not for keeping real secrets safe. A short keyword can be worked out with patience and some known tricks."
  - q: "What do the bars under the result show?"
    a: "They show the most common letters in the result and how often each one appears. The longest bar is the letter that appears most often."
---

The Vigenere cipher scrambles a message with a keyword. Each letter of your text moves by the matching letter of the keyword, and the keyword repeats until the text is done. This tool encrypts and decrypts with it, in your browser. It is an old simple cipher for fun and learning, not for keeping real secrets safe.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0027}}

## How to use

Type your text, type a keyword, and choose Encrypt or Decrypt. Press Run cipher to see the result. Press Try an example to encrypt attackatdawn with the keyword lemon. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again. Pressing Enter while the keyword box is active runs the cipher, and Escape clears everything.

## The logic

Each letter of the keyword stands for a shift: a means 0, b means 1, c means 2, and so on up to z, which means 25. The first letter of your text shifts by the first keyword letter, the second by the second keyword letter, and when the keyword runs out it starts again from the beginning. Only letters move, and only letters use up a keyword letter, so a space does not change which keyword letter comes next. To decrypt, each letter moves back by the same shift. The bars under the result count the letters in the output, so you can see which letters appear most often.

## Worked example

Press Try an example. The tool encrypts attackatdawn with the keyword lemon, and the result is lxfopvefrnhr. The first a shifts by l, which is 11, so it becomes l. The second t shifts by e, which is 4, so it becomes x. The rest follow the same pattern as the keyword repeats. To get attackatdawn back, type lxfopvefrnhr, keep the keyword lemon, choose Decrypt, and press Run cipher.

## What the result means

The result is your text with every letter moved by the matching keyword letter. If the text looks like nonsense letters, the cipher worked. The letter bars show the most common letters in the scrambled text. Because the same letter can shift by a different amount each time, the Vigenere cipher is harder to read than the Caesar cipher, but a short keyword can still be worked out, so use it for puzzles and learning, not for private messages.
