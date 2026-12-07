---
id: PRM-0059
title: Plan my day from a list of tasks and deadlines
slug: plan-my-day-from-a-list-of-tasks-and-deadlines
description: "Paste your tasks and deadlines and get a simple timetable for the day, ordered by what matters most, with a short break every 90 minutes."
category: productivity-and-daily-work
topics: [productivity, planning, tasks]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Plan my day from this list of tasks and deadlines: [tasks] My day starts at [start time] and ends at [end time]. I must also fit in [fixed commitments]. Order the tasks by deadline and importance, give each one a time block, and add one short break every 90 minutes. Reply with the plan only, as a simple timetable."
worksWith: [chatgpt, claude, gemini]
variables: [tasks, start time, end time, fixed commitments]
faq:
  - q: "What do I put in place of [tasks]?"
    a: "List each task with its deadline, for example 'finish report by 5pm, call the bank, buy groceries'. The AI will order them for you."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your tasks and send it."
  - q: "What are fixed commitments?"
    a: "Replace [fixed commitments] with things you cannot move, for example 'lunch with Sara at 1pm, school pick up at 3pm'. The plan will fit around them."
---
## Summary

This prompt plans your day from a list of tasks and deadlines. You give the tasks, your start and end times, and the commitments you cannot move. The AI orders the tasks by deadline and importance, gives each one a time block, and adds a short break every 90 minutes.

## The prompt

```
Plan my day from this list of tasks and deadlines: [tasks] My day starts
at [start time] and ends at [end time]. I must also fit in [fixed
commitments]. Order the tasks by deadline and importance, give each one
a time block, and add one short break every 90 minutes. Reply with the
plan only, as a simple timetable.
```

## When to use

- You wake up with many tasks and no clear order.
- You have deadlines today and need a plan that fits them all.
- You want a simple timetable instead of a long to do list.
- You need to fit work around fixed meetings or family time.

## How to adapt

Replace [tasks] with the list and deadlines, for example 'finish report by 5pm, call the bank, buy groceries'. Replace [start time] with when you start, for example '9am'. Replace [end time] with when you stop, for example '6pm'. Replace [fixed commitments] with what cannot move, for example 'lunch with Sara at 1pm, school pick up at 3pm'.

## Example in

```
Plan my day from this list of tasks and deadlines: finish report by 5pm,
call the bank, buy groceries. My day starts at 9am and ends at 6pm. I
must also fit in lunch with Sara at 1pm, school pick up at 3pm. Order
the tasks by deadline and importance, give each one a time block, and
add one short break every 90 minutes. Reply with the plan only, as a
simple timetable.
```

## Example out

9:00 to 10:30, work on the report. 10:30 to 10:45, short break. 10:45 to 11:30, call the bank. 11:30 to 1:00, finish the report. 1:00 to 2:00, lunch with Sara. 2:00 to 2:45, buy groceries. 2:45 to 3:00, short break. 3:00, school pick up. 3:30 to 5:00, review the report and send it. 5:00 to 6:00, free time. The report is done before its 5pm deadline.

## Why it works

The prompt gives the model the three things a day plan needs: the tasks with deadlines, the start and end times, and the commitments that cannot move. Ordering by deadline and importance stops the model from putting easy tasks first. The break every 90 minutes keeps the plan human instead of a solid block of work.

## Variations

**Only the top three.** Ask for a plan that covers only the three most important tasks. Use this when the day is overfull and the rest must wait.

**Hour by hour.** Ask for the plan as one line per hour with no extra words. Use this when you want to glance at the plan on your phone during the day.

## When it fails

It fails when the tasks have no times or deadlines, because the model cannot order them. It also fails when the day is packed past the end time, because the model will squeeze tasks into time that does not exist. Add a deadline to each task and leave at least one free hour in the day.

## Works with

Works with ChatGPT, Claude and Gemini.
