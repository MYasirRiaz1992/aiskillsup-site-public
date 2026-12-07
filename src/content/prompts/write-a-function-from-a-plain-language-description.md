---
id: PRM-0013
title: Write a function from a plain-language description
slug: write-a-function-from-a-plain-language-description
description: "Describe what a function should do in plain words and get short, clear code back in your language, with one comment for each step."
category: coding-and-development
topics: [coding, functions, programming]
entities: [chatgpt, claude, github-copilot, cursor]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write a function in [language] that does this: [description] The function should be called [function name] and take these inputs: [inputs]. Return the result, do not print it. Keep the code short and clear, and add one short comment for each step. If an input is missing or wrong, the function should return a clear message. Reply with the code only, no extra explanation."
worksWith: [chatgpt, claude, github-copilot, cursor]
variables: [language, description, function name, inputs]
faq:
  - q: "What do I put in place of [description]?"
    a: "Write what the function should do in plain words, for example check if a number is even and return True or False. Keep it to one clear job."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude, GitHub Copilot and Cursor. Paste the prompt with your code and send it."
  - q: "Can I ask for a different language?"
    a: "Yes. Change [language] to any language you use, for example JavaScript. The function name and inputs stay the same, only the code changes."
---

## Summary

This prompt writes a function from a plain language description. You name the language, say what the function should do, give it a name and list its inputs. The AI returns short clear code with one comment per step. It suits beginners and anyone who thinks in words first.

## The prompt

```
Write a function in [language] that does this: [description] The
function should be called [function name] and take these inputs:
[inputs]. Return the result, do not print it. Keep the code short
and clear, and add one short comment for each step. If an input
is missing or wrong, the function should return a clear message.
Reply with the code only, no extra explanation.
```

## When to use

- You know what a function should do but not how to write it.
- You want short, clear code with comments for each step.
- You are learning a language and want a working example.
- You need a small helper function for a bigger program.

## How to adapt

Replace [language] with the language you want, for example Python. Replace [description] with what the function should do in plain words, for example check if a number is even and return True or False. Replace [function name] with the name you want, for example is_even. Replace [inputs] with what the function takes, for example one number.

## Example in

```
Write a function in Python that does this: check if a number is even
and return True or False. The function should be called is_even and
take these inputs: one number. Return the result, do not print it.
Keep the code short and clear, and add one short comment for each
step. If an input is missing or wrong, the function should return a
clear message. Reply with the code only, no extra explanation.
```

## Example out

The function is called is_even and it takes one number, n. It returns True when the number divides by 2 with no remainder, and False when it does not. The code is short: def is_even(n): return n % 2 == 0. The comment says, check if the number is even. If you call is_even(4), you get True. If you call is_even(7), you get False. The function does not print anything, it only returns the answer.

## Why it works

A name, inputs and one clear job give the model a fixed target. Asking it to return the result, not print it, sets the shape of the code. One comment per step makes the code easy to read. The rule for missing input adds a safety check that many first drafts skip.

## Variations

**Function with example values.** Add the line "show one example call and its answer after the code". Use this when you want to see the function run.

**Function for a second language.** Change only [language] and keep the rest the same. Use this when you need the same helper in two languages.

## When it fails

A description that mixes two jobs gives a function that tries to do both. If the code feels messy, split the job into two functions. A missing input list also fails, so name each input and its type before you run the prompt.

## Works with

Works with ChatGPT, Claude, GitHub Copilot and Cursor.
