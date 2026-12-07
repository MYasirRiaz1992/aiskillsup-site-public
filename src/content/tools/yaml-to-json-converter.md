---
id: TLS-0199
title: YAML to JSON Converter
slug: yaml-to-json-converter
description: Paste simple YAML with mappings and lists and turn it into clean JSON in your browser. Free, fast, and your text never leaves your device.
category: converter-tools
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: yaml-to-json-converter
faq:
  - q: "What kind of YAML can this tool convert?"
    a: "It converts simple YAML with mappings, lists and plain values such as words, numbers, true and false. It does not cover anchors, tags or multi line strings."
  - q: "How do I write a list in YAML?"
    a: "Put each item on its own line starting with a dash and a space, under a key. For example, write skills on one line, then a dash and Python on the next line, indented by two spaces."
  - q: "How do I write nested values?"
    a: "Indent the nested lines by two spaces under the key. The tool reads the indent to know which values belong together."
  - q: "What happens if my YAML has a mistake?"
    a: "The tool shows a plain message with the line number it could not read, so you can find the line and fix it."
  - q: "Does this tool send my text anywhere?"
    a: "No. The conversion runs in your browser only, and your text never leaves your device."
---

YAML is a plain text way to write settings and simple data, and JSON is the format most web tools and programs expect. This converter turns one into the other, so you can take a YAML file from a project or a guide and use it where JSON is needed. It works with simple YAML: mappings, lists and plain values, nested by indentation.

## Try next

- {{link:TLS-0100}}
- {{link:TLS-0027}}

## How to use

First, paste your YAML into the large box. Write each mapping as a key, a colon and a value, for example name followed by a colon and Ali. For a list, write the key on its own line and put each item on a new line starting with a dash and a space, indented by two spaces. For nested values, indent the lines under their key by two spaces. Then press Convert to JSON and read the JSON under the buttons. If the YAML has a mistake, the tool tells you the line number it could not read. Press Clear to start again, or Try an example to see a working sample. Copy result puts the JSON on your clipboard, and Download result saves it as a text file.

## How it works

The tool reads your text line by line and builds the matching JSON shape. A line with a key and a value becomes a JSON key and value. A key with no value and indented lines under it becomes a nested object or a list. A line starting with a dash becomes one item in a list. Plain words stay as text, whole numbers and decimals become numbers, and the words true, false and null become their JSON values. A value in square brackets, such as a comma list inside brackets, becomes a JSON array. The result is printed with two space indents so it is easy to read.

## Worked example

Take this YAML:

name: Ali
age: 20
city: Lahore
skills:
  - Python
  - Writing

Press Convert to JSON and the tool shows JSON with the same four keys. The name stays Ali, the age becomes the number 20, the city stays Lahore, and skills becomes a list with Python and Writing. The visual under the result shows 6 YAML lines and 4 JSON keys, with the text 4 keys converted.

## What the result means

The JSON holds exactly the same data as your YAML, only in a shape that programs can read. Each key in the JSON matches a key in your YAML, and each list item keeps its place in order. If a key is missing in the result, check that its line uses a colon and a space, and that nested lines are indented by two spaces. If a number shows as text in quotes, check that you did not put quotes around it in the YAML.
