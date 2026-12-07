---
id: TLS-1352
title: Polynomial Interpolation Calculator
slug: polynomial-interpolation-tool
description: "Find the polynomial that passes through 2 to 4 points and work out its value at any x. The tool uses Lagrange interpolation, all in your browser."
category: all-mathematics-tools
topics: [polynomials, interpolation, Lagrange interpolation, algebra, curve fitting]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: polynomial-interpolation-tool
faq:
  - q: "What is polynomial interpolation?"
    a: "Polynomial interpolation finds the polynomial that passes through every point you give. With 2 points you get a line, with 3 points a quadratic, and with 4 points a cubic."
  - q: "How many points can I use?"
    a: "Between 2 and 4 points. Each point needs a different x value, because one x value cannot have two different y values on a single polynomial."
  - q: "What is Lagrange interpolation?"
    a: "Lagrange interpolation is a method that builds the polynomial from simple pieces. Each piece is 1 at one of your points and 0 at all the others, so adding the pieces together gives a polynomial that passes through every point."
  - q: "Can I work out the value at an x I did not give?"
    a: "Yes. Type any x value and the tool works out the polynomial value there. Values between your points are usually safe, while values far outside your points can be far off, because polynomials can swing sharply outside the given range."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Interpolation is the job of finding a curve that passes through a set of points. When the points come from measurements or from a table, a polynomial that passes through all of them lets you guess values in between. This calculator finds that polynomial for 2 to 4 points, shows its coefficients, and works out its value at any x you choose. It uses the Lagrange method, which builds the answer from simple pieces, one for each point.

## Try next

- {{link:TLS-1317}}
- {{link:TLS-1339}}

## How to use

Type the points in the box, each as x, y and separated by a semicolon, for example 0, 1; 1, 2; 2, 5. Then type the x value you want to work out. Press Calculate answer and read the answer under the buttons. Press Try an example to test the points (0, 1), (1, 2) and (2, 5) at x equals 3, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool uses Lagrange interpolation. For each point, it builds a basis polynomial that is 1 at that point and 0 at every other point. It does this by multiplying together terms of the form (x minus xj) divided by (xi minus xj) for every other point j. Then it multiplies each basis polynomial by the y value of its point and adds them all up. The result is the unique polynomial of the lowest degree that passes through all the given points. With 2 points the answer is a line, with 3 points a quadratic, and with 4 points a cubic. The tool then works out the value of that polynomial at your chosen x.

## Worked example

Take the points (0, 1), (1, 2) and (2, 5). The Lagrange method builds the polynomial step by step, and the result is p(x) equals x squared plus 1. Check it: at x equals 0, 0 plus 1 is 1. At x equals 1, 1 plus 1 is 2. At x equals 2, 4 plus 1 is 5. All three points fit. Now work out the value at x equals 3: 9 plus 1 is 10, so p(3) equals 10.

## What the result means

The polynomial is the simplest curve that passes through every point you gave. Its coefficients tell you the shape: the highest power sets the degree, and the constant term is the value at x equals 0. The value at your chosen x is the best guess the polynomial gives for that x. Treat values between your points with more trust than values far outside them, because a polynomial fitted to a few points can swing sharply once you move past the given range.
