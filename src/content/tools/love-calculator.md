---
id: TLS-1525
title: Love Calculator
slug: love-calculator
description: Enter two names for a fun love match percent, shown on a progress bar. This is a game for fun only, not a real prediction of love.
category: fun-and-games-tools
topics: [love, calculator, fun, match]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: love-calculator
faq:
  - q: "How does the Love Calculator work?"
    a: "Enter two names and press Calculate match. The tool adds up the letter values of both names and works out a percent from 0 to 100, then shows it on a progress bar."
  - q: "Is the result a real prediction?"
    a: "No. This is a game for fun only. The percent comes from the letters in the names, and it says nothing real about love, feelings, or a future together."
  - q: "Will the same names always give the same result?"
    a: "Yes. The rule is fixed, so the same two names always give the same percent, in any order, every time you try them."
  - q: "What happens if I leave a name empty?"
    a: "The tool shows a plain message asking you to enter both names first. Enter both names, then press Calculate match again."
  - q: "Can I copy the result?"
    a: "Yes. Press Copy result to copy the match line, or press Download result to save it as a text file."
  - q: "Is anything I type sent anywhere?"
    a: "No. The names stay in your browser on your own device, and nothing you type is sent or stored anywhere."
---

The Love Calculator is a light game for fun. Enter two names and it shows a match percent on a progress bar, with a short fun note. It is for fun only and is not a real prediction of love in any way.

## Try next

- {{link:TLS-0689}}
- {{link:TLS-0932}}

## How to use

Enter the first name in the first box and the second name in the second box. Press Calculate match. The result line reads the two names and the match percent, and the progress bar fills to that percent. A short fun note appears under the bar. Press Try an example to fill in Alex and Sam, or press Clear to start again. Press Copy result to copy the match line, or Download result to save it as a text file.

## How it works

Each letter has a value: A is 1, B is 2, C is 3, and so on up to Z, which is 26. The tool adds up the letter values of both names and takes the total modulo 101, which is the remainder after dividing by 101. That remainder is the match percent, from 0 to 100. Letters that are not A to Z are skipped, and small and capital letters count the same. A percent of 80 or more gives a very strong match note, 60 to 79 gives a good match note, 40 to 59 gives a fair match note, 20 to 39 gives a low match note, and below 20 gives a very low match note.

## Worked example

Enter Alex and Sam, then press Calculate match. Alex adds up to 42, because A is 1, L is 12, E is 5, and X is 24. Sam adds up to 33, because S is 19, A is 1, and M is 13. The total is 75, and 75 modulo 101 is 75. The result is 75 percent match, the bar fills to 75 percent, and the note reads as a good match, just for fun.

## What the result means

The percent is only the result of adding letter values and taking the remainder after dividing by 101. A high percent means the letters in the two names add up to a high total, and a low percent means they add up to a low total. It says nothing about real feelings or a real relationship, so enjoy it as a game and nothing more.
