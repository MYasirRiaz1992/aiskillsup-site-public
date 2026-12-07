---
id: TLS-0046
title: Anagram Checker
slug: anagram-checker
description: Check if two words use the same letters, free in your browser. Case, spaces and punctuation are ignored, so listen and silent count as anagrams.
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
toolFolder: anagram-checker
faq:
  - q: "What counts as an anagram?"
    a: "Two texts that use the same letters. Case, spaces and punctuation are ignored, so listen and silent are anagrams."
  - q: "Do the words need the same length?"
    a: "Yes, in letters. If one text has an extra letter, the sorted letters cannot match, so the answer is no."
  - q: "What happens if I leave a box empty?"
    a: "The tool shows a plain message that asks you to type two texts. It does not crash and it does not give a yes or no answer."
  - q: "What are the sorted letters?"
    a: "The letters of each text, put in order from a to z. If both lists match exactly, the two texts are anagrams."
  - q: "Does the tool save or send my text?"
    a: "No. The check is worked out in your browser only, and your text never leaves your device."
---

An anagram is a word or phrase made by moving the letters of another word or phrase around, like listen and silent, or the eyes and they see. Anagrams turn up in word games, puzzles and classroom lessons, and they are fun to hunt for because the answer hides in plain sight. Checking a pair by hand means counting every letter twice, so this tool sorts the letters of both texts and gives you a clear yes or no answer at once.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0001}}

## How to use

Click in the first box and type the first word or phrase, then click in the second box and type the second one. The result appears below the boxes with every keystroke, so there is no button to press. The tool shows the sorted letters of each text and a clear yes or no answer. Press Clear text to empty both boxes and start again. Press Copy result to copy a short line with the sorted letters and the answer, which you can paste into a form or a message. Press Download result to save the result as a plain text file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The rule is stated plainly: two texts are anagrams when they use the same letters, ignoring case, spaces and punctuation. The tool makes all letters small, takes out every space and punctuation mark, and keeps only letters and numbers. The letters that are left are then put in order from a to z, and the two sorted lists are compared. If both lists match and neither text is empty, the answer is yes. If they do not match, the answer is no. If either text is empty after cleaning, the tool shows a plain message that asks you to type two texts.

## Worked example

Take the words listen and silent and paste one into each box. The tool cleans them and sorts the letters, and both lists come out as eilnst. The lists match, so the answer is yes, they are anagrams. Try hello and world next: the sorted letters are ehllo and dlorw, the lists do not match, so the answer is no.

## What the result means

A yes answer means both texts use exactly the same letters, with the same count for each letter. A no answer means at least one letter is different or appears a different number of times. If you expected a yes and got a no, look at the sorted letters the tool shows, because the letter that breaks the match is easy to spot when the lists sit side by side.
