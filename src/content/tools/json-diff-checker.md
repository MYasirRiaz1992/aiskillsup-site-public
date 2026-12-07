---
id: TLS-0191
title: JSON Diff Checker
slug: json-diff-checker
description: "Compare two JSON values and see every added, removed and changed value marked line by line, with a plain message when either side is not valid JSON."
category: web-development-tools
subcategory: ""
topics: [json, diff, compare, developer, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-diff-checker
faq:
  - q: "What does the JSON Diff Checker do?"
    a: "It compares two JSON values and lists every difference line by line, so you can see at a glance what was added, removed or changed between the two."
  - q: "How are the differences marked?"
    a: "Added values start with a plus sign, removed values start with a minus sign, and changed values start with a tilde and show the old value, then an arrow, then the new value."
  - q: "What happens if one side is not valid JSON?"
    a: "The tool shows a plain message that names the side that is not valid and asks you to check for a missing comma, quote or bracket. It does not crash."
  - q: "Does it compare nested objects and lists?"
    a: "Yes. It walks into nested objects and lists and reports the exact path of each difference, like address.city or tags[1], so you know where the change sits."
  - q: "What does it say when the two values are the same?"
    a: "It says the two JSON values are the same. No difference lines are shown, because there is nothing to list."
---

When you have two versions of the same JSON, it is hard to spot what changed by eye. This tool compares them field by field and lists every addition, removal and change, each on its own line with the path where it sits.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Paste the first JSON into the first box and the second JSON into the second box. The differences appear at once. Press Try an example to see a sample where the age changes, the city is removed and a country is added. Press Copy result to copy the list of differences, or Download result to save it as a text file. Press Clear to empty both boxes. If either side is not valid JSON, the tool shows a plain message that names the side to fix.

## The logic

The tool reads both texts with the built in JSON parser and stops with a plain message if either one is not valid. Then it walks both values together. For objects, it takes the union of the keys from both sides: a key only in the first is marked removed, a key only in the second is marked added, and a key in both is compared in depth. For lists, it compares item by item by position, and extra items at the end are marked added or removed. Values that are the same are skipped, so the result lists only real differences.

## Worked example

Press Try an example. The first JSON is:

```json
{
  "name": "Aisha",
  "age": 25,
  "city": "Lahore"
}
```

The second JSON is:

```json
{
  "name": "Aisha",
  "age": 26,
  "country": "Pakistan"
}
```

The result is:

```text
~ age: 25 -> 26
- city: "Lahore"
+ country: "Pakistan"
```

The name is the same in both, so it is not listed. The age changed from 25 to 26, the city was removed, and the country was added.

## What the result means

Each line is one change, with the path of the field and the values involved. A plus line means the second JSON has something the first did not. A minus line means the first JSON had something the second lost. A tilde line means the field exists in both but the value is different. The bars show how many of each kind of change there are, so you can see at a glance whether the update was small or large. If the result is empty and says the values are the same, the two JSON texts hold the same data.
