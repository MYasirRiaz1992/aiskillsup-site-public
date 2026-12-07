---
id: TLS-0026
title: Find and Replace Text
slug: find-and-replace-text
description: "Find a word or phrase in your text and replace every match with new text, with a case sensitive option, free in your browser."
category: text-and-writing-utilities
subcategory: ""
topics: [text, find, replace, editing, writing]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: find-and-replace-text
faq:
  - q: "What happens if I leave the find box empty?"
    a: "The tool shows a plain message asking you to type the word or phrase to find first. It does not change your text."
  - q: "What does case sensitive mean?"
    a: "With case sensitive turned on, Cat and cat are treated as different words, so only the exact match is replaced. With it off, both are replaced."
  - q: "Can I delete a word instead of replacing it?"
    a: "Yes. Leave the replace box empty and every match of the word is removed from the text."
  - q: "How do I know how many replacements were made?"
    a: "The tool shows a count under the result, such as 2 replacements made, so you can check that every match was changed."
  - q: "Does the tool save or send my text?"
    a: "No. The changes are worked out in your browser only, and your text never leaves your device."
---

A name can change, a product can be renamed, or the same spelling mistake can appear ten times in a long document. Fixing each one by hand is slow and easy to miss, so this tool finds every match of a word or phrase and replaces them all at once, then tells you how many it changed.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0001}}

## How to use

Click in the first text box and type, or paste the text you want to change. Type the word or phrase to find in the Find box, and type the new word or phrase in the Replace box. Tick Case sensitive only if you want exact matches, so Cat and cat are treated as different words. Press Find and replace and the changed text appears in the box below, with a count of how many replacements were made. Press Copy result to copy it, or Download result to save it as a text file. Press Clear to empty everything and start again. Pressing Enter in the Find or Replace box runs the tool, and pressing Escape clears it.

## The logic

The tool scans your text from start to finish and looks for the exact word or phrase you typed. With case sensitive off, it treats upper case and lower case letters as the same, so Cat, CAT and cat all match. With case sensitive on, only the exact match counts. Every match is swapped for the replacement text, and the tool counts each swap as it goes. If the find box is empty, the tool shows a plain message and changes nothing, because there is nothing to look for.

## Worked example

Take the sentence, The cat sat on the cat mat. Find cat and replace it with dog. Press Find and replace and the result is, The dog sat on the dog mat, with a count of 2 replacements made. Both copies of cat changed, and the rest of the sentence stayed the same. Turn case sensitive on and try it with Cat, and you will see 0 replacements, because the sentence has no capital C in cat.

## What the result means

The result is your text with every match swapped for the replacement you typed. The count tells you how many swaps were made, so you can check the change reached every place you expected. If the count is 0, the word was not found, so check the spelling and whether case sensitive is on. If the count is higher than you expected, a shorter word may sit inside longer words, so try a longer phrase to match.
