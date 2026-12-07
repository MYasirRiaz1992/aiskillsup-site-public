---
id: TLS-0228
title: HMAC Generator
slug: hmac-generator
description: "Make an HMAC with SHA-256 from a key and a message you type, shown as a 64 character hex value, made in your browser and never sent anywhere."
category: web-development-tools
subcategory: ""
topics: [hmac, hash, security, cryptography, developer]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: hmac-generator
faq:
  - q: "What is an HMAC?"
    a: "An HMAC is a code made from a secret key and a message. It proves that the message came from someone who knows the key and that nobody changed the message on the way."
  - q: "Does my key or message leave my browser?"
    a: "No. The HMAC is made in your browser with the built in crypto tool and nothing is sent anywhere. Only you can see the key, the message and the result."
  - q: "Why is the result always 64 characters long?"
    a: "SHA-256 always makes 256 bits, and 256 bits written in hex is 64 characters. The length does not change when the key or the message is longer or shorter."
  - q: "What happens if I change one letter in the message?"
    a: "The HMAC changes completely. That is the point: even a tiny change in the message gives a very different code, so a changed message is easy to spot."
  - q: "What do the bars under the result show?"
    a: "They show the key length, the message length and the output length of 64 characters. The output bar is always full, because the result is always 64 hex characters."
---

Make an HMAC with SHA-256 from a key and a message. The result is a 64 character hex code that proves the message came from someone who knows the key and that nobody changed it. Everything is made in your browser and never sent anywhere.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Type the secret key in the first box and the message in the second box. The HMAC appears at once. Press Try an example to see the known example with the key key and the message The quick brown fox jumps over the lazy dog. Press Copy result to copy the hex code, or Download result to save it as a text file. Press Clear to start again. If a box is empty, the tool shows a plain message that asks you to type something first. Press Enter while you are in the key box to make the HMAC again, and Escape to clear it.

## The logic

The tool uses the built in crypto tool in your browser, with the HMAC method and the SHA-256 hash. First it turns the key and the message into bytes. Then it mixes the key with the message in two rounds of SHA-256, which is how HMAC works: the key is used twice, once at the start and once at the end, so the result depends on both the key and the message. The finished 256 bit result is written as hex, which is 64 characters made of the digits 0 to 9 and the letters a to f.

## Worked example

Use the key key and the message The quick brown fox jumps over the lazy dog. The HMAC with SHA-256 is f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8. That is the known correct answer for this key and message, and it is 64 hex characters long. Change the key to Key with a capital K and the result changes completely, even though only one letter changed.

## What the result means

The result is the HMAC itself, a 64 character hex code. To check a message, the other side makes the HMAC again with the same key and the same message. If the two codes match, the message is unchanged and it came from someone who knows the key. If they do not match, either the message was changed or the key was wrong. Keep the key private, because anyone who knows the key can make a valid HMAC for any message.
