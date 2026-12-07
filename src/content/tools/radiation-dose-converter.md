---
id: TLS-0489
title: Radiation Dose Converter
slug: radiation-dose-converter
description: Convert radiation dose between sieverts, millisieverts, rem, millirem, gray, rad and milligray, free in your browser, with a visual bar for each result.
category: converter-tools
topics: [radiation, dose, conversion, units, measurement]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: radiation-dose-converter
faq:
  - q: "How many rem are in one sievert?"
    a: "One sievert is 100 rem, so 2 sieverts is 200 rem and half a sievert is 50 rem."
  - q: "How many rad are in one gray?"
    a: "One gray is 100 rad, so 2 gray is 200 rad and half a gray is 50 rad."
  - q: "What is the difference between sievert and gray?"
    a: "Sievert and rem measure dose equivalent, which is the effect of the radiation on living tissue. Gray and rad measure absorbed dose, which is the energy absorbed by a material. They measure different things, so this tool converts the numbers only."
  - q: "How many millisieverts are in one sievert?"
    a: "One sievert is 1,000 millisieverts, so 0.5 sieverts is 500 millisieverts."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Radiation dose is measured in several different units, and the unit you meet depends on where you read about it. Medical scans often use millisieverts, older books use rem and rad, and scientific work uses sieverts and gray. This converter changes a dose from one of these units to another in one step, so you can compare numbers that were written in different units.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0467}}

## How to use

Type the dose in the first box. Then choose the unit you are starting from in the From list, and the unit you want in the To list. There are seven units to pick from: sievert, millisievert, rem, millirem, gray, rad and milligray. Press Convert and read the answer under the buttons. The bars below the answer compare the size of the number you typed with the size of the converted number. Press Swap units if you want to turn the conversion round without typing the number again. If the box is empty, the tool asks you to enter a dose first.

## The logic

Every unit in the tool is stored as a fixed number of sieverts. A sievert is 1 sievert, a millisievert is 0.001 sieverts, a rem is 0.01 sieverts, and a millirem is 0.00001 sieverts. A gray is stored as 1 sievert in number terms only, a rad is 0.01 sieverts, and a milligray is 0.001 sieverts. To convert, the tool first changes your number into sieverts, then changes those sieverts into the unit you asked for. Sievert and rem measure dose equivalent while gray and rad measure absorbed dose, so the tool converts the numbers only and does not turn one kind of dose into the other in real terms.

## Worked example

A report gives a dose of 1 sievert. How much is that in rem and in millisieverts? Enter 1, choose Sievert as the first unit and Rem as the second, and press Convert. The tool shows 1 sievert is 100 rem. Now choose Millisievert as the second unit and press Convert again. The tool shows 1 sievert is 1,000 millisieverts. You can check the rem answer by hand, since 1 times 100 is 100, which matches the tool. A dose of 1 gray is also 100 rad, because 1 gray is 100 rad by the same rule.

## What the result means

The answer tells you the same dose in a unit you can compare with other numbers you have. If a medical report uses millisieverts and a book uses rem, the converted number lets you put them side by side. Remember that the number alone does not tell you whether a dose is safe, because safety also depends on the type of radiation, the part of the body, and how long the exposure lasted. If the answer looks far too big or too small, check that you picked the right units in the two lists.
