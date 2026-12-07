---
id: TLS-0197
title: XML to JSON Converter
slug: xml-to-json-converter
description: "Paste XML and get clean JSON in seconds. This tool turns tags, attributes and text into a JSON object, and shows a plain error when the XML is not valid."
category: web-development-tools
subcategory: ""
topics: [xml, json, converter, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: xml-to-json-converter
faq:
  - q: "What does the tool do with XML attributes?"
    a: "Each attribute becomes a key in the JSON object with an @ sign in front of it, so id becomes @id. The text inside the tag goes under the key #text when the tag also has attributes."
  - q: "What happens when a tag repeats?"
    a: "Repeated tags with the same name become a list in the JSON. Two item tags become one item key that holds a list with two values, in the same order as the XML."
  - q: "Are numbers kept as numbers?"
    a: "No. All text from the XML stays as a string in the JSON, so the number 30 stays as text. This keeps the change simple and safe, and you can turn strings into numbers in your own code."
  - q: "What happens with invalid XML?"
    a: "The tool shows a plain error that names the problem, like a closing tag that does not match its opening tag. It never crashes and it never shows a half finished result."
  - q: "Does the tool send my XML anywhere?"
    a: "No. The change runs fully in your browser, and your XML never leaves your own computer."
---

When you work with data that comes as XML, you often need the same data as JSON so you can use it in a web page or an app. This tool reads your XML and turns it into a JSON object with the same tags, attributes and text, so you can copy the result and use it at once.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Paste your XML in the box. The JSON appears at once below the box. Press Try an example to see a small book example. Press Copy result to copy the JSON, or Download result to save it as a text file. Press Clear to empty the box. If the XML is not valid, the tool shows a plain error that names the problem instead of a result.

## The logic

The tool reads the XML as plain text and walks through it tag by tag, without a browser XML reader. It keeps a tree of elements, so each opening tag waits for its own closing tag. An attribute becomes a key with an @ sign in front of it, and the text of a tag becomes its value. When a tag has both attributes and text, the text goes under the key #text. When the same tag name repeats under one parent, the values form a list. All values stay as text strings, even when they look like numbers. A closing tag that does not match its opening tag, a tag that is never closed, or more than one root element all give a plain error.

## Worked example

Press Try an example. The input is:

```xml
<book><title>Clean Code</title><author>Robert Martin</author><price>30</price></book>
```

The result is:

```json
{
  "book": {
    "title": "Clean Code",
    "author": "Robert Martin",
    "price": "30"
  }
}
```

The book tag becomes the top key, and each child tag becomes a key inside it. The price stays as the text 30, not as a number.

## What the result means

The JSON mirrors the XML one level at a time, so you can read the shape of your data at a glance. Keys with an @ sign came from attributes, and a #text key holds text that sat next to attributes. A list means the tag repeated in the XML. If you see an error instead, read it and fix that one tag first, then convert again. The bars below the result show how many elements and attributes the tool found.
