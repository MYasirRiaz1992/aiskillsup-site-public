---
id: TLS-0077
title: Event Schema Generator
slug: event-schema-generator
description: Build valid Event JSON-LD for a workshop, concert or meetup in your browser. Fill in the date, venue and ticket price, then copy the ready to paste code.
category: seo-and-content-tools
subcategory: ""
topics: [seo, schema, event, json-ld, structured data]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: event-schema-generator
faq:
  - q: "What is Event schema?"
    a: "Event schema is a small block of JSON-LD code that tells search engines about an event. It names the event, the start and end time, the venue and the ticket price in a form search engines can read."
  - q: "What does a ticket price of 0 mean?"
    a: "A price of 0 means the event is free. The tool still adds an offers block with a price of 0, so search engines can see that no ticket is needed."
  - q: "What if my event has no ticket price?"
    a: "Leave the price field blank. The tool will leave the offers block out of the code, and the rest of the event details will still be complete."
  - q: "Does the tool check my live page?"
    a: "No. The tool builds JSON-LD from the fields you fill in. It does not check a live page, and it does not read any page on your site."
  - q: "Does the tool save or send my event details?"
    a: "No. The JSON-LD is built in your browser only, and your text never leaves your device."
---

An event page with plain text alone leaves search engines guessing about the date, the venue and the ticket price. Event schema turns those same details into structured data, so search engines can read each part of it clearly. This tool builds that JSON-LD code for you from the fields you fill in. The JSON-LD is the output. The tool does not check a live page.

## Try next

- {{link:TLS-0059}}
- {{link:TLS-0061}}

## How to use

Fill in the event name, the start date and time, the end date and time, the location name, the city, a short description and the ticket price. The price is optional, and a price of 0 means the event is free. The JSON-LD updates with every keystroke, so there is no button to press. The result tells you how many fields you filled in and how many lines the output has. Press Clear form to empty all the fields and start again. Press Copy result to copy the full JSON-LD, which you can paste into your page. Press Download result to save the code as a JSON file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool builds a plain object with the context set to schema.org and the type set to Event. The location is a Place with the venue name, and the city is stored as the address locality inside it. The start date and end date are copied as typed. The description is added only when you fill it in. When you give a ticket price, the tool adds an offers block with that price and the currency USD. A price of 0 still adds the offers block, because 0 means the event is free. When you leave the price blank, the offers block is left out. The output is written with JSON.stringify using a 2 space indent, so the code is easy to read.

## Worked example

Take a free workshop called AI Tools Workshop. Fill in the name AI Tools Workshop, the start 2026-12-20T10:00, the end 2026-12-20T12:00, the location name City Library Hall, the city Lahore, the description "A free hands on workshop that shows how to use AI tools for daily work." and the ticket price 0. The tool builds JSON-LD with the @type Event, a location of type Place named City Library Hall in Lahore, and an offers block with a price of 0, which means the event is free. All 7 fields are filled, and the output is ready to copy.

## What the result means

A ready result means the JSON-LD is complete and valid as text, and you can paste it into your page. A message that asks you to add a field means a required field is empty, so fill it in and the output will update. A message about the price means the price is below 0, so type 0 or more. The tool only builds the code. It does not promise that search engines will show your event in a special event listing, because that choice belongs to the search engine.
