---
id: PRM-0010
title: Turn a meeting transcript into notes and action items
slug: turn-a-meeting-transcript-into-notes-and-action-items
description: "Turn a meeting transcript into a short summary plus action items with owners and deadlines, so nothing decided in the meeting gets lost."
category: writing-and-content
topics: [writing, meetings, notes]
entities: [chatgpt, claude, gemini]
priority: P1
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Turn this meeting transcript into clear notes and action items: [transcript] First write a short summary of what was decided in 3 to 4 lines. Then list the action items, each with the person responsible and the deadline if it was said. Use the names from the transcript. Mark any missing detail with the words NEED DETAIL. Reply with the notes only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [transcript]
faq:
  - q: "What do I paste in place of [transcript]?"
    a: "Paste the full text of the meeting, with the speakers names kept in. The AI uses the names to assign each action item."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt and send it."
  - q: "What if the transcript has no deadlines?"
    a: "The AI will mark the missing deadline with the words NEED DETAIL. Fill it in yourself after the meeting, so the action item is still clear."
---

## Summary

This prompt turns a meeting transcript into clear notes and action items. You paste the transcript, and the AI writes a short summary of what was decided, then lists each action with the person responsible and the deadline. It suits teams, managers and anyone who takes meeting notes.

## The prompt

```
Turn this meeting transcript into clear notes and action items:
[transcript] First write a short summary of what was decided in 3
to 4 lines. Then list the action items, each with the person
responsible and the deadline if it was said. Use the names from
the transcript. Mark any missing detail with the words NEED
DETAIL. Reply with the notes only, no extra explanation.
```

## When to use

- A meeting ended and no one wrote clear notes.
- You need action items with owners and deadlines.
- You want a short summary of what was decided.
- You missed a meeting and need to catch up fast.

## How to adapt

Replace [transcript] with the full text of the meeting, copied from your recording or notes. Keep the names of the speakers in, so the action items name the right people.

## Example in

```
Turn this meeting transcript into clear notes and action items:
Sara: The brochure is ready, we can launch on Monday.
Ali: I will book the printer for Monday morning.
Maria: I will check the paper stock today.
Sara: Please send me the final text by Friday.
First write a short summary of what was decided in 3 to 4 lines.
Then list the action items, each with the person responsible and the
deadline if it was said. Use the names from the transcript. Mark any
missing detail with the words NEED DETAIL. Reply with the notes only,
no extra explanation.
```

## Example out

Summary: the team agreed to launch the new brochure on Monday and Sara will send the final text by Friday. Action items: 1. Sara sends the final brochure text by Friday. 2. Ali books the printer for Monday morning. 3. Maria checks the paper stock today. The team will meet again on Monday at 10am to review the printed copy before it goes out.

## Why it works

The prompt asks for decisions first, so the summary holds what matters. Action items carry a name and a deadline, so each job has an owner. Names come from the transcript, so no one is assigned work they never agreed to. The NEED DETAIL marker flags gaps instead of guessing.

## Variations

**Notes for a short standup.** Ask for a summary in 2 lines and action items only, with no extra headings. Use this for a quick daily meeting.

**Notes for a long planning meeting.** Ask for the summary in 5 lines and group action items by person. Use this when many people took on work.

## When it fails

A transcript with no names gives action items with no owner, because the model cannot invent one. If the names are missing, add them by hand after the notes. A meeting with no clear decisions also fails, so ask the model to list open questions instead of a summary.

## Works with

Works with ChatGPT, Claude and Gemini.
