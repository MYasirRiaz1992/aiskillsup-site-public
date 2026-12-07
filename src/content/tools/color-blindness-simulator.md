---
id: TLS-0320
title: Color Blindness Simulator
slug: color-blindness-simulator
description: "See how a colour or a picture looks with protanopia, deuteranopia or tritanopia in your browser. Pick a colour or image and compare the result."
category: image-and-design-utilities
subcategory: ""
topics: [color, blindness, simulator, accessibility, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: color-blindness-simulator
faq:
  - q: "What does the Color Blindness Simulator do?"
    a: "It shows how a colour or a picture looks to a person with protanopia, deuteranopia or tritanopia, using the standard colour matrix for each type."
  - q: "Is this a medical test?"
    a: "No. The simulation is an approximation, not a medical test. It gives a rough idea of how colours may look, and it cannot diagnose colour blindness."
  - q: "Does my colour or picture leave my browser?"
    a: "No. The work happens in your browser and nothing is sent anywhere. The colour and the picture stay on your own device."
  - q: "Can I simulate a whole picture, not just one colour?"
    a: "Yes. Pick an image file as well as a colour, and the tool shows a simulated preview of the picture with the picked type."
  - q: "What happens if I pick a file that is not an image?"
    a: "The tool shows a plain message and asks you to pick an image file such as a JPG, PNG or WebP file. It does not crash."
---

Some people see colours differently, and a design that looks clear to one person may be hard to read for another. This tool shows how a colour or a picture looks with protanopia, deuteranopia or tritanopia, using the standard colour matrix for each type. The simulation is an approximation, not a medical test. The work happens in your browser and nothing is sent anywhere.

## Try next

- {{link:TLS-0315}}
- {{link:TLS-0297}}

## How to use

Pick a colour with the colour picker, or type a hex value such as #ff0000 in the hex box. Pick protanopia, deuteranopia or tritanopia from the list. The result updates at once, with the original colour and the simulated colour, plus bars for the red, green and blue amounts. You can also pick an image file, and the tool shows a simulated preview of that picture. Press Try an example to see pure red with protanopia. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear.

## The logic

The tool uses the standard Machado matrix for each type. A matrix is a small table of numbers that mixes the red, green and blue amounts into new amounts. For protanopia the first row is 0.567, 0.433 and 0, so the new red is 0.567 times the old red plus 0.433 times the old green. The same rule runs for green and blue with their own rows, and for the other two types with their own tables. For a picture, the tool runs the same maths on every pixel in the browser.

## Worked example

Press Try an example. The colour is pure red, rgb(255, 0, 0). With protanopia it becomes rgb(145, 142, 0), because 0.567 times 255 is 145 and 0.558 times 255 is 142. With deuteranopia the same red becomes rgb(159, 179, 0). With tritanopia it becomes rgb(242, 0, 0), which stays close to red, because tritanopia changes blue and yellow most.

## What the result means

The two swatches show the colour before and after the simulation, side by side. If the two colours look almost the same, a person with that type may find it hard to tell them apart, so do not use those two colours alone to carry meaning in a design. Add a label, a shape or a pattern as well as colour, so the meaning stays clear. If the simulated colour looks very different, the pair is easier to tell apart, but remember this is only an approximation, not a medical test.
