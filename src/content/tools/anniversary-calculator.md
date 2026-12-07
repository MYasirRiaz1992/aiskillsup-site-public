---
id: TLS-1050
title: Anniversary Calculator
slug: anniversary-calculator
description: Work out the years, months and days between two dates, plus the total days and the date of the next anniversary, free in your browser.
category: date-time-and-productivity-tools
topics: [anniversary, dates, calendar, time, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: anniversary-calculator
faq:
  - q: "What is the difference between an anniversary and a birthday?"
    a: "An anniversary is any date that repeats each year on the same month and day, such as a wedding date. A birthday is one kind of anniversary, the yearly repeat of a birth date."
  - q: "What happens if the start date is 29 February?"
    a: "In years that are not leap years, the tool counts 28 February as the anniversary date, because 29 February does not exist in those years."
  - q: "Can the end date be before the start date?"
    a: "No. The tool asks you to swap the dates, because the time between them is measured forward from the start date to the end date."
  - q: "Why does the tool show both years, months and days and total days?"
    a: "Years, months and days are easy to read, while total days is one plain number that is handy for maths and for comparing two time spans."
  - q: "Does the tool count the start day itself?"
    a: "No. The count starts at zero on the start date and adds one for each day after it, so the same date twice gives zero days."
---

An anniversary marks the same month and day in a later year, and the time between two dates is often easier to read as years, months and days than as one large number of days. This calculator takes a start date and an end date and works out the full years, the extra months, the extra days, the total days, and the date of the next anniversary.

## Try next

- {{link:TLS-1030}}
- {{link:TLS-1031}}

## How to use

Type the start date in the first box and the end date in the second box. Press Calculate anniversary and read the answer under the buttons. The answer gives the years, months and days between the dates, the total days, and the next anniversary with its number. The bars below show the progress toward the next anniversary. Press Try an example to measure from 15 June 2020 to 6 December 2026, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool counts full years first, then full months, then the days that are left. If the end day is smaller than the start day, it borrows the days of the month before the end month, and the month count drops by one. If the month count then drops below zero, it borrows 12 months and the year count drops by one. The total days is the plain count of days between the two dates. The next anniversary is the same month and day in the year after the last full year, and its number is the full years plus one. A start date of 29 February uses 28 February in years that are not leap years.

## Worked example

Enter 15 June 2020 as the start date and 6 December 2026 as the end date, then press Calculate anniversary. The tool shows 6 years, 5 months and 21 days, which is 2,365 days in total. The next anniversary is the 7th, on 15 June 2027, which is 191 days after 6 December 2026. You can check the years: 15 June 2020 to 15 June 2026 is 6 full years, 15 June 2026 to 15 November 2026 is 5 full months, and 15 November 2026 to 6 December 2026 is 21 days.

## What the result means

The years, months and days tell you how long the time between the two dates is in plain calendar terms, and the total days gives the same time as one number. The next anniversary date is useful for planning a celebration or a reminder, and the days until it tell you how soon it comes. If the end date is before the start date, the tool asks you to swap them, because an anniversary is measured forward in time.
