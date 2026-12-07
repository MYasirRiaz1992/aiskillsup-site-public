---
id: PRM-0019
title: Document a codebase or a single module
slug: document-a-codebase-or-a-single-module
description: "Turn code into clear documentation with headings, a short usage example and a plain explanation of what each main part is for."
category: coding-and-development
topics: [coding, documentation, modules]
entities: [chatgpt, claude, github-copilot, cursor]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write documentation for this code: [code] This is [scope], written in [language]. Explain what it does, how to use it, and what each main part is for. Include one short example of how to call it. Use clear headings and short paragraphs. Keep the words simple so a new developer can follow them. Reply with the documentation only, no extra explanation."
worksWith: [chatgpt, claude, github-copilot, cursor]
variables: [code, scope, language]
faq:
  - q: "What do I paste in place of [code]?"
    a: "Paste the code you want documented, exactly as it is written. One module or one function at a time gives the clearest docs."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude, GitHub Copilot and Cursor. Paste the prompt with your code and send it."
  - q: "Can I ask for docs for one function only?"
    a: "Yes. Paste one function in [code] and write one function in [scope]. The docs will be short and focused on that function."
---

## Summary

This prompt writes documentation for code. You paste the code, say if it is a module or a single part, and name the language. The AI explains what it does, how to use it and what each part is for. It suits teams who want new developers to start fast.

## The prompt

```
Write documentation for this code: [code] This is [scope],
written in [language]. Explain what it does, how to use it, and
what each main part is for. Include one short example of how to
call it. Use clear headings and short paragraphs. Keep the words
simple so a new developer can follow them. Reply with the
documentation only, no extra explanation.
```

## When to use

- You wrote code and need docs for the next developer.
- A new teammate joins and needs to understand a module.
- You want a short usage example with each part explained.
- Your code has no docs and you need a clear first version.

## How to adapt

Replace [code] with the code you want documented, pasted as it is. Replace [scope] with what it is, for example a single module or one function. Replace [language] with the language it is written in, for example Python.

## Example in

```
Write documentation for this code:
def is_even(n):
    return n % 2 == 0

def is_odd(n):
    return n % 2 == 1
This is a single module, written in Python. Explain what it does, how
to use it, and what each main part is for. Include one short example of
how to call it. Use clear headings and short paragraphs. Keep the words
simple so a new developer can follow them. Reply with the documentation
only, no extra explanation.
```

## Example out

Overview: this module has two small helpers, is_even and is_odd. Each takes one number and returns True or False. Usage: call is_even(4) to check if 4 is even, which returns True. is_odd(7) returns True, since 7 is odd. Both functions use the remainder of dividing by 2, so they are fast and easy to read. Import the module with from helpers import is_even, is_odd and use the functions in your own code.

## Why it works

Headings give the docs a shape a new developer can scan. One short example shows how to call the code, which is what a new reader needs first. Short paragraphs keep each part easy to read. Naming the scope sets the size of the docs before the model writes.

## Variations

**Docs for a new team member.** Add the line "start with a one paragraph overview of what the module is for". Use this when someone joins the team.

**Docs with a full example.** Ask for a longer example that shows two or three calls in a row. Use this when the code is used in a chain of steps.

## When it fails

A large codebase gives thin docs, because the model cannot hold every part in mind. If the docs skip parts, document one module at a time. Code with unclear names also fails, so rename the main parts first or add a note that says what each one does.

## Works with

Works with ChatGPT, Claude, GitHub Copilot and Cursor.
