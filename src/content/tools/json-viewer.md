---
id: TLS-0190
title: JSON Viewer
slug: json-viewer
description: "Paste JSON and see it formatted as a collapsible tree with colour coded values, plus counts of keys, values and nesting depth, all in your browser."
category: web-development-tools
subcategory: ""
topics: [json, viewer, formatter, developer, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-viewer
faq:
  - q: "What does the JSON Viewer do?"
    a: "It takes JSON text you paste in and shows it as a neat tree you can open and close, with keys in bold and values in colour, so a long block of JSON is easy to read."
  - q: "What happens if my JSON is not valid?"
    a: "The tool shows a plain message that the JSON is not valid and asks you to check for a missing comma, quote or bracket. It does not crash and it does not show a broken result."
  - q: "What do the bars under the result show?"
    a: "They show three counts: how many keys the JSON has, how many values it has, and how deep it is nested. A deeper structure has a longer depth bar."
  - q: "What is nesting depth?"
    a: "Depth is how many levels deep the structure goes. A flat object has depth 1. An object with an object inside it has depth 2, and so on."
  - q: "Does my JSON leave my browser?"
    a: "No. Everything runs in your browser. Nothing is sent to a server and nothing is saved."
---

Raw JSON is hard to read when it is all on one line. This tool formats it into a tree you can open and close, with keys in bold and values in colour, and it counts the keys, values and nesting depth for you.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0012}}

## How to use

Paste your JSON into the box. The tree appears at once, with each object and list shown as a part you can open or close. Press Try an example to see a sample with a name, an age, a list of skills and an address. Press Copy result to copy the formatted JSON, or Download result to save it as a text file. Press Clear to empty the box. If the JSON is not valid, the tool shows a plain message that tells you to check for a missing comma, quote or bracket.

## The logic

The tool reads the text with the built in JSON parser. If the text is not valid JSON, it stops and shows a plain error. If it is valid, it walks the whole structure and counts three things: every key in every object, every plain value such as a word, a number or a true or false, and the deepest level of nesting. A plain value has depth 0, and each object or list around it adds 1. The tree is built with open and close parts, so you can hide the parts you do not need right now.

## Worked example

Press Try an example. The sample is:

```json
{
  "name": "Aisha",
  "age": 25,
  "skills": ["html", "css"],
  "address": {
    "city": "Lahore",
    "zip": "54000"
  }
}
```

The tree shows the name, age, skills list and address, and the address opens to show the city and zip. The counts are 6 keys, 6 values and a depth of 2, because the address object sits one level inside the main object.

## What the result means

The tree is the same data, only laid out so you can read it. The key count tells you how many named fields the JSON has in total. The value count tells you how many plain values sit at the ends of those fields. The depth tells you how nested the data is, which helps when you pass it to code or turn it into a table. If the counts look wrong, check that you pasted the whole JSON and that no part was cut off.
