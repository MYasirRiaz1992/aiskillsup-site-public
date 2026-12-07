---
id: TLS-0180
title: Fake Address Generator
slug: fake-address-generator
description: "Make a fake postal address in your browser, with a made up street, city, region, postal code and country. The address is fake and is not real."
category: web-development-tools
subcategory: ""
topics: [fake address, fake data, mock data, postal address, testing]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: fake-address-generator
faq:
  - q: "What does this tool make?"
    a: "It makes one fake postal address with a made up street, city, region, postal code and country. You can press the button again to make a new one."
  - q: "Is this a real address?"
    a: "No. The street and the place are picked from short built in lists of made up values. It is not a real address, and you must not use it to pretend to be someone."
  - q: "Why would I need a fake address?"
    a: "You need one when you test an address form, a checkout page or a delivery page. A fake address lets you see how the page looks without typing in a real address."
  - q: "Can I use this address for a real delivery?"
    a: "No. A delivery to a made up address will not reach anyone. Use a fake address only for testing, and use a real address for a real order."
  - q: "Does the tool send anything anywhere?"
    a: "No. The address is made in your browser and never sent anywhere. It is not saved either, so copy or download it before you leave the page."
---

When you test an address form or a checkout page, you need an address to fill in. Using a real address for a test is not safe, and typing one by hand takes time. This tool makes a fake postal address in the browser, with a made up street, city, region, postal code and country, so you can test your page safely.

## Try next

- {{link:TLS-0064}}
- {{link:TLS-0066}}

## How to use

Press Generate address and the fake address appears below, on three lines: the street, then the city with the region and postal code, then the country. Press Try an example to make a sample address. Press Copy result to copy the address as plain text, or Download result to save it as a text file. Press Clear to start again. The address is made up and is not a real address, and you must not use it to pretend to be someone.

## The logic

The tool picks a place from a short built in list, and each place has a city, a region, a postal code and a country that belong together. It then picks a street number from 1 to 200, a street name and a street type, like Street, Road or Avenue, and puts them together. The visual shows two bars: one for the length of the street line, and one for the length of the city name.

## Worked example

Press Try an example. The tool makes one fake address on three lines. In our test with a fixed first pick, the address was 1 Rose Street, then Karachi, Sindh 74000, then Pakistan. Your own result will pick a different street and place, because the picks are random each time.

## What the result means

The result is a made up address you can use to test a form or a page. The city, region, postal code and country always belong together, so the address looks right in a form. If the result is empty, press Generate address once more. Remember that the address is not real, so do not use it for a real order, a real delivery, or to pretend to be someone.
