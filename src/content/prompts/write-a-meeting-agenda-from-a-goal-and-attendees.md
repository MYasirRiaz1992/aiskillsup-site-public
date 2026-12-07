---
id: PRM-0060
title: Write a meeting agenda from a goal and attendees
slug: write-a-meeting-agenda-from-a-goal-and-attendees
description: "Give a meeting goal and the attendees and get a timed agenda with 3 to 5 items, a leader for each, and the decisions you must make."
category: productivity-and-daily-work
topics: [productivity, meetings, agendas]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write a meeting agenda from this goal and these attendees. Goal: [goal] Attendees: [attendees] The meeting lasts [length] minutes. Give 3 to 5 agenda items with a time for each, name who leads each item, and end with a short list of decisions we must make. Reply with the agenda only."
worksWith: [chatgpt, claude, gemini]
variables: [goal, attendees, length]
faq:
  - q: "What do I put in place of [goal]?"
    a: "Write the one thing the meeting must achieve, for example 'agree the launch date for the new website'. A clear goal keeps the agenda short."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your goal and attendees and send it."
  - q: "How long should the meeting be?"
    a: "Replace [length] with the minutes, for example 45. Short meetings need fewer items, so keep the agenda to 3 to 5 items."
---
## Summary

This prompt writes a meeting agenda from a goal and a list of attendees. You give the goal, the people and the length of the meeting. The AI gives three to five agenda items with a time for each, names who leads each item, and ends with the decisions you must make.

## The prompt

```
Write a meeting agenda from this goal and these attendees. Goal: [goal]
Attendees: [attendees] The meeting lasts [length] minutes. Give 3 to 5
agenda items with a time for each, name who leads each item, and end
with a short list of decisions we must make. Reply with the agenda only.
```

## When to use

- You need to run a meeting and want a clear plan.
- You want everyone to know what the meeting must decide.
- You need to keep a meeting on time and on topic.
- You want to send an agenda before the meeting starts.

## How to adapt

Replace [goal] with the aim, for example 'agree the launch date for the new website'. Replace [attendees] with the people, for example 'Ali, Sara and Omar'. Replace [length] with the minutes, for example 45.

## Example in

```
Write a meeting agenda from this goal and these attendees. Goal: agree
the launch date for the new website. Attendees: Ali, Sara and Omar. The
meeting lasts 45 minutes. Give 3 to 5 agenda items with a time for each,
name who leads each item, and end with a short list of decisions we must
make. Reply with the agenda only.
```

## Example out

Meeting agenda, 45 minutes. Goal: agree the launch date for the new website. 1. Review the remaining work, 10 minutes, led by Ali. 2. Check the test results, 10 minutes, led by Sara. 3. Pick the launch date, 15 minutes, led by Omar. 4. Agree who announces it, 10 minutes, led by Ali. Decisions to make: the launch date, the announcement owner, and the back up date if testing slips.

## Why it works

The prompt starts from the goal, so every agenda item serves a decision instead of filling time. A fixed number of items with a time and a leader each keeps the meeting tight. The short list of decisions at the end means nobody leaves unsure of what was agreed.

## Variations

**Short stand up.** Ask for three items in 15 minutes with no leaders named. Use this when the meeting is a daily check in and everyone knows their part.

**Decision only.** Ask for an agenda that lists only the decisions to make, with one line of context each. Use this when the group already knows the background and only needs to vote.

## When it fails

It fails when the goal is vague, such as "discuss the website", because the items turn into open talk. It also fails when the time is too short for the items, such as five topics in 20 minutes. Write the goal as one decision and match the items to the minutes you have.

## Works with

Works with ChatGPT, Claude and Gemini.
