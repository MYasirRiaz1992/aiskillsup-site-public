---
id: TLS-0314
title: Color Converter
slug: color-converter
description: "Convert a colour between hex, rgb, hsl and hsv in your browser. Pick a colour, see every format at once, and copy or save the result as text."
category: image-and-design-utilities
subcategory: ""
topics: [color, converter, hex, rgb, hsl, hsv]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: color-converter
faq:
  - q: "What does the Color Converter do?"
    a: "It changes one colour between hex, rgb, hsl and hsv. You pick a colour or type a hex value, and the tool shows all four formats at once."
  - q: "Does my colour leave my browser?"
    a: "No. The work happens in your browser and nothing is sent anywhere. The colour is changed on your own device."
  - q: "What is the hex value for pure red?"
    a: "Pure red is #ff0000. That is rgb(255, 0, 0), hsl(0, 100%, 50%) and hsv(0, 100%, 100%)."
  - q: "What happens if I type a hex value that is not valid?"
    a: "The tool shows a plain message and asks you to type a hex colour such as #ff0000. It does not crash and it does not show a wrong result."
  - q: "Can I copy or save the result?"
    a: "Yes. Press Copy result to copy all four formats, or Download result to save them as a text file on your device."
---

Colours come in many formats, and design tools often need a different one. This tool changes a colour between hex, rgb, hsl and hsv in your browser, and shows every format at once. The work happens in your browser and nothing is sent anywhere.

## Try next

- {{link:TLS-0315}}
- {{link:TLS-0297}}

## How to use

Pick a colour with the colour picker, or type a hex value such as #ff0000 in the hex box. The result updates at once, with the hex, rgb, hsl and hsv values and bars for the red, green and blue amounts. Press Try an example to see pure red changed into every format. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If you type a hex value that is not valid, the tool shows a plain message and asks you to type a valid hex colour.

## The logic

Hex writes a colour as three pairs of digits, one pair each for red, green and blue, on a scale from 0 to 255. RGB writes the same three numbers in plain form. HSL writes the colour as a hue angle from 0 to 360 degrees, plus saturation and lightness as percentages. HSV writes it as hue, saturation and value, where value is the brightest amount of the colour. The tool reads the three red, green and blue numbers first, then works out the hue, saturation, lightness and value from those numbers with the standard colour maths, so a change from one format to another and back gives the same colour.

## Worked example

Press Try an example. The sample colour is pure red, #ff0000. The result is rgb(255, 0, 0), hsl(0, 100%, 50%) and hsv(0, 100%, 100%). Pure green, #00ff00, is hsl(120, 100%, 50%), and pure blue, #0000ff, is hsl(240, 100%, 50%). If you change red back from hsl(0, 100%, 50%) to hex, you get #ff0000 again, so the round trip keeps the same colour.

## What the result means

The four lines are the same colour written in four ways, so you can copy the one your design tool needs. The bars show how much red, green and blue the colour holds, and the hue, saturation and lightness as percentages. If the result looks wrong, check the hex value you typed: it must start with # and hold six digits, or three digits that the tool expands, with only the digits 0 to 9 and the letters a to f.
