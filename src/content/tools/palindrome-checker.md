---
id: TLS-0045
title: Palindrome Checker
slug: palindrome-checker
description: Check if a word or sentence reads the same backwards, free in your browser. Case, spaces and punctuation are ignored, so long phrases work too.
category: text-and-writing-utilities
subcategory: ""
topics: [text, words, checker, writing, puzzles]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: palindrome-checker
faq:
  - q: "What counts as a palindrome?"
    a: "A word or sentence that reads the same forwards and backwards. Case, spaces and punctuation are ignored, so A man, a plan, a canal: Panama counts."
  - q: "Do numbers count?"
    a: "Yes. Numbers are kept when the text is cleaned, so 121 and 12321 are palindromes."
  - q: "What happens if I type nothing?"
    a: "The tool shows a plain message that asks you to type some text. It does not crash and it does not give a yes or no answer."
  - q: "What is the cleaned text?"
    a: "The cleaned text is your text with only letters and numbers left, all in small letters. The tool shows it so you can see exactly what was checked."
  - q: "Does the tool save or send my text?"
    a: "No. The check is worked out in your browser only, and your text never leaves your device."
---

A palindrome is a word or sentence that reads the same forwards and backwards, like level, madam or racecar. Palindromes turn up in word games, puzzles and classroom lessons, and long ones like A man, a plan, a canal: Panama are famous because the spaces and commas hide the pattern. Checking one by hand means writing it out backwards, so this tool cleans your text and gives you a clear yes or no answer at once.

## Try next

- {{link:TLS-0003}}
- {{link:TLS-0012}}

## How to use

Click in the text box and type, or paste a word or a sentence you already have. The result appears below the box with every keystroke, so there is no button to press. The tool shows the cleaned text and a clear yes or no answer. Press Clear text to empty the box and start again. Press Copy result to copy a short line with the cleaned text and the answer, which you can paste into a form or a message. Press Download result to save the result as a plain text file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The rule is stated plainly: case, spaces and punctuation are ignored. The tool makes all letters small, takes out every space and punctuation mark, and keeps only letters and numbers. That cleaned text is then read backwards and compared with the cleaned text itself. If the two match and the cleaned text is not empty, the answer is yes. If they do not match, the answer is no. If the cleaned text is empty, the tool shows a plain message that asks you to type some text.

## Worked example

Take the sentence A man, a plan, a canal: Panama and paste it into the box. The tool cleans it to amanaplanacanalpanama, which has 21 letters. Read backwards, it is still amanaplanacanalpanama, so the answer is yes, it is a palindrome. Try the word hello next: the cleaned text is hello, read backwards it is olleh, and the two do not match, so the answer is no.

## What the result means

A yes answer means your text reads the same in both directions once case, spaces and punctuation are taken out. A no answer means at least one letter is in a different place when the text is read backwards. If you expected a yes and got a no, look at the cleaned text the tool shows, because a single extra letter or a letter in the wrong place is often easy to spot there.
