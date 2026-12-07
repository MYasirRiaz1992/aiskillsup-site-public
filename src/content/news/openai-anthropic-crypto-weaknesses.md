---
id: NWS-0009
title: "OpenAI and Anthropic Found Weaknesses in Internet Crypto"
slug: openai-anthropic-crypto-weaknesses
description: "OpenAI and Anthropic found weaknesses in widely used cryptography. Both labs will move their own systems to post-quantum standards by mid 2027."
category: ai-research-news
subcategory: ""
topics: [cryptography, post-quantum, ai-safety]
entities: [openai, anthropic]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: OpenAI
sourceUrl: https://openai.com/index/joint-statement-recent-advances-cryptography
newsCategory: AI Research News
---

## Summary

OpenAI and Anthropic said their unreleased models found weaknesses in some of the cryptography that protects the internet. The two labs reported the findings to the United States government, and both now plan to move their own systems to post-quantum standards by the first half of 2027.

## Key facts

- **What:** researchers at OpenAI and Anthropic found weaknesses in widely used cryptography.
- **When:** found in recent months, announced 5 December 2026.
- **Risk:** the flaws are in the maths. NIST standards are not affected.
- **Response:** both labs told the United States government at once.
- **Deadline:** both labs will move their own systems to post-quantum crypto by mid 2027.

## What happened

OpenAI and Anthropic published a joint statement on 5 December. While testing unreleased models, researchers at each lab separately found weaknesses in some of the cryptography that protects the internet. The flaws have always existed in the underlying mathematics. The findings do not affect NIST post-quantum standards, and they are not an immediate threat to the public.

Both labs told the United States government at once and have worked with it since. The government referred to the findings on 2 December, when the NSA called for faster quantum-safe crypto. The statement backs that call: the new standards use different maths.

Both companies will move their own systems to the first half of 2027, with critical systems earlier. They test models before release, so defenders get time to act. They will not publish their methods, and they have tightened security around their best models.

The statement also draws a line around what the findings are not. The weaknesses are unrelated to Anthropic's recent papers on lattice cryptography, and the new post-quantum standards use different maths that do not share the same flaws. The labs test their models' cryptography skills before release, so defenders get time to act. They also tightened security around their best models and added safeguards so their commercial and internal models cannot help develop new attacks on widely used cryptography.

### What the statement says

| Area | What it means |
|---|---|
| Own systems | Migration moved to the first half of 2027 |
| Critical systems | Migration finishes earlier |
| NIST standards | Not affected by the weaknesses |
| Public threat | None right now |

### What happens next

1. OpenAI and Anthropic migrate their own systems by mid 2027.
2. Governments and companies speed up their own move to the new standards.
3. The labs keep testing unreleased models and keep the methods private.

## What it means

Two rival labs spoke with one voice. Nothing breaks today, and the replacement standards are safe. The real news is the timetable: the labs moved their migration from years away to months away. For everyone else, the job is the same: move to post-quantum standards on schedule.

The joint statement also sets a pattern. When two rivals find the same danger, they tell the government first and publish together. Expect more joint warnings as models get stronger, and expect vendors to be asked for their own migration dates.

> **Tip:** If you run systems with sensitive data, ask your vendors when they will support post-quantum standards.

## Frequently asked questions

**Should I worry?**
No. The weaknesses are not an immediate threat to the public.

**Why announce together?**
Both labs found the flaws separately, so the response is shared.

**Will they publish the methods?**
No. Access is restricted so the methods cannot be misused.

## Source

Joint statement from OpenAI and Anthropic, [openai.com](https://openai.com/index/joint-statement-recent-advances-cryptography).
