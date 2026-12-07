---
id: TLS-0440
title: Inverse Matrix Calculator
slug: inverse-matrix-calculator
description: "Find the inverse of a 2 by 2 matrix in your browser. Type the four numbers, see the determinant and each step, and get the inverse as a clear grid."
category: all-mathematics-tools
subcategory: ""
topics: [inverse matrix, matrix, algebra, math, linear algebra]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: inverse-matrix-calculator
faq:
  - q: "What does the Inverse Matrix Calculator do?"
    a: "It finds the inverse of a 2 by 2 matrix. You type the four numbers, and the tool shows the matrix that undoes the first one when the two are multiplied."
  - q: "What is the inverse of [[1, 2], [3, 4]]?"
    a: "It is [[-2, 1], [1.5, -0.5]]. The determinant is -2, so the tool swaps a and d, changes the sign of b and c, then divides each number by -2."
  - q: "What happens if the determinant is 0?"
    a: "There is no inverse when the determinant is 0, because dividing by 0 is not possible. The tool shows a plain message and asks you to change one of the numbers."
  - q: "How can I check the inverse?"
    a: "Multiply the first matrix by its inverse. The answer should be the identity matrix, [[1, 0], [0, 1]], with 1s on the diagonal and 0s elsewhere."
  - q: "Does my input leave my browser?"
    a: "No. The work happens in your browser on your own device, and nothing is sent anywhere. The numbers you type stay with you."
---

The inverse of a matrix is the matrix that undoes it, so multiplying a matrix by its inverse gives the identity matrix. This tool finds the inverse of a 2 by 2 matrix in your browser and shows it as a grid. Nothing is sent anywhere.

## Try next

- {{link:TLS-0415}}
- {{link:TLS-0417}}

## How to use

Type the four numbers of the matrix in the boxes, row by row, for example 1, 2, 3, 4. The inverse appears at once, as a grid below the result, with the determinant shown too. Press Try an example to see the matrix [[1, 2], [3, 4]]. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If a box is empty, or if it holds anything that is not a number, the tool shows a plain message.

## The logic

The tool first finds the determinant, which is a times d minus b times c. If the determinant is 0, there is no inverse. If it is not 0, the tool swaps a and d, changes the sign of b and c, then divides each number by the determinant. That gives the inverse matrix.

## Worked example

Type 1, 2, 3, 4. The determinant is 1 times 4 minus 2 times 3, which is -2. Swap a and d to get 4 and 1, change the sign of b and c to get -2 and -3, then divide each by -2 to get [[-2, 1], [1.5, -0.5]]. Try [[2, 0], [0, 2]] next. The determinant is 4, and the inverse is [[0.5, 0], [0, 0.5]].

## What the result means

The result line names the inverse matrix and the determinant, and the grid below shows the inverse in rows and columns. Multiply the first matrix by its inverse to check it, and the answer should be the identity matrix, [[1, 0], [0, 1]]. If the determinant is 0, the tool says plainly that no inverse exists.
