---
id: TLS-1339
title: Matrix Arithmetic Calculator
slug: matrix-arithmetic-engine
description: "Add, subtract, multiply, scale and transpose 2 by 2 and 3 by 3 matrices. Type each matrix as a comma list, row by row, and get the answer at once."
category: all-mathematics-tools
topics: [matrices, matrix addition, matrix multiplication, transpose, linear algebra]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: matrix-arithmetic-engine
faq:
  - q: "What is a matrix?"
    a: "A matrix is a grid of numbers arranged in rows and columns. A 2 by 2 matrix has 2 rows and 2 columns, so it holds 4 numbers."
  - q: "How do I type a matrix?"
    a: "Type the numbers separated by commas, row by row. For the matrix with rows 1, 2 and 3, 4, type 1, 2, 3, 4."
  - q: "How does matrix multiplication work?"
    a: "Each entry of the answer is the dot product of a row of the first matrix and a column of the second: multiply the matching entries and add them up."
  - q: "What is the transpose of a matrix?"
    a: "The transpose flips a matrix over its main diagonal, so rows become columns and columns become rows. The number in row 1, column 2 moves to row 2, column 1."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A matrix is a grid of numbers, and matrix arithmetic is the basic toolkit for working with them. You add and subtract matrices entry by entry, you multiply them by combining rows with columns, you scale a matrix by multiplying every entry by one number, and you transpose a matrix by flipping it over its diagonal. This calculator does all five jobs for 2 by 2 and 3 by 3 matrices, so you can check homework, test a method, or work with small matrices without doing every sum by hand.

## Try next

- {{link:TLS-0438}}
- {{link:TLS-0406}}

## How to use

Choose the matrix size, 2 by 2 or 3 by 3, then choose the operation: Add, Subtract, Multiply, Scalar multiply or Transpose. Type matrix A as numbers separated by commas, row by row. For Add, Subtract or Multiply, type matrix B the same way. For Scalar multiply, type the scalar k instead. Press Calculate answer and read the answer under the buttons. Press Try an example to test adding two 2 by 2 matrices, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Addition and subtraction work entry by entry: each entry of the answer is the sum or difference of the matching entries of A and B. Multiplication is different: the entry in row r and column c of the answer is the sum of the products of row r of A with column c of B. Scalar multiplication multiplies every entry of A by the same number k. The transpose swaps rows and columns, so the entry in row r, column c of the answer is the entry in row c, column r of A. All results are rounded to 4 decimal places.

## Worked example

Choose 2 by 2 and Add, then type A as 1, 2, 3, 4 and B as 5, 6, 7, 8. Adding entry by entry gives 1 + 5 is 6, 2 + 6 is 8, 3 + 7 is 10 and 4 + 8 is 12, so the answer is [[6, 8], [10, 12]]. Now choose Multiply with the same two matrices. The top left entry is 1 times 5 plus 2 times 7, which is 19. The top right is 1 times 6 plus 2 times 8, which is 22. The bottom row works out to 43 and 50, so the answer is [[19, 22], [43, 50]].

## What the result means

The answer is a new matrix of the same size. For addition and subtraction, it is the entry by entry sum or difference. For multiplication, it is the combined matrix, and note that matrix multiplication is not the same as multiplying matching entries, and A times B is usually not the same as B times A. For scalar multiplication, every entry is scaled by k. For transpose, the matrix is flipped, so its rows and columns swap places.
