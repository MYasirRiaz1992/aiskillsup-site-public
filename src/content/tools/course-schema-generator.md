---
id: TLS-0074
title: Course Schema Generator
slug: course-schema-generator
description: "Build valid Course JSON-LD for a class or training page in your browser, free and instant. Add the provider and duration and copy the ready schema."
category: seo-and-content-tools
subcategory: ""
topics: [schema, json-ld, course, seo, education]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: course-schema-generator
faq:
  - q: "What is Course schema?"
    a: "Course schema is a block of JSON-LD that tells search engines the name, description, provider and length of a course, so the course details can show in search results."
  - q: "How should I write the duration?"
    a: "Write a number and a unit, such as 6 weeks, 3 days or 2 months. The tool turns it into the standard form search engines expect, so 6 weeks becomes P6W."
  - q: "Who is the provider?"
    a: "The provider is the school, company or person that runs the course. The name you type becomes an Organization in the output."
  - q: "Does this tool check my live page?"
    a: "No. This tool only builds the JSON-LD from the fields you fill in. It does not read or check any live page."
  - q: "Does the tool save or send my text?"
    a: "No. The schema is built in your browser only, and nothing you type leaves your device."
---

A course page can carry structured data that tells search engines the course name, what it teaches, who provides it and how long it takes. This tool builds that structured data for you as JSON-LD, which is a small block of code you paste into your course page. The JSON-LD is the output of this tool. The tool does not check a live page, it only builds the code from the fields you fill in.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Type the course name, a short description, the provider name and the duration, such as 6 weeks. The JSON-LD appears in the output box as you type, and the bar shows how many of the four fields you have filled. Press Clear fields to empty every field and start again. Press Copy result to copy the JSON-LD, then paste it into your page. Press Download result to save it as a file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool builds one JSON object with the type Course. The name and description go in as plain text. The provider becomes an Organization with the name you typed. The duration is turned into a standard length, so 6 weeks becomes P6W, 3 days becomes P3D and 2 months becomes P2M. If the duration is written in another way, it is copied as written. The result is shown with two space indenting so it is easy to read, and every line is counted for the bar.

## Worked example

Fill in the name Complete English Grammar Course, the description A step by step course that teaches English grammar from the basics to advanced rules, the provider AISkillsUp Academy and the duration 6 weeks. The output is JSON-LD with the type Course, the provider as an Organization named AISkillsUp Academy and the timeRequired value P6W. All four fields are filled, and the output has 11 lines.

## What the result means

The result is a block of JSON-LD you can paste into your course page. When search engines read it, they can see the course name, what it teaches, who provides it and how long it takes without guessing from the page text. A complete result with the name and provider filled in is ready to use. If a field is empty, the tool leaves it out of the output, so check the output box and fill in any field that is missing before you copy it.
