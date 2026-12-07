---
id: TLS-0144
title: UUID Generator
slug: uuid-generator
description: Generate one or more random UUIDs in version 4 format for ids, keys and test data, free in your browser, with copy and download.
category: developer-and-web-utilities
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: uuid-generator
faq:
  - q: "What is a UUID?"
    a: "A UUID is a long random id made of 32 letters and digits in five groups, like 550e8400-e29b-41d4-a716-446655440000. Programs use it when they need an id that will almost never repeat."
  - q: "What does version 4 mean?"
    a: "Version 4 means the UUID was made from random numbers. The version digit is always 4, and the first digit of the fourth group is always 8, 9, a or b."
  - q: "Can two UUIDs from this tool ever be the same?"
    a: "It is possible in theory but so unlikely that you can treat it as never happening. There are more possible version 4 UUIDs than there are grains of sand on Earth."
  - q: "How many UUIDs can I make at once?"
    a: "You can make from 1 to 10 at a time. Pick the count from the list, press Generate, and the list appears with one UUID on each line."
  - q: "Does this tool send anything anywhere?"
    a: "No. The UUIDs are made in your browser only, using random numbers from your own device, and nothing leaves your device."
---

A UUID is a long random id that programs use when they need a name that will almost never repeat. You will see them as ids for database rows, files, user accounts, test data and settings. This tool makes version 4 UUIDs, which are built from random numbers, and it can make from 1 to 10 at a time, each on its own line so they are easy to copy.

## Try next

- {{link:TLS-0051}}
- {{link:TLS-0052}}

## How to use

First, pick how many UUIDs you need from the list at the top. You can choose any count from 1 to 10. Then press Generate and read the list under the buttons, with one UUID on each line. The visual shows a line that says how many UUIDs were made, a bar for the count against 10, and the full list. If you want to start again, press Clear. To use the same count again, press Try an example, which makes 5 UUIDs. Press Copy result to copy the whole list, or Download result to save it as a text file.

## How it works

A version 4 UUID is made from 16 random bytes. Those bytes are written as 32 letters and digits in five groups, joined with dashes. Two of the digits are fixed so that anyone reading the UUID can tell it is version 4: the first digit of the third group is always 4, and the first digit of the fourth group is always 8, 9, a or b. The rest of the digits are random, which gives 122 random bits and makes repeats so unlikely that you can ignore them.

## Worked example

Choose 5 from the list and press Generate. The tool makes 5 different UUIDs, for example 3f6a1c2e-9b4d-4e8a-8f1c-2d5a7b9e0c41 in the same shape, each on its own line. The visual line reads Generated 5 UUIDs and the bar fills to half, because 5 is half of 10. Press Generate again and you get 5 brand new UUIDs. Press Copy result and the whole list goes to your clipboard.

## What the result means

The result is a set of fresh random ids you can use anywhere a unique id is needed. Each one is safe to use as a database key, a file name or a test id. If you need more than 10, press Generate again to make another set. Never use a UUID as a password, because it is an id, not a secret.
