---
id: PRM-0093
title: Write a prompt for an AI that fills in a form from documents
slug: write-a-prompt-for-an-ai-that-fills-in-a-form-from-documents
description: "Fill in a form straight from your documents, copying facts exactly and marking gaps clearly, so the form is complete and correct."
category: ai-agents-and-automation
topics: [ai-agents, forms, documents]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Fill in this form using only the documents below. Form fields: [form fields]. Documents: [documents]. Copy every fact exactly as it is written, use the same words as the documents, and keep the order of the fields. Do not guess, leave no field blank, and write NEED DETAIL for any field you cannot find. Reply with the filled form only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [form fields, documents]
faq:
  - q: "What do I put in place of [form fields]?"
    a: "List the fields on the form, for example 'name, date of birth, passport number'. Use the same words as the form so nothing is missed."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your fields and documents and send it."
  - q: "What should I paste for [documents]?"
    a: "Paste the text of the documents that hold the facts, for example a passport or a bill. Paste only the parts the form needs."
---

## Summary

This prompt fills in a form straight from your documents. You list the form fields and paste the documents. The AI copies each fact exactly, never guesses, and marks any gap with the words NEED DETAIL. It suits office work, applications and any form where a wrong fact causes trouble.

## The prompt

```
Fill in this form using only the documents below.
Form fields: [form fields].
Documents: [documents].
Copy every fact exactly as it is written, use the same words
as the documents, and keep the order of the fields.
Do not guess, leave no field blank, and write NEED DETAIL
for any field you cannot find.
Reply with the filled form only, no extra explanation.
```

## When to use

- You have a form and the facts sit in other documents.
- You must copy names, dates and numbers exactly.
- You want gaps marked clearly instead of guessed.
- You fill in the same kind of form often.

## How to adapt

Replace [form fields] with the fields on the form, for example "name, date of birth, passport number". Replace [documents] with the text of your documents, pasted as they are.

## Example in

```
Fill in this form using only the documents below.
Form fields: name, date of birth, passport number.
Documents: Passport: Name: Ali Raza. Date of birth: 14 March 1990.
Passport number: AB1234567.
Copy every fact exactly as it is written, use the same words
as the documents, and keep the order of the fields.
Do not guess, leave no field blank, and write NEED DETAIL
for any field you cannot find.
Reply with the filled form only, no extra explanation.
```

## Example out

Filled form: Name: Ali Raza. Date of birth: 14 March 1990. Passport number: AB1234567. All three fields were copied exactly from the passport text you gave. No field was guessed and no detail was missing, so there is nothing marked NEED DETAIL. Check the spelling of the name once more before you submit the form, because a single wrong letter can delay it.

## Why it works

The prompt limits the model to the documents you gave. It cannot use facts from its own memory, so the form stays true to the source. Copying the exact words stops small changes in names and numbers. NEED DETAIL marks gaps instead of filling them with guesses.

## Variations

**A table version.** Ask for the filled form as a two column table, with the field name on the left and the value on the right. This works when you will paste the form into a sheet or a report.

**A missing fields list.** Ask the model to list the missing fields at the end, with the document that might hold them. This works when you know the facts exist but not where they sit.

## When it fails

The model can copy a fact from the wrong line when two fields look alike, for example two dates. Give the documents one at a time and name each one clearly. If a value looks wrong, ask the model to quote the exact line it copied from.

## Works with

Works with ChatGPT, Claude and Gemini.
