---
id: PRM-0012
title: Find and fix a bug from an error message
slug: find-and-fix-a-bug-from-an-error-message
description: "Paste broken code and its error message, find out what causes the error, and get the fixed code back with the changed lines marked."
category: coding-and-development
topics: [coding, debugging, errors]
entities: [chatgpt, claude, github-copilot, cursor]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Find and fix the bug in this code: [code] When I run it, I get this error: [error] The code is written in [language]. First explain in one or two lines what causes the error. Then show the fixed code in full, with the changed lines marked. Keep the rest of the code the same. Reply with the explanation and the fixed code only, no extra explanation."
worksWith: [chatgpt, claude, github-copilot, cursor]
variables: [code, error, language]
faq:
  - q: "What do I paste in place of [code]?"
    a: "Paste the code that fails, exactly as it is written, including the line that causes the error. The AI needs the full code to find the bug."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude, GitHub Copilot and Cursor. Paste the prompt with your code and send it."
  - q: "What if there is no error message, only a wrong result?"
    a: "Paste the code and write the wrong result in place of [error], for example The total is 4, but it should be 10. The AI will still find the cause."
---

## Summary

This prompt finds and fixes a bug from an error message. You paste the code and the error, and name the language. The AI explains what causes the error in one or two lines, then shows the fixed code with the changed lines marked. It suits learners and developers who hit errors.

## The prompt

```
Find and fix the bug in this code: [code] When I run it, I get
this error: [error] The code is written in [language]. First
explain in one or two lines what causes the error. Then show the
fixed code in full, with the changed lines marked. Keep the rest
of the code the same. Reply with the explanation and the fixed
code only, no extra explanation.
```

## When to use

- Your code stops with an error you do not understand.
- You want the cause explained before the fix.
- You need the fixed code with the changes marked.
- You want to learn why the error happened, not just the fix.

## How to adapt

Replace [code] with the code that fails, pasted as it is. Replace [error] with the full error message you see, copied word for word. Replace [language] with the language the code is written in, for example Python.

## Example in

```
Find and fix the bug in this code:
name = "Ali"
print("Hello " + name + ", you are " + age + " years old")
When I run it, I get this error:
NameError: name 'age' is not defined
The code is written in Python. First explain in one or two lines what
causes the error. Then show the fixed code in full, with the changed
lines marked. Keep the rest of the code the same. Reply with the
explanation and the fixed code only, no extra explanation.
```

## Example out

The error happens because the program uses the variable age, but age is never given a value. Python stops at that line and reports that the name is not defined. The fix is to set age before the print line, for example age = 25. Then the program runs and prints: Hello Ali, you are 25 years old. Only one line was added, and the rest of the code stays the same.

## Why it works

The error message points to the cause, so the model does not have to search the whole file. Asking for the cause first makes the fix easy to trust. Marking changed lines shows exactly what moved. Keeping the rest the same stops the fix from breaking other parts.

## Variations

**Fix with a test.** Add the line "show a small test that proves the fix works". Use this when you want to check the fix before you use it.

**Fix that explains the rule.** Add the line "explain the rule behind the error in one line". Use this when you want to learn and avoid the same error next time.

## When it fails

An error message that is cut short gives the model too little to work with, so the fix can miss the real cause. If the fix does not work, paste the full error with the line number. Code that has two bugs at once also fails, so fix one error, run the code again, and repeat.

## Works with

Works with ChatGPT, Claude, GitHub Copilot and Cursor.
