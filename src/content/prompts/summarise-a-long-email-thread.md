---
id: PRM-0065
title: Summarise a long email thread
slug: summarise-a-long-email-thread
description: "Paste a long email thread and get a short summary with the main point, the key decisions, the open questions and who must do what next."
category: productivity-and-daily-work
topics: [productivity, email, summaries]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Summarise this long email thread: [email thread] The summary is for [audience]. Give the main point in one sentence, then list the key decisions, the open questions, and who must do what next, with dates. Leave out greetings and small talk. Keep the summary under [length] words. Reply with the summary only."
worksWith: [chatgpt, claude, gemini]
variables: [email thread, audience, length]
faq:
  - q: "What do I paste in place of [email thread]?"
    a: "Paste the emails in order, from the first to the last. You can leave out greetings and signatures. The AI will follow the thread."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your thread and send it."
  - q: "How long should the summary be?"
    a: "Replace [length] with a number such as 150. A short summary stays readable, so start at 150 words and ask for more only if you need it."
---
## Summary

This prompt turns a long email thread into a short summary. You paste the thread, say who it is for and how long it should be. The AI gives the main point in one sentence, then lists the key decisions, the open questions, and who must do what next, with dates.

## The prompt

```
Summarise this long email thread: [email thread] The summary is for
[audience]. Give the main point in one sentence, then list the key
decisions, the open questions, and who must do what next, with dates.
Leave out greetings and small talk. Keep the summary under [length]
words. Reply with the summary only.
```

## When to use

- You were added to a long thread and need to catch up fast.
- You need the decisions from a thread without reading it all.
- You want to share a thread summary with your team.
- You need to know what is still open and who must act.

## How to adapt

Replace [email thread] with the emails, pasted in order from first to last. Replace [audience] with who reads it, for example 'my team'. Replace [length] with the word limit, for example 150.

## Example in

```
Summarise this long email thread: From Sara: Can we move the launch to
June 20? From Ali: Yes, if testing ends by June 15. From Omar: The
payment page still needs a fix. From Sara: I will chase the fix on
Monday. The summary is for my team. Give the main point in one sentence,
then list the key decisions, the open questions, and who must do what
next, with dates. Leave out greetings and small talk. Keep the summary
under 150 words. Reply with the summary only.
```

## Example out

Main point: the launch moves to June 20 if testing ends by June 15. Decisions: the launch date is June 20, and testing must end by June 15. Open questions: is the payment page fix on track, and who owns the final test. Next steps: Sara chases the payment fix on Monday, Ali finishes testing by June 15, Omar confirms the payment page is ready. No other action is needed until Monday.

## Why it works

The prompt names the four things a good summary needs: the main point, the decisions, the open questions and the next steps. That stops the model from retelling every email in order. The audience and the word limit shape the length and the tone. The "reply with the summary only" line keeps greetings and small talk out of the result.

## Variations

**Action list only.** Ask only for who must do what, with dates, and drop the main point and the decisions. Use it when the team already knows the background and only needs the actions.

**One line per email.** Ask for one sentence per email, in order, instead of a full summary. Use it when you need a record of who said what and when.

## When it fails

The prompt fails when the thread is very long, because the model may miss a late change of plan. It also fails when emails contradict each other without saying so, because the summary can then mix two opposite decisions. In both cases, read the last few emails yourself and check the decisions against them.

## Works with

Works with ChatGPT, Claude and Gemini.
