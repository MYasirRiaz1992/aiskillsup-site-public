---
id: TLS-0222
title: Password Strength Checker
slug: password-strength-checker
description: Check how strong a password is with a score from 0 to 100, a clear verdict, and one plain reason, free in your browser today.
category: developer-and-web-utilities
topics: [password, security, checker, safety]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: password-strength-checker
faq:
  - q: "What makes a password strong?"
    a: "Length and variety. A long password that mixes upper and lower case letters, digits, and symbols is much harder to guess than a short password that uses only letters."
  - q: "Why is password123 a weak password?"
    a: "It uses a common word plus a simple number pattern, and both are on the lists attackers try first. A password that holds a common word is weak even when it has digits at the end."
  - q: "Is a score of 60 good enough?"
    a: "It is fair, which means usable but not strong. For a key account such as email or banking, aim for a score of 80 or more by making the password longer and more varied."
  - q: "Does this tool save or send my password?"
    a: "No. The check runs in your browser only. Your password is never saved, logged, or sent anywhere."
  - q: "Should I use the same strong password everywhere?"
    a: "No. Even a strong password becomes a risk if one site leaks it, so use a different password for each account and save them in a password manager."
---

A strong password is the first wall between your accounts and everyone else, and most weak passwords fail in the same few ways: too short, too common, or too plain. This checker scores your password from 0 to 100, gives a clear verdict of Weak, Fair, Good or Strong, and tells you in one plain sentence what is wrong with it, so you know exactly what to fix.

## Try next

- {{link:TLS-0002}}
- {{link:TLS-0140}}

## How to use

First, type a password into the box. The box hides what you type, so nobody looking at your screen can read it. Next, press Check strength. The tool shows a bar from 0 to 100, a verdict word, and a reason in one short sentence. Press Try an example to check a strong password, or press Clear to start again. You can also press Copy result to copy the verdict and the reason, or Download result to save them as a text file.

## How it works

The score comes from three parts. Length gives up to 40 points: a password of 16 characters or more gets the full 40, while a password under 6 characters gets only a few. Variety gives up to 40 points, ten for each kind of character used: uppercase letters, lowercase letters, digits, and symbols. Then the tool takes points away for known weak spots: 20 points for a common word or pattern such as password or qwerty, 10 points for a simple sequence such as 123 or abc, and 5 points for the same character three times in a row. A password made of one repeated character scores only 5. The verdict follows the score: under 30 is Weak, under 55 is Fair, under 80 is Good, and 80 or more is Strong.

## Worked example

Type Mango!River42Sun and press Check strength. It is 16 characters long, so it gets the full 40 points for length. It mixes uppercase and lowercase letters, digits, and a symbol, so it gets the full 40 points for variety. It holds no common word, no simple sequence, and no repeated run, so nothing is taken away. The score is 80, the verdict is Strong, and the reason says it is long and mixes several kinds of characters. Now type password123. It is 11 characters long and uses only lower case letters and digits, and it holds the common word password plus the sequence 123, so the score falls to the Weak range.

## What the result means

The score tells you how hard your password is to guess, and the verdict puts that score into plain words. A Weak password should be changed before you use it anywhere, because attackers try common words and short patterns first. A Fair or Good password is usable, but adding length or another kind of character moves it up a level. A Strong password is long and varied, and it is what you want for email, banking, and any account that holds your money or your work. The reason sentence tells you the one change that would help most, so start there.
