---
id: TLS-0230
title: Bcrypt Hash Checker
slug: bcrypt-hash-checker
description: "Check a password against a bcrypt hash in your browser and see at once if they match, using pure JavaScript with no library and no server."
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
toolFolder: bcrypt-hash-checker
faq:
  - q: "What does this tool check?"
    a: "It checks whether a password matches a bcrypt hash. It makes the hash again from the password and the salt stored in the hash, and says if the two hashes are the same."
  - q: "Does my password or hash leave my browser?"
    a: "No. The check is made in your browser with pure JavaScript and it is never sent anywhere. Only you can see the password and the hash you typed."
  - q: "Why does it need the full hash, not just the password?"
    a: "The full hash holds the cost and the salt inside it. The tool reads those values from the hash, then makes the hash again with the same cost and salt to see if it matches."
  - q: "What if the hash is not a real bcrypt hash?"
    a: "The tool shows a plain message that the hash does not look like a bcrypt hash. A real bcrypt hash starts with $2b$ and is 60 characters long."
  - q: "What do the bars under the result show?"
    a: "They show the password length, the hash length and the match bar. The match bar is full when the password matches and empty when it does not, and the result is also written in words."
---

Check a password against a bcrypt hash. Type the password and paste the hash, and the tool says at once if they match. The check is made in your browser with pure JavaScript and no library, and a higher cost is slower but safer.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Type the password in the first box and paste the full bcrypt hash in the second box, then press Check password. The tool says Match when the password matches the hash, and No match when it does not. Press Try an example to check the password hello against its known hash at cost 4. Press Copy result to copy the answer, or Download result to save it as a text file. Press Clear to start again. If a box is empty, or the hash does not look like a bcrypt hash, the tool shows a plain message that says what is wrong. Press Enter while you are in either box to check again, and Escape to clear it.

## The logic

The tool runs bcrypt in pure JavaScript, with the Blowfish cipher and the EksBlowfish key schedule and no library. First it reads the cost and the salt from the hash you pasted. Then it makes the hash again from your password with that same cost and salt. Last it compares the new hash with the hash you pasted, character by character. If every character matches, the password is right. If any character differs, the password is wrong. The password and the hash are never sent anywhere.

## Worked example

Type the password hello and paste the hash $2b$04$IfbJp82cxT3LyqSx8EMBNe7hyv1M6KTLQrcqNvElACmH7t2p/AkGK. The tool says Match, because that hash was made from hello at cost 4 with that salt. Type the password hello2 instead, with the same hash, and the tool says No match, because the hash made from hello2 is different. That is the known correct answer for this pair.

## What the result means

Match means the password is the one the hash was made from, so a login with that password would pass. No match means the password is different from the one the hash was made from, so a login with that password would fail. The bars show the password length, the hash length and the match bar, which is full on a match and empty on a no match. If you get No match, check that you pasted the whole 60 character hash and that the password has no extra space at the start or end.
