---
id: TLS-0236
title: Atbash Cipher
slug: atbash-cipher
description: "Turn plain text into Atbash cipher text with a fixed reverse alphabet, and turn it back again, with a clear example and a plain note on its limits."
category: web-development-tools
subcategory: ""
topics: [cipher, atbash, text, security, encoding]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: atbash-cipher
faq:
  - q: "What does the Atbash Cipher do?"
    a: "It swaps every letter for the letter in the opposite place in the alphabet, so A becomes Z, B becomes Y, and so on. Numbers, spaces and marks stay the same."
  - q: "How do I turn Atbash text back into plain text?"
    a: "Run the same action again. Atbash is its own reverse, so putting Atbash text through the tool a second time gives back the plain text you started with."
  - q: "Is Atbash safe for keeping real secrets?"
    a: "No. Atbash is an old simple cipher for fun and learning, not for keeping real secrets safe. Anyone who knows the trick can read the text at once."
  - q: "What happens to numbers and spaces?"
    a: "They stay the same. Only the letters A to Z change. A space, a number or a full stop comes out just as it went in."
  - q: "Does my text leave my browser?"
    a: "No. Everything runs in your browser. Nothing is sent to a server and nothing is saved."
---

Atbash is an old simple cipher that swaps each letter for the letter in the opposite place in the alphabet. A becomes Z, B becomes Y, and C becomes X. It is a fun way to learn how ciphers work, and it is not for keeping real secrets safe, because anyone who knows the trick can read the text at once.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Type or paste your text into the box. The Atbash result appears at once. Press Try an example to see the word hello turned into svool. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to empty the box. Press Enter to run it again, or Escape to clear it. If the box is empty, the tool shows a plain message that asks you to type some text first.

## The logic

The alphabet has 26 letters. Atbash pairs the first letter with the last, the second with the second last, and so on. A small a becomes z, b becomes y, and c becomes x. A capital A becomes Z, B becomes Y, and C becomes X. Letters that are not A to Z, such as numbers, spaces and marks, stay the same. Because the swap is its own mirror, the same action turns cipher text back into plain text. The bars under the result show the total characters, how many letters changed, and how many other characters stayed the same.

## Worked example

Press Try an example. The sample is:

```text
hello
```

The result is:

```text
svool
```

The letter h becomes s, e becomes v, l becomes o, and o becomes l, so hello becomes svool. As a second check, abc becomes zyx, because a becomes z, b becomes y, and c becomes x. Run svool through the tool again and you get hello back.

## What the result means

The result is the same text with every letter swapped for its mirror letter. If the result looks the same as the input, your text had no letters in it, only numbers, spaces or marks. If you run the result through the tool a second time and you do not get the plain text back, check that you did not change any letters in between.
