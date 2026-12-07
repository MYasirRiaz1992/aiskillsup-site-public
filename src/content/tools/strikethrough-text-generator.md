---
id: TLS-0044
title: Strikethrough Text Generator
slug: strikethrough-text-generator
description: Add a line through your text with Unicode, free in your browser. Type a word and see it struck through, then copy it to paste anywhere you like.
category: text-and-writing-utilities
subcategory: ""
topics: [text, unicode, strikethrough, generator, writing]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: strikethrough-text-generator
faq:
  - q: "Why does the line look different in some apps?"
    a: "The line is a Unicode combining mark, and each app uses its own font to draw it. Some fonts draw a neat line through every letter, while others draw it higher, lower or not at all. The text is still the same, only the way it looks changes."
  - q: "How does the line appear?"
    a: "The tool adds the combining long stroke overlay after every letter, so the app draws a line through each one. The letters stay the same underneath the line."
  - q: "Can I take the line off again?"
    a: "The line is part of the copied text, so to take it off, type the plain text again. There is no button that undoes it."
  - q: "Can I use the result on social media?"
    a: "Yes. The result is plain text, so you can paste it into a post, a bio, a chat or a comment. How it looks depends on the font used by that app."
  - q: "Does the tool save or send my text?"
    a: "No. The line is added in your browser only, and your text never leaves your device."
---

A line through a word shows that it was changed, crossed out or said as a joke. Writers use it for price cuts, funny corrections and playful edits in posts and chats, where normal formatting is not available. Adding the line by hand means editing every letter one by one, so this tool adds it to your whole text as you type and shows the result at once.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0010}}

## How to use

Click in the text box and type, or paste text you already have. The struck through version appears below the box with every keystroke, so there is no button to press. The counts below it tell you how many characters you typed and how many marks were added. Press Clear text to empty the box and start again. Press Copy result to copy the struck through text, which you can paste into a post, a bio or a message. Press Download result to save the struck through text as a plain text file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool adds the combining long stroke overlay, Unicode U+0336, after every character, so a line is drawn through each letter, number and space. Line breaks are left alone, so the text keeps its shape. The letters themselves do not change, only the mark after each one tells the app to draw a line through it. The result is plain Unicode text, so no special font is needed, but the result may look different in some apps, because each app draws the combining mark with its own font.

## Worked example

Take the word done and paste it into the box. The tool changes it to d̶o̶n̶e̶. Each of the four letters gets one stroke mark after it, so the character count shows 4 and the marks added count shows 4. The output text is longer than the input, because every letter now carries an extra mark with it.

## What the result means

The struck through text is ready to copy and paste anywhere that takes plain text. If the line looks faint, high or missing in the app where you paste it, that app uses a font that draws the combining mark in its own way, and the text is still correct. The marks added count always matches the character count, because every character except a line break gets one mark.
