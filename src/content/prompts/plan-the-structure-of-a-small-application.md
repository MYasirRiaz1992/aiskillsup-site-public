---
id: PRM-0020
title: Plan the structure of a small application
slug: plan-the-structure-of-a-small-application
description: "Plan a small app before you build it, with its main parts, how they connect, and a short list of files and folders one developer can build."
category: coding-and-development
topics: [coding, planning, apps]
entities: [chatgpt, claude, github-copilot, cursor]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Plan the structure of a small application that does this: [idea] The app is for [audience] and should be built with [technology]. List the main parts of the app, what each part does, and how they connect. Keep the plan simple enough for one developer to build in a few weeks. Suggest the files and folders in a short list. Reply with the plan only, no extra explanation."
worksWith: [chatgpt, claude, github-copilot, cursor]
variables: [idea, audience, technology]
faq:
  - q: "What do I put in place of [idea]?"
    a: "Write what the app should do in one or two lines, for example a habit tracker where users tick off daily habits and see a weekly streak."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude, GitHub Copilot and Cursor. Paste the prompt with your code and send it."
  - q: "What if my app idea is big?"
    a: "Start with the smallest version that still works, for example one habit list and one streak view. Add more parts later, once the first version runs."
---

## Summary

This prompt plans the structure of a small application before you build it. You describe the idea, the audience and the technology. The AI lists the main parts, what each does, how they connect, and the files and folders. It suits solo developers and small teams.

## The prompt

```
Plan the structure of a small application that does this: [idea]
The app is for [audience] and should be built with [technology].
List the main parts of the app, what each part does, and how they
connect. Keep the plan simple enough for one developer to build
in a few weeks. Suggest the files and folders in a short list.
Reply with the plan only, no extra explanation.
```

## When to use

- You have an app idea and want a plan before you code.
- You need to see the parts and how they connect.
- You work alone and want a plan you can build in weeks.
- You want a short list of files and folders to start from.

## How to adapt

Replace [idea] with what the app should do, for example a habit tracker where users tick off daily habits and see a weekly streak. Replace [audience] with who will use it, for example people who want to build small daily habits. Replace [technology] with what you will build it with, for example Python and a simple web page.

## Example in

```
Plan the structure of a small application that does this: a habit
tracker where users tick off daily habits and see a weekly streak.
The app is for people who want to build small daily habits and should
be built with Python and a simple web page. List the main parts of the
app, what each part does, and how they connect. Keep the plan simple
enough for one developer to build in a few weeks. Suggest the files
and folders in a short list. Reply with the plan only, no extra
explanation.
```

## Example out

Parts: 1. A home screen where users tick off habits for the day. 2. A habit list where users add or remove habits. 3. A streak view that shows the weekly count with simple bars. 4. A small store that saves habits and ticks on the device. Files: main.py for the app, habits.py for the habit logic, storage.py for saving, and index.html for the page. One developer can build this in two to three weeks.

## Why it works

Listing the main parts first gives the plan a shape before any code is written. Saying how the parts connect stops a plan that is only a list of names. A short file list turns the plan into a starting point you can build from. The one developer limit keeps the plan small enough to finish.

## Variations

**Plan with a data model.** Add the line "list the data each part stores". Use this when the app saves user data and you need to plan the store early.

**Plan for two weeks only.** Add the line "keep the plan to what one developer can build in two weeks". Use this when you need the smallest working version fast.

## When it fails

An idea that is too big gives a plan that is a wish list, not a build plan. If the parts feel vague, cut the idea to one main job and plan that first. A technology you have not named also fails, so name the stack in [technology] before you run the prompt.

## Works with

Works with ChatGPT, Claude, GitHub Copilot and Cursor.
