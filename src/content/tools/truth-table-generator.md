---
id: TLS-1372
title: Truth Table Generator
slug: truth-table-generator
description: "Build a full truth table for two variables. Compare AND, OR, NOT, XOR and implication and see exactly when each statement is true or false."
category: all-mathematics-tools
topics: [truth tables, logic, boolean logic, AND, OR]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: truth-table-generator
faq:
  - q: "What is a truth table?"
    a: "A truth table lists every possible combination of true and false for the variables, and shows the result of the operation for each row. For two variables there are four rows."
  - q: "When is A AND B true?"
    a: "A AND B is true only when A and B are both true. In the other three rows, where at least one of them is false, the result is false."
  - q: "What does XOR mean?"
    a: "XOR means exclusive or. It is true when exactly one of A and B is true, and false when they are the same, both true or both false."
  - q: "When is A implies B false?"
    a: "A implies B is false only when A is true and B is false. In the other three rows it is true, including both rows where A is false."
  - q: "What does NOT do?"
    a: "NOT flips a value. NOT A is false when A is true, and true when A is false. It needs only one variable, so its table has two rows."
---

A truth table is the clearest way to see what a logical statement does. It lists every possible combination of true and false for the variables, and the result for each row, so nothing is left to guess. This generator builds the full table for AND, OR, NOT, XOR and implication, for two variables, and it shows the table and the answer in plain words.

## Try next

- {{link:TLS-1307}}
- {{link:TLS-0152}}

## How to use

Choose a logical operation from the list. Press Calculate answer and read the full truth table under the buttons. Press Try an example to build the table for A AND B, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

With two variables there are four combinations, true true, true false, false true, and false false. AND is true only when both are true. OR is true when at least one is true. XOR is true when exactly one is true. Implication, A implies B, is false only when A is true and B is false, and true in the other three rows. NOT works on one variable only, so it flips true to false and false to true, and its table has two rows.

## Worked example

Build the truth table for A AND B. In the first row A is true and B is true, so the result is true. In the second row A is true and B is false, so the result is false. In the third row A is false and B is true, so the result is false. In the fourth row both are false, so the result is false. A AND B is true only when A and B are both true, which is exactly one row out of four.

## What the result means

The result tells you the exact conditions under which a statement is true. If only one row is true, the statement is strict, like AND. If three rows are true, it is easy to satisfy, like OR or implication. If you are checking a real argument, find the row that matches your facts and read the result in that row. That row is the answer for your case, and the other rows show what would happen if the facts were different.
