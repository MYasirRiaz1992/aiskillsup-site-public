---
id: TLS-0233
title: Caesar Cipher
slug: caesar-cipher
description: "Scramble text with the Caesar cipher by shifting each letter, or unscramble it again. Pick any shift from 1 to 25, all in your browser."
category: web-development-tools
subcategory: ""
topics: [cipher, caesar, encryption, code, letters]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: caesar-cipher
faq:
  - q: "What is the Caesar cipher?"
    a: "It is one of the oldest ciphers. Each letter in your text moves forward by a fixed number of places in the alphabet. With a shift of 3, a becomes d, b becomes e, and so on, and z wraps back to c."
  - q: "How do I unscramble a Caesar cipher message?"
    a: "Type the scrambled text, pick the same shift that was used to scramble it, choose Decrypt, and press Run cipher. The letters move back by the same number of places."
  - q: "What happens to spaces and numbers?"
    a: "They stay the same. Only letters move. Capital letters stay capital, and small letters stay small."
  - q: "Is the Caesar cipher safe for real secrets?"
    a: "No. It is an old simple cipher for fun and learning, not for keeping real secrets safe. There are only 25 possible shifts, so anyone can try them all in seconds."
  - q: "What do the bars under the result show?"
    a: "They show the most common letters in the result and how often each one appears. The longest bar is the letter that appears most often."
---

The Caesar cipher is one of the oldest ways to scramble a message. Each letter moves forward by a fixed number of places in the alphabet, and the reader moves the letters back to read it. This tool does both, in your browser. It is an old simple cipher for fun and learning, not for keeping real secrets safe.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0012}}

## How to use

Type your text, pick a shift from 1 to 25, and choose Encrypt or Decrypt. Press Run cipher to see the result. Press Try an example to encrypt the word hello with a shift of 3. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again. Pressing Enter while the shift box is active runs the cipher, and Escape clears everything.

## The logic

Each letter moves by the shift you pick. With a shift of 3, a becomes d, b becomes e, and z wraps around to c. Capital letters stay capital, small letters stay small, and spaces, numbers and punctuation stay exactly the same. To decrypt, each letter moves back by the same shift. The bars under the result count the letters in the output, so you can see which letters appear most often.

## Worked example

Press Try an example. The tool encrypts the word hello with a shift of 3, and the result is khoor. Each letter moves three places: h becomes k, e becomes h, l becomes o, and o becomes r. If you type abc with a shift of 3, the result is def. To get hello back, type khoor, keep the shift at 3, choose Decrypt, and press Run cipher.

## What the result means

The result is your text with every letter moved by the shift. If the text looks like nonsense letters, the cipher worked. The letter bars show the most common letters in the scrambled text. Because the Caesar cipher only moves letters by a fixed shift, anyone who guesses the shift can read the message, so use it for puzzles and learning, not for private messages.
