---
id: TLS-1359
title: Second Order Linear ODE Solver
slug: second-order-linear-ode-solver
description: "Solve a constant coefficient second order linear equation a y double prime plus b y prime plus c y equals zero, and use initial values to find C1 and C2."
category: all-mathematics-tools
topics: [differential equations, second order ODE, characteristic equation, initial value problem, calculus]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: second-order-linear-ode-solver
faq:
  - q: "What is a second order linear ODE?"
    a: "It is an equation that links a function y with its first and second derivatives, in the form a y double prime plus b y prime plus c y equals zero, where a, b and c are constants."
  - q: "What is the characteristic equation?"
    a: "It is the quadratic a r squared plus b r plus c equals zero. Its roots decide the form of the solution: two real roots, one repeated root, or a pair of complex roots."
  - q: "What happens with two different real roots?"
    a: "The general solution is y equals C1 times e to the power r1 x plus C2 times e to the power r2 x, where r1 and r2 are the two roots."
  - q: "What happens with complex roots?"
    a: "The solution is y equals e to the power alpha x times C1 cos beta x plus C2 sin beta x, where alpha plus or minus beta i are the complex roots. It gives a wave that grows or decays."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A second order linear equation with constant coefficients appears in springs, circuits and many other systems that swing or decay. The answer depends on one quadratic, called the characteristic equation. Its roots tell you whether the solution is a sum of two exponentials, a repeated exponential, or a wave times an exponential. This solver finds the roots, writes the general solution, and uses the initial values y of 0 and y prime of 0 to find the constants C1 and C2.

## Try next

- {{link:TLS-1317}}
- {{link:TLS-1335}}

## How to use

Type the coefficients a, b and c of a y double prime plus b y prime plus c y equals 0, with a not zero. Type the initial values y of 0 and y prime of 0, then press Calculate answer and read the answer under the buttons. Press Try an example to solve y double prime minus 3 y prime plus 2 y equals 0 with y of 0 equals 1 and y prime of 0 equals 0, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Form the characteristic equation a r squared plus b r plus c equals 0 and work out the discriminant b squared minus 4 a c. If it is positive, there are two different real roots r1 and r2, and y equals C1 e to the power r1 x plus C2 e to the power r2 x. If it is zero, there is one repeated root r, and y equals C1 plus C2 x times e to the power r x. If it is negative, the roots are the complex pair alpha plus or minus beta i, and y equals e to the power alpha x times C1 cos beta x plus C2 sin beta x. Then use y of 0 and y prime of 0 to solve two simple equations for C1 and C2.

## Worked example

Solve y double prime minus 3 y prime plus 2 y equals 0. The characteristic equation is r squared minus 3 r plus 2 equals 0, which factors as r minus 1 times r minus 2, so the roots are 1 and 2. The general solution is y equals C1 e to the power x plus C2 e to the power 2 x. With y of 0 equals 1 and y prime of 0 equals 0, the equations are C1 plus C2 equals 1 and C1 plus 2 C2 equals 0, which give C1 equals 2 and C2 equals minus 1. So the particular solution is y equals 2 e to the power x minus e to the power 2 x.

## What the result means

The general solution is the full family of answers, with the constants C1 and C2 left free. The particular solution is the one member of that family that starts at the given initial values. Distinct real roots give growth or decay in two exponentials. A repeated root gives an exponential times a straight line factor. Complex roots give a wave whose size grows or shrinks with the exponential factor, and a negative alpha means the wave dies away with time.
