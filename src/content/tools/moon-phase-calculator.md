---
id: TLS-1052
title: Moon Phase Calculator
slug: moon-phase-calculator
description: Find the moon phase for any date, with the moon age in days, the lit share, and the next new moon and full moon dates, free in your browser.
category: date-time-and-productivity-tools
topics: [moon, moon phase, astronomy, calendar, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: moon-phase-calculator
faq:
  - q: "How exact is the moon phase from this tool?"
    a: "It uses the average cycle length of 29.530588853 days from a known new moon, so it is right to within a few hours. Exact tables can differ slightly."
  - q: "What does waxing and waning mean?"
    a: "Waxing means the lit part is growing toward the full moon, and waning means it is shrinking back toward the new moon."
  - q: "Why is the moon sometimes up in the daytime?"
    a: "The moon circles the sky once a month, so it is often above the horizon during the day. A first quarter moon is high in the afternoon, and a last quarter moon is high in the morning."
  - q: "Can I use this tool for a past or future date?"
    a: "Yes. Type any date and the tool works out the phase from the same cycle, whether the date is in the past or in the future."
  - q: "What is the moon age?"
    a: "It is the number of days since the last new moon. A new moon has an age near zero, a full moon has an age near 14.8 days, and the cycle ends near 29.5 days."
---

The moon repeats its cycle of shapes about every 29.5 days, from new moon to full moon and back again. This calculator works out the moon phase for any date, how many days old the moon is in its cycle, how much of its face is lit, and the dates of the next new moon and the next full moon.

## Try next

- {{link:TLS-1040}}
- {{link:TLS-1031}}

## How to use

Type a date in the box and press Find moon phase. Read the answer under the buttons. It names the phase, gives the moon age in days, the lit share as a percent, and the dates of the next new moon and the next full moon. The bars below show the moon age and the lit share. Press Try an example to check 6 December 2026, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool counts the days since a known new moon, 6 January 2000 at 18:14 UTC, and divides by the average cycle length of 29.530588853 days. The remainder is the moon age in days. The cycle is split into 8 phases of about 3.69 days each: new moon, waxing crescent, first quarter, waxing gibbous, full moon, waning gibbous, last quarter, and waning crescent. The lit share comes from the age: it is 0 percent at new moon, 50 percent at the quarters, and 100 percent at full moon. The next new moon is the age subtracted from the cycle length, and the next full moon is the gap to an age of about 14.77 days.

## Worked example

Enter 6 December 2026 and press Find moon phase. The tool shows a waning crescent, 26.6 days into the cycle and about 10 percent lit. The next new moon is on 9 December 2026 and the next full moon is on 24 December 2026. You can check the phase: the full moon was on 24 November 2026, so 6 December is 12 days after the full moon, past the last quarter and close to the next new moon, which is why only a thin crescent is lit.

## What the result means

The phase name tells you what shape to expect in the night sky, the moon age tells you where the moon is in its cycle, and the lit share tells you how bright the night will be. A new moon means dark skies, which suit stargazing, while a full moon means bright nights. The next new moon and full moon dates help you plan sky watching or photography. The result is based on the average cycle length, so it can differ by a few hours from exact tables.
