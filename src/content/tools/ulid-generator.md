---
id: TLS-0145
title: ULID Generator
slug: ulid-generator
description: Generate random ULIDs in your browser, 26 characters long, with a time part and a random part. Free, fast and private, ready to copy.
category: web-development-tools
subcategory: ""
topics: [ulid, identifiers, random, developer tools, ids]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: ulid-generator
faq:
  - q: "What is a ULID?"
    a: "A ULID is a Universally Unique Lexicographically Sortable Identifier. It is a 26 character ID that can be sorted by the time it was made, which makes it handy for database records."
  - q: "What characters can a ULID have?"
    a: "A ULID uses the Crockford Base32 alphabet, which is the digits 0 to 9 and the letters A to Z except I, L, O and U. Those four letters are left out so the ID is easy to read."
  - q: "How is a ULID built?"
    a: "The first 10 characters hold the time the ID was made, and the last 16 characters are random. Two ULIDs made at the same time still differ because the random part differs."
  - q: "Are the ULIDs made here safe to use as passwords?"
    a: "No. A ULID is an identifier, not a secret. Use it to label records and files, not to protect an account."
  - q: "Does the tool save or send the ULIDs it makes?"
    a: "No. The IDs are made in your browser with the built-in random generator, and they never leave your device."
---

Apps and databases need a way to label each record with an ID that no other record shares. A ULID is a good choice for that job: it is short, it uses only plain letters and digits, and it can be sorted by the time it was made. This tool makes a new random ULID each time you press the button, and it checks that the result has the right length and the right characters.

## Try next

- {{link:TLS-0040}}
- {{link:TLS-0025}}

## How to use

Press Generate ULID to make a new ID. It appears in the box at once, with a note that says it passed the format check. Press Try an example to make one the same way. Press Copy result to copy the ULID, or Download result to save it as a text file. Press Clear to empty the box. Every press makes a fresh ID, so you can make as many as you need, one at a time.

## The logic

A ULID has 26 characters from the Crockford Base32 alphabet, which is the digits 0 to 9 and the letters A to Z except I, L, O and U. The first 10 characters hold the current time in milliseconds, written in Base32, so IDs made later sort after IDs made earlier. The last 16 characters come from the built-in random generator in your browser, with each character picked from the same 32 character alphabet. The tool then checks the result: it must be 26 characters long, and every character must belong to the Crockford alphabet.

## Worked example

Press Generate ULID and you might get a value shaped like 01ARZ3NDEKTSV4RRFFQ69G5FAV. Count the characters and you will find 26. The first 10 characters hold the time, and the last 16 are random. Your own ULID will look different, because the time and the random part change each time, but it will always have the same shape: 26 characters, with no I, L, O or U anywhere.

## What the result means

The result is a fresh ULID you can use as an ID for a record, a file or a test case. The bar chart shows the split: 10 time characters, 16 random characters, 26 in total. If two ULIDs look alike at the start, that is normal when they were made close together in time, because the time part is the same and only the random part differs.
