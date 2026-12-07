---
id: TLS-0076
title: Recipe Schema Generator
slug: recipe-schema-generator
description: Build valid Recipe JSON-LD for a food blog or recipe page in your browser. Type the ingredients and steps, then copy the ready to paste code.
category: seo-and-content-tools
subcategory: ""
topics: [seo, schema, recipe, json-ld, structured data]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: recipe-schema-generator
faq:
  - q: "What is Recipe schema?"
    a: "Recipe schema is a small block of JSON-LD code that tells search engines about a recipe. It lists the name, times, servings, ingredients and steps in a form search engines can read."
  - q: "How do I write the times?"
    a: "Use the ISO 8601 form. PT15M means 15 minutes, PT30M means 30 minutes and PT1H means 1 hour. Type the value just like that in the time field."
  - q: "How many steps do I need?"
    a: "You need at least 2 steps. Each step goes on its own line, and the tool turns every line into one HowToStep block in the code."
  - q: "Does the tool check my live page?"
    a: "No. The tool builds JSON-LD from the fields you fill in. It does not check a live page, and it does not read any page on your site."
  - q: "Does the tool save or send my recipe?"
    a: "No. The JSON-LD is built in your browser only, and your text never leaves your device."
---

A recipe page with plain text alone leaves search engines guessing about the ingredients, the times and the steps. Recipe schema turns that same recipe into structured data, so search engines can read each part of it clearly. This tool builds that JSON-LD code for you from the fields you fill in. The JSON-LD is the output. The tool does not check a live page.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0058}}

## How to use

Fill in the recipe name, a short description, the prep time and cook time in ISO 8601 form such as PT15M, the number of servings, the ingredients with one ingredient per line, and the steps with one step per line. The JSON-LD updates with every keystroke, so there is no button to press. The result tells you how many fields you filled in and how many lines the output has. Press Clear form to empty all the fields and start again. Press Copy result to copy the full JSON-LD, which you can paste into your page. Press Download result to save the code as a JSON file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool builds a plain object with the context set to schema.org and the type set to Recipe. Each ingredient line becomes one entry in the recipeIngredient list. Each step line becomes one HowToStep object in the recipeInstructions list, so the order of your lines is the order of the steps. The description, prep time, cook time and servings are added only when you fill them in. The servings value is stored as recipeYield. The output is written with JSON.stringify using a 2 space indent, so the code is easy to read.

## Worked example

Take a simple tomato pasta recipe. Fill in the name Tomato Pasta, the description "A quick and simple tomato pasta for busy weeknights.", the prep time PT15M, the cook time PT20M, the servings 4, four ingredient lines starting with 400 g pasta, and three step lines starting with "Boil the pasta in salted water until soft." The tool builds JSON-LD with the @type Recipe, a recipeIngredient list of 4 items, and a recipeInstructions list of 3 HowToStep objects. All 7 fields are filled, and the output is ready to copy.

## What the result means

A ready result means the JSON-LD is complete and valid as text, and you can paste it into your page. A message that asks you to add a field means a required field is empty, so fill it in and the output will update. A message about the steps means you typed fewer than 2 steps, so add another line. The tool only builds the code. It does not promise that search engines will show a rich recipe result for your page, because that choice belongs to the search engine.
