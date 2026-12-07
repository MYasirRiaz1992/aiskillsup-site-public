---
id: TLS-0162
title: Tabs to Spaces Converter
slug: tabs-to-spaces-converter
description: "Turn tabs into spaces or spaces into tabs, with the tab width you pick. Paste your text, choose a width, then copy or download the result."
category: web-development-tools
subcategory: ""
topics: [tabs, spaces, text, indentation, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: tabs-to-spaces-converter
faq:
  - q: "What is a tab?"
    a: "It is one key press that moves the text forward to the next tab stop. Editors show it with a width of 2, 4 or 8 spaces, which is why the same file can look different in different editors."
  - q: "Why convert tabs to spaces?"
    a: "Spaces always look the same in every editor, so code stays lined up the same way for everyone who opens the file. Many teams ask for spaces for this reason."
  - q: "Why convert spaces to tabs?"
    a: "Tabs keep the file smaller and let each person pick their own tab width in their editor. Some teams ask for tabs for this reason."
  - q: "What tab width should I pick?"
    a: "Pick the width your team or project uses. 4 is the most common choice, 2 is common for web code, and 8 is the old default."
  - q: "Does the tool send my text anywhere?"
    a: "No. The conversion happens in your browser and your text never leaves your own device."
---

Code and text can be indented with tabs or with spaces, and the two do not mix well. A file that uses tabs can look wrong in an editor set to spaces, and a file that uses spaces can break a tool that expects tabs. This tool converts one to the other, with the tab width you pick, so your text lines up the way you want it.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0092}}

## How to use

Paste your text in the box, pick the direction (tabs to spaces, or spaces to tabs) and pick a tab width of 2, 4 or 8. The tool shows how many tabs and spaces your text has and puts the converted text in the second box as you type. Press Try an example to see a small table with tabs turned into 4 spaces. Press Copy result to copy the converted text, or Download result to save it as a text file. Press Clear to start again. The conversion happens in your browser and your text is never sent anywhere.

## The logic

To turn tabs into spaces, the tool replaces each tab with the number of spaces you picked, so a tab at width 4 becomes 4 spaces. To turn spaces into tabs, the tool looks for groups of spaces that are exactly as wide as the tab width you picked and replaces each group with one tab. The bars show how many tabs and how many spaces the text you pasted has, so you can see which one it used before the change.

## Worked example

Press Try an example. The text is a small table with tabs between the words: Name, Age, Ana, 30, Bilal, 25. With tabs to spaces and a width of 4, each tab becomes 4 spaces, so the first line becomes Name followed by 4 spaces and then Age. The counts show 3 tabs and 0 spaces before the change.

## What the result means

The counts tell you whether your text used tabs or spaces before the change. The converted text is the same text with the other kind of indent, so it lines up the same way in editors that expect that kind. If you picked spaces to tabs and some spaces are left, those spaces were in groups smaller than the tab width, so they could not form a full tab.
