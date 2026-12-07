---
id: TLS-0326
title: Color Name Finder
slug: color-name-finder
description: "Type a hex colour code and find the closest colour name from a list of 58 names in your browser. See the match, its hex code and the RGB values."
category: image-and-design-utilities
subcategory: ""
topics: [color, name, hex, design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: color-name-finder
faq:
  - q: "What does the Color Name Finder do?"
    a: "It takes a hex colour code and finds the closest colour name from a fixed list of 58 names. You type the code, and the tool shows the name, its hex code and the RGB values."
  - q: "Is the name it shows the official name of my colour?"
    a: "No. The name is the closest match from the list, not an official name. Your colour may sit between two names, and the tool picks the nearest one by colour distance."
  - q: "What hex codes can I type?"
    a: "Use 6 hex digits, with or without a hash sign, for example FF0000 or #FF0000. You can also use 3 digits, for example F00, and the tool expands it to FF0000."
  - q: "Does my colour leave my browser?"
    a: "No. All the work happens in your browser on your own device, and nothing is sent anywhere. The list of names is built into the tool."
  - q: "What happens if I type a code that is not valid?"
    a: "The tool shows a plain message that the code is not valid and asks you to use 6 hex digits. It does not crash and it does not show a wrong name."
---

You know the hex code of a colour, but you do not know what to call it. This tool finds the closest colour name from a fixed list of 58 names in your browser. All the work happens in your browser, and nothing is sent anywhere.

## Try next

- {{link:TLS-0315}}
- {{link:TLS-0314}}

## How to use

Type a hex code in the box, for example #FF0000, or pick a colour with the colour picker. The result updates at once, with the closest name, its hex code and the RGB values. The bars below show the red, green and blue amounts in your colour. Press Try an example to see #FF0000 matched to Red. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again, or press Escape on your keyboard to clear. If you type a code that is not valid, the tool shows a plain message and asks you to use 6 hex digits.

## The logic

The tool reads the red, green and blue amounts in your hex code. It then works out the distance in RGB space from your colour to each of the 58 names in its fixed list, using the plain distance rule for three numbers. The name with the smallest distance wins. The distance is the square root of the sum of the squared gaps in red, green and blue. That is why a colour close to pure red matches Red, while a colour halfway between two names matches the nearer one.

## Worked example

Press Try an example. The hex code is #FF0000. Its RGB values are 255, 0 and 0. The closest name in the list is Red, with the hex code #FF0000 and a distance of 0, because it is an exact match. Try #0000FF next and you get Blue. Try #FFFFFF and you get White, #000000 gives Black, #00FF00 gives Lime, #FFFF00 gives Yellow, and #FFA500 gives Orange.

## What the result means

The name is the closest match from the list, not an official name. The hex code next to it is the hex code of that named colour, which may differ a little from the code you typed. The RGB values are the red, green and blue amounts in the code you typed. The distance number tells you how close the match is: 0 is an exact match, and a larger number means your colour sits further from the named colour. If the name feels wrong, look at the distance and try a code a little closer to the name you had in mind.
