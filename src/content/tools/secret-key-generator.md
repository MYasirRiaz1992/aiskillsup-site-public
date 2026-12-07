---
id: TLS-0226
title: Secret Key Generator
slug: secret-key-generator
description: "Make a random secret key in your browser as hex, base64 or plain letters and digits, with the length you pick, made locally and never sent anywhere."
category: web-development-tools
subcategory: ""
topics: [secret, key, generator, security, developer]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: secret-key-generator
faq:
  - q: "What is a secret key used for?"
    a: "A secret key is a random value an app keeps private and uses to sign data, lock a session or prove that a message came from a trusted source. Only the app and its owner should know it."
  - q: "Does my key leave my browser?"
    a: "No. The key is made in your browser with the built in random number tool and it is never sent anywhere. Copy it and store it in a safe place, and do not share it in a chat or a public file."
  - q: "Which format should I pick?"
    a: "Pick the format your app or service asks for. Hex uses only the digits 0 to 9 and the letters a to f. Base64 packs more value into fewer characters. Plain letters and digits are easy to read and type."
  - q: "What length should I pick?"
    a: "A 32 character key is a good choice for most uses. Pick 64 characters when the service accepts a long key and you want extra safety. Short keys are easier to guess, so do not pick less than 16."
  - q: "What do the bars under the result show?"
    a: "They show the key length and how many letters, digits and other characters the key has. The mix depends on the format: a hex key has only digits and the letters a to f, while a plain key has letters and digits."
---

Make a random secret key for your app or service. Pick the length and the format, and the tool makes the key in your browser. It is never sent anywhere, so only you can see it.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0027}}

## How to use

Type a length from 16 to 64, then pick a format: hex, base64, or plain letters and digits. The key appears at once. Press Try an example to see a 32 character hex key. Press Copy result to copy the key, or Download result to save it as a text file. Press Clear to start again. Press Enter while you are in the length or format box to make a new key, and Escape to clear it.

## The logic

The tool uses the built in crypto random number tool in your browser to pick random bytes, then turns those bytes into text in the format you picked. Hex turns each byte into two characters from 0 to 9 and a to f. Base64 turns each group of 3 bytes into 4 characters from letters, digits, plus and slash. Plain letters and digits picks one character from a set of 62 letters and digits for each position. The length you pick is the number of characters in the finished key.

## Worked example

Pick a length of 16 and the format hex. The tool makes a key with exactly 16 characters, and every character is a digit from 0 to 9 or a letter from a to f. One key made this way looks like 9f3a7c1e8b2d4a6f, with 16 characters. Your own key will be different, because each key is picked at random. Pick a length of 32 and the format base64 and you get 32 characters that may include plus and slash as well as letters and digits.

## What the result means

The result is the key itself, ready to copy into your app or service. The bars show the length and the mix of letters, digits and other characters. A hex key looks short and neat, a base64 key packs more random value into the same length, and a plain key is the easiest to read. Keep the key private, just like a password, and make a new one if you think someone else has seen it.
