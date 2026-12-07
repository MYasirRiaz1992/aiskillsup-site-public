---
id: TLS-1376
title: Vector Calculus Field Generator
slug: vector-calculus-field-generator
description: "Work out the divergence and curl of simple polynomial vector fields at any point, with clear steps that show each partial derivative."
category: all-mathematics-tools
topics: [vector calculus, divergence, curl, vector fields, partial derivatives]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: vector-calculus-field-generator
faq:
  - q: "What is a vector field?"
    a: "A vector field gives a vector at every point in space, like the wind speed and direction at every place on a map. It is written as F equals (Fx, Fy, Fz), with one component for each direction."
  - q: "What is divergence?"
    a: "Divergence is a single number at a point. It measures how much the field spreads out from that point. A positive value means flow outward, a negative value means flow inward, and zero means the flow in and out balances."
  - q: "What is curl?"
    a: "Curl is a vector at a point. It measures how much the field turns around that point. A curl of zero means no local turning, and a nonzero curl points along the axis of the turning."
  - q: "Which fields can this tool handle?"
    a: "Simple polynomial fields in x, y and z, such as x, y, x times y, x squared and 2x. It does not handle sine, cosine, exponential or other functions."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A vector field describes flow, force or movement at every point, and two numbers describe what it does locally. Divergence tells you whether the field spreads out or gathers in at a point, and curl tells you whether it turns around that point. This generator works out both for simple polynomial fields, with the partial derivatives shown, so you can follow each step.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0407}}

## How to use

Type the Fx, Fy and Fz components as polynomials in x, y and z, for example x, y and 0. Type the x, y and z values of the point, choose Divergence, Curl, or Divergence and curl, then press Calculate answer and read the answer under the buttons. Press Try an example to test the field F equals (x, y) at (1, 2), or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Divergence is the sum of three partial derivatives: the derivative of Fx with respect to x, plus the derivative of Fy with respect to y, plus the derivative of Fz with respect to z. Curl is a vector with three parts: the derivative of Fz with respect to y minus the derivative of Fy with respect to z, the derivative of Fx with respect to z minus the derivative of Fz with respect to x, and the derivative of Fy with respect to x minus the derivative of Fx with respect to y. Each partial derivative treats the other letters as constants, so the derivative of x squared with respect to x is 2x, and the derivative of x times y with respect to x is y.

## Worked example

Take the field F equals (x, y, 0) at the point (1, 2). The derivative of Fx, which is x, with respect to x is 1. The derivative of Fy, which is y, with respect to y is 1. The derivative of Fz, which is 0, with respect to z is 0. Adding them gives a divergence of 2. The curl is (0, 0, 0), because none of the components turn around the point.

## What the result means

A positive divergence means the field flows out of the point like water from a source, and a negative divergence means it flows in like water into a drain. Zero divergence means as much flows in as flows out. A nonzero curl means the field swirls around the point, and its direction follows the right hand rule, with fingers curling in the direction of the flow and the thumb pointing along the curl. A zero curl means there is no local swirl, even if the field itself is strong.
