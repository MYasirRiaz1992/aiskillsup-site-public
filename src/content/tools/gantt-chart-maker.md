---
id: TLS-0599
title: Gantt Chart Maker
slug: gantt-chart-maker
description: "Build a Gantt chart for your project. Add tasks with start and end dates to see the whole project plan as bars on a timeline."
category: finance-and-everyday-calculators
topics: [gantt chart, project planning, timeline, tasks, project management]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: gantt-chart-maker
faq:
  - q: "What is a Gantt chart?"
    a: "A Gantt chart is a timeline for a project. Each task is a bar, the bar starts on the start date and ends on the end date, so you can see the whole plan at a glance."
  - q: "How do I add a task?"
    a: "Type one task per line, in the form task name and start date to end date, for example Design with a start of 2026-12-01 and an end of 2026-12-05."
  - q: "How long is a task that starts and ends on the same day?"
    a: "It lasts 1 day. The tool counts both the start day and the end day, so a task from 1 December to 5 December lasts 5 days."
  - q: "Can tasks overlap?"
    a: "Yes. Tasks can run at the same time, and the chart shows them as separate bars, so you can see which tasks overlap and which follow each other."
  - q: "Can I download the chart?"
    a: "Yes. Press Download result after you generate the chart and the tool saves the task list as a plain text file you can keep or print."
---

Build a Gantt chart for your project. Add tasks with start and end dates, and the tool shows the whole plan as bars on a timeline.

## Try next

- {{link:TLS-0585}}
- {{link:TLS-0012}}

## How to use

Type each task on its own line, in the form task name and start date to end date, for example Design from 2026-12-01 to 2026-12-05. Press Generate and the tool shows each task with its dates and length in days, with a chart of horizontal bars scaled by duration and placed by start date. Press Try an example to check the tool with Design from 1 December to 5 December and Build from 6 December to 10 December. Press Clear to start again, Copy result to copy the chart, or Download result to save it as a text file.

## The logic

The tool reads each line as a task name, a start date and an end date. It finds the length of each task by counting both the start day and the end day. It finds the earliest start date in the whole list, then works out how many days after that date each task starts. The chart draws one bar per task, with the bar length set by the task length and the bar position set by its start offset.

## Worked example

Use the example: the task Design runs from 2026-12-01 to 2026-12-05. Count both end days: 1, 2, 3, 4 and 5 December, so the task lasts 5 days. The second task, Build, runs from 2026-12-06 to 2026-12-10, which is also 5 days. The whole plan spans 10 days, from 1 December to 10 December, and the Build bar starts 5 days after the Design bar.

## What the result means

The chart shows the order of your project and how long each part takes. A long bar means a long task, and bars that sit side by side mean tasks that run at the same time. If a task starts late, every task after it may slip too, so watch the bars at the end of the chart to see if the finish date still works.
