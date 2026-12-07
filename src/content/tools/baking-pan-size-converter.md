---
id: TLS-0766
title: Baking Pan Size Converter
slug: baking-pan-size-converter
description: "Work out the scale factor when you change baking pan size from the pan areas, so you can scale recipe amounts up or down with ease."
category: food-and-cooking-tools
topics: [baking, pan, cooking, recipe, kitchen]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: baking-pan-size-converter
faq:
  - q: "How is the scale factor worked out?"
    a: "The tool works out the area of each pan and divides the new pan area by the old pan area. That number is the scale factor for every ingredient amount."
  - q: "What is the area of a 9 inch round pan?"
    a: "A 9 inch round pan has an area of about 63.6 square inches. An 8 inch round pan has an area of about 50.3 square inches."
  - q: "What is the scale from an 8 inch round pan to a 9 inch round pan?"
    a: "The scale factor is about 1.27. Multiply every ingredient amount by 1.27, so 200 grams of flour becomes about 254 grams."
  - q: "Does baking time change too?"
    a: "Yes, a little. A bigger, shallower layer bakes faster and a smaller, deeper layer bakes slower, so check the cake a few minutes early and test it with a skewer."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves both pan areas and the scale factor as a plain text file."
---

Work out the scale factor when you change baking pan size, using the pan areas. Multiply every ingredient amount by the scale factor to fill the new pan the same way.

## Try next

- {{link:TLS-1538}}
- {{link:TLS-1537}}

## How to use

Pick the old pan shape and type its size in inches, then pick the new pan shape and type its size in inches. For a round pan the size is the diameter across the pan. For a square pan the size is the length of one side. Press Work out pan scale. The tool shows both pan areas in square inches and the scale factor. Press Try an example to change from an 8 inch round pan to a 9 inch round pan. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool works out the area of each pan. For a round pan the area is pi times the radius times the radius, where the radius is half the diameter. For a square pan the area is the side times the side. Then it divides the new pan area by the old pan area. That number is the scale factor. Multiply every ingredient amount by it.

## Worked example

Change from an 8 inch round pan to a 9 inch round pan. The 8 inch pan has a radius of 4 inches, so its area is pi times 4 times 4, which is about 50.3 square inches. The 9 inch pan has a radius of 4.5 inches, so its area is pi times 4.5 times 4.5, which is about 63.6 square inches. Divide 63.6 by 50.3 and you get about 1.27. So multiply every amount by 1.27.

## What the result means

The scale factor tells you how much more or less batter you need. A factor over 1 means the new pan is bigger, so you need more of every ingredient. A factor under 1 means the new pan is smaller, so you need less. If the factor is near 1, the pans are close in size and you can use the recipe as it is. Remember the baking time may shift a little, so check the bake a few minutes early.
