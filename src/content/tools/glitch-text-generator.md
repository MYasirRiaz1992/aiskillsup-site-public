---
id: TLS-1439
title: Glitch Text Generator
slug: glitch-text-generator
description: "Add glitchy combining marks above and below your text, free in your browser. Use a fixed seed for the same result every time."
category: text-and-writing-utilities
topics: [glitch text, zalgo, unicode, text style, social media]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: glitch-text-generator
faq:
  - q: "What is glitch text?"
    a: "Glitch text is plain text with extra combining marks added above, below and through the letters, so the text looks broken and glitchy while the letters stay the same."
  - q: "What does the seed do?"
    a: "The seed is a number that picks which marks are added. The same text and the same seed always give the same result, so you can repeat it or share it."
  - q: "Will glitch text work everywhere I paste it?"
    a: "It works in most modern apps, browsers and phones. A few apps may show the marks in a plain way, or may cut very long glitch text."
  - q: "Can I get a different glitch from the same text?"
    a: "Yes. Change the seed number and press Make glitch text again. Each seed gives a different set of marks for the same text."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the change runs in your browser only."
---

Glitch text adds small combining marks above, below and through your letters, so plain text looks broken and glitchy. It is a fun style for posts, names and short messages. The letters stay the same under the marks, so the words can still be read.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Type or paste your text in the box. Keep the seed at 42, or type a different seed number. Press Make glitch text and read the answer under the buttons. Press Try an example to change the word Hi with seed 42, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool works letter by letter. For each letter it adds one combining mark above the letter and one combining mark below it, picked from a fixed list of marks. Then, about half the time, it adds one more mark through the letter. Which marks are picked comes from a simple number generator that starts from the seed, so the same text and the same seed always pick the same marks. The marks are Unicode combining diacritics, not a font, so the result is plain text you can copy and paste.

## Worked example

Type Hi, keep the seed at 42, and press Make glitch text. The tool shows H̗̃ĩ̶̝. You can check the answer: H keeps its letter and gains a tilde mark above and a mark below, and i gains a tilde mark above, a mark below and a line through it. Run the same text with the same seed again and you get the same result. Change the seed to 7 and the marks change, while the letters H and i stay the same.

## What the result means

The result is your text with glitch marks added. It reads the same as the text you typed, only the look has changed. Use it for short posts, names and fun messages. For long text the marks can make reading hard, so keep glitch text short, and use a fixed seed when you want the same result every time.
