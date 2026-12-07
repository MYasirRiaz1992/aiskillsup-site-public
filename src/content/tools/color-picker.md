---
id: TLS-0313
title: Color Picker
slug: color-picker
description: Pick any color and see its HEX, RGB and HSL values at once. Type a value in any box and the other boxes update to match it.
category: image-and-design-utilities
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: color-picker
faq:
  - q: "What is a HEX color value?"
    a: "It is a code of six digits after a hash sign, like #2563eb. The digits give the red, green and blue amounts of the color."
  - q: "What is the difference between RGB and HSL?"
    a: "RGB lists the red, green and blue amounts as numbers from 0 to 255. HSL lists the hue around the color wheel, the saturation percent, and the lightness percent. Both describe the same color."
  - q: "How do I use the HEX value in my own page?"
    a: "Copy the HEX value and paste it where a color is needed, such as in a style rule or a design tool. It works in most web pages and design apps."
  - q: "Why does the color change when I type a value?"
    a: "The tool updates all three boxes as soon as you type a valid value, so the swatch and the values always stay in step."
  - q: "What does hue 0 mean?"
    a: "Hue 0 is red on the color wheel. Hue 120 is green, hue 240 is blue, and hue 360 brings you back to red."
---

Every color on a screen has a value, and designers use three common ways to write it down. HEX is a short code, RGB lists the red, green and blue amounts, and HSL lists the hue, saturation and lightness. This tool shows all three at once, so you can pick a color and copy the value you need.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

First, pick a color with the color box at the top, or type a HEX value in the HEX box. Next, watch the swatch and the three lines under it update as you change the color. You can also type an RGB value or an HSL value, and the other boxes update to match. Last, press Copy result to copy the HEX value, or press Download result to save all three values in a text file.

## The formula

A HEX value is a code of six digits after a hash sign, two digits each for red, green and blue. Each pair is a number from 0 to 255 written in base 16, so FF means 255 and 00 means 0. RGB writes those same three numbers as plain numbers from 0 to 255. HSL writes the same color a different way, with a hue from 0 to 360 degrees around the color wheel, a saturation percent, and a lightness percent. The tool turns one form into the others with simple maths, so all three always describe the same color.

## Worked example

Pick pure red with the Try an example button. The tool shows the swatch in red and the three values HEX #ff0000, RGB rgb(255, 0, 0) and HSL hsl(0, 100%, 50%). Red sits at hue 0 on the color wheel, with full saturation and half lightness. Change the hue to 120 and you get pure green, #00ff00.

## What the result means

The swatch shows the color itself, so you can see it at a glance. The HEX value is the one most web pages and design tools want, so copy it when you need to use the color somewhere else. The RGB and HSL values say the same thing in other forms, and they help when a tool asks for numbers instead of a code. If the values do not match the color you want, check that you typed the numbers in the right box.
