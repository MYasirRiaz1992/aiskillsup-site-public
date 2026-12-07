---
id: NWS-0016
title: "How Google Antigravity Turns Coding Into Agent Teamwork"
slug: google-antigravity-agents-reshaping-software-engineering
description: "Google's Varun Mohan explains how Antigravity's Orchestrator, swarm and Remote Agents let coding agents plan, build and test across whole repositories."
category: ai-coding-news
subcategory: ""
topics: [antigravity, ai-agents, coding-agents, gemini-4, software-engineering]
entities: [antigravity, gemini]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Google Blog
sourceUrl: https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/
newsCategory: AI Coding News
faq:
  - q: "What is Google Antigravity?"
    a: "A developer platform from Google DeepMind that runs coding agents across desktop, CLI and IDE."
  - q: "What does Orchestrator do?"
    a: "It switches between Gemini 4 Carbon and Hydrogen inside one task as complexity changes."
  - q: "Do I need to be an expert to use agent coding tools?"
    a: "No. Start with an ambitious task and give the agent ways to verify its output."
---


## Summary

Google Antigravity lead Varun Mohan described how coding agents are changing software engineering. New features called Orchestrator, /swarm and Remote Agents let agents plan, build and test across whole repositories, switching between Gemini 4 models as a task changes, while engineers review the finished work.

## Key facts

| Item | Detail |
|---|---|
| What | New agentic features in Google Antigravity: Orchestrator, /swarm and Remote Agents |
| When | Described 30 November 2026 by Antigravity lead Varun Mohan |
| Models | Gemini 4 Neon, Hydrogen and Carbon, switched dynamically inside one task |
| Result | Orchestrator reaches near-Carbon success on Terminal-Bench 4.0, 19 percent faster, 24 percent less quota |
| Scale | More than 100,000 Googlers build with Antigravity and Gemini 4 every day |
| Access | Antigravity desktop app, command line interface and IDE extensions |

## What happened

Early AI coding tools were built around single turn autocomplete and short chat snippets. A developer stayed inside a single file, prompted the model, and stitched every step together by hand. Engineers now hand off much longer, messier tasks across entire repositories, with subagents doing the multi-step legwork. Instead of thinking line by line, developers think at the task level.

Antigravity now runs Gemini 4 Neon, Hydrogen and Carbon together. Neon is the everyday workhorse, Carbon handles the heaviest reasoning and verification, and Hydrogen gives fast execution with four adjustable thinking levels. Orchestrator switches between Carbon and Hydrogen inside a single task. On Terminal-Bench 4.0, Orchestrator reaches near-Carbon success while finishing tasks 19 percent faster and using 24 percent less quota.

When a task outgrows a single session, /swarm coordinates a team of parallel agents in isolated workspaces so edits never collide, paired with verifier agents that run tests and challenge diffs. With the Plugin Marketplace, agents pull context across more than 50 developer tools, cloud services and MCP servers. Remote Agents run in cloud virtual machines, so a developer can start a refactor, step away, check progress from a phone or desktop browser, and come back to passed tests and a pull request ready for review.

Google's own use shaped the features. More than 100,000 Googlers build with Antigravity and Gemini 4 every day. Five weeks of internal testing directly shaped /swarm, and engineers asked for a built-in Swarm UI with a live message board, an agent roster and a trajectory graph.

## What it means

Developers are shifting from writing lines to defining the work and checking the result. The teams getting the most out of Antigravity make their codebases verifiable: fast deterministic tests, clean compiler and lint signals, and isolated test environments. Those loops let an agent write code, run tests and catch regressions before a human opens the diff.

There is a catch. An agent is only as reliable as the feedback loops it is given. If a test suite takes 45 minutes to run or local environments are brittle, agents cannot self-correct.

> **Note:** The Terminal-Bench 4.0 figures come from Google's own tests. Independent results have not been published yet.

## Frequently asked questions

### What is Google Antigravity?

A developer platform from Google DeepMind for coding agents across desktop, CLI and IDE.

### What does Orchestrator do?

It switches between Gemini 4 Carbon and Hydrogen inside one task as complexity changes.

### Do I need to be an expert to use agent coding tools?

No. Start with an ambitious task and give the agent ways to verify its output.

## Source

Google Blog, interview with Varun Mohan, 30 November 2026, as published on [Google Blog](https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/).
