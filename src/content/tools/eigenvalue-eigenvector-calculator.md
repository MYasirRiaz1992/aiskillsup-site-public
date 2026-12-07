---
id: TLS-1320
title: Eigenvalue and Eigenvector Calculator
slug: eigenvalue-eigenvector-calculator
description: "Find the eigenvalues and unit eigenvectors of a 2 by 2 matrix. Enter the four entries and get each eigenvalue with its matching unit eigenvector."
category: all-mathematics-tools
topics: [eigenvalues, eigenvectors, matrices, linear algebra, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: eigenvalue-eigenvector-calculator
faq:
  - q: "What is an eigenvalue?"
    a: "An eigenvalue is a number lambda such that multiplying a vector by the matrix only stretches that vector by lambda, without changing its direction. That vector is the matching eigenvector."
  - q: "Why does this tool only work with 2 by 2 matrices?"
    a: "This tool is built for 2 by 2 matrices only. Larger matrices need longer working, so enter a 2 by 2 matrix here and use a matrix tool built for bigger sizes for the rest."
  - q: "What does a unit eigenvector mean?"
    a: "A unit eigenvector has length 1. The tool scales each eigenvector so its length is 1, which makes it easy to compare eigenvectors from different matrices."
  - q: "What happens if the eigenvalues are complex?"
    a: "This tool covers real eigenvalues only. If the discriminant is below zero, the eigenvalues are complex numbers, and the tool says so plainly instead of giving a wrong answer."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

An eigenvalue tells you how a matrix stretches space along one direction, and the matching eigenvector points along that direction. For a 2 by 2 matrix, there are two eigenvalues, and each one has its own unit eigenvector. This calculator works with 2 by 2 matrices only, and it finds both eigenvalues from the characteristic equation, then finds a unit eigenvector for each one. If the eigenvalues turn out to be complex numbers, the tool says so plainly, because it covers real eigenvalues only.

## Try next

- {{link:TLS-0438}}
- {{link:TLS-0406}}

## How to use

Type the four entries of your matrix into the boxes, a at the top left, b at the top right, c at the bottom left and d at the bottom right. Press Calculate eigenvalues and read the answer under the buttons. The answer lists the trace and the determinant, then each eigenvalue with its matching unit eigenvector. The bars below the answer compare the two eigenvalues by size. Press Try an example to test the matrix with 2 and 3 on the diagonal, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

First the tool works out the trace, which is a plus d, and the determinant, which is a times d minus b times c. The eigenvalues come from the characteristic equation, and they are the trace plus or minus the square root of the discriminant, all divided by 2, where the discriminant is the trace squared minus 4 times the determinant. If the discriminant is below zero, the square root is not a real number, so the eigenvalues are complex and the tool stops there. For a real eigenvalue lambda, the eigenvector solves the equation given by the matrix minus lambda times the identity matrix, and the tool picks a simple vector from that equation, then scales it to length 1.

## Worked example

Enter a as 2, b as 0, c as 0 and d as 3, then press Calculate eigenvalues. The trace is 5 and the determinant is 6. The discriminant is 25 minus 24, which is 1, so the square root is 1. The eigenvalues are 5 plus 1 over 2, which is 3, and 5 minus 1 over 2, which is 2. The unit eigenvector for eigenvalue 2 is (1, 0), because the matrix stretches the x direction by 2, and the unit eigenvector for eigenvalue 3 is (0, 1), because it stretches the y direction by 3.

## What the result means

Each eigenvalue tells you how much the matrix stretches vectors along its matching eigenvector. A large eigenvalue means a strong stretch in that direction, a small eigenvalue means a weak stretch, and a negative eigenvalue means the direction flips as well as stretches. The unit eigenvectors show the two directions that stay fixed in direction under the matrix. If the two eigenvalues are close together, the stretch is nearly the same in both directions, and if they are far apart, one direction is stretched much more than the other.
