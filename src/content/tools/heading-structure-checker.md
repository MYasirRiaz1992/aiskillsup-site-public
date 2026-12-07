---
id: TLS-0058
title: Heading Structure Checker
slug: heading-structure-checker
description: Check the heading structure of pasted HTML in your browser, free and instant. Find out if you have one H1, skipped levels or empty headings.
category: seo-and-content-tools
subcategory: ""
topics: [seo, headings, html, structure, accessibility]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: heading-structure-checker
faq:
  - q: "What does this tool check?"
    a: "It checks three things in the headings you paste: that there is exactly one H1, that no heading level is skipped, and that no heading is empty."
  - q: "What can I paste into the tool?"
    a: "You can paste HTML with h1 to h6 tags, or a plain list of headings written as lines like H2: My heading. The tool reads the text you paste only."
  - q: "Why should a page have only one H1?"
    a: "The H1 is the main title of the page. One H1 tells readers and search engines what the page is about. More than one H1 makes the main topic unclear."
  - q: "What is a skipped heading level?"
    a: "A skipped level is a jump of more than one step, such as an H1 followed straight by an H3. The levels should go in order, so an H3 should sit under an H2."
  - q: "Does the tool save or send my HTML?"
    a: "No. The checks are worked out in your browser only, and your text never leaves your device."
---

Headings give a page its shape. The H1 is the main title, and the H2 and H3 headings break the page into sections that readers can scan. When the headings are in good order, readers can follow the page easily, screen readers can read it in a sensible order, and search engines can see what each part is about. This tool checks the headings you paste and tells you if the structure is sound. It checks the pasted text only, not a live page.

## Try next

- {{link:TLS-0003}}
- {{link:TLS-0004}}

## How to use

Click in the text box and paste HTML with h1 to h6 tags, or paste a plain list of headings written as lines like H2: My heading. The checks update with every keystroke, so there is no button to press. The tool lists each heading it finds with its level, and shows a pass or fail line for each of the three checks. Press Clear headings to empty the box and start again. Press Copy result to copy a short line with the checks, which you can paste into a form or a message. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool reads the pasted text and pulls out every heading. From HTML it takes the text inside each h1 to h6 tag. From a plain list it takes lines that start with a level such as H2 followed by a colon and the heading text. Then it runs three checks. First, it counts the H1 headings and passes only when there is exactly one. Second, it walks through the headings in order and fails if any heading jumps more than one level above the one before it, for example H1 then H3. Third, it fails if any heading has no text at all. The bar chart shows how many headings there are at each level from H1 to H6.

## Worked example

Take a list of four headings: H1 How to Bake Bread, H2 What You Need, H3 Flour and Water, H2 Steps to Follow. Paste it into the box and the tool finds 4 headings and passes all three checks. There is exactly one H1, no level is skipped, because the H3 sits under an H2, and no heading is empty. Now change the list so it has two H1 headings, and the first check fails. Change it so an H1 is followed straight by an H3, and the second check fails. Change one heading so it has no text after the colon, and the third check fails.

## What the result means

Passing all three checks means the page has a clear shape: one main title, sections in order, and no blank headings. A fail on the H1 check means you should keep one H1 as the main title and turn any extra H1 headings into H2 headings. A fail on the skipped level check means you should add the missing level in between, or change the heading to the level that fits. A fail on the empty heading check means you should add text to the blank heading or remove it.
