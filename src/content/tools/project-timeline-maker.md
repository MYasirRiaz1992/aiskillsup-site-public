---
id: TLS-0600
title: Project Timeline Maker
slug: project-timeline-maker
description: "Build a timeline for your project. Add milestones with dates to see the key steps in order from the start to the finish."
category: finance-and-everyday-calculators
topics: [project timeline, milestones, project planning, schedule, project management]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: project-timeline-maker
faq:
  - q: "What is a project timeline?"
    a: "A project timeline is a list of the key steps, or milestones, of a project in date order. It shows what happens first, what happens next and when the project finishes."
  - q: "What is a milestone?"
    a: "A milestone is one key step in a project, such as the kickoff, the design being done or the launch. Each milestone has a date, so the team knows when it should happen."
  - q: "Do I have to type milestones in date order?"
    a: "No. You can type them in any order and the tool sorts them by date, from the earliest to the latest, before it shows the timeline."
  - q: "What does day 0 mean?"
    a: "Day 0 is the first milestone, the start of the project. A milestone on day 4 happens 4 days after the start, and a milestone on day 14 happens 14 days after the start."
  - q: "Can I download the timeline?"
    a: "Yes. Press Download result after you generate the timeline and the tool saves it as a plain text file you can keep or print."
---

Build a timeline for your project. Add milestones with dates, and the tool lists the key steps in order from the start to the finish.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Type each milestone on its own line, in the form milestone name and date, for example Kickoff and 2026-12-01. Press Generate and the tool shows the milestones sorted by date, with the number of days from the first milestone, and a bar chart of one bar per milestone. Press Try an example to check the tool with Kickoff on 1 December, Design done on 5 December and Launch on 15 December. Press Clear to start again, Copy result to copy the timeline, or Download result to save it as a text file.

## The logic

The tool reads each line as a milestone name and a date. It sorts all the milestones by date, from the earliest to the latest. It takes the first milestone as day 0, then works out how many days after that date each later milestone falls. The chart under the result shows one bar per milestone, scaled by its days from the first milestone, so later steps have longer bars.

## Worked example

Use the example: the milestones are Kickoff on 2026-12-01, Design done on 2026-12-05 and Launch on 2026-12-15. Kickoff is the first milestone, so it is day 0. Design done is 4 days after Kickoff, so it is day 4. Launch is 14 days after Kickoff, so it is day 14. The total span of the project is 14 days, and the chart shows bars of 0, 4 and 14 days.

## What the result means

The timeline shows the order of the key steps and the gaps between them. A long gap between two milestones means a long stretch of work, and a short gap means the steps follow each other fast. If a milestone date moves, the days from the start change too, so check the timeline after any change to see if the finish date still works.
