---
id: TLS-0102
title: HTML to Markdown Converter
slug: html-to-markdown-converter
description: Paste HTML and get Markdown back in seconds. Headings, bold text, links and lists convert in your browser only, and nothing you paste is sent anywhere.
category: web-development-tools
subcategory: ""
topics: [html, markdown, converter, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: html-to-markdown-converter
faq:
  - q: "What does the HTML to Markdown converter do?"
    a: "It turns HTML into Markdown, so headings, bold and italic text, links, lists, code and paragraphs keep their shape in plain text form. You can paste the result into a notes app, a docs site or a readme file."
  - q: "Which HTML tags does it change?"
    a: "It changes h1, h2 and h3 headings, strong and b for bold, em and i for italic, code, links, bulleted and numbered lists, paragraphs, line breaks and horizontal rules. Any other tag is dropped and its text is kept."
  - q: "How do links come out?"
    a: "A link keeps its text and its address, written as the text in square brackets followed by the address in round brackets. That is the normal Markdown way to write a link."
  - q: "What happens to numbered lists?"
    a: "Each item in a numbered list gets its number at the start of the line, counting from 1, so the order stays clear in the Markdown."
  - q: "Does the tool save or send my HTML?"
    a: "No. The change happens in your browser only. Nothing you paste is sent anywhere or saved to a server."
---

Some pages are written in HTML, and some notes apps and docs sites use Markdown instead. Moving text between the two by hand is slow, and it is easy to lose a heading or a link on the way. This tool takes the HTML you paste and turns it into plain Markdown, so you can paste the result into a notes app, a docs site or a readme file.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0012}}

## How to use

Paste your HTML into the top box. The Markdown appears in the box below at once, with no button to press. The line counts show how many lines the text had before and after the change. Press Copy result to copy the Markdown, which you can paste where you need it. Press Download result to save it as a Markdown file. If the box is empty, the tool shows a plain message that asks you to paste some HTML, instead of failing. Your text stays on your own device the whole time, because the tool runs in your browser only and nothing is sent anywhere.

## The logic

The tool works through the HTML in a set order. First it turns each link into a Markdown link, with the link text in square brackets and the address in round brackets. Then it turns h1, h2 and h3 tags into Markdown headings with one, two or three hash signs. Bold text gets two stars on each side, and italic text gets one star on each side. Code gets one backtick on each side. Each item in a bulleted list gets a dash and a space at the start of the line, and each item in a numbered list gets its number and a full stop. Each paragraph ends with a blank line. Line breaks become new lines, and a horizontal rule becomes three dashes. Any tag that is left is dropped, and blank lines are tidied so no more than one blank line sits between blocks.

## Worked example

Paste this HTML into the box:

```
<h1>Guide</h1><p>This is <strong>bold</strong> text.</p><ul><li>First point</li><li>Second point</li></ul>
```

The tool gives back exactly this:

```
# Guide

This is **bold** text.

- First point
- Second point
```

The h1 tag becomes a top level heading with one hash sign. The paragraph keeps its words, and the bold word keeps two stars on each side. Each list item starts with a dash. The line count goes from 1 line before to 6 lines after, and the bars show that change.

## What the result means

Clean Markdown with headings, bold text and lists means the text is ready to paste into a notes app or a docs page. If a heading shows as plain text, check that it used h1, h2 or h3 in the HTML, since deeper headings are not changed by this tool. If a link lost its address, check that the address sat inside the opening link tag. If the tool shows the message asking you to paste some HTML, the box is empty, so paste your code and try again.
