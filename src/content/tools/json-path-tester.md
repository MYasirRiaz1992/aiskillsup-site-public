---
id: TLS-0192
title: JSON Path Tester
slug: json-path-tester
description: "Test a simple JSONPath expression against your JSON and see the matching value at once, with plain messages when the path or the JSON is wrong."
category: web-development-tools
subcategory: ""
topics: [json, jsonpath, query, developer, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-path-tester
faq:
  - q: "What is a JSONPath expression?"
    a: "It is a short path that points at one value inside JSON, like $.user.name. The dollar sign means the root of the JSON, and each dot moves one level deeper."
  - q: "Which paths does this tool support?"
    a: "It supports a simple subset only: $.key for a field, $.key.sub for a nested field, $.key[0] for an item in a list, and $.key[*] for every item in a list. It does not support the full JSONPath language."
  - q: "What does $.key[*] give back?"
    a: "It gives back a list of every item in that list. For example, $.tags[*] on a list of two tags gives back both tags as one list."
  - q: "What happens if the path does not match anything?"
    a: "The tool shows a plain message that says the key does not exist, the index is out of range, or the value is not a list. It does not crash and it does not show a blank result."
  - q: "What happens if my JSON is not valid?"
    a: "The tool shows a plain message that the JSON is not valid and asks you to check for a missing comma, quote or bracket."
---

JSONPath is a way to point at one value inside a JSON document without writing code. This tool supports a simple subset of it, so you can test a path and see the matching value right away.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0186}}

## How to use

Paste your JSON into the first box and type a path into the second box, such as $.user.name. The matching value appears at once. Press Try an example to see a sample with a user, a name and a list of tags. Press Copy result to copy the matching value, or Download result to save it as a text file. Press Clear to empty both boxes. Press Enter while the path box is active to run the path again.

## The logic

The tool supports a simple subset only, not the full JSONPath language. A path must start with a dollar sign for the root. After that, each step is one of four forms: a dot followed by a key name, like .user, a dot followed by a nested key, like .user.name, a bracket with a number, like [1] for the second item in a list, or a bracket with a star, like [*] for every item in a list. The tool walks the steps one by one. If a key is missing, an index is out of range, or a star is used on something that is not a list, it stops with a plain message that says what went wrong.

## Worked example

Press Try an example. The sample JSON is:

```json
{
  "user": {
    "name": "Aisha",
    "tags": ["html", "css"]
  }
}
```

The sample path is $.user.tags[1]. The tool moves from the root into user, then into tags, then takes item 1 of the list, which is the second item. The result is:

```json
"css"
```

If you change the path to $.user.tags[*], the result is the whole list, ["html", "css"]. If you use $.user.name, the result is "Aisha".

## What the result means

The result is the exact value the path points at, shown as JSON. A word in quotes is a text value, a bare number is a number, and brackets mean a list. The bars show how many matches the path found, how many steps the path has, and how long the result is in characters. If you get a plain message instead of a value, read it and fix the path or the JSON, one step at a time, starting from the root.
