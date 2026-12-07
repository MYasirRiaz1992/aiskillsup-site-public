---
id: TLS-0623
title: Kanban Board
slug: kanban-board
description: "Move your work through a simple Kanban board. Add tasks to the to do column, move them to doing and done, and see how much work sits in each step."
category: date-time-and-productivity-tools
topics: [kanban, board, tasks, workflow, productivity]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: kanban-board
faq:
  - q: "What is a Kanban board?"
    a: "A Kanban board is a simple way to see work as it moves along. Tasks start in to do, move to doing when you start them, and move to done when you finish them."
  - q: "How do I move a task?"
    a: "Type the task id in the id box, pick the column you want in the list, and press Move task. Each task gets its id when you add it."
  - q: "Can a task move back to to do?"
    a: "Yes. Pick to do in the column list and move the task back. Work can move in any direction between the three columns."
  - q: "What does the chart show?"
    a: "The chart shows three bars, one for each column, so you can see at a glance where your work is piling up."
  - q: "Can I download the result?"
    a: "Yes. Press Download result after you calculate and the tool saves the board as a plain text file you can keep or print."
---

Move your work through a simple Kanban board. Add tasks to the to do column, move them to doing and done, and see how much work sits in each step.

## Try next

- {{link:TLS-0585}}
- {{link:TLS-0586}}

## How to use

Type a task in the New task box and press Add task. Each new task gets an id and starts in the to do column. To move a task, type its id, pick the column in the list, and press Move task. Press Calculate to see the full board with the count in each column, or press Try an example to check the tool with one task moved to doing. Press Clear to start again, Copy result to copy the board, or Download result to save it as a text file.

## The logic

The board has three columns, to do, doing and done, and each task has an id and a place in one column. Adding a task puts it at the end of the to do column. Moving a task takes it out of its current column and puts it at the end of the column you picked. The counts are the number of tasks in each column, and the chart shows one bar for each column.

## Worked example

Use the example: add the task Write report, which gets id 1 and starts in to do. Then move task 1 to doing. The board now has 1 task in doing and 0 tasks in to do, and 0 tasks in done. If you move task 1 to done after the report is finished, the board has 0 in to do, 0 in doing and 1 in done.

## What the result means

The result shows where your work stands. A full to do column with an empty doing column means nothing has started yet. A full doing column means too much work is open at once, so finish one task before you start another. A growing done column shows real progress through the day or the week.
