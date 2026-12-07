---
id: TLS-0082
title: Person Schema Generator
slug: person-schema-generator
description: Build valid Person JSON LD in your browser, free and instant. Type the name and job title, add a website and social profiles, then copy the code.
category: seo-and-content-tools
subcategory: ""
topics: [seo, schema, person, json ld, structured data]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: person-schema-generator
faq:
  - q: "What is Person schema?"
    a: "Person schema is a block of structured data that describes a real person. Search engines can read it and may show the name, job title and social profiles in search results."
  - q: "What does the tool output?"
    a: "The tool outputs a JSON LD code block. That code is the output itself. The tool does not check a live page, and it does not send your text anywhere."
  - q: "Do I have to add a website and social profiles?"
    a: "No. The website and the social profile boxes are optional. The tool leaves them out of the code when you leave them empty."
  - q: "How do I add social profiles?"
    a: "Type each social profile address on its own line, for example one line for Facebook and one line for Twitter. Each line becomes one entry in the sameAs list."
  - q: "Where do I put the code on my site?"
    a: "Paste the code inside a script block in the head of your about page or home page, then test the page with a rich results test tool to confirm the code is valid."
---

When a reader searches for an author or a teacher, search engines show a better result if they know who that person is. A name, a job title and a list of official social profiles can appear in a knowledge panel, but only if that information is marked up as structured data. This tool builds that markup for you. You type the name, the job title and a short description, add a website and social profiles if you have them, and the tool builds a valid Person JSON LD code block that you can copy and paste into your site.

## Try next

- {{link:TLS-0055}}
- {{link:TLS-0058}}

## How to use

Type the full name of the person in the first box, then type the job title, for example Content Writer. Type a short description of what the person does. The website box is optional, so type a personal website address there only if there is one. In the social profiles box, type each profile address on its own line. The JSON LD output updates as you type, and the count and the bar show how many social profiles you have added. Press Clear form to empty all the boxes and start again. Press Copy result to copy the full JSON LD code, or press Download result to save it as a file. The code is built in your browser only, so your text never leaves your device.

## The logic

The tool builds a Person object with the schema.org context, the name, the job title and the description. It adds the website as the url field, but only when the website box is not empty. It adds a sameAs list only when at least one social profile is given. The output is printed with JSON.stringify using a 2 space indent, so the code is easy to read. Blank lines in the social profiles box are ignored, so an empty line does not create an empty profile. A schema is ready when it has a name.

## Worked example

Take the person Muhammad Yasir Riaz, with the job title Content Writer and the description A writer and teacher who creates simple free lessons about AI and digital skills. Add the website https://aiskillsup.blogspot.com and 2 social profiles, https://www.facebook.com/aiskillsup and https://twitter.com/aiskillsup. The tool shows a social profile count of 2 and the message Ready. The JSON LD output has the type Person, the name Muhammad Yasir Riaz, the jobTitle Content Writer, the url, and a sameAs list with exactly those 2 profile addresses, in the same order.

## What the result means

A ready result means your JSON LD code is complete and has the shape search engines expect: a Person object with a name, a job title, a description and, when you gave them, a website and a sameAs list. You can paste it into your about page and test it. If the tool asks for a name, add the name of the person. If a profile is missing from the output, check that it is on its own line in the social profiles box. The tool builds the code only. It does not check a live page, so always test the finished page with a rich results test tool before you publish.
