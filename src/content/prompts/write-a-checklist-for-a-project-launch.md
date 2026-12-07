---
id: PRM-0064
title: Write a checklist for a project launch
slug: write-a-checklist-for-a-project-launch
description: "Give a project and a launch date and get a checklist in the right order, with an owner for each item and a final go or no-go check."
category: productivity-and-daily-work
topics: [productivity, checklists, launches]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write a checklist for a project launch. The project is [project] and it launches on [launch date]. The checklist must cover [areas], in the order they need to happen. Give each item a checkbox, a short action and an owner where it matters. End with a final go or no-go check. Reply with the checklist only."
worksWith: [chatgpt, claude, gemini]
variables: [project, launch date, areas]
faq:
  - q: "What do I put in place of [project]?"
    a: "Write the project in a few words, for example 'the new online shop'. The checklist will be built around it."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your project and send it."
  - q: "What areas should the checklist cover?"
    a: "Replace [areas] with the parts that matter, for example 'website, payments, stock and marketing'. The checklist will follow that order."
---
## Summary

This prompt writes a checklist for a project launch. You give the project, the launch date and the areas it must cover. The AI lists the items in the order they need to happen, with a checkbox, a short action and an owner where it matters, and ends with a final go or no-go check.

## The prompt

```
Write a checklist for a project launch. The project is [project] and it
launches on [launch date]. The checklist must cover [areas], in the
order they need to happen. Give each item a checkbox, a short action and
an owner where it matters. End with a final go or no-go check. Reply
with the checklist only.
```

## When to use

- You are launching a project and do not want to miss a step.
- You need one list the whole team can follow.
- You want to know what must happen first and what can wait.
- You need a final check before you say go.

## How to adapt

Replace [project] with the project, for example 'the new online shop'. Replace [launch date] with the date, for example 'June 15'. Replace [areas] with the parts, for example 'website, payments, stock and marketing'.

## Example in

```
Write a checklist for a project launch. The project is the new online
shop and it launches on June 15. The checklist must cover website,
payments, stock and marketing, in the order they need to happen. Give
each item a checkbox, a short action and an owner where it matters. End
with a final go or no-go check. Reply with the checklist only.
```

## Example out

Launch checklist for the new online shop, June 15. Website: test the home page and the checkout, owner Ali. Payments: run a test payment and check the refund flow, owner Sara. Stock: count stock and set low stock alerts, owner Omar. Marketing: send the launch email and post on social media, owner Sara. Final check: all items ticked, payments working, stock ready. Go or no-go: go only if every item is ticked.

## Why it works

The prompt gives the model three facts to work with: the project, the date and the areas. That keeps the list focused on your launch, not on a general template. It asks for order, owners and a go or no-go check, so each item has a place and a person. The line "Reply with the checklist only" stops extra text, so the result is ready to use.

## Variations

**Short version for a small launch.** Drop the owners and the final go or no-go check from the prompt, and ask for ten items or fewer. Use it when one person runs the whole launch and a short list is enough.

**Team version with dates.** Add a due date for each item and ask for the items grouped by week. Use it when a team shares the work and you need to see who is late.

## When it fails

The prompt fails when the areas are vague, because the model then guesses what your launch needs. It also fails for a very large launch with many teams, because one flat list hides the parts that depend on each other. In both cases, split the launch into smaller parts and run the prompt once for each part.

## Works with

Works with ChatGPT, Claude and Gemini.
