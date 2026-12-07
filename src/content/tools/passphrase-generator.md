---
id: TLS-0221
title: Passphrase Generator
slug: passphrase-generator
description: "Make a strong passphrase from random words in your browser. Pick how many words you want and the separator, and nothing is ever sent anywhere."
category: web-development-tools
subcategory: ""
topics: [passphrase, generator, password, security, words]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: passphrase-generator
faq:
  - q: "How many words should I use?"
    a: "Use at least 4 words for an everyday account and 6 or more words for an account that matters. Each extra word makes the passphrase much harder to guess."
  - q: "What is the separator for?"
    a: "The separator is the mark between the words, such as a dash or an underscore. It only changes how the passphrase looks. It does not make it much safer or weaker."
  - q: "Are the words really random?"
    a: "Yes. The tool uses the built in random generator in your browser, which is made for security work. The words are picked one by one with no pattern."
  - q: "Does my passphrase leave my browser?"
    a: "No. It is made in your browser and never sent anywhere. Nothing is saved, so copy it to a safe place if you plan to use it."
  - q: "Can I use this passphrase for my bank account?"
    a: "A passphrase from this tool is a good start, but very important accounts need the strongest protection you can give them. Use a password manager and turn on two factor sign in where it is offered."
---

A passphrase is a password made of ordinary words, such as apple banana cherry. It is easy to remember and hard for a computer to guess when it has enough words. This tool picks words at random from a built in list of 49 words. The passphrase is made in the browser and never sent anywhere.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Pick how many words you want, from 3 to 8, and pick the mark that goes between the words. Press Generate passphrase to make a new one, or press Try an example to make a 4 word passphrase with dashes. Press Copy result to copy it, or Download result to save it as a text file. Press Clear to empty the result. Press Enter to make a new passphrase, or Escape to clear it. Use a different passphrase for each account, and keep it in a safe place.

## The logic

The tool holds a built in list of 49 ordinary words. When you press Generate, it picks words one by one with the built in random generator in your browser, which is made for security work. Each word is picked on its own, so the same word can show up twice. The words are then joined with the separator you picked. The word list has 49 words, so each word adds about 5.6 bits of randomness. A 4 word passphrase has about 22 bits, and a 6 word passphrase has about 34 bits. More words means a much harder passphrase to guess.

## Worked example

Press Try an example. It makes a 4 word passphrase with dashes as the separator. The words are picked at random, so your result will look different each time, but it has the same shape: four ordinary words joined by dashes. In the test, the first four words of the list joined with dashes give apple-banana-cherry-dragon, which is 4 words, 26 characters and about 22 bits of randomness.

## What the result means

The passphrase is the string of words in the result box. The word count tells you how many words it holds. The character count tells you how long it is in total. The bits of randomness tell you how hard it is to guess: more bits means a harder passphrase. A 3 word passphrase is fine for a low risk account, but use 6 or more words for an account that matters. The separator does not change the safety much, so pick the one you like.
