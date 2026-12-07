---
id: TLS-0146
title: NanoID Generator
slug: nanoid-generator
description: Generate random NanoIDs in your browser, 21 characters from letters, digits, dash and underscore. Free, fast and private, ready to copy.
category: web-development-tools
subcategory: ""
topics: [nanoid, identifiers, random, developer tools, ids]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: nanoid-generator
faq:
  - q: "What is a NanoID?"
    a: "A NanoID is a short random ID used to label records, files and links. The default form is 21 characters long and uses letters, digits, dash and underscore."
  - q: "What characters can a NanoID have?"
    a: "A NanoID uses the letters A to Z in both cases, the digits 0 to 9, the dash and the underscore. That is 64 characters in total, which keeps the ID short and safe in links."
  - q: "How is a NanoID different from a ULID?"
    a: "A NanoID is fully random, so it has no time part and it does not sort by time. A ULID starts with the time it was made, so ULIDs sort in time order."
  - q: "Are the NanoIDs made here safe to use as passwords?"
    a: "No. A NanoID is an identifier, not a secret. Use it to label records and files, not to protect an account."
  - q: "Does the tool save or send the NanoIDs it makes?"
    a: "No. The IDs are made in your browser with the built-in random generator, and they never leave your device."
---

When a web app needs a short ID for a record, a link or a file, a NanoID is a common pick. It is only 21 characters long, it uses characters that are safe in web addresses, and it is random, so two IDs are very unlikely to match. This tool makes a new random NanoID each time you press the button, and it checks that the result has the right length and the right characters.

## Try next

- {{link:TLS-0040}}
- {{link:TLS-0025}}

## How to use

Press Generate NanoID to make a new ID. It appears in the box at once, with a note that says it passed the format check. Press Try an example to make one the same way. Press Copy result to copy the NanoID, or Download result to save it as a text file. Press Clear to empty the box. Every press makes a fresh ID, so you can make as many as you need, one at a time.

## The logic

A NanoID has 21 characters, and each character is picked at random from an alphabet of 64 characters: the uppercase letters A to Z, the lowercase letters a to z, the digits 0 to 9, the dash and the underscore. The tool uses the built-in random generator in your browser to pick each of the 21 characters. It then checks the result: it must be 21 characters long, and every character must belong to that 64 character alphabet. The dash and underscore are in the alphabet because they are safe to use in web addresses without extra encoding.

## Worked example

Press Generate NanoID and you might get a value shaped like V1StGXR8_Z5jdHi6B-myT. Count the characters and you will find 21. It mixes uppercase and lowercase letters with digits, and it has an underscore and a dash in the middle. Your own NanoID will look different, because each of the 21 characters is picked at random, but it will always have the same shape: 21 characters from the same alphabet.

## What the result means

The result is a fresh NanoID you can use as an ID for a record, a file or a link. The bar chart shows the mix of letters, digits, dash and underscore in the ID you made, and the total of 21 characters. If your ID has no dash or underscore, that is normal, because those two characters are only 2 of the 64 in the alphabet, so they do not show up in every ID.
