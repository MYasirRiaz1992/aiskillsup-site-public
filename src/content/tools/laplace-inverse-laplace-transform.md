---
id: TLS-1332
title: Laplace Transform Calculator
slug: laplace-inverse-laplace-transform
description: "Find a Laplace transform or an inverse Laplace transform from the standard table. Pick a function and a value, and see the transform at once."
category: all-mathematics-tools
topics: [laplace transform, inverse laplace, differential equations, calculus, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: laplace-inverse-laplace-transform
faq:
  - q: "What is a Laplace transform?"
    a: "A Laplace transform turns a function of time, f(t), into a function of a new variable s, F(s). It turns calculus problems with derivatives into algebra problems, which are easier to solve, and then the inverse transform turns the answer back into a function of time."
  - q: "What is the Laplace transform of 1?"
    a: "The Laplace transform of 1 is 1 / s. It is the simplest entry in the table, and it comes from integrating e^(-st) from 0 to infinity."
  - q: "What is the inverse Laplace transform of 1 / s?"
    a: "The inverse Laplace transform of 1 / s is 1. The forward and inverse tables are reverses of each other, so each pair works in both directions."
  - q: "What is the Laplace transform of e^(a t)?"
    a: "The Laplace transform of e^(a t) is 1 / (s - a). It only holds when s is greater than a, because the integral that defines it must converge."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A Laplace transform turns a function of time into a function of s, which turns a differential equation into an algebra problem that is much easier to solve. After solving in s, the inverse Laplace transform turns the answer back into a function of time. This tool works in both directions using the standard table: the constant 1, t, e^(a t), sin(a t), cos(a t) and t^n, with the value of a or n filled in for you.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0421}}

## How to use

Pick a direction, Laplace transform or inverse Laplace transform, then pick a function. If the function uses a or n, type its value in the box. Press Calculate transform and read the answer under the buttons. Press Try an example to test the Laplace transform of 1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool looks up the standard Laplace table. The Laplace transform of 1 is 1 / s, of t is 1 / s^2, of e^(a t) is 1 / (s - a), of sin(a t) is a / (s^2 + a^2), of cos(a t) is s / (s^2 + a^2), and of t^n is n! / s^(n+1), where n! is n factorial. The inverse table is the same list read backwards: 1 / s goes back to 1, 1 / s^2 goes back to t, 1 / (s - a) goes back to e^(a t), and so on. For t^n the value of n must be a whole number of 0 or more.

## Worked example

Pick the Laplace transform direction and the function 1, then press Calculate transform. The answer is 1 / s. Now switch the direction to inverse Laplace transform, pick the function 1 again, and press Calculate transform. The answer is 1, which shows the two directions undo each other. As a second check, the Laplace transform of e^(2t) is 1 / (s - 2), and the Laplace transform of sin(3t) is 3 / (s^2 + 9).

## What the result means

The result is the exact table entry for the function you picked, with your value of a or n in place. Use the Laplace direction when you want to move a time problem into s so you can solve it with algebra, and use the inverse direction when you have an answer in s and want the function of time back. Remember that the transform of e^(a t) needs s greater than a, and that the table only covers the six functions listed, so a function outside the table needs to be split into parts first.
