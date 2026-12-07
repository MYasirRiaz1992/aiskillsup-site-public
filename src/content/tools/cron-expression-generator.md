---
id: TLS-0149
title: Cron Expression Generator
slug: cron-expression-generator
description: Build a cron expression from its five fields and see the next three run times in plain words, free in your browser, with weekday support.
category: developer-and-web-utilities
topics: [cron, scheduling, developer, automation]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: cron-expression-generator
faq:
  - q: "What is a cron expression?"
    a: "It is a short line of five fields that tells a computer when to run a job: minute, hour, day of month, month, and day of week. The expression 0 9 * * 1-5 means 9 in the morning on weekdays."
  - q: "What does a star mean in a cron field?"
    a: "A star means every value for that field. A star in the day of month field means the job runs on every day of the month, and a star in the month field means every month."
  - q: "How do I write weekdays only?"
    a: "Put 1-5 in the day of week field, with the other fields set as you need. In cron, 0 and 7 both mean Sunday, 1 means Monday, and 5 means Friday."
  - q: "Can I run a job every 15 minutes?"
    a: "Yes. Put */15 in the minute field and a star in the other fields. The job then runs at 0, 15, 30 and 45 minutes past every hour."
  - q: "Does this tool send my expression anywhere?"
    a: "No. The next run times are worked out in your browser only, and your expression never leaves your device."
---

A cron expression is a short line that tells a computer when to run a job again and again. It has five fields: minute, hour, day of month, month, and day of week. Servers use cron expressions to run backups at night, send reports in the morning, and clean up old files on a Sunday. This tool helps you build an expression field by field and shows the next three times it will run, in plain words, so you can check it before you save it anywhere.

## Try next

- {{link:TLS-0140}}
- {{link:TLS-0097}}

## How to use

First, fill in the five fields. Minute takes 0 to 59, hour takes 0 to 23, day of month takes 1 to 31, month takes 1 to 12, and day of week takes 0 to 7, where 0 and 7 both mean Sunday. A star means every value, a dash makes a range such as 1-5, and a slash makes a step such as */15. Next, press Show next runs. The tool shows your expression and a card called Next runs with the next three run times in plain words. If a field is wrong, the tool tells you in plain words what to fix. Press Try an example to see weekdays at 9 in the morning, or press Clear to start again.

## How it works

The tool reads your five fields and turns each one into a list of allowed values. Then it steps forward one minute at a time from now and checks each minute against all five fields. When the minute, hour, and month match, and the day matches the rule for day of month and day of week, that minute is a run time. The search stops after three run times are found, or after 366 days if the expression never matches. If both the day of month and the day of week are set to something other than a star, a run happens when either one matches, which is how cron has always worked.

## Worked example

You want a report to go out at 9 in the morning on weekdays. Put 0 in the minute field, 9 in the hour field, a star in the day of month field, a star in the month field, and 1-5 in the day of week field. The expression is 0 9 * * 1-5. If today is Sunday 6 December 2026, the next three runs are Monday 7 December 2026 at 09:00, Tuesday 8 December 2026 at 09:00, and Wednesday 9 December 2026 at 09:00. The tool shows all three in the Next runs card, so you can see at a glance that no weekend run is planned.

## What the result means

The Next runs card shows the next three times your expression will fire, in plain words with the weekday and the date. If the first run is sooner or later than you expected, one of your fields is probably wrong, so check the hour and the day of week first. If the card shows runs on days you did not plan, check whether the day of month field is a star or a number. A correct expression gives you confidence before you paste it into a server or a scheduler.
