---
id: TLS-1035
title: Week Number Calculator
slug: week-number-calculator
description: "Find the ISO week number and week year for any date, with weeks starting on Monday, free in your browser and ready in seconds."
category: date-time-and-productivity-tools
topics: [week number, ISO week, calendar, dates, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: week-number-calculator
faq:
  - q: "What is an ISO week number?"
    a: "It is the week number under the ISO 8601 rule. Weeks start on Monday, and week 1 is the week with the first Thursday of the year."
  - q: "Why can a December date belong to week 1 of the next year?"
    a: "Because the ISO year follows the week, not the calendar month. If the last days of December fall in a week whose Thursday is in January, they belong to week 1 of the next year."
  - q: "How many weeks are in a year?"
    a: "Most years have 52 ISO weeks. Some years have 53, when the year starts on a Thursday or is a leap year that starts on a Wednesday."
  - q: "Does the week start on Sunday or Monday here?"
    a: "Monday. The ISO rule always starts the week on Monday, so Sunday is the last day of the week, not the first."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Week numbers are used in work plans, school terms, and project schedules, but working them out by hand is fiddly because the first week of the year does not always start on 1 January. This calculator gives you the ISO week number and the ISO week year for any date. It follows the ISO 8601 rule, with weeks starting on Monday.

## Try next

- {{link:TLS-1031}}
- {{link:TLS-1040}}

## How to use

Type a date in the box. Press Calculate week number and read the answer under the buttons. The answer reads the ISO week number and the ISO week year. The bars below the answer show where the week sits in the year and how many weeks are left. Press Try an example to find the week number of 2026-01-05, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool finds the Thursday of the week that holds your date, because the ISO year is the year of that Thursday. It does this by moving from your date to the Thursday of the same week, since weeks start on Monday and Thursday is the fourth day. The ISO week year is the calendar year of that Thursday. Then it counts the weeks from 1 January of that ISO year to that Thursday, and that count is the week number. This is why a date like 2025-12-29 can belong to week 1 of 2026, because its Thursday falls on 1 January 2026.

## Worked example

Enter a date of 2026-01-05, then press Calculate week number. The tool shows 2026-01-05 is in ISO week 2 of 2026. You can check the answer. 2026-01-01 is a Thursday, so the week from Monday 2025-12-29 to Sunday 2026-01-04 is week 1 of 2026, because it holds the first Thursday of the year. The next week, from Monday 2026-01-05 to Sunday 2026-01-11, is week 2, which matches the tool. 2026-01-01 itself is week 1 of 2026, and 2025-12-29 is also week 1 of 2026, because it belongs to the same first week even though it falls in December 2025.

## What the result means

The week number tells you where the date sits in the work year, and the ISO week year tells you which year the week belongs to, which can differ from the calendar year near New Year. If you plan work by week numbers, use the ISO week year together with the week number, or a late December date can land in the wrong year in your plan. A year has 52 ISO weeks in most years, and 53 in some years.
