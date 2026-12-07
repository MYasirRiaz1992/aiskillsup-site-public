---
id: TLS-0225
title: API Key Generator
slug: api-key-generator
description: "Make a random API key in your browser with the length and format you pick, using letters and digits with or without symbols or dashes, ready to copy."
category: web-development-tools
subcategory: ""
topics: [api, key, generator, security, developer]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: api-key-generator
faq:
  - q: "What is an API key?"
    a: "An API key is a long random code that an app sends with a request so a service knows which app is asking. It works like a password for an app, not for a person."
  - q: "Does my key leave my browser?"
    a: "No. The key is made in your browser with the built in random number tool and it is never sent anywhere. Only you can see it, so copy it and store it in a safe place."
  - q: "What length should I pick?"
    a: "Longer is safer in general. A 32 character key is a good choice for most apps. Pick 64 characters when the service accepts a long key and you want extra safety."
  - q: "Should I add symbols or dashes?"
    a: "Symbols add more possible characters, which makes guessing harder. Dashes do not add safety, they only make a long key easier to read and copy in parts."
  - q: "What do the bars under the result show?"
    a: "They show the key length and how many letters, digits and symbols the key has. A good key has a mix of letters and digits, and symbols too when you pick that format."
---

Make a random API key for your app or service. Pick the length and the format, and the tool makes the key in your browser. It is never sent anywhere, so only you can see it.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0012}}

## How to use

Type a length from 16 to 64, then pick a format: letters and digits, letters and digits with symbols, letters and digits with dashes, or all of them together. The key appears at once. Press Try an example to see a 32 character key with symbols and dashes. Press Copy result to copy the key, or Download result to save it as a text file. Press Clear to start again. Press Enter while you are in the length or format box to make a new key, and Escape to clear it.

## The logic

The tool uses the built in crypto random number tool in your browser to pick each character. The set of characters depends on the format you pick: letters and digits, plus symbols when you ask for them. When you pick dashes, the tool groups the key in parts of 4 characters with a dash between each part, and the dashes do not count toward the length you picked. A 32 character key with dashes has 8 groups of 4, so it looks longer but still has 32 key characters.

## Worked example

Pick a length of 16 and the format letters and digits. The tool makes a key with exactly 16 characters, and every character is a letter or a digit. One key made this way looks like aB3dE7gH2jK4mN9p, with 16 characters and no dashes and no symbols. Your own key will be different, because each key is picked at random. Pick a length of 32 with symbols and dashes and you get 32 key characters in 8 groups of 4, with symbols mixed in.

## What the result means

The result is the key itself, ready to copy into your app or service. The bars show the length and the mix of letters, digits and symbols. A key with a good mix is harder to guess than a key made of only letters. Keep the key private, just like a password, and make a new one if you think someone else has seen it.
