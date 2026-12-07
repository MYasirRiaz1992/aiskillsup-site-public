---
id: TLS-0752
title: Nutrition Label Maker
slug: nutrition-label-maker
description: "Build a nutrition label from the nutrients you enter. Type protein, carbs, fat, sugar and salt, and get the calories and the full label at once."
category: food-and-cooking-tools
topics: [nutrition, label, calories, protein, food]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: nutrition-label-maker
faq:
  - q: "How are the calories worked out?"
    a: "Calories use 4 times protein plus 4 times carbs plus 9 times fat. Protein of 10 g, carbs of 20 g and fat of 5 g give 165 kcal."
  - q: "Why does fat give more calories than protein?"
    a: "Fat gives 9 kcal per gram, while protein and carbs give 4 kcal per gram. So the same weight of fat gives more than twice the calories."
  - q: "Does sugar add extra calories on top of carbs?"
    a: "No. Sugar is part of the carbs total, so its calories are already counted in the carbs. Sugar is shown on its own line so you can see how much of the carbs is sugar."
  - q: "What does the label show?"
    a: "The label shows calories, protein, carbs, fat, sugar and salt for the amount you typed."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you make a label and the tool saves your inputs and the full label as a plain text file."
---

Build a nutrition label from the nutrients you enter. Type the grams of protein, carbs, fat, sugar and salt, and the tool works out the calories and shows the full label.

## Try next

- {{link:TLS-0691}}
- {{link:TLS-0702}}

## How to use

Type the protein, carbs, fat, sugar and salt in grams. Press Calculate. The tool shows the calories and the full label with calories, protein, carbs, fat, sugar and salt, with a bar chart of the nutrients. Press Try an example to make a label with protein of 10 g, carbs of 20 g and fat of 5 g. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

Calories use 4 times protein plus 4 times carbs plus 9 times fat. Protein gives 4 kcal per gram, carbs give 4 kcal per gram, and fat gives 9 kcal per gram. Sugar is part of the carbs total, so it adds no extra calories on top of the carbs. Salt adds no calories.

## Worked example

Take protein of 10 g, carbs of 20 g and fat of 5 g. Protein gives 4 times 10, which is 40 kcal. Carbs give 4 times 20, which is 80 kcal. Fat gives 9 times 5, which is 45 kcal. Add 40, 80 and 45 and you get 165 kcal.

## What the result means

The result is a simple nutrition label for the food amount you typed. Use it to see how much energy a food gives and how the protein, carbs and fat compare. A food high in fat will show more calories for the same weight, and a food high in protein will show more protein on the label. The numbers come from the amounts you type, so check them against the pack or the recipe.
