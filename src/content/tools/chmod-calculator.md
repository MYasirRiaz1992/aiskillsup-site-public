---
id: TLS-0186
title: Chmod Calculator
slug: chmod-calculator
description: "Pick read, write and execute for owner, group and others and see the octal number and the symbolic form at once, using the standard chmod rule."
category: web-development-tools
subcategory: ""
topics: [chmod, permissions, linux, octal, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: chmod-calculator
faq:
  - q: "What is the octal number?"
    a: "It is a three digit number, one digit for owner, one for group and one for others. Each digit runs from 0 to 7 and shows which rights that class has."
  - q: "What is the symbolic form?"
    a: "It is nine letters that show the same rights in plain form, like rwxr-xr-x. The letter r means read, w means write, x means execute, and a dash means no right."
  - q: "How is each digit worked out?"
    a: "Read is worth 4, write is worth 2, and execute is worth 1. Add the values for the rights you pick. Read plus execute is 4 plus 1, which is 5."
  - q: "What does 755 mean?"
    a: "It means the owner can read, write and execute, which is 7, and the group and others can read and execute, which is 5 each. The symbolic form is rwxr-xr-x."
  - q: "What happens if I pick nothing?"
    a: "The tool shows a plain message that asks you to select at least one permission. It does not show a number for an empty choice."
---

When you set rights on a file in Linux, you pick read, write and execute for three classes: owner, group and others. The result is a three digit octal number and a nine letter symbolic form, and this tool shows both at once from the boxes you tick.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0094}}

## How to use

Tick the boxes for the rights you want under Owner, Group and Others. The result line updates at once and shows the octal number and the symbolic form. Press Try an example to see the common 755 setting, with full rights for the owner and read plus execute for the group and others. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to untick all the boxes. If you pick nothing, the tool shows a plain message that asks you to select at least one permission.

## The logic

The tool uses the standard chmod rule: read is worth 4, write is worth 2, and execute is worth 1, for each class on its own. It adds the values for the boxes you tick in a class to get that digit. Owner, group and others each give one digit, so the three digits in order make the octal number. For the symbolic form, it writes r for read, w for write and x for execute, and a dash for each right you did not pick, in the same order: owner first, then group, then others.

## Worked example

Press Try an example. The owner gets read, write and execute, which is 4 plus 2 plus 1, or 7. The group gets read and execute, which is 4 plus 1, or 5. Others get read and execute too, which is also 5. The result is Octal: 755, Symbolic: rwxr-xr-x.

## What the result means

The octal number is the short form you type in a chmod command, like 755 for a script that the owner can run and everyone can read. The symbolic form is the long form you see when you list files, and it shows each right as a letter so you can read it at a glance. A 7 means full rights, a 5 means read and execute, a 4 means read only, and a 0 means no rights at all. If the result is not what you meant, check the boxes again, one class at a time.
