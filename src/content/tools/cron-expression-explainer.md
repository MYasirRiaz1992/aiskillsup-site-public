---
id: TLS-0150
title: Cron Expression Explainer
slug: cron-expression-explainer
description: Type any cron expression and read what it means in plain words, with the minute, hour, day, month and weekday fields explained.
category: web-development-tools
subcategory: ""
topics: [cron, scheduling, time, automation, server]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: cron-expression-explainer
faq:
  - q: "What is a cron expression?"
    a: "A cron expression is a short line of five fields that tells a computer when to run a job, such as every Monday at 9 in the morning. The fields are minute, hour, day of month, month and day of week."
  - q: "What does a star mean in a cron expression?"
    a: "A star means every value for that field. A star in the minute field means every minute, and a star in the month field means every month."
  - q: "Can I use names like MON or JAN?"
    a: "Yes. You can write MON to SAT for the day of week and JAN to DEC for the month, or use the numbers instead."
  - q: "What does 0 9 * * MON mean?"
    a: "It means at 9 in the morning every Monday. The minute is 0, the hour is 9, the day and month are stars, and the day of week is Monday."
  - q: "Does the tool send my expression anywhere?"
    a: "No. The explanation is worked out in your browser only, and your expression never leaves your device."
---

A cron expression is a short line that tells a computer when to run a job. It looks hard at first, because it is only numbers and stars, but each of its five fields has a plain meaning. This tool reads the expression and explains it in simple words, one field at a time, so you can check a schedule before you save it.

## Try next

- {{link:TLS-0101}}
- {{link:TLS-0001}}

## How to use

Type a cron expression with five fields separated by spaces, in the order minute, hour, day of month, month and day of week. Press Explain or press Enter to see the plain meaning. Each field is explained below the result, and the bars show which fields are fixed and which are left as every. Press Try an example to load 0 9 * * MON. Press Copy result to copy the explanation, or Download result to save it as a text file. Press Clear to empty the box and start again.

## The logic

The tool splits the expression on spaces and checks that it has exactly five fields. A star means every value for that field. A number means one fixed value, and the tool checks it is inside the allowed range, such as 0 to 59 for minutes and 0 to 23 for hours. A slash step such as every 15 minutes means run every 15 units. A list such as 1,15 means run on both values, and a range such as 1-5 means run on every value from the first to the second. Names work too: JAN to DEC for months and SUN to SAT for days of the week. If a field is wrong, the tool shows a plain error and says which field has the problem.

## Worked example

Type 0 9 * * MON and press Explain. The tool says it runs at 9:00 AM every Monday. The minute field is 0, the hour field is 9, the day of month and the month are stars, so they mean every day and every month, and the day of week is MON, which is Monday. Type * * * * * next and the tool says it runs every minute, because all five fields are stars.

## What the result means

The summary line is the plain meaning of the whole schedule, and the five field lines show how each part adds to it. A bar at 100 percent means that field is fixed to one value, a bar at 0 percent means it is a star, and a bar in between means a step, a list or a range. If the summary does not match the schedule you wanted, change the field that is wrong and explain it again before you save the expression in your server or app.
