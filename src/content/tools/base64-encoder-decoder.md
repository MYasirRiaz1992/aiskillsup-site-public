---
id: TLS-0141
title: Base64 Encoder Decoder
slug: base64-encoder-decoder
description: Encode plain text to Base64 and decode Base64 back to plain text, free in your browser, with copy and download buttons included.
category: developer-and-web-utilities
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: base64-encoder-decoder
faq:
  - q: "What is Base64?"
    a: "Base64 is a way to write any text with only safe letters, digits and two symbols, so it can travel through systems that only accept plain text. It uses capital and small letters, digits, plus and slash, with equals signs as padding at the end."
  - q: "Why is my encoded text longer than my plain text?"
    a: "Base64 packs three bytes of text into four characters, so the result is about one third longer than the text you started with. That is normal and the visual bars on the page show both sizes."
  - q: "Can I decode text that has line breaks in it?"
    a: "Yes. The tool ignores spaces and line breaks when it decodes, so you can paste Base64 that was split over many lines."
  - q: "Does this tool send my text anywhere?"
    a: "No. The encoding runs in your browser only, and your text never leaves your device."
---

Base64 turns plain text into a safe string of letters, digits and symbols that can travel through email, web addresses and data files without getting changed on the way. Developers use it to send images and files inside text, to store login details, and to pass data between programs. This tool encodes your text to Base64 and decodes Base64 back to plain text, all in your browser.

## Try next

- {{link:TLS-0140}}
- {{link:TLS-0100}}

## How to use

First, pick what you want to do from the list at the top. Choose Encode to turn plain text into Base64, or Decode to turn Base64 back into plain text. Next, type or paste your text in the box. Then press Convert and read the result under the buttons. The visual bars show the input size and the output size in characters, so you can see how much longer the encoded text is. If you want to start again, press Clear. If the text is not valid Base64 when you decode, the tool tells you in plain words to check it and try again.

## How it works

Base64 works by taking your text three bytes at a time and splitting those 24 bits into four groups of 6 bits. Each group of 6 bits becomes one character from a set of 64 safe characters: capital letters A to Z, small letters a to z, digits 0 to 9, plus and slash. If the last group is short, the result is filled out with one or two equals signs. Decoding does the same steps in reverse, turning each group of four characters back into three bytes of text.

## Worked example

Take the word hello and choose Encode. The tool turns it into aGVsbG8=. The word hello is 5 characters and the encoded result is 8 characters, so the visual shows the input bar shorter than the output bar and the line reads Encoded 5 characters to 8 characters. Now choose Decode and paste aGVsbG8= back in. The tool returns hello again, and the visual line reads Decoded 8 characters to 5 characters.

## What the result means

The result is your text in the other form, ready to copy into an email, a data file or a program. If the encoded text is about one third longer than your plain text, that is normal and nothing is wrong. If decoding fails, the text you pasted is probably missing characters or has a letter that Base64 never uses, so check it and try again.
