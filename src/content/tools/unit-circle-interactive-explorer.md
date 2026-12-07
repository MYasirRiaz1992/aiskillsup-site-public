---
id: TLS-1373
title: Unit Circle Interactive Explorer
slug: unit-circle-interactive-explorer
description: "Explore the unit circle at any angle. Read cos, sin and tan, see the angle in radians, and watch the point move around the circle as the angle changes."
category: all-mathematics-tools
topics: [unit circle, trigonometry, sine, cosine, radians]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: unit-circle-interactive-explorer
faq:
  - q: "What is the unit circle?"
    a: "The unit circle is a circle of radius 1 centred at the origin. At any angle, the point on the circle has coordinates (cos, sin), so cos is the x value and sin is the y value."
  - q: "What are cos and sin at 30 degrees?"
    a: "At 30 degrees cos is about 0.8660 and sin is 0.5. The point on the unit circle is (0.8660, 0.5), and the angle in radians is about 0.5236."
  - q: "What is tan on the unit circle?"
    a: "Tan is sin divided by cos. It is the slope of the radius line. Where cos is zero, at 90 and 270 degrees, tan is not defined."
  - q: "How do degrees and radians relate?"
    a: "A full turn is 360 degrees, which is 2 pi radians. To change degrees to radians, multiply by pi and divide by 180. So 30 degrees is about 0.5236 radians."
  - q: "Why is the point at 0 degrees (1, 0)?"
    a: "At 0 degrees the radius points straight to the right, so the point is one unit right and zero units up. That gives cos 0 equal to 1 and sin 0 equal to 0."
---

The unit circle turns trigonometry into a picture. It is a circle of radius 1 centred at the origin, and at any angle the point on the circle has coordinates (cos, sin). That one fact gives you cos, sin and tan for every angle, and it shows why sin and cos always stay between minus 1 and 1. This explorer lets you type any angle, or drag the slider, and watch the point move around the circle.

## Try next

- {{link:TLS-0480}}
- {{link:TLS-0405}}

## How to use

Type an angle in degrees, or drag the angle slider. Press Calculate answer and read cos, sin, tan and the angle in radians under the buttons. Press Try an example to explore 30 degrees, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool turns your angle into radians by multiplying by pi and dividing by 180, and it also folds the angle into the range 0 to 360 degrees, since a full turn brings you back to the same point. Cos is the x coordinate of the point on the unit circle and sin is the y coordinate. Tan is sin divided by cos, so it is the slope of the radius line. Where cos is zero, at 90 and 270 degrees, tan has no value and the tool says so.

## Worked example

Explore the unit circle at 30 degrees. In radians that is 30 times pi divided by 180, which is about 0.5236. Cos 30 is about 0.8660 and sin 30 is 0.5, so the point on the circle is (0.8660, 0.5). Tan 30 is sin divided by cos, 0.5 divided by 0.8660, which is about 0.5774. On the picture the point sits in the first quadrant, closer to the x axis than to the y axis, which matches cos being larger than sin.

## What the result means

The result tells you exactly where the angle points on the unit circle. The sign of cos tells you whether the point is left or right of the centre, and the sign of sin tells you whether it is above or below. In the first quadrant both are positive, in the second cos is negative, in the third both are negative, and in the fourth sin is negative. If tan is missing, the angle points straight up or straight down, where the radius line is vertical and its slope has no value.
