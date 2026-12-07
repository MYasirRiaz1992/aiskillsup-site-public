---
id: TLS-1302
title: Asymptote Finder for Rational Functions
slug: asymptote-finder-rational-function
description: "Find the vertical, horizontal and slant asymptotes and the holes of a rational function from its numerator and denominator coefficients."
category: all-mathematics-tools
topics: [asymptote, rational-function, algebra, graph, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: asymptote-finder-rational-function
faq:
  - q: "What is a vertical asymptote?"
    a: "A vertical asymptote is a vertical line the graph gets closer and closer to but never touches, because the function grows without bound near it. It happens at a value of x that makes the denominator zero but not the numerator."
  - q: "What is a hole in a graph?"
    a: "A hole is a single missing point on a graph. It happens when the numerator and the denominator share the same factor, so both become zero at the same x value and that point is left out of the graph."
  - q: "How do I know if the asymptote is horizontal or slant?"
    a: "Compare the degrees. If the numerator degree is smaller, the horizontal asymptote is y equals 0. If the degrees are equal, it is the ratio of the leading coefficients. If the numerator degree is one more, the asymptote is a slant line."
  - q: "What degree of polynomial can this tool handle?"
    a: "The tool handles a numerator and a denominator up to degree 2 each, which covers the rational functions met in most school and college algebra courses."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A rational function is one polynomial divided by another, and its graph has lines it approaches but never touches, called asymptotes, and sometimes single missing points, called holes. Finding them by hand means factoring both polynomials and comparing their degrees, which takes care and time. This calculator finds the vertical asymptotes, the horizontal or slant asymptote, and the holes from the coefficients of the numerator and the denominator.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0438}}

## How to use

Type the numerator coefficients in the first box, highest degree first and separated by commas, then type the denominator coefficients in the second box in the same way. For example, the function 1 over x minus 2 has numerator 1 and denominator 1, -2. Press Find asymptotes and read the answer under the buttons. The answer lists each vertical asymptote, each hole, and the horizontal or slant asymptote. The table below the answer shows the same list in rows. Press Try an example to test 1 over x minus 2, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool first finds the real roots of the denominator, which are the x values that make the denominator zero. A denominator root that is also a root of the numerator is a hole, because both parts are zero there and the point is missing from the graph. A denominator root that is not a numerator root is a vertical asymptote, because the function grows without bound near it. Then the tool compares the degrees. If the numerator degree is smaller than the denominator degree, the horizontal asymptote is y equals 0. If the degrees are equal, the horizontal asymptote is y equals the ratio of the leading coefficients. If the numerator degree is one more than the denominator degree, polynomial long division gives a quotient that is a straight line, and that line is the slant asymptote. If the numerator degree is more than one above the denominator degree, there is no horizontal or slant asymptote. Roots of a quadratic come from the quadratic formula, and this tool handles polynomials up to degree 2.

## Worked example

Enter numerator 1 and denominator 1, -2, then press Find asymptotes. The denominator is x minus 2, which is zero at x equals 2, and the numerator is never zero, so there is a vertical asymptote at x equals 2 and no hole. The numerator degree is 0 and the denominator degree is 1, so the numerator degree is smaller and the horizontal asymptote is y equals 0. The tool shows a vertical asymptote at x equals 2 and a horizontal asymptote at y equals 0, which matches the graph of f of x equals 1 over x minus 2.

## What the result means

A vertical asymptote tells you where the graph shoots up or down without bound, so you know the graph splits into separate pieces there. A horizontal asymptote tells you the height the graph settles towards far to the left and right, and a slant asymptote tells you the sloping line the graph follows far out. A hole tells you a single point is missing from the graph, even though the graph looks smooth around it. Together they give you the skeleton of the graph, so you can sketch it with confidence. The result is a plain guide based on the coefficients you typed, for polynomials up to degree 2.
