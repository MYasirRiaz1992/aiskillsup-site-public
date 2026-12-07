---
id: TLS-1355
title: Related Rates Problem Solver
slug: related-rates-problem-solver
description: "Solve related rates problems step by step for the sliding ladder and the growing sphere. Enter the known values and get the unknown rate."
category: all-mathematics-tools
topics: [related rates, calculus, sliding ladder, sphere volume, derivatives]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: related-rates-problem-solver
faq:
  - q: "What is a related rates problem?"
    a: "It is a calculus problem where two or more quantities change with time, and you use a formula that links them to find one rate from another rate you know."
  - q: "How does the sliding ladder problem work?"
    a: "The ladder, the wall and the ground form a right triangle, so x squared plus y squared equals the ladder length squared. Differentiate both sides with respect to time to link the two speeds."
  - q: "Why is the top speed negative?"
    a: "The top moves down while the bottom moves away, so the height y gets smaller with time. The negative sign shows the decrease, and the speed down is the size of the number."
  - q: "How does the sphere problem work?"
    a: "The volume is 4 over 3 pi r cubed. Differentiate with respect to time to get dV over dt equals 4 pi r squared times dr over dt, then put in the radius and the radius rate."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Related rates problems ask how fast one quantity changes when another quantity changes. The classic case is a ladder sliding down a wall: the bottom moves away from the wall, so the top must slide down. Another common case is a sphere that grows: as the radius grows, the volume grows too. This solver works through both cases and shows the formula and the steps, so you can see where each number comes from.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-1339}}

## How to use

Choose the problem: Sliding ladder or Growing sphere volume. For the ladder, type the ladder length, the bottom distance from the wall and the bottom speed. For the sphere, type the radius and the rate of change of the radius. Press Calculate answer and read the answer under the buttons. Press Try an example to test the ladder with length 10, bottom distance 6 and bottom speed 1, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For the ladder, the wall, the ground and the ladder form a right triangle, so x squared plus y squared equals L squared, where x is the bottom distance, y is the top height and L is the ladder length. Differentiate with respect to time to get 2x dx over dt plus 2y dy over dt equals 0, so dy over dt equals minus x over y times dx over dt. First find y from the triangle, then use this formula. For the sphere, the volume is V equals 4 over 3 pi r cubed, so dV over dt equals 4 pi r squared times dr over dt.

## Worked example

Take a ladder 10 m long with the bottom 6 m from the wall and moving away at 1 m per second. First find the top height: y squared equals 100 minus 36, which is 64, so y is 8 m. Then dy over dt equals minus 6 over 8 times 1, which is minus 0.75 m per second. The minus sign means the height falls, so the top moves down at 0.75 m per second. For a sphere, take a radius of 3 m growing at 0.5 m per second. Then dV over dt equals 4 pi times 9 times 0.5, which is about 56.5487 cubic metres per second.

## What the result means

The answer is a rate of change with units. For the ladder, a negative top speed means the top slides down, and its size is the speed down the wall. A larger bottom distance gives a faster fall, because the ladder is closer to flat. For the sphere, the volume rate is positive when the radius grows and negative when the radius shrinks, and it grows with the square of the radius, so a large sphere gains volume much faster than a small one at the same radius rate.
