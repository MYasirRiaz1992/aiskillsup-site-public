---
id: TLS-0782
title: Conduit Fill Calculator
slug: conduit-fill-calculator
description: "Work out how full a conduit is when you put cables inside it, from conduit size, cable size and the number of cables, as a percent."
category: calculator-tools
topics: [conduit fill, conduit, cable, electricity, electrical, wiring]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: conduit-fill-calculator
faq:
  - q: "What is conduit fill?"
    a: "Conduit fill is the share of the inside space of a conduit that the cables take up, shown as a percent. A fill of 27 percent means the cables take up 27 percent of the space inside the conduit."
  - q: "Why does conduit fill matter?"
    a: "A conduit that is too full is hard to pull cables through, and the cables can get hot because air cannot move around them. Keeping the fill low leaves room to pull cables in and room for air."
  - q: "What do 3 cables of 6 mm in a 20 mm conduit give?"
    a: "Three cables of 6 mm diameter in a 20 mm conduit give a fill of about 27 percent. Each cable takes up 9 percent, because 6 divided by 20 squared is 0.09, and three cables give 27 percent."
  - q: "What if the fill is over 100 percent?"
    a: "A fill over 100 percent means the cables cannot fit in the conduit at all. Use a larger conduit, fewer cables or thinner cables, and work the fill out again."
  - q: "Is this tool a guide for mains work?"
    a: "No. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules."
---

Work out how full a conduit is when you put cables inside it, from conduit size, cable size and the number of cables. Mains electrical work must be done by a qualified electrician. This tool does not replace professional advice or local wiring rules.

## Try next

- {{link:TLS-0767}}
- {{link:TLS-0478}}

## How to use

Type the conduit inside diameter in mm, the cable diameter in mm and the number of cables. The cable diameter must be smaller than the conduit diameter, and the number of cables must be a whole number. Press Work out conduit fill. The tool shows the fill as a percent. Press Try an example to work out the example for 3 cables of 6 mm in a 20 mm conduit. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool compares the cross section area of the cables with the cross section area of the conduit. Each area is pi times the radius squared. The pi parts cancel, so the fill in percent is the number of cables times the cable diameter divided by the conduit diameter, squared, times 100.

## Worked example

Take 3 cables of 6 mm diameter in a 20 mm conduit. Divide 6 by 20 to get 0.3. Square 0.3 to get 0.09. Multiply by 3 cables to get 0.27. Multiply by 100 to get a fill of 27 percent.

## What the result means

The result shows how much of the conduit the cables fill. A low fill means the cables go in easily and have room for air. A high fill means the pull will be hard and the cables may run hot. If the fill is close to or over the limit in your local wiring rules, use a larger conduit or fewer cables.
