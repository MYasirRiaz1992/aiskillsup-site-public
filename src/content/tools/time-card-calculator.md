---
id: TLS-1043
title: Time Card Calculator
slug: time-card-calculator
description: "Add up a five day work week from daily start times, end times and lunch breaks, and see the total hours and minutes for Monday to Friday."
category: date-time-and-productivity-tools
topics: [time card, work hours, week, timesheet, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: time-card-calculator
faq:
  - q: "What is a time card?"
    a: "A time card is a record of the hours you worked each day. This tool adds the five days Monday to Friday into one weekly total."
  - q: "How is the lunch break counted?"
    a: "The lunch break in minutes is taken off the time from start to end for that day, because lunch is not work time."
  - q: "What if I work past midnight on one day?"
    a: "If the end time is before the start time, the tool treats the end time as the next day and says so in the answer."
  - q: "Can I leave a day blank if I did not work that day?"
    a: "No. Enter the times for all five days. For a day off, enter the same start and end time and a lunch break of 0, so that day adds 0 minutes."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

If you work five days a week, adding up the hours by hand takes time and it is easy to make a mistake, above all when lunch breaks differ from day to day. This calculator adds Monday to Friday for you, taking the lunch break off each day, and shows the total hours and minutes for the week.

## Try next

- {{link:TLS-1031}}
- {{link:TLS-1040}}

## How to use

For each day from Monday to Friday, type the start time, the end time, and the lunch break in minutes. Press Calculate weekly total and read the answer under the buttons. The answer reads the total hours and minutes for the week, and it says if any end time fell on the next day. The bars below the answer compare the five days. Press Try an example to set every day to 09:00 to 17:30 with a 30 minute lunch, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For one day, the start time and the end time are each turned into minutes since midnight. If the end time in minutes is less than the start time in minutes, the tool adds 1440 minutes, which is one full day, to the end time. The work time for the day is the end time in minutes minus the start time in minutes minus the lunch break in minutes. The tool works this out for all five days and adds the five day totals together. The total hours are the total minutes divided by 60 and rounded down, and the total minutes left are what is left over after that.

## Worked example

Press Try an example to set every day to 09:00 to 17:30 with a 30 minute lunch. The tool shows a total of 40 hours 0 minutes. You can check the answer for one day. The start time is 540 minutes since midnight, and the end time is 1050 minutes, so the span is 510 minutes. Take off the 30 minute lunch and one day is 480 minutes, which is 8 hours. Five days at 480 minutes each is 2400 minutes, and 2400 divided by 60 is 40 hours and 0 minutes. A single day of 09:00 to 17:00 with a 60 minute lunch is 7 hours 0 minutes, because the span is 480 minutes and 480 minus 60 is 420 minutes, which is 7 hours.

## What the result means

The total tells you how many hours you worked in the week after lunch breaks are taken off. A total of 40 hours 0 minutes is a full five day week at 8 hours a day. A smaller total means fewer work hours that week, and a larger total means more work hours, which may include extra hours. The bars show which days were longest, so you can see at a glance if one day was much longer than the rest.
