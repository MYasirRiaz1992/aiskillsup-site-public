---
id: TLS-0036
title: Morse Code to Text Converter
slug: morse-code-to-text-converter
description: "Turn Morse code back into plain English text in your browser, free and instant. Paste dots and dashes and read the message at once."
category: text-and-writing-utilities
subcategory: ""
topics: [morse code, decoding, text, converter, communication]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: morse-code-to-text-converter
faq:
  - q: "How do I separate letters and words?"
    a: "Put a space between letters and a slash with spaces around it between words. Three spaces in a row also count as a word break."
  - q: "What happens if I type a wrong code?"
    a: "The tool shows a message that names the code it could not read, and puts a question mark in its place. Fix that code and the message reads correctly."
  - q: "Does the tool use the standard Morse code table?"
    a: "Yes. It uses the standard International Morse Code table for the letters A to Z and the numbers 0 to 9, so code from any standard source works."
  - q: "Can I use lowercase letters in the result?"
    a: "The result uses capital letters, because Morse code does not mark capitals. Change the case yourself after you copy the text if you need lowercase."
  - q: "Does the tool save or send my code?"
    a: "No. The decoding happens in your browser only, and your code never leaves your device."
---

Morse code turns letters into short and long beeps, written as dots and dashes. Radio operators, sailors and hobbyists have used it for over a hundred years to send short messages when voice or plain text is not possible. This tool reads Morse code and turns it back into plain English letters, so you can read a message that arrives as dots and dashes without learning the whole code by heart.

## Try next

- {{link:TLS-0003}}
- {{link:TLS-0027}}

## How to use

Click in the Morse code box and paste or type the code. Put a space between letters and a slash with spaces around it between words, like this: ... --- ... / .... .. The text appears below the box as you type. Press Copy result to copy the plain message, or Download result to save it as a text file. Press Clear to empty the box and start again. If a code is not a letter or a number, the tool shows a plain message that names the bad code, and puts a question mark in its place.

## The logic

The tool uses the standard International Morse Code table. Each letter and number has its own pattern of dots and dashes. A is dot dash, B is dash dot dot dot, C is dash dot dash dot, D is dash dot dot, E is dot, F is dot dot dash dot, G is dash dash dot, H is dot dot dot dot, I is dot dot, J is dot dash dash dash, K is dash dot dash, L is dot dash dot dot, M is dash dash, N is dash dot, O is dash dash dash, P is dot dash dash dot, Q is dash dash dot dash, R is dot dash dot, S is dot dot dot, T is dash, U is dot dot dash, V is dot dot dot dash, W is dot dash dash, X is dash dot dot dash, Y is dash dot dash dash, Z is dash dash dot dot. The numbers use five marks each, from dot dash dash dash dash for 1 to dash dash dash dash dash for 0. The tool splits the code at spaces to find each letter, and splits it at a slash or three spaces to find each word. A code that matches nothing in the table is shown as a question mark, and the tool names it in a message below the result.

## Worked example

Take the code .... . .-.. .-.. --- / .-- --- .-. .-.. -.. Paste it into the box and the tool shows HELLO WORLD. The first word comes from H dot dot dot dot, E dot, L dot dash dot dot, L dot dash dot dot and O dash dash dash. The second word comes from W dot dash dash, O dash dash dash, R dot dash dot, L dot dash dot dot and D dash dot dot. The slash between the two groups tells the tool where the first word ends and the second begins.

## What the result means

The result is the plain English message hidden in the code. Each group of dots and dashes becomes one letter, and each slash becomes a space between words. If you see a question mark, that group of dots and dashes is not a real Morse letter or number, so check it against the table above and fix it. A short message like SOS uses only three letters, while a longer message needs a space between every letter and a slash between every word to read correctly.
