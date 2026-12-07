---
id: TLS-0143
title: URL Encoder Decoder
slug: url-encoder-decoder
description: Encode text for safe use in a web address and decode encoded text back to plain words, free in your browser, with copy and download.
category: developer-and-web-utilities
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: url-encoder-decoder
faq:
  - q: "What does URL encoding do?"
    a: "It changes characters that a web address cannot carry safely, like spaces and question marks, into a percent sign followed by two letters or digits. The web address then works the same in every browser."
  - q: "Why does a space become percent 20?"
    a: "A space is not allowed in a web address, so it is written as percent 20, which is the code for a space. When the address is read, percent 20 is turned back into a space."
  - q: "Can I decode a full web address with this tool?"
    a: "Yes. Paste the full address and choose Decode, and the tool turns every percent code back into the plain character it stands for."
  - q: "Does this tool send my text anywhere?"
    a: "No. The encoding runs in your browser only, and your text never leaves your device."
---

A web address can only carry some characters safely. A space, a question mark, an ampersand and many other marks either break the address or change what it means. URL encoding fixes this by writing each unsafe character as a percent sign followed by two letters or digits. This tool encodes your text for safe use in a web address and decodes encoded text back to plain words.

## Try next

- {{link:TLS-0140}}
- {{link:TLS-0002}}

## How to use

First, pick what you want to do from the list at the top. Choose Encode to turn plain text into safe address text, or Decode to turn encoded text back into plain words. Next, type or paste your text in the box. Then press Convert and read the result under the buttons. The visual bars show the input size and the output size in characters, so you can see how much the text grew. If you want to start again, press Clear. If the text has a broken percent code when you decode, the tool tells you in plain words to check it and try again.

## How it works

Encoding looks at each character in your text. Safe characters like letters, digits and a few marks stay as they are. Every other character is turned into its code number in hexadecimal, written after a percent sign. A space becomes percent 20 and an exclamation mark becomes percent 21. Decoding reads each percent sign, takes the two characters after it, turns that code back into the plain character, and puts it in place.

## Worked example

Take the words hello world and choose Encode. The space between the words is not safe in a web address, so the tool turns it into percent 20 and shows hello%20world. The plain text is 11 characters and the encoded result is 13 characters, so the visual line reads Encoded 11 characters to 13 characters. Now choose Decode and paste hello%20world back in. The tool returns hello world again, and the visual line reads Decoded 13 characters to 11 characters.

## What the result means

The result is your text in a form that is safe to put in a web address, a link or a form. If the encoded text is longer than your plain text, that only means some characters needed percent codes, and the extra length is normal. If decoding fails, one of the percent codes in your text is broken, so check that every percent sign is followed by two letters or digits.
