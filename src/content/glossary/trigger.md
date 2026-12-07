---
id: GLS-0138
title: Trigger
slug: trigger
description: "A trigger is the event that starts an automated job. Learn what triggers are, where they are used, and see a simple example."
category: automation-and-work
topics: [trigger, automation, workflow]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Trigger
shortDefinition: "The event that starts an automated job, such as a new email or a paid order."
related: [automation, workflow, webhook]
faq:
  - q: "What can be a trigger?"
    a: "Almost any event a program can notice: a new email, a paid order, a filled form, a new file, or a date and time being reached."
  - q: "Can one trigger start more than one job?"
    a: "Yes. One trigger can start several actions at once, such as sending an email, updating a record and posting a message."
---
## What it means

A trigger is the event that starts an automated job. It is the "when this happens" part of a rule. When the event happens, the job runs on its own.

Triggers can be almost anything a program can notice. A new email arrives. A customer pays. A file is added to a folder. A form is filled in. A date and time is reached. Each trigger is tied to one or more actions, and the actions run as soon as the trigger fires.

Triggers are the first part of most automation tools. You pick the trigger, then you pick what should happen next. If the trigger never happens, the job never runs. If the trigger is set up wrong, the job runs at the wrong time or too often, so the trigger must match the real event.

A good trigger is clear and simple. "When a new order is paid" is a good trigger. "When something changes" is too vague, because it is not clear what change should start the job.

## Example

A teacher sets up a trigger in a class app: when a student hands in homework, the app marks the work as received and sends the student a short thank you note. The trigger is the student handing in the work, and the two actions follow at once, with no extra work for the teacher.

## Common confusion

People often mix up a trigger and the action that follows it. The trigger is only the event that starts the job, such as a new order being paid. The action is what happens next, such as sending a receipt. People also mix up a trigger and a schedule: a schedule starts a job at a set time, while a trigger starts a job when an event happens.

## Related terms

- {{link:GLS-0135}}
- {{link:GLS-0136}}
- {{link:GLS-0137}}
