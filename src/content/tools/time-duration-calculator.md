---
id: TLS-1042
title: Time Duration Calculator
slug: time-duration-calculator
description: "Work out how long a period lasts from a start time to an end time in hours and minutes, with times past midnight counted to the next day."
category: date-time-and-productivity-tools
topics: [time duration, hours, minutes, time, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: time-duration-calculator
faq:
  - q: "How do I enter the times?"
    a: "Type the start time in the first box and the end time in the second box, in hours and minutes, for example 09:00 and 17:30."
  - q: "What if the end time is before the start time?"
    a: "The tool treats the end time as the next day and says so plainly. A period from 22:00 to 06:00 is 8 hours, because the end is next morning."
  - q: "What if the start time and the end time are the same?"
    a: "Then the duration is 0 hours 0 minutes. The tool does not add a full day when the two times match."
  - q: "Does the tool count seconds?"
    a: "No. It works in hours and minutes only, so enter whole minutes in each time."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A work shift, a class, a trip, or a break all last a certain number of hours and minutes. This calculator works out that length from a start time and an end time, so you do not have to count the hours by hand. If the period runs past midnight, it counts the end time as the next day and tells you so.

## Try next

- {{link:TLS-1031}}
- {{link:TLS-1030}}

## How to use

Type the start time in the first box and the end time in the second box, in hours and minutes. Press Calculate duration and read the answer under the buttons. The answer reads how many hours and minutes the period lasts, and it says if the end time is on the next day. The bars below the answer compare the duration with the rest of the day. Press Try an example to work out 09:00 to 17:30, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Each time is turned into minutes since midnight. The start time in minutes is the start hours times 60 plus the start minutes, and the end time is worked out the same way. If the end time in minutes is less than the start time in minutes, the tool adds 1440 minutes, which is one full day, to the end time, and marks the period as reaching the next day. The duration in minutes is the end time in minutes minus the start time in minutes. The hours are the duration divided by 60 and rounded down, and the minutes are what is left over after that.

## Worked example

Enter a start time of 09:00 and an end time of 17:30, then press Calculate duration. The tool shows 8 hours 30 minutes. You can check the answer. The start time is 9 times 60, which is 540 minutes since midnight. The end time is 17 times 60 plus 30, which is 1050 minutes. Then 1050 minus 540 is 510 minutes, and 510 minutes is 8 hours and 30 minutes. A night period works the same way. From 22:00 to 06:00 is 8 hours 0 minutes, because 06:00 is 360 minutes, and 360 plus 1440 minus 1320 is 480 minutes, which is 8 hours.

## What the result means

The hours and minutes tell you how long the period lasts. A longer result means more time passed between the two times, and a shorter result means less time passed. If the answer says the end time is on the next day, the period crossed midnight, so part of it falls on the next date. If the two times are the same, the result is 0 hours 0 minutes, which means no time passed.
