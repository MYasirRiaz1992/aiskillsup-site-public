---
id: TLS-0620
title: Time Tracker
slug: time-tracker
description: "Track the time you spend on a task. Type the start and end time of each session, and the tool adds the minutes and shows the total time worked."
category: date-time-and-productivity-tools
topics: [time tracking, productivity, work hours, sessions, focus]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: time-tracker
faq:
  - q: "How do I type a time?"
    a: "Type the time in 24 hour form, like 09:00 for nine in the morning and 14:30 for half past two in the afternoon. Hours go from 00 to 23 and minutes from 00 to 59."
  - q: "Can I track more than one session?"
    a: "Yes. Type the first session in the start and end boxes, then add more sessions in the extra box, one per line, like 11:00 to 11:45. The tool adds all the sessions together."
  - q: "What if the end time is before the start time?"
    a: "The tool shows an error, because a session cannot end before it starts. Check the two times and fix the one that is wrong. Sessions that cross midnight are not supported yet."
  - q: "Does the tool show hours as well as minutes?"
    a: "Yes. The result shows the total in hours and minutes, such as 1 hour 30 minutes, and also gives the plain total in minutes, such as 90 minutes."
  - q: "Can I download the result?"
    a: "Yes. Press Download result after you calculate and the tool saves the result as a plain text file you can keep or add to your work log."
---

Track the time you spend on a task. Type the task name and the start and end time of each session, and the tool adds the minutes and shows the total time worked.

## Try next

- {{link:TLS-0599}}
- {{link:TLS-0602}}

## How to use

Type the task name, then the start time and end time of the first session in 24 hour form, like 09:00 and 10:30. If you worked in more sessions, add them in the extra box, one per line, like 11:00 to 11:45. Press Calculate and the tool shows each session and the total time. Press Try an example to check the tool with blog writing from 09:00 to 10:30. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool turns each time into minutes since midnight, then subtracts the start from the end to get the minutes in that session. For 09:00 to 10:30, that is 630 minus 540, which is 90 minutes. When there are extra sessions, it works out each one the same way and adds them all together for the total. The chart under the result shows a bar for each session, so you can compare how long each one lasted.

## Worked example

Use the example: the task is blog writing, from 09:00 to 10:30. 09:00 is 540 minutes since midnight and 10:30 is 630 minutes since midnight. Subtract 540 from 630 to get 90 minutes, which is 1 hour 30 minutes. If you add a second session from 11:00 to 11:45, that is 45 minutes more, so the total becomes 135 minutes, which is 2 hours 15 minutes.

## What the result means

The total tells you how much time the task really took, in hours and minutes and in plain minutes. Knowing the real time helps you plan better, charge fairly for client work, and see where your day goes. If the total is much larger than you guessed, the task may need smaller steps or fewer breaks next time.
