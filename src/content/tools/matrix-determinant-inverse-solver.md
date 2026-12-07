---
id: TLS-1340
title: Matrix Determinant and Inverse Calculator
slug: matrix-determinant-inverse-solver
description: "Find the determinant and inverse of a 2 by 2 or 3 by 3 matrix. Type the matrix as a comma list and get both answers with clear steps."
category: all-mathematics-tools
topics: [matrix determinant, matrix inverse, matrices, linear algebra, singular matrix]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: matrix-determinant-inverse-solver
faq:
  - q: "What is the determinant of a matrix?"
    a: "The determinant is one number that sums up a square matrix. For a 2 by 2 matrix with rows a, b and c, d, it is a times d minus b times c."
  - q: "What is the inverse of a matrix?"
    a: "The inverse is a matrix that undoes the first one. When you multiply a matrix by its inverse, you get the identity matrix, which has 1s on the diagonal and 0s elsewhere."
  - q: "When does a matrix have no inverse?"
    a: "A matrix has no inverse when its determinant is 0. Such a matrix is called singular, and this tool tells you plainly when that happens."
  - q: "How do I type a matrix?"
    a: "Type the numbers separated by commas, row by row. For the matrix with rows 1, 2 and 3, 4, type 1, 2, 3, 4."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

The determinant and the inverse are two of the most useful facts about a square matrix. The determinant is a single number that tells you whether the matrix can be undone, and the inverse is the matrix that undoes it. If you are solving a system of equations, working with a change of coordinates, or checking a matrix by hand, you will meet both of them again and again. This calculator finds the determinant and the inverse for 2 by 2 and 3 by 3 matrices, so you can check your own working in seconds.

## Try next

- {{link:TLS-1339}}
- {{link:TLS-0406}}

## How to use

Choose the matrix size, 2 by 2 or 3 by 3, then type matrix A as numbers separated by commas, row by row. For a 2 by 2 matrix you type 4 numbers, and for a 3 by 3 matrix you type 9 numbers. Press Calculate answer and read the determinant and the inverse under the buttons. Press Try an example to test the matrix with rows 1, 2 and 3, 4, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For a 2 by 2 matrix with rows a, b and c, d, the determinant is a times d minus b times c. For a 3 by 3 matrix, the determinant is found by expanding along the top row, with each entry times the determinant of the smaller 2 by 2 matrix that is left when its row and column are removed, with signs plus, minus, plus. The inverse is the adjugate matrix divided by the determinant. The adjugate is the transpose of the matrix of cofactors, where each cofactor is the determinant of the smaller matrix left after removing one row and one column, with a checkerboard of plus and minus signs. If the determinant is 0, the division is not possible, so the matrix is singular and has no inverse. All results are rounded to 4 decimal places.

## Worked example

Take the matrix with rows 1, 2 and 3, 4. The determinant is 1 times 4 minus 2 times 3, which is 4 minus 6, which is minus 2. Because the determinant is not 0, the inverse exists. For a 2 by 2 matrix, swap the diagonal entries, change the sign of the other two entries, and divide by the determinant. Swapping gives rows 4, minus 2 and minus 3, 1, and dividing each entry by minus 2 gives rows minus 2, 1 and 1.5, minus 0.5. So the inverse is [[-2, 1], [1.5, -0.5]]. You can check it by multiplying the two matrices, which gives the identity matrix with rows 1, 0 and 0, 1.

## What the result means

The determinant tells you how the matrix scales area or volume, and whether it can be reversed. A determinant of 0 means the matrix squashes space flat, so it has no inverse and the tool says so plainly. A determinant of 1 means the matrix keeps area the same, and a negative determinant means it also flips the direction. The inverse is the matrix that reverses the first one, so multiplying a matrix by its inverse gives the identity matrix. If you used the matrix to change a set of numbers, the inverse changes them back.
