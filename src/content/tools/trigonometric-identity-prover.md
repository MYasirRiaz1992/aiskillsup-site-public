---
id: TLS-1371
title: Trigonometric Identity Prover
slug: trigonometric-identity-prover
description: "Check a standard trigonometric identity at real angles. The tool compares both sides numerically and shows whether the identity holds at each sample angle."
category: all-mathematics-tools
topics: [trigonometric identities, trigonometry, sine, cosine, tangent]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: trigonometric-identity-prover
faq:
  - q: "What does this tool actually do?"
    a: "It checks a trigonometric identity with numbers. It works out both sides at your angle and at five sample angles and says whether the two sides match."
  - q: "Does it write a proof?"
    a: "No. It verifies identities numerically, it does not write proofs. A proof needs algebra with the definitions of sin, cos and tan, and this tool does not do that step."
  - q: "Why is sin squared 30 plus cos squared 30 equal to 1?"
    a: "Sin 30 is 0.5 and cos 30 is about 0.8660. Squaring gives 0.25 and 0.75, and those add to 1. The same holds at every angle, which is why it is an identity."
  - q: "Why does tan fail at 90 degrees?"
    a: "Tan x is sin x divided by cos x, and cos 90 is zero. Division by zero has no answer, so tan 90 is not defined and the tool says so plainly."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A trigonometric identity is a statement that is true at every angle where both sides are defined. The best known one is sin squared x plus cos squared x equals 1. This tool checks standard identities by working out both sides with real numbers, at your angle and at five sample angles, and it tells you plainly whether the two sides match. It verifies identities, it does not write proofs.

## Try next

- {{link:TLS-0480}}
- {{link:TLS-0406}}

## How to use

Choose an identity from the list and type an angle in degrees. Press Calculate answer and read the two sides under the buttons. Press Try an example to check sin squared 30 plus cos squared 30 equals 1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool turns your angle into radians and works out sin, cos and tan with the usual definitions. For the Pythagorean identity it squares sin and cos and adds them, and compares the sum with 1. For the tan ratio it compares tan x with sin x divided by cos x. For the double angle identities it compares sin 2x with 2 sin x cos x, and cos 2x with cos squared x minus sin squared x. The two sides match when their difference is smaller than 0.000001, which allows for tiny rounding in the computer arithmetic. If cos is zero, tan and sec are not defined, and the tool says so instead of giving a false answer.

## Worked example

Check sin squared x plus cos squared x equals 1 at 30 degrees. Sin 30 is 0.5 and cos 30 is about 0.8660. Squaring gives 0.25 plus 0.75, which is 1, so the left side equals the right side and the identity holds at 30 degrees. The tool also checks 0, 15, 45 and 60 degrees, and the two sides match at each of them, so the identity holds at every sample angle.

## What the result means

A match at every sample angle means the identity behaves as expected at those angles, and it is strong evidence that the identity is true. It is not a proof, because no finite set of angles can prove a statement about every angle. A mismatch would mean something is wrong, either the identity as typed, or the angle, or the range where a side is not defined. Use the tool to build confidence and to catch mistakes, then write the proof by hand with algebra when your teacher asks for one.
