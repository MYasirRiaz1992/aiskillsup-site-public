---
id: TLS-0080
title: HowTo Schema Generator
slug: howto-schema-generator
description: Build valid HowTo JSON LD in your browser, free and instant. Type the name, description, total time and steps, then copy the code for your page.
category: seo-and-content-tools
subcategory: ""
topics: [seo, schema, howto, json ld, structured data]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: howto-schema-generator
faq:
  - q: "What is HowTo schema?"
    a: "HowTo schema is a block of structured data that describes the steps of a guide. Search engines can read it and may show the steps as a rich result on a search results page."
  - q: "What does the tool output?"
    a: "The tool outputs a JSON LD code block. That code is the output itself. The tool does not check a live page, and it does not send your text anywhere."
  - q: "How do I write the total time?"
    a: "Use the duration format, with PT at the start, then the number and the letter M for minutes or H for hours. PT30M means 30 minutes and PT1H30M means 1 hour and 30 minutes."
  - q: "How many steps do I need?"
    a: "You need at least 2 steps. A useful guide usually has 3 to 10 steps, with one clear action in each step."
  - q: "Where do I put the code on my page?"
    a: "Paste the code inside a script block in the head of your page, then test the page with a rich results test tool to confirm the code is valid."
---

A how to guide is easier to follow when each step is clear, and search engines can show those steps to readers before they even open the page. That only works if the steps are marked up as structured data. This tool builds that markup for you. You type the name of the guide, a short description, the total time and the steps, and the tool builds a valid HowTo JSON LD code block that you can copy and paste into your page.

## Try next

- {{link:TLS-0055}}
- {{link:TLS-0057}}

## How to use

Type the name of your guide in the first box, then type a short description of what the guide teaches. Type the total time, for example PT30M for 30 minutes. Then type each step on its own line in the steps box. The JSON LD output updates as you type, and the step count and the bar show how many steps you have. Press Clear form to empty all the boxes and start again. Press Copy result to copy the full JSON LD code, or press Download result to save it as a file. The code is built in your browser only, so your text never leaves your device.

## The logic

The tool takes the steps you type, one per line, and turns each line into a HowToStep object with its position in the list and the step text. It then wraps the name, the description, the total time and the step list in a HowTo object with the schema.org context. The output is printed with JSON.stringify using a 2 space indent, so the code is easy to read. Blank lines are ignored, so an empty line between two steps does not create an empty step. A guide is ready when it has a name and at least 2 steps.

## Worked example

Take the guide How to Make a Cup of Tea, with the description A simple guide to making a cup of tea at home, and the total time PT10M. Add these 5 steps, one per line: Boil fresh water in a kettle. Add a tea bag to a cup. Pour the hot water over the tea bag. Wait 3 minutes, then remove the tea bag. Add milk and sugar if you like. The tool shows a step count of 5 and the message Ready. The JSON LD output has the type HowTo, the name How to Make a Cup of Tea, the total time PT10M, and a step list with 5 HowToStep objects, numbered 1 to 5 in the same order.

## What the result means

A ready result means your JSON LD code is complete and has the shape search engines expect: a HowTo object with a name, a description, a total time and at least 2 steps. You can paste it into your page and test it. If the tool asks for a name, add the name of the guide. If it asks for more steps, add steps until you have at least 2. The tool builds the code only. It does not check a live page, so always test the finished page with a rich results test tool before you publish.
