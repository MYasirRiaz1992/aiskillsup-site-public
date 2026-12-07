---
id: PRM-0097
title: A structured output template that returns tables or JSON
slug: a-structured-output-template-that-returns-tables-or-json
description: "Get clean tables or JSON back from the AI, with only the fields you name, in the exact format you set, ready to use or paste elsewhere."
category: prompt-engineering-templates
topics: [prompt-engineering, structured-output, templates]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Do this task and return the result as [format]. Task: [task]. Include only these fields: [fields]. Use the same order for the fields every time, and keep values short and plain. Keep the format exact, use the same field names, and do not add extra text outside the structure. If a field is missing, write NEED DETAIL. Reply with the structured output only."
worksWith: [chatgpt, claude, gemini]
variables: [format, task, fields]
faq:
  - q: "What do I put in place of [format]?"
    a: "Write the shape you want, for example 'a table' or 'JSON'. Pick the one your next step needs, a table for reading and JSON for an app."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the template with your format, task and fields and send it."
  - q: "What should I put for [fields]?"
    a: "List only the field names you need, for example 'fruit, price, colour'. Fewer fields give a cleaner table, so leave out anything you will not use."
---

## Summary

This template gets clean tables or JSON back from the AI. You name the format, the task and the fields you want. The AI returns only those fields, in the exact format you set, with nothing extra outside it. It suits lists, records and any result you want to copy into a sheet or an app.

## The prompt

```
Do this task and return the result as [format].
Task: [task].
Include only these fields: [fields].
Use the same order for the fields every time,
and keep values short and plain.
Keep the format exact, use the same field names,
and do not add extra text outside the structure.
If a field is missing, write NEED DETAIL.
Reply with the structured output only.
```

## When to use

- You need the answer in a table or JSON.
- You will copy the result into a sheet or an app.
- You want the same fields every time.
- Extra text around the answer would get in the way.

## How to adapt

Replace [format] with the shape you want, for example "a table" or "JSON". Replace [task] with what to do, for example "list 3 fruits with price and colour". Replace [fields] with the field names, for example "fruit, price, colour".

## Example in

```
Do this task and return the result as a table.
Task: list 3 fruits with price and colour.
Include only these fields: fruit, price, colour.
Use the same order for the fields every time,
and keep values short and plain.
Keep the format exact, use the same field names,
and do not add extra text outside the structure.
If a field is missing, write NEED DETAIL.
Reply with the structured output only.
```

## Example out

The AI returns a table with three columns: fruit, price and colour. The rows are apple, 200 rupees per kilo, red; banana, 120 rupees per dozen, yellow; orange, 180 rupees per kilo, orange. The field names match the ones you gave, the format is a clean table with no extra text, and each price uses the same unit you asked for. You can copy the table straight into a sheet, and it will paste into neat columns. If a price were missing, the cell would say NEED DETAIL instead of a guess.

## Why it works

The format is fixed before the work starts, so the result is ready to use. The field list stops the model from adding extra columns you do not need. The same order every time means the result pastes cleanly into a sheet or an app. NEED DETAIL keeps missing data visible instead of guessed.

## Variations

**A JSON only version.** Ask for JSON with the same field names and no text outside it. This works when an app or a script will read the result.

**A totals version.** Add one extra field for a total or a count, for example a sum of prices. This works when you need a quick check on the numbers as well as the list.

## When it fails

The format can break when the field names are unclear, like info or details. Name each field with one clear word, for example fruit or price. If the model adds text outside the structure, repeat the rule that the reply must be the structured output only.

## Works with

Works with ChatGPT, Claude and Gemini.
