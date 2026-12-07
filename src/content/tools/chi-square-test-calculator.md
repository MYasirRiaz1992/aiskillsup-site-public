---
id: TLS-1309
title: "Chi Square Test Calculator"
slug: chi-square-test-calculator
description: "Run a chi square goodness of fit test on observed and expected counts, with the test value, degrees of freedom and p value, free in your browser."
category: all-mathematics-tools
topics: [chi-square, statistics, hypothesis, p-value, test]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: chi-square-test-calculator
faq:
  - q: "What does a chi square test check?"
    a: "It checks whether the counts you saw match the counts you expected. If the observed counts sit far from the expected counts, the chi square value is large and the match is poor."
  - q: "What are degrees of freedom?"
    a: "For this test, degrees of freedom is the number of categories minus 1. With 3 categories, you have 2 degrees of freedom, because once you know 2 of the counts, the last one is fixed by the total."
  - q: "What does the p value tell me?"
    a: "It is the chance of seeing a mismatch as big as yours, or bigger, if the expected counts were really right. A small p value, such as below 0.05, means the mismatch is hard to explain by chance alone."
  - q: "Can the expected counts be zero?"
    a: "No. The test divides by each expected count, so every expected count must be more than zero. Expected counts should also not be tiny, or the test becomes weak."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

When you count things in categories, the counts you see are rarely exactly the counts you expect, and the question is whether the gap is just chance or a real difference. The chi square goodness of fit test answers that question with one number, the chi square value, plus the degrees of freedom and a p value. This calculator works it out from your observed and expected counts.

## Try next

- {{link:TLS-0421}}
- {{link:TLS-0461}}

## How to use

Type the observed counts in the first box, separated by commas, and the expected counts in the second box, separated by commas. The two lists must have the same number of entries, and every expected count must be more than zero. Press Calculate chi square and read the answer under the buttons. The bars below the answer compare the observed and expected count in each category, so you can see which category is off. Press Try an example to test observed 10, 20, 30 against expected 20, 20, 20, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For each category, the tool takes the observed count minus the expected count, squares it, and divides by the expected count, then adds those numbers across all the categories. That total is the chi square value. The degrees of freedom is the number of categories minus 1. The p value is 1 minus the chi square CDF at that value with those degrees of freedom, which the tool works out with the regularized incomplete gamma function, so it is the chance of a mismatch at least this big if the expected counts were really right.

## Worked example

Enter observed 10, 20, 30 and expected 20, 20, 20, then press Calculate chi square. The tool shows a chi square value of 10 with 2 degrees of freedom, and a p value of 0.0067. You can check the answer: the first category gives 10 minus 20 squared, which is 100, divided by 20, which is 5, the second gives 0, and the third gives 30 minus 20 squared, which is 100, divided by 20, which is 5, so 5 plus 0 plus 5 is 10, and there are 3 categories, so the degrees of freedom is 2. With 2 degrees of freedom, the p value is e to the power minus 5, which is 0.0067, and it matches the tool.

## What the result means

A chi square value near zero means the observed counts sit close to the expected counts, and a large value means they sit far apart. The p value turns that into a chance: if it is below 0.05, the mismatch is unlikely to be chance alone, so the expected counts are probably wrong, and if it is well above 0.05, the mismatch is easy to explain by chance, so the expected counts still fit. The bars show which category drives the result, so a single tall gap in one category tells you where the problem sits, while small gaps spread across all categories point to a weak fit all round.
