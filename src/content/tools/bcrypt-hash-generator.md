---
id: TLS-0229
title: Bcrypt Hash Generator
slug: bcrypt-hash-generator
description: "Make a bcrypt password hash in your browser with the cost you pick, using pure JavaScript with no library, and copy the result for your app."
category: web-development-tools
subcategory: ""
topics: [bcrypt, password, hash, security, developer]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: bcrypt-hash-generator
faq:
  - q: "What is a bcrypt hash?"
    a: "A bcrypt hash is a safe way to store a password. Your app stores the hash, not the password itself, and checks a login by making the hash again and seeing if it matches."
  - q: "Does my password leave my browser?"
    a: "No. The hash is made in your browser with pure JavaScript and it is never sent anywhere. Only you can see the password you typed and the hash it makes."
  - q: "What does the cost do?"
    a: "The cost sets how much work the hash takes. Each step up doubles the work. A higher cost is slower but safer, because it takes longer for an attacker to try many passwords."
  - q: "Why does the same password give a different hash each time?"
    a: "Each hash uses a fresh random salt, a short random value mixed into the hash. The salt is stored in the hash itself, so the same password still checks correctly against every hash made from it."
  - q: "What do the bars under the result show?"
    a: "They show the password length, the cost you picked and the hash length of 60 characters. The cost bar grows as you pick a higher cost, which means a slower but safer hash."
---

Make a bcrypt hash for a password. Type a password, pick a cost, and the tool makes the hash in your browser with pure JavaScript and no library. The hash is never sent anywhere, and a higher cost is slower but safer.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Type a password in the first box and pick a cost from 4 to 10, then press Make hash. The hash appears below. Press Try an example to hash the password hello at cost 4. Press Copy result to copy the hash, or Download result to save it as a text file. Press Clear to start again. If the password box is empty, the tool shows a plain message that asks you to type a password first. Press Enter while you are in the password or cost box to make the hash again, and Escape to clear it.

## The logic

The tool runs bcrypt in pure JavaScript, with the Blowfish cipher and the EksBlowfish key schedule and no library. It starts with a fresh random salt of 16 bytes, made in your browser. Then it mixes the password and the salt into the Blowfish state, and repeats that mixing 2 to the power of the cost times. A cost of 4 means 16 rounds, a cost of 10 means 1024 rounds. Last it locks a fixed piece of text, OrpheanBeholderScryDoubt, 64 times with the mixed state, and writes the result as a 60 character hash that starts with $2b$, then the cost, then the salt and the hash.

## Worked example

Type the password hello and pick cost 4. With the salt IfbJp82cxT3LyqSx8EMBNe the hash is $2b$04$IfbJp82cxT3LyqSx8EMBNe7hyv1M6KTLQrcqNvElACmH7t2p/AkGK. That is the known correct answer for this password, cost and salt. Your own hash for hello will look different, because the tool picks a fresh random salt each time, but it will still start with $2b$04$ and be 60 characters long, and it will still check correctly.

## What the result means

The result is the full bcrypt hash, 60 characters long, ready to store in your app. It holds the cost and the salt inside it, so your app only needs this one value to check a login later. The bars show the password length, the cost and the hash length. A higher cost means a stronger hash that takes longer to make, so pick a cost your app can afford on every login, and never store a plain password next to it.
