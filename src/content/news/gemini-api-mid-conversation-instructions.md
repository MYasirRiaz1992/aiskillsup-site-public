---
id: NWS-0013
title: "Gemini API Lets Agents Change Rules Mid-Chat"
slug: gemini-api-mid-conversation-instructions
description: "Google added mid-conversation system instructions to the Gemini API. Agents can now change rules and tools mid-session without losing the prompt cache."
category: ai-tool-news
subcategory: ""
topics: [gemini, gemini-api, ai-agents, developer-tools, prompt-caching]
entities: [gemini]
priority: P2
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
sourceName: Google
sourceUrl: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/
newsCategory: AI Tool News
faq:
  - q: "Is it in preview?"
    a: "Yes, public preview across all Gemini 4 models."
  - q: "Does it cost extra?"
    a: "No separate fee. Tokens are billed at standard input rates."
  - q: "Can it change MCP tools?"
    a: "No. Only function tools, through added_tools and removed_tools."
---


## Summary

Google added mid-conversation system instructions to the Gemini API on 3 December. Developers can now change a session's rules or tools in the middle of a long agent run, and earlier turns stay cached, so the change adds no cost or delay.

## Key facts

- **What:** mid-conversation system instruction and tool changes in the Gemini API.
- **When:** in public preview from 3 December 2026, across all Gemini 4 models on the v1beta endpoint.
- **How:** a system_input step sent at any turn, before user_input, with the same weight as the top-level instruction.
- **Cache:** earlier turns stay cached, because system_input appends at the turn boundary.
- **Tools:** add tools with added_tools and remove them with removed_tools, while the top-level list stays the same. Only function tools are supported, not MCP server tools.
- **Price:** no separate fee. Tokens in system_input steps are billed at standard input rates, and earlier turns keep cached-token rates.

## What happened

Long-running agents often work across dozens, if not hundreds, of turns, and rules, permissions and available tools change along the way. Until now, developers could not give the model a new system instruction or update its tools without paying a price.

Two workarounds existed, and both had a cost. Putting new instructions in a user message keeps the cache but carries less weight. Rewriting the system instruction invalidates the cache, and the model reprocesses the whole history, adding cost and latency.

The Interactions API now offers a third way: a system_input step at any turn, with the same authority as the top-level instruction, while earlier turns stay cached. The developer passes the previous turn's ID in previous_interaction_id and places system_input directly before user_input. The top-level system_instruction stays unchanged, so the prompt prefix stays valid in the cache.

Each system_input appends to the history and stays active for the session. Rules on different topics stay in effect, and the model favors the most recent system_input on a conflict. Retrieved interactions show each step in order.

### How the options compare

| Approach | Prompt cache | Authority |
|---|---|---|
| Instructions in a user message | Kept | Weaker than system instructions |
| Rewrite the system instruction | Lost | Full |
| system_input step | Kept | Same as system instruction |

Tool updates work the same way: declarations sit at the start of the prompt, so changing the top-level list between turns breaks the cache. With system_input, the list stays the same, and added_tools and removed_tools update the functions the model can call. Only function tools are supported, not MCP server tools.

## What it means

Agents can now adapt to new rules without a cost penalty. A session that discovers a spending limit halfway through no longer forces a choice between a weak instruction and a cache reset. Apps can also gate tools behind authentication, and take them away again when returning to read-only review.

But system_input steers the model, it does not secure the app. Google says the application should still authorize every function call, and keep untrusted content out of system_input. The feature is still in preview, and support for the Gemini Enterprise Agent Platform is still to come.

> **Note:** system_input steers the model. It does not replace backend checks.

## Frequently asked questions

**Is it in preview?**
Yes, public preview across all Gemini 4 models.

**Does it cost extra?**
No separate fee. Tokens are billed at standard input rates.

**Can it change MCP tools?**
No, only function tools.

## Source

Google, Gemini API update post, 3 December 2026, on [the Google Blog](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/).
