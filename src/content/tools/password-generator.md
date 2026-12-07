---
id: TLS-0220
title: Password Generator
slug: password-generator
description: Make a strong random password with the length and character sets you choose, free in your browser, with a strength bar for every result.
category: developer-and-web-utilities
topics: [password, security, generator, developer]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: password-generator
faq:
  - q: "How long should my password be?"
    a: "Sixteen characters is a good length for most accounts. Longer is stronger, and this tool lets you go up to 128 characters when a site allows it."
  - q: "Should I use symbols in my password?"
    a: "Yes, when the site allows them. Symbols add a whole extra set of characters, which makes the password much harder to guess."
  - q: "Is the password made on my device?"
    a: "Yes. The password is made in your browser with the secure random numbers built into your browser, and it is never sent anywhere."
  - q: "Why does the tool put at least one character from each set in the password?"
    a: "Some sites ask for a mix of upper and lower case, digits, and symbols. Putting one of each in the password makes sure it passes those rules."
  - q: "Should I save the password somewhere?"
    a: "Yes. A random password is hard to remember, so save it in a password manager instead of writing it on paper or in a plain text file."
---

A strong password is long and random, and a long random password is hard to make up in your head. This tool makes one for you with the secure random numbers built into your browser. You choose the length and which character sets to use, and the tool builds a password that mixes them all together.

## Try next

- {{link:TLS-0002}}
- {{link:TLS-0140}}

## How to use

First, set the length. Sixteen is the default, and you can choose any whole number from 4 to 128. Next, tick the character sets you want: uppercase letters, lowercase letters, digits, and symbols. Then press Generate password. The tool shows the password under the buttons, with a strength bar and a line that lists the length and the sets used. Press Copy result to copy the password, or Download result to save it as a text file. Press Try an example to make a 16 character password with all four sets, or press Clear to start again.

## How it works

The tool takes random bytes from the secure random source in your browser and turns each byte into a character from the sets you chose. It first picks one character from each set you ticked, so the password always holds the mix you asked for. Then it fills the rest of the password from all the chosen sets joined together. Finally it shuffles the whole password, so the forced characters are not sitting at the start. The strength score comes from the length and the number of sets used: a longer password with more sets scores higher.

## Worked example

Set the length to 16 and tick all four sets, then press Generate password. You get a password like k7#Qm2$xP9!vB4@, sixteen characters long, with upper and lower case letters, digits, and symbols mixed together. The text line reads Length 16, uses upper, lower, digits, symbols, and the strength bar reads near the top of the scale. Every press makes a different password, so you can press again until you like the look of one.

## What the result means

The strength bar shows a score from 0 to 100 built from the length and the character mix. A score near 100 means the password is long and varied, which is what you want for a key account. A low score means the password is short or uses only one kind of character, so make it longer or tick more sets. The password itself is yours alone: copy it into your account and save it in a password manager, and never share it with anyone.
