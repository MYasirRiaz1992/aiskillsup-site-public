---
id: TLS-0201
title: XML Formatter
slug: xml-formatter
description: "Format messy XML with clean two space indent. It lines up opening and closing tags so the structure is easy to read, and flags invalid XML."
category: web-development-tools
subcategory: ""
topics: [xml, formatter, indent, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: xml-formatter
faq:
  - q: "What does formatting change?"
    a: "It changes only the white space: line breaks and indent. Tag names, attributes and text stay exactly the same, so the data does not change."
  - q: "How much indent does it use?"
    a: "Two spaces per level. A child tag sits two spaces in from its parent, and a grandchild sits four spaces in."
  - q: "What happens to a tag with only text?"
    a: "It stays on one line, like a title tag with Clean Code inside it. Only tags that hold other tags are split across lines."
  - q: "What happens with invalid XML?"
    a: "The tool shows a plain error that names the problem, like a closing tag that does not match its opening tag. It never crashes and it never shows a half formatted result."
  - q: "Does the tool send my XML anywhere?"
    a: "No. The formatting runs fully in your browser, and your XML never leaves your own computer."
---

XML that comes from an API or a file is often packed into one long line, and it is hard to read the shape of the data that way. This tool breaks the XML into clean lines with two space indent, so each level sits further in and the structure is easy to follow.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0186}}

## How to use

Paste your XML in the box. The formatted XML appears at once below the box. Press Try an example to see a small book example. Press Copy result to copy the formatted XML, or Download result to save it as a text file. Press Clear to empty the box. If the XML is not valid, the tool shows a plain error that names the problem instead of a result.

## The logic

The tool reads the XML as plain text and walks through it tag by tag, without a browser XML reader. It builds a tree of elements, so each opening tag waits for its own closing tag. Then it prints the tree one element per line, with two spaces of indent for each level of depth. A tag that holds only text stays on one line, with the text between its opening and closing tags. A tag with no children and no text becomes a self closing tag on one line. A closing tag that does not match its opening tag, a tag that is never closed, or more than one root element all give a plain error.

## Worked example

Press Try an example. The input is:

```xml
<book><title>Clean Code</title><author>Robert Martin</author><price>30</price></book>
```

The result is:

```xml
<book>
  <title>Clean Code</title>
  <author>Robert Martin</author>
  <price>30</price>
</book>
```

The book tag is the root at the left edge, and its three child tags sit two spaces in, each on its own line.

## What the result means

The indent shows the shape of the data: the further in a line sits, the deeper it is in the tree. Opening and closing tags that line up belong together, so you can spot a missing close tag by eye. Tag names, attributes and text are all unchanged, so the formatted XML holds the same data as the input, only laid out for reading. If you see an error instead, fix that one tag first, then format again. The bars below the result show how many elements the XML has and how deep the tree goes.
