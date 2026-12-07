---
id: TLS-0750
title: Recipe Scaler
slug: recipe-scaler
description: "Scale a recipe from original servings to desired servings. Type the servings and the amounts, and every amount is multiplied by the same scale factor."
category: food-and-cooking-tools
topics: [recipe, scaler, servings, cooking, baking]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: recipe-scaler
faq:
  - q: "How do I double a recipe?"
    a: "Set the desired servings to twice the original servings. A recipe for 4 servings scaled to 8 servings doubles every amount."
  - q: "How do I halve a recipe?"
    a: "Set the desired servings to half the original servings. A recipe for 8 servings scaled to 4 servings halves every amount."
  - q: "Does the tool scale all ingredients?"
    a: "Yes. Every amount in the recipe is multiplied by the same scale factor, so the taste and the balance stay the same."
  - q: "What if the scaled amount is not a round number?"
    a: "Round it to a number you can measure. Small changes in one ingredient will not change the recipe much."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you scale a recipe and the tool saves your inputs and the scaled amounts as a plain text file."
---

Scale a recipe from original servings to desired servings. Type the servings and the amounts in grams, and every amount is multiplied by the same scale factor.

## Try next

- {{link:TLS-0701}}
- {{link:TLS-0702}}

## How to use

Type the original servings and the desired servings, then type the flour, sugar and butter amounts in grams. Press Calculate. The tool shows the scale factor and the scaled amount for each ingredient, with a bar chart of the flour amount before and after scaling. Press Try an example to scale a recipe for 4 servings to 8 servings. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The scale factor is the desired servings divided by the original servings. Then each amount is multiplied by that factor. If the desired servings are twice the original servings, the factor is 2 and every amount doubles. If the desired servings are half the original servings, the factor is 0.5 and every amount halves.

## Worked example

Take a recipe for 4 servings with 200 g of flour. Scale it to 8 servings. The factor is 8 divided by 4, which is 2. Multiply 200 g by 2 and you get 400 g. So 200 g of flour becomes 400 g. Sugar of 100 g becomes 200 g, and butter of 50 g becomes 100 g.

## What the result means

The result is the new amount for each ingredient so the recipe serves the new number of people. Use it when you cook for more guests or fewer guests and want the same dish. Cooking time may still need a small change, because a larger dish can take longer to cook through.
