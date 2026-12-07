---
id: TLS-0137
title: Pricing Table Code Generator
slug: pricing-table-code-generator
description: Build a pricing table from plan names and prices, see a live preview, then copy or download the HTML and CSS code for your site.
category: web-development-tools
subcategory: ""
topics: [pricing table, html, css, plans, code generator, web design]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: pricing-table-code-generator
faq:
  - q: "How do I add a plan?"
    a: "Type one plan per line as Name, Price. For example, type Pro, $9 per month to add a plan called Pro that costs $9 per month."
  - q: "What are the features for?"
    a: "The features are the list of things each plan includes, such as 5 pages or email support. Every plan shows the same feature list."
  - q: "What does the featured plan do?"
    a: "The featured plan is the one you want visitors to notice most, often the middle plan. It gets a thicker blue border and a light blue background."
  - q: "What is in the code I copy?"
    a: "The code has two parts. The HTML for the plan cards with names, prices and features, and the CSS that lays them out in a grid."
  - q: "Does the tool save or send my plans?"
    a: "No. The code is built in your browser only, and your plan names and prices never leave your device."
---

A pricing table shows your plans side by side so visitors can compare them and pick one. Each plan has a name, a price and a short list of features, and one plan is often marked as the best choice. Writing the HTML and CSS for the table by hand means repeating the same card markup for each plan, which is slow and easy to mistype. This tool builds the full code from the plans you type, shows a live preview, and lets you copy or download the result.

## Try next

- {{link:TLS-0099}}
- {{link:TLS-0116}}

## How to use

Type one plan per line as Name, Price, such as Pro, $9 per month. Type the features, one per line, and they appear in every plan card. Type the number of the featured plan, 1 for the first plan, 2 for the second, and so on. The preview below updates as you type, and the code box holds the full HTML and CSS. Press Copy result to copy it, or Download result to save it as a text file. Press Try an example to load three sample plans. Press Clear to go back to the starting plans. Your plans stay on your own device the whole time, because the tool runs in your browser only.

## The logic

Each plan line is split at the first comma. The part before the comma becomes the plan name, and the part after it becomes the price. If a line has no comma, the plan is listed as Free. Each feature line becomes one item in the list inside every plan card. The featured plan number picks which card gets the featured class, and the CSS gives that card a thicker blue border and a light blue background. The CSS lays the cards out in a grid that fits as many cards per row as the screen allows, so the table works on a phone too. Empty lines are skipped, and if a box is empty the tool uses three starting plans and three starting features.

## Worked example

Type these three plans, one per line: Starter at $0, Growth at $15 per month, and Business at $49 per month. Type these four features, one per line: 10 pages, Priority support, Free updates, Custom domain. Set the featured plan number to 2, so Growth is the featured plan. The tool builds 3 plan cards with 4 features in each, 52 lines of code in total. The Growth card has a thicker blue border and a light blue background. The CSS for the featured card looks like this:

```css
.plan.featured {
  border: 2px solid #2563eb;
  background: #eff6ff;
}
```

## What the result means

The code box holds everything you need to add a pricing table to a page: the HTML for the plan cards with names, prices and features, and the CSS that lays them out in a grid. Paste both parts into your page. The bars below the code show how many plans you have, how many features each plan has, and the total lines of code, so you can see at a glance how big the result is. If you add a fourth plan, the grid fits it in, and if the featured number is past the last plan, the tool moves it back to the last plan.
