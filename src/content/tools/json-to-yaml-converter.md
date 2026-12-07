---
id: TLS-0198
title: JSON to YAML Converter
slug: json-to-yaml-converter
description: "Turn JSON into simple YAML you can read and edit. It converts objects, lists and plain values into clean YAML, and shows a plain error for invalid JSON."
category: web-development-tools
subcategory: ""
topics: [json, yaml, converter, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-to-yaml-converter
faq:
  - q: "What is YAML?"
    a: "YAML is a plain text way to write data with keys and values, using indent to show what sits inside what. It is easy to read, and many config files use it."
  - q: "What does simple form mean?"
    a: "The YAML here covers plain objects, lists, strings, numbers, true and false, and empty values. It does not cover every YAML feature, like anchors or tags, so very fancy YAML may need another tool."
  - q: "How are lists shown?"
    a: "Each list item starts with a dash and a space, on its own line. Items inside an object key sit two spaces in from the key."
  - q: "When are strings put in quotes?"
    a: "A string gets double quotes when it holds a colon, a hash, or other marks that would confuse a YAML reader, or when it looks like a number, true, false or null."
  - q: "What happens with invalid JSON?"
    a: "The tool shows a plain error that asks you to check for a missing comma or bracket. It never crashes and it never shows a half finished result."
---

JSON is easy for programs to read, but it is hard for people to scan when it gets long. YAML uses plain lines and indent instead of braces and quotes, so the same data is much easier to read and edit by hand. This tool turns your JSON into that simple YAML form.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0186}}

## How to use

Paste your JSON in the box. The YAML appears at once below the box. Press Try an example to see a small person example with a name, an age, a city and a list of skills. Press Copy result to copy the YAML, or Download result to save it as a text file. Press Clear to empty the box. If the JSON is not valid, the tool shows a plain error that asks you to check for a missing comma or bracket.

## The logic

The tool first parses the JSON, so a missing comma or bracket gives a plain error at once. Then it walks the value one step at a time. An object becomes one line per key, written as key and value. A nested object sits two spaces further in, and a list becomes one line per item, each starting with a dash and a space. Strings stay plain unless they hold a colon, a hash or another mark that would confuse a YAML reader, or unless they look like a number, true, false or null. In those cases the string gets double quotes. Numbers, true, false and null stay plain. The YAML output is a simple form: it covers plain objects, lists and plain values, not every YAML feature.

## Worked example

Press Try an example. The input is:

```json
{"name": "Sara", "age": 30, "city": "Lahore", "skills": ["HTML", "CSS"]}
```

The result is:

```yaml
name: Sara
age: 30
city: Lahore
skills:
  - HTML
  - CSS
```

The name, age and city each become one line, and the skills list becomes two dash lines under the skills key, two spaces in.

## What the result means

Each line in the result is one key and value, and the indent shows what sits inside what. A line with no indent is a top level key, and a line with two spaces sits inside the key above it. A dash line is one item of a list. A quoted string holds a mark or a value that needed quotes to stay safe. If you see an error instead, fix the JSON first, since the tool cannot build YAML from JSON it cannot read. The bars below the result show how many lines and keys the YAML has.
