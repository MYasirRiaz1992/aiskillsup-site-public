---
id: TLS-0905
title: Job Safety Analysis Template
slug: job-safety-analysis-template
description: "Build a job safety analysis table from job steps, hazards and controls, to plan safe work and brief the team before the job starts."
category: calculator-tools
topics: [job safety analysis, safety, template, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: job-safety-analysis-template
faq:
  - q: "What is a job safety analysis?"
    a: "It is a table that breaks a job into steps, lists the hazard in each step and names the control that keeps it safe."
  - q: "How do I list the steps?"
    a: "Type them separated by commas, such as Climb the ladder, Carry the drill, Drill the hole. Each comma starts a new row."
  - q: "How many steps should a job have?"
    a: "Break the job into small clear steps. Most jobs need between 3 and 10 steps. Too few hides hazards, and too many makes the table hard to read."
  - q: "What is a control?"
    a: "It is the action that keeps a hazard from hurting someone, such as holding the rails, using a tool lanyard or wearing a dust mask."
  - q: "Is this a legal safety document?"
    a: "No. This tool builds a draft table for planning. A real job safety analysis must be checked and signed by a competent person on site."
---

Build a job safety analysis table. Type the job title, the steps, the hazards and the controls, each list separated by commas, and the tool counts the rows.

## Try next

- {{link:TLS-0868}}
- {{link:TLS-0842}}

## How to use

Type the job title, then the job steps separated by commas, then the hazards separated by commas, then the controls separated by commas. Press Build job safety analysis. The tool shows the job, the row count and the first step, hazard and control. Press Try an example to build the example for drilling a hole in the wall. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool splits each list on commas and counts the items. A job with 3 steps generates a table with 3 rows, each with a step, a hazard and a control.

## Worked example

Take the job of drilling a hole in the wall with 3 steps, 3 hazards and 3 controls. The tool counts 3 steps, so the table has 3 rows. The first row is climbing the ladder, with a fall from height, controlled by holding the rails.

## What the result means

The result gives you a table to brief the team before the job starts. Each row pairs one step with its hazard and the control that keeps it safe.
