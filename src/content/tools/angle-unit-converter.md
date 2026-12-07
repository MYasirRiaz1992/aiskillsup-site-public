---
id: TLS-1405
title: Angle Unit Converter
slug: angle-unit-converter
description: "Convert angles between degrees, radians, gradians, turns, arcminutes and arcseconds, with clear results and a simple comparison, free in your browser."
category: converter-tools
topics: [angle, degrees, radians, gradians, conversion, maths]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: angle-unit-converter
faq:
  - q: "How many radians are in 180 degrees?"
    a: "180 degrees is pi radians, about 3.1416 radians. A half turn is pi radians, and a full turn is 2 pi radians, about 6.2832 radians."
  - q: "How many gradians are in 90 degrees?"
    a: "90 degrees is 100 gradians. A full circle is 400 gradians, so one gradian is 0.9 degrees."
  - q: "What is a radian?"
    a: "A radian is the angle you get when the arc length is the same as the radius of the circle. There are 2 pi radians in a full circle, about 6.2832 radians."
  - q: "Can angles be negative?"
    a: "Yes. A negative angle means a turn in the opposite direction, clockwise instead of anticlockwise. The tool converts negative angles the same way as positive ones."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Angles are measured in different units in different subjects. School maths and everyday work use degrees, higher maths and programming use radians, and some surveying work uses gradians. A full circle is 360 degrees, about 6.2832 radians, 400 gradians, or 1 turn, and each unit is useful in its own place. This converter changes an angle from one unit to another, so you can use the number in the form your work needs.

## Try next

- {{link:TLS-0438}}
- {{link:TLS-0406}}

## How to use

Type the angle in the first box, pick the unit it is in from the first list, then pick the unit you want from the second list. Press Convert angle and read the answer under the buttons. The bars below the answer show the same angle in degrees, radians, gradians and turns, so you can compare the units at a glance. Press Try an example to convert 180 degrees to radians, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Every unit is stored as its size in degrees. A radian is 180 divided by pi degrees, about 57.2958 degrees. A gradian is 0.9 degrees. A turn is 360 degrees. An arcminute is one sixtieth of a degree, and an arcsecond is one thirty six hundredth of a degree. To convert, the tool first changes the amount into degrees, then divides by the size of the target unit in degrees. The answer is rounded to four decimal places.

## Worked example

Enter 180 as the angle, pick Degrees as the from unit, and pick Radians as the to unit, then press Convert angle. The tool shows 180 degrees = 3.1416 radians. You can check the answer: 180 times pi divided by 180 is pi, and pi is 3.14159265, which rounds to 3.1416. As a second check, enter 90 degrees and convert it to gradians, and the tool shows 100 gradians, because 90 divided by 0.9 is 100.

## What the result means

The result tells you the same angle written in the unit you picked, so you can use it in a formula, a drawing, or a program that expects that unit. If the number looks very different from the one you typed, that is normal: the same angle is 180 in degrees but only 3.1416 in radians, because a radian is a much larger unit. The bars help here, because they show the same angle in four units side by side. The result is exact for the number you typed, and it assumes the standard sizes of the units, which never change.
