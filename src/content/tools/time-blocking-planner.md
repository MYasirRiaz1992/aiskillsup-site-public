---
id: TLS-1474
title: Time Blocking Planner
slug: time-blocking-planner
description: "Plan your day in focused blocks of time. Set a start time, a block length and the number of blocks, and see each block with its start and end time."
category: date-time-and-productivity-tools
topics: [time blocking, planning, focus, schedule, productivity]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: time-blocking-planner
faq:
  - q: "What is time blocking?"
    a: "Time blocking means splitting your day into fixed blocks of time, with one task for each block. You work on that task for the whole block, then move to the next block."
  - q: "How do I use the tool?"
    a: "Type the start hour and minute, the length of each block in minutes, and how many blocks you want. Press Plan blocks to see each block with its start and end time."
  - q: "What block length should I use?"
    a: "Many people use 60 or 90 minutes for deep work, and 25 or 30 minutes for short tasks. Pick a length that fits the work you plan to do."
  - q: "What if my blocks run past midnight?"
    a: "The tool marks blocks that fall on the next day, so you can still read the plan. Try fewer blocks or a shorter block length if the plan runs too late."
  - q: "Can I plan breaks too?"
    a: "Yes. Add a block for each break and give it a name in your own notes. The tool plans the times, and you decide what each block is for."
---

A busy day feels easier when every hour has a job. This free time blocking planner splits your day into blocks of equal length, so you can give each task its own time and stay focused. Set a start time, a block length and the number of blocks, and the tool shows each block with its start and end time.

## Try next

- {{link:TLS-1467}}
- {{link:TLS-1390}}

## How to use

Type the start hour from 0 to 23 and the start minute from 0 to 59. Type the block length in minutes, from 5 to 480, and the number of blocks, from 1 to 24. Press Plan blocks to see your plan. Press Try an example to see 90 minute blocks starting at 9:00. Press Clear to start again, Copy result to copy the plan, or Download result to save it as a text file.

## The logic

The tool turns the start time into minutes from midnight. A start of 9:00 is 540 minutes. Each block starts where the last block ended, so block 1 runs from the start time to the start time plus the block length, block 2 starts there, and so on. Times are shown in 24 hour clock form, and blocks that fall on the next day are marked.

## Worked example

Use the example: start 9:00, block length 90 minutes, 3 blocks. Block 1 is 9:00 to 10:30, because 9:00 plus 90 minutes is 10:30. Block 2 is 10:30 to 12:00, because 10:30 plus 90 minutes is 12:00. Block 3 is 12:00 to 13:30. Three 90 minute blocks cover four and a half hours, from 9:00 to 13:30.

## What the result means

The result lists each block with a start and end time. Use one block for one task, and work on that task until the block ends. If a block ends too late in the day, use fewer blocks or a shorter block length.
