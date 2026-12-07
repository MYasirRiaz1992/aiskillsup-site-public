---
id: AIT-0059
title: AutoGen
slug: autogen
description: "AutoGen is Microsoft's free, open-source framework for multi-agent AI systems. In maintenance mode since October 2025, with Agent Framework as successor."
category: ai-productivity-tools
subcategory: ""
topics: [agents, multi-agent, python]
entities: [autogen, microsoft]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is AutoGen free?"
    a: "Yes. AutoGen is free and open source under the MIT licence. You pay only for the model calls your agents make."
  - q: "Is AutoGen still maintained?"
    a: "Only for bug and security fixes. Microsoft put AutoGen in maintenance mode on 2 October 2025. It will not receive new features."
  - q: "What replaced AutoGen?"
    a: "Microsoft Agent Framework is the official successor. It reached version 1.0 on 3 April 2026 for Python and .NET, and it combines AutoGen with Semantic Kernel."
  - q: "What is AG2?"
    a: "AG2 is a fork of AutoGen 0.2, created in November 2024 by the original AutoGen authors. It is a separate community project, not a Microsoft rename, and it keeps the classic AutoGen API."
  - q: "Can I still use AutoGen?"
    a: "Yes. Existing AutoGen code still runs, and the framework is stable. For new projects, Microsoft points to Agent Framework, and existing 0.2 users can move to AG2."
  - q: "What is AutoGen Studio?"
    a: "AutoGen Studio is a web app built on AutoGen. It lets you set up agents, skills and team workflows in a browser, test them in chat, and watch the agents talk to each other."
  - q: "Do I need to code to use AutoGen?"
    a: "Yes, for the framework. You define agents and teams in Python or .NET. AutoGen Studio gives you a no-code interface for building and testing teams."
  - q: "Which models does AutoGen support?"
    a: "AutoGen works with models from OpenAI, Anthropic, Google, Azure and other providers, plus local models through Ollama. You bring your own API keys."
  - q: "What is a group chat in AutoGen?"
    a: "A group chat is a team of agents that talk to each other in turns to solve a task. A manager or a selector picks which agent speaks next, until the task ends."
  - q: "Should new projects use AutoGen?"
    a: "No, not for new work. Start with Microsoft Agent Framework or AG2 instead. Use AutoGen only if you already have AutoGen code to keep running."
vendor: Microsoft
officialUrl: https://microsoft.github.io/autogen/
pricing:
  free: true
platforms: [python, dotnet]
factsCheckedOn: 2026-12-06
alternatives: [crewai, langflow, chatgpt]
kind: tool
---

## Summary

AutoGen is Microsoft Research's open-source framework for building multi-agent AI systems. Instead of one model doing everything, you create several agents that talk to each other in a group chat until the task is done. It is free and open source, but Microsoft put it in maintenance mode on 2 October 2025, so new projects should use its successor, Microsoft Agent Framework, or the community fork AG2.

## Key facts

| | |
|---|---|
| What it does | Open-source framework for multi-agent AI systems |
| Vendor | Microsoft |
| Free plan | Yes, free and open source under the MIT licence |
| Paid plans from | No paid plan |
| Platforms | Python, .NET |
| Official site | https://microsoft.github.io/autogen/ |
| Facts checked on | 6 December 2026 |

## What is AutoGen?

AutoGen lets AI agents solve a problem by talking to each other. You give each agent a job, put them in a group chat, and let them pass messages until the work is done. One agent writes code, another runs and tests it, a third fixes the errors, and the chat continues until the code runs clean. That is the core idea, and it works for writing, research, planning and data work as well as code.

AutoGen started in 2023 as a Microsoft Research project. Version 0.4, released in January 2025, rewrote it around three parts: a core API for event-driven agents, an AgentChat API for group chats and teams, and extensions for models and tools. AutoGen Studio adds a no-code web interface on top.

The project split in November 2024, when the original authors forked the code and launched AG2 as a separate community project. Microsoft kept its own AutoGen, rewrote it as 0.4, then put it in maintenance mode on 2 October 2025 and pointed new users to Microsoft Agent Framework. The last Microsoft release is version 0.7.5, from 30 September 2025.

> **Tip:** If you already have AutoGen code, keep it running, it is stable. If you are starting fresh, do not pick AutoGen. Start with Microsoft Agent Framework for new Microsoft-based work, or AG2 if you want the classic AutoGen API.

## Features

1. **Conversable agents.** Each agent is an AI with a role and a system message. Agents send and receive messages, call tools and ask humans for input.
2. **Group chat teams.** Build teams where agents take turns: round robin in a fixed order, a selector that picks the next speaker, or a swarm that hands work to the right agent.
3. **Code execution.** Agents can write code and run it in a sandbox, see the errors, and fix the code themselves until it works.
4. **Human in the loop.** A human can join the chat, approve steps, answer questions and stop the team when it goes off track.
5. **Tool use.** Agents call functions, APIs and search tools. Tools are plain Python or .NET functions with a description the model can read.
6. **AutoGen Studio.** A web app for building teams without code: define agents, skills and workflows in the browser, then test them in chat.

## Use cases

1. **Code writing and testing pair.** One agent writes a function, another runs the tests and reports errors, and the first agent fixes them until the tests pass.
2. **Data analysis team.** Agents pull data, run the analysis, check the numbers and write a plain-language summary.
3. **Research team.** A planner breaks a question into parts, search agents gather facts, and a writer combines them into a report with sources.
4. **Content pipeline.** A writer drafts, an editor checks tone and facts, and a reviewer approves, before a human publishes the result.
5. **Math problem solving.** Agents try different approaches to a hard problem, check each other's work, and agree on an answer.
6. **Customer support simulation.** Agents play the customer, the support rep and the quality checker to test a support flow before it goes live.
7. **Planning and scheduling.** A team of agents builds a project plan, checks dependencies and flags conflicts.
8. **Teaching multi-agent design.** Students build small agent teams and watch the chat to learn how agents divide work and recover from errors.

## Best for

1. **Developers with existing AutoGen code.** The framework is stable and still runs, so existing projects keep working.
2. **Researchers studying multi-agent systems.** AutoGen is one of the most cited frameworks for agent conversation research.
3. **Teams learning agent design.** Small agent teams in AutoGen Studio show how multi-agent work behaves, step by step.
4. **Python and .NET shops.** AutoGen 0.4 supports both languages, with the same team concepts in each.

## How to use AutoGen

1. **Install AutoGen.** Run pip install autogen-agentchat and pip install autogen-ext[openai]. You need Python 3.10 or higher.
2. **Set your API key.** Add an API key for OpenAI, Azure or another provider, or point AutoGen at a local model through Ollama.
3. **Define your agents.** Create an AssistantAgent for each role, with a name, a system message and the tools it may use.
4. **Create a team.** Group the agents into a RoundRobinGroupChat, a SelectorGroupChat or a Swarm, and set a termination rule.
5. **Run and check.** Start the team on a task, read the chat log, and fix the weak agents. Keep the run in Docker when agents execute code.

## How to get the best results

1. **Keep each agent focused.** One agent writes, one tests, one reviews. Agents with one job make fewer mistakes.
2. **Set a termination rule.** Tell the team when to stop, such as a maximum number of turns or a word like TERMINATE, so chats never run forever.
3. **Test with cheap models first.** Run the team on a small model while you fix prompts and team logic, then switch to a stronger model.
4. **Add human approval for risky steps.** Let a human approve code that runs, messages that go out, and files that change.
5. **Know the successor before you start.** Read the Microsoft Agent Framework migration guide if your team might outgrow AutoGen, so you do not rebuild later.

## Prompts to try

These three prompts are ready to paste into an AutoGen agent or team task. Replace the bracketed parts with your own details.

1. **Coder agent.** "Write a Python function that [task]. Return only the code, with a short comment for each step. Do not explain anything outside the code." Good for a coding agent in a two-agent team.
2. **Critic agent.** "Review the code below. List every bug, security problem and style issue you find, with the line number for each. Then say whether the code is safe to run." Good for the testing agent in the team.
3. **Group chat task.** "Work together to plan [project]. The planner breaks the work into tasks, the researcher finds the facts, and the writer turns it into a plan. Stop when the plan is complete and say TERMINATE." Good for a first multi-agent team.

## Pros and cons

**Pros:** free and open source, flexible conversation patterns, code execution built in, a no-code Studio interface, and support for both Python and .NET.

**Cons:** in maintenance mode since October 2025, with no new features coming. Version 0.4 is not compatible with 0.2 code. The AG2 split confuses newcomers about which project to use. You pay for every model call, and long group chats use many tokens.

## Pricing

AutoGen is free. Prices checked 6 December 2026.

- **AutoGen framework, $0.** Free and open source under the MIT licence. No account, no plan, no usage cap from Microsoft.
- **AutoGen Studio, $0.** The no-code web app is part of the project and free to run yourself.
- **No paid plan.** There is no hosted AutoGen service and no support plan to buy. You pay for the model calls your agents make, and for the server if you host Studio yourself.

### Monthly price at a glance

<svg width="100%" height="100" viewBox="0 0 480 100" role="img" aria-label="Bar chart of AutoGen price: free, 0 dollars">
<title>AutoGen price</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">AutoGen</text>
<rect x="110" y="10" width="4" height="18" fill="#2563eb" />
<text x="120" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="60" font-size="12" fill="#64748b">AutoGen is free and open source. You pay for the model calls your agents make.</text>
<text x="0" y="78" font-size="12" fill="#64748b">Microsoft stopped new development in October 2025. Agent Framework is the successor.</text>
</svg>

## Responsible use

> **Note:** AutoGen is in maintenance mode, so do not start a new project on it. Pick Microsoft Agent Framework or AG2 for new work, and keep AutoGen only for code you already have.

Agents that run code can damage a system if they go wrong, so always run code execution in Docker or another sandbox, never on your main machine. Do not give agents access to secrets, payment tools or production data without limits. Check team outputs before they reach users, especially facts and code. Set spending limits with your model provider, because long group chats use many tokens.

## AutoGen vs alternatives

**CrewAI** organises agents by role and task, like a team with job descriptions. AutoGen organises agents by conversation, with agents talking in a group chat. CrewAI is actively developed; AutoGen is in maintenance mode.

**Langflow** is visual. You build agents by dragging components onto a canvas. AutoGen is code first, which suits developers who want the whole system in Python or .NET.

**ChatGPT** is a chatbot, not a framework. It answers questions in chat. AutoGen lets you build a team of agents that work together on a task, with tools, code execution and human approval, and run it as part of your own product.

### Compare at a glance

| | AutoGen | CrewAI | Langflow | ChatGPT |
|---|---|---|---|---|
| Free plan | Yes | Yes | Yes | Yes |
| Paid plans from | No paid plan | No paid self-serve plan | No paid plan | $8 a month (Go) |
| Best for | Developers building multi-agent conversations | Teams building multi-agent systems in Python | Developers building agents and RAG visually | Everyday work, drafting, coding |
| Coding agent | None | None | None | Codex |
| Image creation | Not stated | Not stated | Not stated | Yes |
| Web search | Yes, through search tools | Yes, through search tools | Yes, through search tools | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: AutoGen in action

Two videos, both checked 6 December 2026:

- **AutoGen Tutorial For Beginners 2027 | Microsoft AutoGen Tutorial | AutoGen Studio** (YouTube, Simplilearn). A full beginner course: what AutoGen is, how two agents write and test code together, and how AutoGen Studio works. [Watch on YouTube](https://www.youtube.com/watch?v=sCNXU0_IWzc)
- **An overview of AutoGen Studio 2.0 in under 10 minutes!** (YouTube, Getting Started with Jeff). A short tour of the Studio interface: agents, skills, workflows and multi-agent interaction. [Watch on YouTube](https://www.youtube.com/watch?v=DZBQiAFiPD8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, maintenance mode, the successor, AG2, current use, Studio, coding, models, group chats and new projects.

## Source

Facts checked 6 December 2026 against the official AutoGen site at https://microsoft.github.io/autogen/ and the AutoGen project record on GitHub.
