---
id: TLS-1307
title: "Boolean Algebra Simplifier and Karnaugh Map"
slug: boolean-algebra-simplifier-karnaugh-map
description: "Simplify a Boolean sum of products expression or a list of minterms, with a truth table and a Karnaugh map, free in your browser."
category: all-mathematics-tools
topics: [boolean, algebra, karnaugh, logic, simplifier]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: boolean-algebra-simplifier-karnaugh-map
faq:
  - q: "What is a sum of products expression?"
    a: "It is a Boolean expression made of AND terms joined by OR, such as A AND B OR A AND NOT B. Each AND term is a product, and the OR between them is the sum."
  - q: "What is a minterm?"
    a: "A minterm is one row of the truth table where the output is 1, named by its row number. For 2 variables, row 2 is A 1 and B 0, so minterm 2 means A AND NOT B."
  - q: "What is a Karnaugh map?"
    a: "It is a grid of the truth table where rows that differ in one variable sit next to each other, even around the edges. Groups of 1s in the grid show which terms can be joined and simplified."
  - q: "Which symbols can I type in the expression?"
    a: "Use letters A to D, AND or a dot for AND, OR or a plus sign for OR, and NOT, a tilde, or a tick mark after a letter for NOT. Brackets work too, so you can type A AND B OR A AND NOT B, or A.B + A.B with a tick after the second B."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A long Boolean expression often has a much shorter form that does exactly the same job, and a shorter form means a simpler circuit with fewer gates. This tool finds that shorter form for up to 4 variables, using the Quine McCluskey method, and it shows you the truth table and the Karnaugh map too, so you can see why the short form is right. You can type a sum of products expression, or you can type the minterms straight in.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0431}}

## How to use

Pick the number of variables, 2, 3 or 4, and pick the input type. For an expression, type it with AND, OR and NOT, using dots, plus signs, or words, and a tick mark after a letter for NOT. For minterms, type the minterm numbers separated by commas, such as 2, 3. Press Simplify and read the answer under the buttons. Below the answer you get the full truth table, the Karnaugh map grid with each cell marked by its minterm number and its output, and bars that compare how many minterms give 1 and how many give 0. Press Try an example to simplify A AND B OR A AND NOT B, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool first turns your input into a list of minterms, the truth table rows where the output is 1. For an expression it checks every row of the truth table, and for a minterm list it uses the numbers you typed. Then it runs the Quine McCluskey method: it joins minterms that differ in only one variable into bigger groups, keeps joining until no more joins are possible, and the groups that are left are the prime implicants. It then picks the smallest set of prime implicants that covers every minterm, and writes that set as a sum of products. The Karnaugh map shows the same minterms in a grid ordered by Gray code, where neighbours differ in one variable, so the groups the method finds show up as blocks of 1s in the map.

## Worked example

Pick 2 variables and the expression type, enter A.B + A.B with a tick after the second B, then press Simplify. The tool shows the simplified expression is A. You can check the answer: the truth table has 4 rows, and the output is 1 on rows 2 and 3, which are A 1 B 0 and A 1 B 1. Both rows have A equal to 1, and B is 0 in one and 1 in the other, so B does not matter and the two rows join into the single term A. The Karnaugh map shows the two 1s side by side in the bottom row, which is the group that gives A.

## What the result means

The simplified expression does exactly what your input does, on every row of the truth table, but with fewer terms or fewer letters. If the answer is a single letter, like A, then only that variable matters, and the rest can be dropped. If the answer is 1, the output is always 1, and if it is 0, the output is always 0. The truth table lets you check any single row, and the Karnaugh map shows the groups, so a block of 1s that covers two, four or eight cells is one term in the answer, and a term that covers more cells has fewer letters in it.
