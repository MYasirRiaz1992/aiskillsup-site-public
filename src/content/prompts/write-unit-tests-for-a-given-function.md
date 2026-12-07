---
id: PRM-0015
title: Write unit tests for a given function
slug: write-unit-tests-for-a-given-function
description: "Get a set of unit tests for any function, covering normal cases, edge cases and wrong input, each with a clear name that says what it checks."
category: coding-and-development
topics: [coding, testing, quality]
entities: [chatgpt, claude, github-copilot, cursor]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write unit tests for this function: [code] The function is written in [language] and it should do this: [expected behaviour] Write [number] tests that cover the normal case, the edge cases and one wrong input. Use the standard test tool for [language]. Give each test a clear name that says what it checks. Reply with the tests only, no extra explanation."
worksWith: [chatgpt, claude, github-copilot, cursor]
variables: [code, language, expected behaviour, number]
faq:
  - q: "What do I paste in place of [code]?"
    a: "Paste the function you want tested, exactly as it is written. The tests will match the code you paste, so do not change it first."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude, GitHub Copilot and Cursor. Paste the prompt with your code and send it."
  - q: "What if I want more tests?"
    a: "Change [number] to a bigger count, for example 6 or 8. More tests cover more cases, but keep the list short enough to read."
---

## Summary

This prompt writes unit tests for a function. You paste the code, name the language, say what it should do and how many tests you want. The AI covers the normal case, edge cases and one wrong input. It suits developers who want their code checked before it ships.

## The prompt

```
Write unit tests for this function: [code] The function is
written in [language] and it should do this: [expected behaviour]
Write [number] tests that cover the normal case, the edge cases
and one wrong input. Use the standard test tool for [language].
Give each test a clear name that says what it checks. Reply with
the tests only, no extra explanation.
```

## When to use

- You wrote a function and want to check it works.
- You need tests for normal cases and edge cases.
- You want to catch a wrong input before it breaks things.
- You are learning testing and want a clear example.

## How to adapt

Replace [code] with the function you want tested, pasted as it is. Replace [language] with the language it is written in, for example Python. Replace [expected behaviour] with what the function should do, for example return True for even numbers and False for odd numbers. Replace [number] with how many tests you want, for example 4.

## Example in

```
Write unit tests for this function:
def is_even(n):
    return n % 2 == 0
The function is written in Python and it should do this: return True
for even numbers and False for odd numbers. Write 4 tests that cover
the normal case, the edge cases and one wrong input. Use the standard
test tool for Python. Give each test a clear name that says what it
checks. Reply with the tests only, no extra explanation.
```

## Example out

Tests: 1. test_even_number_returns_true checks is_even(4) and expects True. 2. test_odd_number_returns_false checks is_even(7) and expects False. 3. test_zero_returns_true checks is_even(0) and expects True, since zero is even. 4. test_negative_even_returns_true checks is_even(-2) and expects True. Each test calls the function with one number and checks the answer. If a test fails, it shows which case broke. Run the tests after every change to the function, so a small edit cannot break it without you knowing.

## Why it works

Naming the normal case, the edge cases and one wrong input sets the coverage before the model writes. Clear test names show what each test checks without reading the code. The standard test tool for the language keeps the tests runnable. A set count stops the list from growing too long.

## Variations

**Tests for edge cases only.** Ask for tests that cover only edge cases, such as zero, empty input and large numbers. Use this when the normal case already works and you want to harden the code.

**Tests with a fixed count of 8.** Set [number] to 8 and ask for two wrong inputs instead of one. Use this for a function that takes risky input from users.

## When it fails

A function with unclear behaviour gives tests that check the wrong thing, because the model guesses the answer. If a test looks wrong, fix [expected behaviour] first and run the prompt again. A function that does two jobs also fails, so test each job on its own.

## Works with

Works with ChatGPT, Claude, GitHub Copilot and Cursor.
