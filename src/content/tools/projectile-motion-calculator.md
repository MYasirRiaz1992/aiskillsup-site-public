---
id: TLS-0846
title: Projectile Motion Calculator
slug: projectile-motion-calculator
description: "Work out the range, height and flight time of a projectile from its launch speed and angle, using gravity of 9.81 metres per second squared."
category: calculator-tools
topics: [projectile, physics, motion, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: projectile-motion-calculator
faq:
  - q: "What angle gives the longest range?"
    a: "45 degrees gives the longest range on level ground, with no air drag. A lower angle gives a flatter path and a higher angle gives more height."
  - q: "Does the tool count air drag?"
    a: "No. The tool skips air drag. A real ball travels a little less far because air pushes back."
  - q: "What if the launch point is higher than the landing point?"
    a: "The tool assumes the launch and the landing are at the same height. It does not work for throws from a cliff or a hill."
  - q: "What units does the tool use?"
    a: "Metres per second for speed, degrees for the angle, metres for range and height, and seconds for flight time."
  - q: "Why must the angle be below 90 degrees?"
    a: "An angle of 90 degrees points straight up, so the object has no forward motion and the range is zero. Type an angle below 90 degrees."
---

Work out projectile motion. Type the launch speed in metres per second and the launch angle in degrees, and the tool shows the range, the height and the flight time.

## Try next

- {{link:TLS-0842}}
- {{link:TLS-0768}}

## How to use

Type the launch speed in metres per second and the launch angle in degrees. Press Work out projectile motion. The tool shows the range in metres, the maximum height in metres and the flight time in seconds. Press Try an example to work out the example for a launch at 20 metres per second and 45 degrees. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses gravity of 9.81 metres per second squared. It works out the range from the speed squared times the sine of twice the angle, divided by gravity, and the height from the speed squared times the square of the sine of the angle, divided by twice gravity. A launch at 20 metres per second and 45 degrees gives a range of about 40.77 metres and a height of about 10.19 metres.

## Worked example

Take a launch at 20 metres per second and 45 degrees. Square 20 to get 400. The sine of 90 degrees is 1, so divide 400 by 9.81 to get a range of about 40.77 metres. The sine of 45 degrees squared is 0.5, so multiply 400 by 0.5 and divide by 19.62 to get a height of about 10.19 metres.

## What the result means

The result tells you how far a thrown object travels and how high it rises before it lands, with no air drag. The range is longest at 45 degrees. A steeper angle gives more height but less range.
