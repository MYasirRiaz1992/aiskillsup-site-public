---
id: TLS-0011
title: Readability Score Checker
slug: readability-score-checker
description: "Check how easy your text is to read with the Flesch Reading Ease score and grade level, plus a plain English label for the result."
category: text-and-writing-utilities
subcategory: ""
topics: [writing, readability, reading, text, grade]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: readability-score-checker
faq:
  - q: "What is the Flesch Reading Ease score?"
    a: "It is a number from 0 to 100 that shows how easy a text is to read. A high score means easy reading, and a low score means hard reading. A score of 60 to 70 is standard plain English."
  - q: "What is the Flesch-Kincaid Grade Level?"
    a: "It is the school grade a reader needs to understand the text. A grade level of 8 means a reader in the 8th school grade can read it with ease."
  - q: "How are syllables counted?"
    a: "The tool counts groups of vowels in each word, takes one away for a silent e at the end, and gives every word at least one syllable. This is an estimate, not a perfect count, because English spelling is not always regular."
  - q: "What score should I aim for?"
    a: "For most readers, aim for a Reading Ease score of 60 or above and a grade level of 8 or below. That means short sentences and common words."
  - q: "Does the tool save or send my text?"
    a: "No. The scores are worked out in your browser only, and your text never leaves your device."
---

Hard text puts readers off. Long sentences and long words make a page feel heavy, and many readers simply leave. This tool checks how easy your text is to read with two well known scores, the Flesch Reading Ease and the Flesch-Kincaid Grade Level, and it explains the result in plain English, so you can fix hard text before you publish it.

## Try next

- {{link:TLS-1113}}
- {{link:TLS-0001}}

## How to use

Click in the text box and type, or paste text you already have. The scores update with every keystroke, so there is no button to press. Words, sentences and syllables appear first, then the Flesch Reading Ease score, the Flesch-Kincaid Grade Level and a plain English label such as Very easy or Standard. A bar shows where your score sits on the scale from 0 to 100. Press Clear text to empty the box and start again. Press Copy result to copy a short line with both scores, which you can paste into your notes. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

Both scores use the average words per sentence and the average syllables per word. Long sentences and long words push the scores toward hard reading. The formulas are:

Flesch Reading Ease = 206.835 - 1.015 x words per sentence - 84.6 x syllables per word

Flesch-Kincaid Grade Level = 0.39 x words per sentence + 11.8 x syllables per word - 15.59

Syllables are counted by a simple rule. The tool counts groups of vowels in each word, takes one away for a silent e at the end of a word, and gives every word at least one syllable. This is an estimate, not a perfect count, because English spelling is not always regular. The plain English label follows the score: 90 to 100 is Very easy, 80 to 90 is Easy, 70 to 80 is Fairly easy, 60 to 70 is Standard, 50 to 60 is Fairly difficult, 30 to 50 is Difficult, and 0 to 30 is Very hard.

## Worked example

Take the sentence, The quick brown fox jumps over the lazy dog. It has 9 words, 1 sentence and 11 syllables. Words per sentence is 9 divided by 1, which is 9. Syllables per word is 11 divided by 9, which is 1.22. Flesch Reading Ease is 206.835 minus 1.015 times 9 minus 84.6 times 1.22, which is 94.3. Flesch-Kincaid Grade Level is 0.39 times 9 plus 11.8 times 1.22 minus 15.59, which is 2.3. The label is Very easy, because 94.3 sits in the 90 to 100 band. Paste the sentence into the tool and check that you see the same numbers.

## What the result means

A high Reading Ease score means most readers can follow your text with ease, while a low score means only skilled readers will manage it. If your score is below 60, shorten your sentences and swap long words for short ones, then check again. The grade level tells you the school grade a reader needs, so a grade of 8 or below suits a general audience, while a grade above 12 suits experts only. Use the two scores together: aim for a score of 60 or above and a grade of 8 or below for pages meant for everyone.
