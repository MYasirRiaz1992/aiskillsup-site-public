---
id: PRM-0061
title: Draft a polite follow-up message after a meeting
slug: draft-a-polite-follow-up-message-after-a-meeting
description: "Turn meeting notes into a polite follow-up message that thanks the other person, lists the agreed actions, and asks for a confirmation."
category: productivity-and-daily-work
topics: [productivity, email, follow-up]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Draft a polite follow-up message after a meeting about [meeting topic]. The meeting was with [person] and we agreed on [agreed actions]. The message should thank them, list the agreed actions with owners and dates, and ask them to confirm by [deadline]. Keep the tone [tone] and the message under [length] words. Reply with the message only."
worksWith: [chatgpt, claude, gemini]
variables: [meeting topic, person, agreed actions, deadline, tone, length]
faq:
  - q: "What do I put in place of [meeting topic]?"
    a: "Write what the meeting was about, for example 'the new website launch'. The message will open with that topic."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your meeting notes and send it."
  - q: "How do I list the agreed actions?"
    a: "Replace [agreed actions] with the actions and who does them, for example 'Ali sends the draft by Monday, Sara reviews it by Wednesday'."
---
## Summary

This prompt drafts a polite follow-up message after a meeting. You give the topic, the person, the agreed actions, the confirmation deadline, the tone and the length. The AI writes a message that thanks them, lists the actions with owners and dates, and asks them to confirm.

## The prompt

```
Draft a polite follow-up message after a meeting about [meeting topic].
The meeting was with [person] and we agreed on [agreed actions]. The
message should thank them, list the agreed actions with owners and
dates, and ask them to confirm by [deadline]. Keep the tone [tone] and
the message under [length] words. Reply with the message only.
```

## When to use

- You want to confirm what was agreed after a meeting.
- You need to send a polite thank you with clear next steps.
- You want everyone to have the same list of actions.
- You need a reply by a set date and want to ask for it politely.

## How to adapt

Replace [meeting topic] with the subject, for example 'the new website launch'. Replace [person] with who you met, for example 'Sara from marketing'. Replace [agreed actions] with the actions, for example 'Ali sends the draft by Monday, Sara reviews it by Wednesday'. Replace [deadline] with the date, for example 'Friday'. Replace [tone] with a word, for example 'warm and professional'. Replace [length] with the word limit, for example 120.

## Example in

```
Draft a polite follow-up message after a meeting about the new website
launch. The meeting was with Sara from marketing and we agreed on Ali
sends the draft by Monday, Sara reviews it by Wednesday. The message
should thank them, list the agreed actions with owners and dates, and
ask them to confirm by Friday. Keep the tone warm and professional and
the message under 120 words. Reply with the message only.
```

## Example out

Hi Sara, thank you for your time today on the new website launch. It was good to agree the next steps together. Ali will send the draft by Monday, and you will review it by Wednesday. Please let me know if the dates work for you, and confirm by Friday so we can keep to the launch plan. Thanks again for your help. Best regards, Ali.

## Why it works

The prompt gives the model the facts a good follow up needs: the topic, the person, the agreed actions, and the deadline to confirm. The tone and word limit keep the message polite without turning it into a long letter. Asking for owners and dates turns the message into a record, not just a thank you.

## Variations

**Shorter version.** Ask for the message in under 50 words. Use this when the follow up is a quick note after a short call.

**Formal version.** Ask for a formal tone with full names and a clear subject line. Use this when the message goes to a client or a senior manager.

## When it fails

It fails when the agreed actions are missing, because the model invents actions that were never agreed. It also fails when the deadline is left out, because the reader has no reason to reply soon. List the actions with their owners before you ask for the message.

## Works with

Works with ChatGPT, Claude and Gemini.
