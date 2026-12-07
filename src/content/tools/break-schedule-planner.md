---
id: TLS-1382
title: Break Schedule Planner
slug: break-schedule-planner
description: "Plan the breaks in your work day. Enter your start time, end time and how often you want a break, and get a clear list of break times for the whole day."
category: date-time-and-productivity-tools
topics: [break schedule, work schedule, break planner, work day, productivity]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: break-schedule-planner
faq:
  - q: "How do I enter the times?"
    a: "Enter times in hours and minutes, like 9:00 for the start and 17:00 for the end. Hours run from 0 to 23 and minutes from 0 to 59."
  - q: "Why is there no break in the last hour of the day?"
    a: "A break is only added when at least 60 minutes of work remain after it, so the last hour stays free for finishing work instead of starting a break you cannot finish."
  - q: "What if no breaks fit in my work day?"
    a: "The tool says plainly that no breaks fit. Try a shorter interval between breaks or a longer work day."
  - q: "Can I plan breaks every 30 minutes?"
    a: "Yes. Enter 30 as the interval and the tool lists a break every half hour, as long as each break still leaves 60 minutes of work after it."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the planning runs in your browser only."
---

A work day feels easier when you know in advance when your breaks are. Instead of guessing, this planner takes your start time, your end time and how often you want a break, and gives you a clear list of break times for the whole day, so you can plan your work around them.

## Try next

- {{link:TLS-0943}}
- {{link:TLS-0012}}

## How to use

Type the time your work day starts, for example 9:00, and the time it ends, for example 17:00. Type how often you want a break, in minutes, for example 90. Press Calculate answer and read the list of break times under the buttons. Press Try an example to plan a day from 9:00 to 17:00 with a break every 90 minutes, or press Clear to start again. Press Copy result to copy the list, or Download result to save it as a text file.

## The logic

The planner turns each time into minutes counted from midnight, so 9:00 is 540 minutes and 17:00 is 1020 minutes. It then steps forward from the start time by the interval you chose, adding one break at each step. A break is only added when at least 60 minutes of work remain after it, so the last hour of the day stays free for finishing work. Each break time is turned back into hours and minutes for the list.

## Worked example

Plan a work day from 9:00 to 17:00 with a break every 90 minutes. The first break is 90 minutes after 9:00, which is 10:30. The next breaks are 90 minutes apart, at 12:00, 13:30 and 15:00. The next step would be 16:30, but only 30 minutes of work would remain after it, so no break is added there. The plan is four breaks, at 10:30, 12:00, 13:30 and 15:00.

## What the result means

The result is your break plan for the day, in time order. Each time is a moment to step away from work and rest. The gaps between the breaks are your work stretches, each as long as the interval you chose. If the list is shorter than you expected, the last hour rule is the reason, and a shorter interval will add more breaks earlier in the day.
