---
id: TLS-0142
title: Base32 Encoder and Decoder
slug: base32-encoder-and-decoder
description: Encode text to Base32 and decode Base32 back to plain text in your browser. Free, fast and private, with a clear error for bad input.
category: web-development-tools
subcategory: ""
topics: [base32, encoding, decoding, text, developer tools]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: base32-encoder-and-decoder
faq:
  - q: "What is Base32?"
    a: "Base32 is a way to write any text using only the letters A to Z and the digits 2 to 7. It is used where only plain letters and digits are safe, such as in codes and keys."
  - q: "How do I encode text to Base32?"
    a: "Pick Encode text to Base32, type or paste your text in the box, and the result appears at once. Press Copy result to copy it."
  - q: "How do I decode Base32 back to text?"
    a: "Pick Decode Base32 to text, paste the Base32 code in the box, and the plain text appears in the result box."
  - q: "What happens if I paste a bad Base32 code?"
    a: "The tool shows a plain error message that tells you the code has a wrong character or a wrong length. It never crashes and never clears your input."
  - q: "Does the tool save or send my text?"
    a: "No. The encoding and decoding happen in your browser only, and your text never leaves your device."
---

Some systems only accept plain letters and digits, so text has to be changed into a safe form before it can be stored or sent. Base32 is one of those safe forms: it turns any text into a string made only of the letters A to Z and the digits 2 to 7. This tool encodes your text to Base32 and decodes Base32 back to plain text, all in your browser, with a clear error if the code you paste is not valid.

## Try next

- {{link:TLS-0029}}
- {{link:TLS-0031}}

## How to use

Pick Encode text to Base32 or Decode Base32 to text from the list. Type or paste your text in the box, and the result appears at once. If you paste a Base32 code with a wrong character or a wrong length, an error message appears under the result box and tells you what is wrong. Press Try an example to encode the word Hello. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to empty the box and start again.

## The logic

Base32 works on the bytes of your text. Each byte is 8 bits, and Base32 groups those bits into chunks of 5 bits. Each 5 bit chunk becomes one character from the alphabet A to Z and 2 to 7, which has 32 characters. If the last chunk is short, it is padded with zero bits, and equals signs are added at the end so the total length is a multiple of 8. Decoding runs the same steps in reverse: each character becomes 5 bits, the bits are grouped back into bytes, and the bytes become your text again. Empty input gives an empty result, and any character outside the Base32 alphabet is rejected with a plain error.

## Worked example

Type the word Hello and pick Encode text to Base32. The tool gives JBSWY3DP. Now pick Decode Base32 to text and paste JBSWY3DP back in. The tool gives Hello again, which shows the full round trip works. The bar chart shows the input had 5 characters and the output had 8 characters, because Base32 text is longer than the plain text it holds.

## What the result means

The result is your text in Base32 form, or the plain text that a Base32 code holds. A longer output than the input is normal, because 5 bit chunks need more characters than 8 bit bytes to hold the same data. If you see an error instead of a result, check that the code uses only the letters A to Z and the digits 2 to 7, and that its length is not 1, 3 or 6 characters short of a multiple of 8.
