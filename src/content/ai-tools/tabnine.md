---
id: AIT-0034
title: Tabnine
slug: tabnine
description: "Tabnine is a privacy-first AI code assistant for teams. Tricentis acquired it in July 2026, and it is now sold by quote only with no public price."
category: ai-coding-tools
subcategory: ""
topics: [coding, ai-agent, privacy]
entities: [tabnine, tricentis]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Tabnine still available?"
    a: "Only for existing customers. Tricentis acquired Tabnine on 30 July 2026. There is no public price and no self-serve signup, and new users cannot start a subscription."
  - q: "Who owns Tabnine now?"
    a: "Tricentis, a software testing company. It announced the purchase on 30 July 2026 and plans to put Tabnine's Context Engine inside its Agentic Quality Engineering Platform."
  - q: "How much does Tabnine cost?"
    a: "There is no public price now. Pricing is by quote through Tricentis sales. The last published prices, from July 2026, were $39 a user a month for Code Assistant and $59 for Agentic Platform, billed annually."
  - q: "Is Tabnine free?"
    a: "No, not for new users. The free Basic plan was retired, and the VS Code extension does not onboard new users. Existing customers keep the plan they already have."
  - q: "What is Tabnine's Context Engine?"
    a: "The Context Engine is the part of Tabnine that reads your whole codebase and your team's repositories, so its suggestions follow your own code patterns and standards."
  - q: "Which IDEs does Tabnine support?"
    a: "VS Code, JetBrains IDEs, Visual Studio and Eclipse, plus a CLI for terminal workflows. The VS Code extension is now marked Legacy and does not take new users."
  - q: "Does Tabnine train on my code?"
    a: "No. Tabnine's core promise is that your code stays private. It offers self-hosted deployment, so teams that cannot let code leave their own infrastructure can still use it."
  - q: "What is the Tabnine CLI?"
    a: "The Tabnine CLI brings the assistant to the terminal for agentic workflows. The old CLI gets only critical fixes until 31 December 2026, and a plugin for OpenCode replaces it."
  - q: "Where is Tabnine's documentation?"
    a: "The docs still work at docs.tabnine.com. The main site tabnine.com now redirects to Tricentis pages, and the pricing page opens a Tricentis contact form."
  - q: "What should new users buy instead of Tabnine?"
    a: "GitHub Copilot, Cursor or JetBrains AI Assistant. All three have free plans, public prices and self-serve signup, and all three work for teams that need private code handling."
vendor: Tricentis
officialUrl: https://www.tabnine.com/
pricing:
  free: false
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-06
alternatives: [github-copilot, cursor, claude]
kind: tool
---

## Summary

Tabnine is an AI code assistant built for teams that need their code to stay private. It gives inline completions, IDE chat and autonomous agents, with self-hosted deployment and a Context Engine that learns your team's own codebase. Tricentis, a software testing company, acquired Tabnine on 30 July 2026. There is no public price and no self-serve signup any more: Tabnine is sold by quote only, and only existing customers keep using it.

## Key facts

| | |
|---|---|
| What it does | Privacy-first AI code assistant for teams |
| Vendor | Tricentis (acquired Tabnine 30 July 2026) |
| Free plan | No, not for new users |
| Paid plans from | Quote only; last published price $39 a user a month |
| Status | Acquired: no new signups, sold by quote only |
| Platforms | Windows, macOS, Linux |
| Official site | https://www.tabnine.com/ (redirects to Tricentis) |
| Facts checked on | 6 December 2026 |

## What is Tabnine?

Tabnine is an AI coding assistant that runs in your IDE and your terminal. It suggests code as you type, answers questions in chat, and can take on whole tasks as an agent. Its core promise is privacy: your code stays yours, and teams that cannot let code leave their own infrastructure can run Tabnine self-hosted.

The part that sets Tabnine apart is the Context Engine. It reads your whole codebase and your team's connected repositories, so its suggestions follow your own patterns and standards instead of generic code. It can search remote repositories for a trusted pattern and reuse it, and it can follow coaching guidelines your team writes in a .tab9guidelines file.

Tricentis acquired Tabnine on 30 July 2026. Tricentis is a software testing company, and it plans to put the Context Engine inside its Agentic Quality Engineering Platform, which runs testing agents. The announcement says nothing about the standalone coding assistant or its roadmap. The main site tabnine.com now redirects to Tricentis pages, the pricing page opens a Tricentis contact form, and the VS Code extension is marked Legacy and does not onboard new users. The docs at docs.tabnine.com still work, and existing customers keep getting support.

> **Tip:** If your team already uses Tabnine, check your renewal terms with Tricentis sales before the renewal date. The product roadmap now belongs to a testing company, so confirm in writing what stays supported.

## Features

1. **Inline completions.** Code suggestions as you type, in many languages, based on your open files and your project context. Press Tab to accept.
2. **IDE chat.** Ask questions about your code, get explanations, generate code and fix errors, without leaving the editor.
3. **Autonomous agents.** On the Agentic Platform, agents take on multi step tasks across files, with MCP tool connections and coaching guidelines.
4. **Context Engine.** Reads your codebase and connected Git or Perforce repositories, so suggestions match your team's own patterns and standards.
5. **Remote code search.** Search your remote repositories for a trusted pattern and reuse it, instead of writing the same code again.
6. **Private deployment.** Run Tabnine self-hosted or in your own cloud, with SSO, usage analytics and IP indemnification on paid plans.

## Use cases

1. **Writing code that matches team standards.** A developer gets completions that follow the team's own patterns, because the Context Engine read the codebase.
2. **Reusing trusted code.** A developer searches remote repositories for a pattern the team already uses, and reuses it instead of writing new code.
3. **Onboarding new developers.** A new hire asks Tabnine to explain a module, and gets answers grounded in the team's own code.
4. **Working with private code.** A team in a regulated industry uses self-hosted Tabnine, so no code leaves their own infrastructure.
5. **Fixing bugs faster.** A developer asks Tabnine to explain an error and suggest a fix, with the fix following the project's style.
6. **Writing tests.** A developer generates unit tests for a function, in the same style as the existing tests.
7. **Automating repetitive work.** A team uses the agent to carry out a multi file change, with coaching guidelines keeping it on track.
8. **Working from the terminal.** A developer uses the Tabnine CLI for agentic workflows without opening an IDE.

## Best for

1. **Teams with strict privacy rules.** Self-hosted deployment and a no training promise make Tabnine the choice when code cannot leave your infrastructure.
2. **Large codebases.** The Context Engine shines when there is a lot of existing code to learn from, and remote search finds patterns a new hire would miss.
3. **Existing Tabnine customers.** If your team already uses it, it keeps working, and the Context Engine is already trained on your code.
4. **Nobody new.** New users cannot sign up, so it is not a choice for a new project. GitHub Copilot, Cursor or JetBrains AI are the options instead.

## How to use Tabnine

1. **Check your access.** Tabnine is only available to existing customers. If you have no subscription, you cannot buy one, so look at GitHub Copilot, Cursor or JetBrains AI instead.
2. **Install the extension.** In VS Code, open Extensions and install "Tabnine". JetBrains, Visual Studio and Eclipse users install it from their marketplace. The VS Code extension is marked Legacy.
3. **Sign in.** Use your Tabnine account. If you used the free plan years ago and the plugin still signs you in, it may keep working.
4. **Connect your repositories.** In your account settings, connect your team's Git repositories so the Context Engine can learn your code.
5. **Start typing.** Accept completions with Tab, open the chat panel for questions, and use the agent for multi file tasks. Review every diff before you accept it.

## How to get the best results

1. **Connect your repositories first.** The Context Engine is the reason to use Tabnine. Without your code connected, its suggestions are generic.
2. **Write coaching guidelines.** A .tab9guidelines file records your team's rules, and the agent follows them. Keep the file short and specific.
3. **Use remote search before you write.** Ask Tabnine to find the pattern in your repos first. Reusing trusted code beats writing new code.
4. **Keep tasks small and clear.** The agent does best on one well scoped job at a time. Break large jobs into steps and check each one.
5. **Review every suggestion.** Generated code can look right and be wrong. Read it, run the tests, and never accept a diff you have not looked at.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details. They work in the Tabnine chat panel.

1. **Find a pattern.** "Search our repositories for how we handle [task, for example user authentication]. Show me the pattern and where it lives." Good for reusing trusted code.
2. **Explain a module.** "Explain what [module or file] does in plain English, including what it depends on and where a new developer should start reading." Good for learning a codebase.
3. **Write a test.** "Write unit tests for [function name] in [file], covering the happy path and two edge cases, in the same style as the existing tests." Good for fast test coverage.

## Pros and cons

**Pros:** the strongest privacy story of any coding assistant, with self-hosted deployment and no training on your code. The Context Engine learns your team's own codebase, and remote search reuses trusted patterns. It works in all major IDEs and in the terminal.

**Cons:** it is no longer sold to new customers, so it has no future as a standalone product. There is no public price and no free plan, and buying means talking to Tricentis sales. The VS Code extension is marked Legacy, the old CLI gets only critical fixes until 31 December 2026, and the roadmap is now decided by a testing company.

## Pricing

Tabnine has no public price now. Pricing is by quote through Tricentis sales. The figures below are the last published prices, from July 2026, kept for existing customers weighing renewal. Prices checked 6 December 2026.

- **Code Assistant, $39 a user a month, billed annually.** Completions, chat in the IDE, Jira integration, SaaS or self-hosted deployment, SSO, usage analytics and business-hours support.
- **Agentic Platform, $59 a user a month, billed annually.** Everything in Code Assistant, plus autonomous agents, the Tabnine CLI, Context Engine, coaching guidelines and MCP tool connections.

The live pricing page now opens a Tricentis contact form, so confirm current pricing with sales. LLM token use was billed separately at provider cost plus a 5 percent handling fee on the last published price list.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Tabnine last published monthly prices: Code Assistant 39 dollars, Agentic Platform 59 dollars per user">
<title>Tabnine last published monthly prices</title>
<text x="0" y="42" font-size="14" fill="#0f1e3d">Code Assistant</text>
<rect x="130" y="30" width="198" height="18" fill="#2563eb" />
<text x="334" y="42" font-size="14" fill="#0f1e3d">$39</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Agentic Platform</text>
<rect x="130" y="90" width="300" height="18" fill="#7c3aed" />
<text x="436" y="102" font-size="14" fill="#0f1e3d">$59</text>
<text x="0" y="170" font-size="12" fill="#64748b">Last published prices, July 2026, per user. Tabnine is now sold by quote only through Tricentis.</text>
</svg>

## Responsible use

> **Note:** Tabnine's future is uncertain, so do not build new workflows on it. Existing customers should confirm support and renewal terms with Tricentis in writing before the renewal date.

Do not paste passwords, API keys, private customer data or trade secrets into any coding assistant, even one that promises privacy. Do not accept generated code without reading it, and run the tests before you commit. For production changes, check security sensitive code by hand. If your team chose Tabnine for privacy, check that the self-hosted setup still meets your rules after the Tricentis acquisition.

## Tabnine vs alternatives

**GitHub Copilot** is the safer long term choice. It has a free plan, a Pro plan at $10 a month, and agent mode in many editors. Tabnine has no future as a standalone product, so any team choosing today should pick Copilot over Tabnine, unless self-hosted deployment is a hard requirement.

**Cursor** is an editor built around an agent, with a free plan and Plus at $8 a month. It is a better fit than Tabnine for developers who want agent coding as the main feature, and it is still being sold and developed.

**Claude** is the chatbot and Claude Code is the coding agent. Claude Code is often praised for careful, well structured code. Tabnine's Context Engine is the one feature Claude Code does not match, but Claude Code is available to buy today and Tabnine is not.

### Compare at a glance

| | Tabnine | GitHub Copilot | Cursor | Claude |
|---|---|---|---|---|
| Free plan | No, not for new users | Yes, 2,000 completions a month | Yes, limited Agent and Chat | Yes |
| Paid plans from | $39 a month last published, now quote only | $10 a month (Pro) | $8 a month (Plus) | $20 a month (Pro) |
| Best for | Teams that need code to stay private | Developers who live in GitHub | Agent coding in one editor | Long documents, careful writing |
| Coding agent | Tabnine agent, Agentic Platform | Agent mode, cloud agent | Agent, Plan Mode, Cloud agents | Claude Code |
| Image creation | No | Not stated | Not stated | No |
| Web search | Not stated | Not stated | Not stated | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Tabnine in action

One video, checked 6 December 2026. It was recorded before the Tricentis acquisition, so the signup steps it shows no longer work for new users.

- **How to Reuse Your Best Code with Tabnine's Remote Code Search** (YouTube, Tabnine, official). Shows how remote code search finds trusted patterns in connected Git or Perforce repositories, and how a .tab9guidelines file triggers a search. [Watch on YouTube](https://www.youtube.com/watch?v=kpV6z_7cqaI)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering availability, the Tricentis acquisition, the cost, the free plan, the Context Engine, supported IDEs, privacy, the CLI, the documentation and what new users should buy instead.

## Source

Facts and prices checked 6 December 2026 against the Tricentis acquisition announcement, Tabnine documentation at docs.tabnine.com and independent roundups dated 29 November to 3 December 2026. Re-check on the official site before publishing: https://www.tabnine.com/
