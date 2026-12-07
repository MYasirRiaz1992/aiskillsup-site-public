---
id: AIT-0035
title: Qodo
slug: qodo
description: "Qodo is an AI code review platform for teams. It reviews every pull request, enforces your rules, and bills by credit, from $30 a month."
category: ai-coding-tools
subcategory: ""
topics: [code-review, coding, quality]
entities: [qodo]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Qodo free?"
    a: "No. Qodo has no permanent free tier. Every workspace starts with a 14 day free trial, no card required, and qualified open source projects can apply for free access."
  - q: "How much does Qodo cost?"
    a: "Pro Team starts at $30 a month for a pack of 2,000 credits, about 19 pull request reviews. Larger packs cost $60 and $240 a month. Each credit costs $0.015. Enterprise is custom priced."
  - q: "What is a Qodo credit?"
    a: "A credit is the unit Qodo uses to meter review activity. Every code review draws credits from your monthly pool. Smaller pull requests draw fewer credits and larger ones draw more."
  - q: "What does Qodo review?"
    a: "Qodo reviews pull requests on GitHub, GitLab, Bitbucket and Azure DevOps, with Gerrit on Enterprise. It checks for bugs, security issues, style breaks and rule violations."
  - q: "Was Qodo called CodiumAI?"
    a: "Yes. The company was CodiumAI and rebranded to Qodo on 30 September 2024. Its open source PR-Agent became Qodo Merge, which then became Qodo 2.0 in February 2026."
  - q: "Does Qodo write code?"
    a: "No. Qodo reviews code and suggests fixes. It does not write new features. Its Agentic Quality Toolbox adds a quality layer on top of coding agents that do write code."
  - q: "Does Qodo train models on my code?"
    a: "No. Qodo says it does not train models on your code. Your code is used only to generate reviews for your team."
  - q: "What happens when my credits run out?"
    a: "Reviews keep running on overage at the same per-credit rate, up to a monthly spending cap you set. Unused credits expire at the end of each monthly cycle."
  - q: "Is there a limit on repositories or users?"
    a: "No. Qodo sets no limits on repositories, users or reviews on any plan. Your developers do not need Qodo accounts. Reviews draw from the shared credit pool."
  - q: "What happened to Qodo Gen?"
    a: "Qodo Gen, the IDE plugin, has a retirement date of 30 October 2026. The review platform itself continues. Test generation was also removed from the pull request bot on 1 October 2026."
vendor: Qodo
officialUrl: https://qodo.ai
pricing:
  free: false
  from: 30
  currency: USD
platforms: [web, vscode, jetbrains]
factsCheckedOn: 2026-12-06
alternatives: [github-copilot, cursor, claude-code]
kind: tool
---


## Summary

Qodo is an AI code review platform for teams. It reads every pull request and reviews it like a careful senior developer, then leaves comments, flags risks and suggests fixes. You pay by credit, not by seat, with packs from $30 a month.

## Key facts

| | |
|---|---|
| What it does | AI code review for pull requests, with rules and governance |
| Vendor | Qodo, formerly CodiumAI |
| Free plan | No, 14 day free trial only |
| Paid plans from | $30 a month (Pro Team credit pack) |
| Credit price | $0.015 per credit, pooled across the team |
| Platforms | Web, VS Code, JetBrains, GitHub, GitLab, Bitbucket, Azure DevOps |
| Official site | https://qodo.ai |
| Facts checked on | 6 December 2026 |

## What is Qodo?

Qodo is a code review platform built by the company formerly known as CodiumAI. It plugs into your Git host and reviews every pull request automatically, before a human looks at it. The review covers bugs, security problems, performance issues, style breaks and violations of your own team rules.

Qodo 2.0 shipped on 4 February 2026 with agentic code review at its centre. Instead of one pass over the diff, specialised agents look at scoped slices of the change and a central judge weighs the findings against your rules and past merge data. The review depth adapts to risk: a small low-risk change gets a Lite review, most changes get a Standard review, and complex or high-risk changes get an Extended multi-agent review. Trivial changes are skipped, so you pay only for the reviews that run.

Qodo is not a coding agent. It does not write new features or build apps. It reviews code that people or coding agents wrote, and it adds a quality layer on top of coding agents. That distinction matters: Qodo is the second pair of eyes, not the hands on the keyboard.

> **Tip:** Write your team rules down before you turn Qodo on. A rule like "every database query must use an index" turns into a check on every pull request, and Qodo links each finding to the rule it cites, so a human can verify it fast.

## Features

1. **Agentic pull request review.** Specialised agents review the change, then a judge node weighs the findings. Each finding links to the code it refers to.
2. **Rules system, no limit.** You write your own rules in plain language, and Qodo enforces them on every review. There is no cap on the number of rules.
3. **Context engine.** Qodo reads your codebase, pull request history and past reviews, so its findings fit your project instead of generic advice.
4. **Pre-PR review skills.** You can review a local diff before you open a pull request, and catch problems while the work is still on your machine.
5. **Dashboard and analytics.** The dashboard shows review volume, credit balance, burn rate and which rules catch the most issues.
6. **IDE plugin and CLI.** The Qodo IDE plugin brings review into VS Code and JetBrains, and the Agentic Toolbox adds a command line layer for quality workflows.

## Use cases

1. **Reviewing every pull request.** A team lead gets an automated first pass on every merge request, so human review starts from a short list of real issues instead of a cold diff.
2. **Enforcing team standards.** A team writes its style and security rules once, and Qodo checks them on every change, with no reminders needed.
3. **Catching bugs before merge.** A developer opens a pull request and Qodo flags a null check, a race condition or a broken query before the code reaches production.
4. **Reviewing agent-written code.** A team that uses coding agents lets Qodo review the agents' pull requests, because agent output arrives faster than humans can read it.
5. **Onboarding new developers.** A new hire opens their first pull request and gets clear, specific feedback on the team conventions, without waiting for a senior to find time.
6. **Auditing open-source contributions.** A maintainer runs Qodo on outside contributions to spot security issues and style breaks before merging a stranger's code.
7. **Governing multi-repo code.** A platform team applies the same rules across many repositories and sees the results in one dashboard.
8. **Preparing for a compliance review.** A regulated team uses the rules system and audit trail to show that every change passed the same checks.

## Best for

1. **Engineering teams.** Teams that open many pull requests get a consistent first review on every one, without adding reviewers.
2. **Teams using coding agents.** When agents write most of the code, an independent review layer keeps quality from slipping as volume grows.
3. **Regulated industries.** Teams that need audit logs, strict data retention and on-premises deployment get those on Enterprise.
4. **Open-source maintainers.** Qualified open-source projects can apply for free access and get review help on community contributions.

## How to use Qodo

1. **Sign in and install.** Sign in with GitHub, Google or email, then install Qodo on your repositories. You need Admin access to install. No card is needed for the trial.
2. **Write your rules.** Add the rules that matter to your team, in plain language. Start with five or six real rules, not fifty.
3. **Open a pull request.** Qodo reviews the change automatically and posts its findings as comments on the pull request.
4. **Read the findings.** Each finding links to the code and the rule it cites. Fix what matters and dismiss what does not, and Qodo learns from the pattern.
5. **Watch the dashboard.** Check the credit balance and burn rate, and pick the credit pack that fits your review volume when the trial ends.

## How to get the best results

1. **Start with a few strong rules.** Five rules your team actually follows beat fifty rules nobody reads. Add more only when a real problem repeats.
2. **Set the review depth per repo.** Use Auto by default and set a fixed depth only where a repo needs it. A small fix does not need an Extended review.
3. **Treat findings as a shortlist.** Read the linked code before you accept a fix. Qodo is usually right, and when it is wrong it is wrong with confidence.
4. **Track which rules catch issues.** The dashboard shows per-rule catch counts. Retire rules that never fire and fix rules that often mislead.
5. **Size the pack from trial data.** The trial shows your real review volume. Pick the pack that covers a normal month, and let overage handle the busy weeks.

## Prompts to try

These three review instructions are ready to paste into your Qodo rules. Adjust the bracketed parts to fit your project.

1. **Security first.** "Flag any code that handles user input without validation, any SQL built from strings, and any secret or key written in plain text. Explain the risk in one sentence each." Good for a first rule that catches real harm.
2. **Check the tests.** "For every changed function, check whether a test covers the new behaviour. If no test exists, say so and name the function." Good for teams that want tests with every change.
3. **Keep it readable.** "Flag functions longer than 50 lines and suggest where to split them. Flag variable names that do not say what the value holds." Good for keeping a growing codebase easy to read.

## Pros and cons

**Pros:** reviews every pull request with no per-seat fee, a rules system with no limit, a context engine that learns your codebase, no limits on repos or users, no training on your code, and a free 14 day trial with no card.

**Cons:** there is no permanent free tier, so the trial ends and you must pay to keep reviewing. Credits expire at the end of each month, so a quiet month wastes part of the pack. Cost per review varies with pull request size, so the monthly bill is not fixed. The IDE plugin is being retired, and test generation is gone from the pull request bot.

## Pricing

Qodo bills by credit, not by seat. Prices checked 6 December 2026 on qodo.ai/pricing.

- **Free trial, $0 for 14 days.** Unlimited reviews and credits, no card required. When it ends, reviews pause until you pick a plan.
- **Pro Team, from $30 a month.** Credit packs of $30, $60 and $240 a month. Each credit costs $0.015. The $30 pack holds 2,000 credits, about 19 pull request reviews by Qodo's estimate. Qodo says a review costs about $1.55 on average. No annual commitment, no per-seat fee, no rate limits. Overage runs at the same rate up to a cap you set.
- **Enterprise, custom.** Everything in Pro Team, plus on-premises or air-gapped deployment, Gerrit support, bring your own keys, audit logs, priority support and a dedicated account manager.
- **Open source, free.** Qualified open-source projects can apply to the Qodo for Open Source program for free access.

Credits expire at the end of each monthly cycle. Pick a pack that fits your normal volume, and size up if you hit overage every month.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Qodo monthly prices: free trial 0 dollars, Pro Team packs 30, 60 and 240 dollars">
<title>Qodo monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Trial</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">$30 pack</text>
<rect x="70" y="50" width="38" height="18" fill="#2563eb" />
<text x="114" y="62" font-size="14" fill="#0f1e3d">$30</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">$60 pack</text>
<rect x="70" y="90" width="75" height="18" fill="#2563eb" />
<text x="151" y="102" font-size="14" fill="#0f1e3d">$60</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">$240 pack</text>
<rect x="70" y="130" width="300" height="18" fill="#7c3aed" />
<text x="376" y="142" font-size="14" fill="#0f1e3d">$240</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Trial is free for 14 days.</text>
</svg>

## Responsible use

> **Note:** Qodo does not train models on your code, but its review still reads your whole codebase. Check your data rules before you connect a private repository, and use the Enterprise plan with strict data retention if your industry needs it.

Do not treat an AI review as a replacement for human review on high-risk changes. A review that finds nothing is not proof the change is safe, and a review that flags nothing on a payments change still needs a person. Do not paste secrets into your rules, and do not let a review bot approve its own pull requests. Keep a human in the loop for anything that touches money, health data or production access.

## Qodo vs alternatives

**GitHub Copilot** is the broader coding assistant. It writes code, completes lines, chats and reviews, all inside your editor and GitHub. Qodo does one job, review, and does it across Git hosts with a rules engine Copilot does not match.

**Cursor** is an AI-first editor with an agent that writes and edits code across files. It is the tool you code in. Qodo is the tool that checks the code after it is written, and it works no matter which editor your team uses.

**Claude Code** is a terminal agent that reads, edits and tests code. It is powerful for developers who live in the terminal. Qodo is for teams that want every pull request reviewed to the same standard, with governance and a dashboard.

### Compare at a glance

| | Qodo | GitHub Copilot | Cursor | Claude Code |
|---|---|---|---|---|
| Free plan | No, 14 day trial only | Yes | Yes | No, needs a paid Claude plan or API account |
| Paid plans from | $30 a month (Pro Team) | $10 a month (Pro) | $8 a month (Plus) | $17 a month (Pro, annual billing) |
| Best for | Teams that want every PR reviewed | Developers who want AI inside their editor and GitHub flow | Agent coding in one editor | Terminal-first agent coding |
| Coding agent | No, it reviews code | Yes, agent mode | Yes, Agent, Plan Mode, Cloud agents | Yes, it is a coding agent |
| Image creation | No | Not stated | Not stated | Not stated |
| Web search | No | Not stated | Not stated | Not stated |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Qodo in action

Two videos, both checked 6 December 2026:

- **Best AI Code Review Tools for Coding Agents (2027)** (YouTube, Qodo). Qodo compares built-in review in Codex, Claude Code, Cursor Bugbot and GitHub Copilot with its own independent review layer, and shows when to use both. [Watch on YouTube](https://www.youtube.com/watch?v=UPPUhAv1ay4)
- **Why More Context Makes Your Agent Dumber and What to Do About It (Nupur Sharma, Qodo)** (YouTube, AI Engineer). A talk on why bigger context windows make agents worse at review, and how Qodo splits review work across specialised agents. [Watch on YouTube](https://www.youtube.com/watch?v=EcqMYoIV57A)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free trial, the price, credits, what Qodo reviews, the CodiumAI rebrand, whether it writes code, training on your code, overage, repo limits and Qodo Gen.

## Source

Facts and prices checked 6 December 2026 against the official pricing page: https://qodo.ai/pricing
