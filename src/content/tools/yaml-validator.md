---
id: TLS-0200
title: YAML Validator
slug: yaml-validator
description: "Check YAML syntax for a simple subset. It checks spaces for indent, key and value pairs and list items, and points to the first bad line."
category: web-development-tools
subcategory: ""
topics: [yaml, validator, syntax, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: yaml-validator
faq:
  - q: "What does the tool check?"
    a: "It checks a simple subset of YAML only: spaces for indent, key and value pairs, list items, and quotes that open and close. It does not check full YAML, so a pass here does not prove every YAML reader will accept the file."
  - q: "What does indent by 2 mean?"
    a: "Each level sits two spaces further in than its parent. A key at the top starts at the left edge, its children start two spaces in, and their children start four spaces in."
  - q: "Why are tabs not allowed?"
    a: "Tabs can look like different widths in different editors, so the same file can mean different things. Spaces always mean the same width, so this simple check asks for spaces only."
  - q: "What counts as a list item?"
    a: "A line that starts with a dash and a space, like - HTML. The dash must sit at the right indent for the list it belongs to."
  - q: "What happens with empty input?"
    a: "The tool shows a plain error that asks you to enter some YAML to check. It never crashes and it never pretends empty text is valid."
---

YAML is a plain text way to write config files and data, but one small mistake can break the whole file: a tab where a space should be, a line indented too far, or a quote that never closes. This tool checks your YAML against a simple subset of the rules and points to the first line that breaks them, so you can fix it fast.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Paste your YAML in the box. The result appears at once below the box. Press Try an example to see a small valid sample with a name, an age and a list of skills. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to empty the box. If the YAML breaks a rule, the tool shows a plain error with the line number and the problem.

## The logic

The tool reads the text one line at a time and checks a simple subset of YAML, not full YAML. Blank lines and lines that start with a hash are skipped, since they are comments or empty space. Every other line must use spaces for indent, never tabs. The indent must be a multiple of 2, and it may grow by at most 2 spaces from the line above it. Each line must be either a key and value pair, written as key and value with a colon, or a list item, written as a dash and a space and then the item. Keys may hold letters, numbers, underscore, dash and dot only. Double quotes and single quotes on a line must open and close in pairs. The tool stops at the first line that breaks a rule and reports that line in plain words.

## Worked example

Press Try an example. The input is:

```yaml
name: Sara
age: 30
skills:
  - HTML
  - CSS
```

The result is: The YAML looks valid for this simple subset.

The tool checked 5 lines and found 3 keys. The skills key sits at the top level, and its two list items sit two spaces in, which is the right indent for one level down.

## What the result means

A valid message means your YAML follows the simple rules this tool checks, but it is not proof that every YAML reader will accept the file, since full YAML has more rules than this simple subset. An error names the line number and the problem, so fix that line first and check again, since one early error can hide later ones. The bars below the result show how many lines were checked and how many keys were found.
