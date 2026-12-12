---
id: AIT-1366
title: Tessl
slug: tessl
description: "Tessl is a registry and manager for AI coding agent skills, with reviews, evals and security scans. Free plan with 1,000 credits a month."
category: ai-coding-tools
subcategory: Coding Agent Skills
topics: [coding agents, agent skills, developer tools]
entities: [tessl]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Tessl free?"
    a: "Yes. The Free plan costs $0 a month and includes 1,000 credits each month, access to the Tessl agent, and unlimited publishing and installing of plugins and skills in a single workspace."
  - q: "How much does Tessl cost?"
    a: "Team costs $100 a month with 5,000 credits each month. Enterprise uses custom pricing with a platform fee plus credits. Publishing and installing plugins is always free."
  - q: "What is a skill in Tessl?"
    a: "A skill is a set of step by step instructions that teaches a coding agent how to do a workflow, such as debugging an API, reviewing code for security issues, or writing tests."
  - q: "Which coding agents does Tessl work with?"
    a: "Tessl docs list full support for Claude Code, Cursor, Gemini, Codex, Copilot CLI, and Copilot in VS Code. Setup is automatic for those agents when you run tessl init."
  - q: "Do I need Tessl if I already use a coding agent?"
    a: "Only if you want help finding, installing, reviewing, and managing skills for that agent. Tessl sits beside your agent. It does not replace the editor or the agent you already use."
  - q: "What do Tessl credits pay for?"
    a: "Credits pay for reviews, evals, and Tessl agent runs. They all draw from one balance. Publishing and installing plugins and skills uses no credits."
  - q: "Do Tessl credits expire?"
    a: "Yes. Credits expire monthly on the Free and Team plans, and annually on Enterprise. Team and Enterprise users can add credit bundles when they need more."
  - q: "Are skills in the Tessl registry checked for security?"
    a: "Skills installed from the Tessl Registry are scanned for security problems using Snyk, and security scores are shown in the registry. You should still review a skill before you install it."
  - q: "Can I publish my own skill on Tessl?"
    a: "Yes. You can publish and install unlimited plugins and skills on every plan, including Free. Reviews on publicly published plugins are free on the Free plan."
  - q: "How do I install Tessl?"
    a: "Install the Tessl command line tool, create an account with Google or GitHub, then run tessl init in your project. The docs give install commands for macOS, Linux, and Windows."
vendor: Tessl
officialUrl: https://tessl.io
pricing:
  free: true
  from: 100
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [claude-code, cursor, github-copilot]
kind: tool
---

## Summary

Tessl is a registry and manager for AI coding agent skills. A skill is a set of instructions that tells a coding agent how to do a task in the right way, such as debugging an API or writing tests. Tessl helps you find skills, install them into a project, review their quality, and publish your own. It has a free plan with 1,000 credits a month, and paid plans start at $100 a month for a team.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Registry and manager for AI coding agent skills and plugins |
| Vendor | Tessl |
| Free plan | Yes, $0 a month with 1,000 credits each month |
| Paid plans from | $100 a month for Team, Enterprise is custom |
| Works with | Claude Code, Cursor, Gemini, Codex, Copilot CLI, Copilot in VS Code |
| Platforms | Web, macOS, Windows, Linux |
| Official site | https://tessl.io |
| Facts checked on | 12 December 2026 |

## What is Tessl?

Tessl calls itself the management layer for AI agent skills. Most coding agents can now load skills, which are folders of instructions that teach the agent a workflow or how to use a library, an API, or a team process. The problem is that skills are easy to copy and hard to manage. Copies drift apart, and nobody knows which version is current or whether a skill is safe to run.

Tessl treats skills like software packages. You search a registry, install a skill with a command, and the installation is tracked in tessl.json. Skills are versioned, and the registry shows review scores, evaluation results, and security scores, so you can judge a skill before you install it.

Tessl is not a code editor, although every plan includes access to a Tessl agent. Its main job is the layer around the agent you already use, such as Claude Code, Cursor, Codex, Gemini, or Copilot. If you never use skills, Tessl has little to offer you. If your team writes agent instructions in every repository, it is built for that problem.

## Features

1. **Skills registry.** Browse and search evaluated skills and plugins in the Tessl Registry, or search from your terminal with the tessl command. Featured skills cover areas such as databases, testing, security, debugging, and API work.
2. **Install and version control.** Install skills into a project or globally for all your projects. Installations are tracked in tessl.json, skills are versioned, and you can check for updates, reinstall to update, or remove a skill with a command.
3. **Reviews and evals.** Skills get review scores that cover quality, structure, and how well agents find and load the skill. Evals test a skill by running agents on real tasks, so you can see whether the skill changes results instead of guessing.
4. **Security scanning.** Skills installed from the registry are scanned for security problems using Snyk. Security scores sit beside quality scores in the registry, and the command line tool asks for permission before installing a skill with critical or high findings.
5. **Publish your own skills.** Publish unlimited plugins and skills on every plan, including Free. Publishing and installing never use credits. Reviews on publicly published plugins are free on the Free plan.
6. **Team controls.** Team adds role management inside a workspace and the choice of agent and model per task. Enterprise adds install and publish policies, mandatory organisation skills, audit logs, multiple workspaces, and SAML single sign on.

## Use cases

1. **Teaching an agent your stack.** A developer installs a skill for the database or framework the project uses, so the agent follows current best practice instead of inventing API calls from memory.
2. **Sharing team workflows.** A team publishes its code review, testing, and release procedures as skills. Every developer installs the same version, and updates roll out in a controlled way.
3. **Checking skill quality before use.** A lead developer compares review scores and eval results for two similar skills and installs the one with proof behind it.
4. **Standardising agent behaviour across tools.** One person uses Claude Code and another uses Cursor. Both install the same skills, so the agents follow the same team rules.
5. **Publishing a library skill.** A library maintainer publishes a skill that teaches agents how to use the library correctly, then uses reviews and evals to improve it over time.
6. **Auditing what agents load.** A larger organisation uses Enterprise policies and audit logs to control which skills can be installed and to mandate standard skills across teams.
7. **Debugging and testing help.** A developer installs skills for debugging API endpoints or writing test suites, and the agent loads them automatically when the task matches.
8. **Trying skills at no cost.** A solo developer uses the Free plan to search, install, and publish skills, and spends the monthly credits on reviews, evals, and agent runs.

## Best for

1. **Developers who already use a coding agent.** If Claude Code, Cursor, Codex, Gemini, or Copilot is part of your day, Tessl adds a managed supply of skills for that agent.
2. **Teams with shared procedures.** Teams that keep rewriting the same instructions in every repository gain one registry, one version history, and shared quality checks.
3. **Library and API owners.** Publishing a skill is a direct way to help agents use your product correctly, with reviews and evals to show whether it works.
4. **Organisations rolling out agents.** Enterprise controls, policies, and audit logs suit companies that need governance over what agents are told to do.

## How to use Tessl

1. **Install the command line tool.** Follow the setup guide in the Tessl docs for your operating system. The docs give commands for macOS, Linux, and Windows.
2. **Create an account.** Go to the Tessl Registry, choose log in, then create an account with Google or GitHub. The Free plan needs no payment to start.
3. **Initialise your project.** From the root of a repository you already have, run tessl init. This sets up your coding agent to use Tessl and creates tessl.json if one does not exist.
4. **Search and install skills.** Search the registry on the web or with tessl search in your terminal. Check the review and security scores, then install with tessl install and the skill name.
5. **Work as normal, then maintain.** Your agent loads relevant skills automatically based on the task and files. Use tessl list to see what is installed, tessl outdated to check for updates, and tessl uninstall to remove a skill.

## How to get the best results

1. **Read the scores before you install.** A high review score and clean security results are a good sign. A low score means the skill needs work, however good its description sounds.
2. **Start with skills for your real stack.** Install skills that match your frameworks, database, and daily workflows first. A small set of relevant skills beats a large set you never trigger.
3. **Pin versions when it matters.** The registry shows a commit specific install command when security results are available for that version. Use it to install the exact version that was scanned.
4. **Write team skills for repeated work.** If you paste the same instructions into agent chats every week, turn them into a skill, publish it to your workspace, and install it everywhere.
5. **Watch your credits.** Reviews, evals, and agent runs draw from one balance, and credits expire monthly on Free and Team. Spend them on checks that change a decision, and set spending limits on paid plans.

## Prompts to try

These four prompts are ready to paste into your coding agent after Tessl is set up. Replace the bracketed parts with your own details.

1. **Find a skill.** "Find me a skill for debugging API endpoints and show me its review and security scores before installing it." Good for a first search with quality checks included.
2. **Use an installed skill.** "Debug the failing [endpoint name] endpoint. Follow the installed debugging skill and show each check you run." Good for seeing whether a skill improves the work.
3. **Draft a team skill.** "Turn our pull request review checklist into a skill. Keep each step short and say when the skill should load: [paste checklist]." Good for turning team procedure into reusable instructions.
4. **Check for drift.** "List the skills installed in this project and tell me which ones look out of date or overlap with each other." Good for keeping a project tidy as skills pile up.

## Pros and cons

**Pros:** a real free plan with 1,000 credits a month and unlimited publishing and installing. Skills are versioned and tracked like packages. Review scores, evals, and Snyk security scanning give evidence before you install. It works across the main coding agents instead of locking you to one editor.

**Cons:** Tessl only helps if you use coding agents and skills, so it is not a first coding assistant for beginners. The jump from Free to Team at $100 a month is steep for a small team. Credits expire monthly on Free and Team, and frontier models use credits faster. Scores reduce risk but do not remove the need to read what you install.

## Pricing

Tessl pricing was checked on the official pricing page on 12 December 2026. Prices are in US dollars. One credit balance covers reviews, evals, and Tessl agent runs. Publishing and installing plugins and skills is always free and uses no credits.

Free costs $0 a month. It is for developers trying Tessl on their own. It includes 1,000 credits each month, access to the Tessl agent, unlimited publishing and installing of plugins and skills, reviews and evals on Tessl default models, free reviews on publicly published plugins, and a single workspace. Credits expire monthly.

Team costs $100 a month. It is for teams standardising how they build skills. It includes everything in Free, 5,000 credits each month, the choice of agent and model per task, and role management within a workspace. You can buy more credits, set spending limits, and pay only for what you use beyond your monthly credits. Credits expire monthly.

Enterprise uses custom pricing, with a platform fee plus credits and volume discounts. It adds install and publish policies, mandatory organisation skills, audit logs, multiple workspaces, SAML single sign on, bring your own model options, and dedicated support. Credits expire annually.

Exact credit costs are listed in the Tessl pricing reference. Frontier models use credits faster, so the same balance goes further on cheaper models.

## Responsible use

A skill can tell your agent to run commands and change files. Treat installing one like installing a software package. Read the skill, check its review and security scores, and prefer a pinned version when offered. The command line tool asks for permission when a skill has critical or high security findings. Do not approve that prompt without understanding the finding.

Keep private code and secrets out of skills you publish publicly, and check who can install private team skills. On paid plans, set spending limits so evals and agent runs cannot run up a surprise bill. A good score is evidence, not a guarantee, so review agent output as you would with any tool.

## Tessl vs alternatives

**Claude Code** is a coding agent itself. It reads your project, writes and edits code, and runs commands. Tessl does not compete with that job. It supplies and manages skills that Claude Code and other agents load, so the two are normally used together.

**Cursor** is an AI code editor. You write and edit code inside it, with agent help built in. Tessl sits outside the editor and manages skills across tools, which matters most when a team uses more than one agent or editor.

**GitHub Copilot** is an AI assistant inside editors and on GitHub, known for code completion and chat. Tessl is narrower and deeper in one area: finding, reviewing, versioning, and governing the skills your agents follow. If you want one assistant to write code, Copilot is the direct choice. If you want control over agent skills, Tessl is the specialist.

### Compare at a glance

| Feature | Tessl | Claude Code | Cursor | GitHub Copilot |
| --- | --- | --- | --- | --- |
| Main job | Manage agent skills and plugins | Coding agent in the terminal | AI code editor | AI assistant in editors and GitHub |
| Writes code itself | Through the Tessl agent, as a side feature | Yes, core job | Yes, core job | Yes, core job |
| Skills registry | Yes, with reviews, evals, and security scores | No public registry of its own in this comparison | No | No |
| Works across agents | Yes, Claude Code, Cursor, Gemini, Codex, Copilot | It is one agent | It is one editor | It is one assistant |
| Free plan | Yes, 1,000 credits a month | Check the official site | Check the official site | Check the official site |
| Paid plans from | $100 a month for Team | Check the official site | Check the official site | Check the official site |

Tessl prices checked 12 December 2026. Check each official site before you pay, because prices change.

## Watch: Tessl in action

No verified video is listed here. The official Tessl site and docs at https://tessl.io are the reliable place to see the registry, the pricing page, and the setup guide in their current form.

## Frequently asked questions

The ten questions and answers for this page are held in the frontmatter and rendered by the template. They cover the free plan, pricing, credits, supported agents, security scanning, publishing, and setup.

## Source

Facts and prices checked 12 December 2026 against the official Tessl pricing page at https://tessl.io/pricing and the official Tessl docs at https://docs.tessl.io. Re-check on the official site before publishing: https://tessl.io
