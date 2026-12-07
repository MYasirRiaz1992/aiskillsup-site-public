---
id: TLS-1051
title: Julian Date Converter
slug: julian-date-converter
description: Convert any date and time to its Julian date number, see the Modified Julian Date too, and check the count behind it, free in your browser.
category: date-time-and-productivity-tools
topics: [julian date, astronomy, dates, calendar, converter]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: julian-date-converter
faq:
  - q: "What is a Julian date?"
    a: "It is a single running count of days used by astronomers, starting at noon on 1 January 4713 BC. Each day adds 1, so any moment in history has one number."
  - q: "Why does a Julian date end in .5 at midnight?"
    a: "A Julian date day starts at noon UTC, not at midnight. Midnight is half a day into the Julian date day, so the number ends in .5, and noon is a whole number."
  - q: "What is the Modified Julian Date?"
    a: "It is the Julian date minus 2,400,000.5. It is a shorter number that starts at midnight, which makes it easier to write and to use in tables."
  - q: "Do I need to enter the time?"
    a: "The time box starts at 12:00, which gives a whole Julian date. Change it if you need the exact moment, because each hour moves the number by about 0.0417."
  - q: "Does this tool work for dates before 1970?"
    a: "Yes. The tool works for any date your browser date box accepts, including dates long before 1970."
---

Astronomers count days with one running number called the Julian date, so the time between two dates is a plain subtraction with no months or leap years to worry about. Julian date 0 is noon on 1 January 4713 BC, and the number grows by 1 every day at noon UTC. This converter turns any date and time into its Julian date, and it also shows the Modified Julian Date, which is the same count with 2,400,000.5 taken off.

## Try next

- {{link:TLS-1031}}
- {{link:TLS-1040}}

## How to use

Type the date in the first box and the time in UTC in the second box, then press Convert to Julian date. Read the answer under the buttons. It gives the Julian date and the Modified Julian Date. The bars below compare the two numbers. Press Try an example to convert 12:00 UTC on 6 December 2026, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool turns the date and time into the count of days since 1 January 1970, which is the Unix day count, and then adds 2,440,587.5 to reach the Julian date. The 0.5 is there because a Julian date day starts at noon UTC, not at midnight, so midnight UTC is a Julian date ending in .5 and noon UTC is a whole number. The Modified Julian Date is the Julian date minus 2,400,000.5, which makes it a smaller number that starts at midnight, so 6 December 2026 at noon UTC is Modified Julian Date 61380.5.

## Worked example

Enter 6 December 2026 and the time 12:00, then press Convert to Julian date. The tool shows Julian date 2461381.0 and Modified Julian Date 61380.5. You can check the count: from 1 January 1970 to 6 December 2026 at noon is 20,793.5 days, and 20,793.5 plus 2,440,587.5 is 2,461,381.0.

## What the result means

The Julian date is one number that pins a moment in time, so two moments can be compared by subtraction. If the Julian dates of two events differ by 7, the events are 7 days apart. The Modified Julian Date is the same idea in a shorter number, and it is the one many astronomy tables use. The result is exact for the date and time you typed, in UTC.
