---
id: TLS-0202
title: XML Validator
slug: xml-validator
description: "Check XML is well formed in seconds. It checks matching tags, one root element and quoted attribute values, and reports the first error."
category: web-development-tools
subcategory: ""
topics: [xml, validator, well-formed, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: xml-validator
faq:
  - q: "What does well formed mean?"
    a: "It means the tags follow the basic XML rules: every opening tag has a matching closing tag, tags close in the right order, there is one root element, and attribute values sit in quotes."
  - q: "What is a root element?"
    a: "The one outer tag that holds all the other tags. A file with two outer tags has no single root, so it is not well formed."
  - q: "Why must attribute values use quotes?"
    a: "XML rules say every attribute value must sit in single or double quotes. A value without quotes, like id=1, breaks the rule and the tool reports it."
  - q: "What does the tool report first?"
    a: "It reports the first error it meets, in plain words, with the tag name. Fix that error first, then check again, since one early error can hide later ones."
  - q: "What happens with empty input?"
    a: "The tool shows a plain error that asks you to enter some XML to check. It never crashes and it never pretends empty text is valid."
---

XML looks simple, but one small slip breaks it: a closing tag with the wrong name, a tag that never closes, or two root tags instead of one. This tool checks your XML against the basic well formed rules and reports the first error in plain words, so you know exactly what to fix.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0186}}

## How to use

Paste your XML in the box. The result appears at once below the box. Press Try an example to see a small valid note with a to, a from and a body. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to empty the box. If the XML breaks a rule, the tool shows a plain error that names the problem instead of a pass message.

## The logic

The tool reads the XML one tag at a time and checks it with a stack, which is a list that works last in, first out. An opening tag goes on top of the stack. A closing tag must match the tag on top of the stack, and then that tag comes off the stack. A self closing tag never goes on the stack. At the end, the stack must be empty, or a tag is left unclosed. The tool also counts root elements and allows only one, and it checks that every attribute value sits in single or double quotes. The first error it meets is the one it reports, in plain words with the tag name.

## Worked example

Press Try an example. The input is:

```xml
<note><to>Ali</to><from>Sara</from><body>Hello</body></note>
```

The result is: The XML is well formed.

The note tag is the one root element, and the to, from and body tags each open and close in the right order. Now try a broken case: paste `<note><to>Ali</note>` and the tool reports: Closing tag `</note>` does not match opening tag `<to>`.

## What the result means

A well formed message means the tags follow the basic rules: matching pairs, right order, one root, quoted values. It does not mean the data is right for your app, only that the XML shape is sound. An error names the first problem, so fix that tag first and check again. The bars below the result show how many elements the XML has and how deep the tags nest.
