---
id: TLS-0072
title: Local Business Schema Generator
slug: local-business-schema-generator
description: "Build valid LocalBusiness JSON-LD for a shop or office in your browser, free and instant. Add the address, phone and hours, then copy it."
category: seo-and-content-tools
subcategory: ""
topics: [schema, json-ld, local business, seo, google]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: local-business-schema-generator
faq:
  - q: "What is LocalBusiness schema?"
    a: "LocalBusiness schema is a block of JSON-LD that tells search engines the name, address, phone number and opening hours of a shop, office or other local business, so the details can show in search results."
  - q: "What format do opening hours use?"
    a: "Write the days as two letter codes, Mo for Monday through Su for Sunday, then the times, like Mo-Fr 09:00-17:00. Write it exactly as you want it to appear in the output."
  - q: "Do I need to fill in every address field?"
    a: "No. Fill in what you know, such as the city and the country. The address block is added when at least one address field is filled in, and empty fields are left out."
  - q: "Does this tool check my live page?"
    a: "No. This tool only builds the JSON-LD from the fields you fill in. It does not read or check any live page."
  - q: "Does the tool save or send my text?"
    a: "No. The schema is built in your browser only, and nothing you type leaves your device."
---

A shop, office or clinic can carry structured data that tells search engines where it is, how to reach it and when it is open. This tool builds that structured data for you as JSON-LD, which is a small block of code you paste into your business page. The JSON-LD is the output of this tool. The tool does not check a live page, it only builds the code from the fields you fill in.

## Try next

- {{link:TLS-0058}}
- {{link:TLS-0059}}

## How to use

Type the business name and a short description, then fill in the street address, city, region, postal code and country. Add the phone number and the opening hours, such as Mo-Fr 09:00-17:00, when you know them. The JSON-LD appears in the output box as you type, and the bar shows how many of the nine fields you have filled. Press Clear fields to empty every field and start again. Press Copy result to copy the JSON-LD, then paste it into your page. Press Download result to save it as a file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool builds one JSON object with the type LocalBusiness. The name, description, phone and opening hours go in as plain text. The address parts become a PostalAddress, with the street as streetAddress, the city as addressLocality, the region as addressRegion, the postal code as postalCode and the country as addressCountry. The address block is added only when at least one address field is filled in, and any address field you leave empty is left out. The opening hours are copied exactly as you write them. The result is shown with two space indenting so it is easy to read, and every line is counted for the bar.

## Worked example

Fill in the name Karachi Book House, the description A family bookshop with new and used books for students, the street 12 Main Bazaar Road, the city Karachi, the region Sindh, the postal code 74200, the country PK, the phone +92 21 34567890 and the opening hours Mo-Sa 09:00-21:00. The output is JSON-LD with the type LocalBusiness, a PostalAddress with the city Karachi and the country PK, the phone number and the opening hours Mo-Sa 09:00-21:00. All nine fields are filled, and the output has 16 lines.

## What the result means

The result is a block of JSON-LD you can paste into your business page. When search engines read it, they can see the name, address, phone and opening hours without guessing from the page text. A complete result with the name and at least the city and country filled in is ready to use. If a field is empty, the tool leaves it out of the output, so check the output box and fill in any field that is missing before you copy it.
