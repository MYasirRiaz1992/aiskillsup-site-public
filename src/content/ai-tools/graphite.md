---
id: AIT-0766
title: Graphite
slug: graphite
description: "Graphite is an AI code review platform for GitHub teams, built on stacked pull requests, an AI reviewer and a merge queue. Free Hobby plan."
category: ai-coding-tools
subcategory: AI Code Review
topics: [code review, pull requests, github]
entities: [graphite, cursor]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Graphite free?"
    a: "Yes. The Hobby plan is free for personal account repositories, with limited AI reviews and limited Graphite Chat."
  - q: "How much is Graphite Starter?"
    a: "Starter is $20 a user a month billed annually. It adds GitHub organisation repositories, Slack notifications and team insights."
  - q: "Which plan has unlimited AI reviews?"
    a: "The Team plan at $40 a user a month billed annually. It also adds the merge queue and review customisations."
  - q: "Does Graphite work outside GitHub?"
    a: "No. Graphite is built for GitHub repositories, with GitHub Enterprise support on the Enterprise plan."
  - q: "What is a stacked pull request?"
    a: "A chain of small pull requests where each one builds on the last. Reviewers read them in order, so no single review is huge."
  - q: "Is there a free trial?"
    a: "Graphite documents a 30 day trial with Team features. Check the official pricing page for current trial terms."
  - q: "Who owns Graphite now?"
    a: "Cursor agreed to acquire Graphite in December 2025. Graphite says it continues to operate independently."
  - q: "Can I self host Graphite?"
    a: "No. Graphite is a hosted service and does not offer a self hosted deployment."
  - q: "Does Graphite train AI on my code?"
    a: "Graphite says code sent for Chat is not used for AI training. Check the current privacy controls for your plan."
  - q: "Do all team members need a seat?"
    a: "Yes, paid plans bill every member of the Graphite team. Invite only the people who need access."
vendor: Graphite
officialUrl: https://graphite.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [coderabbit, greptile, qodo]
kind: tool
---

## Summary

Graphite helps developers review and ship code faster on GitHub. It combines stacked pull requests, a review inbox, an AI reviewer called Graphite Agent and a merge queue. The Hobby plan is free for personal account repositories.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | An ai code review platform for github, built around stacked pull requests |
| Vendor | Graphite |
| Free plan | Yes, Hobby plan for personal account repos |
| Paid plans from | Starter $20 a user a month billed annually, Team $40 |
| Platforms | web, macos, windows, linux |
| Official site | https://graphite.com |
| Facts checked on | 12 December 2026 |

## What is Graphite?

Graphite started with a simple idea: large pull requests are slow to review, so work should ship as a stack of small, dependent pull requests. Its CLI and editor tools make stacking practical, and its web inbox keeps review work in one place. On top of that sits Graphite Chat and AI Reviews, which summarise changes, answer questions about code and flag problems before a human reviewer spends time on them.

Cursor agreed to acquire Graphite in December 2025, and Graphite says it continues to operate independently. The pricing page now also promotes Cursor Cloud Agents inside Graphite, so the two products are drawing closer. For a buyer today, the practical point is that Graphite is a GitHub tool: it works with GitHub repositories, including organisation repos on paid plans, and there is no self hosted option.

The free Hobby plan is real but narrow. It covers personal account repositories with limited AI reviews and limited chat. Teams that want organisation repos need Starter, and teams that want unlimited AI reviews and the merge queue need the Team plan. Read the plan limits before you roll it out to a whole engineering org.

## Features

1. **Stacked pull requests.** Break one large change into a stack of small pull requests that reviewers can read in order, with CLI help to keep the stack in sync.
2. **Review inbox.** One inbox for pull requests that need your attention, with notifications in the app and in Slack on paid plans.
3. **AI Reviews.** Graphite Agent reviews changes automatically, suggests fixes and summarises CI failures. Free and Starter plans have limited AI reviews.
4. **Graphite Chat.** Ask questions about a pull request or codebase, get summaries and apply suggested edits from the chat.
5. **Merge queue.** The Team plan adds a merge queue that tests and merges stacks in order, which cuts broken main branch builds.
6. **CLI, editor and MCP.** A command line tool, a VS Code extension and MCP support bring stacking and review into the tools developers already use.

## Use cases

1. **Reviewing a large feature.** A developer splits a feature into five small pull requests, and reviewers approve each layer on its own merits.
2. **Catching bugs early.** AI Reviews flag a missing null check before a human reviewer opens the change.
3. **Understanding old code.** A new joiner asks Graphite Chat why a function exists and gets an answer tied to the pull request.
4. **Keeping main green.** A team uses the merge queue so stacks land in order after tests pass.
5. **Clearing review backlog.** A tech lead works from one inbox instead of hunting through GitHub notifications.
6. **Writing pull request text.** AI generated titles and descriptions give reviewers a clear summary to start from.
7. **Diagnosing CI failures.** Chat helps explain why a build failed and what to change first.
8. **Standardising review rules.** A platform team sets custom AI review rules on the Team plan so every repo gets the same checks.

## Best for

1. **GitHub teams with slow reviews.** Stacking plus AI review attacks the two biggest review delays: size and waiting.
2. **Individual developers.** The free Hobby plan covers personal projects with the CLI and limited AI help.
3. **Fast shipping product teams.** The merge queue and automations suit teams merging many changes a day.
4. **Teams standardising quality.** Custom review rules make the same checks run on every pull request.

## How to use Graphite

1. **Sign in with GitHub.** Open the official site and connect your GitHub account. Start on the free Hobby plan with a personal repository.
2. **Install the CLI.** Add the Graphite CLI or VS Code extension so you can create and manage stacks from your editor.
3. **Create a small stack.** Split your next change into two or three dependent pull requests with clear titles.
4. **Let AI review first.** Read the AI review and chat summary, fix the real issues and dismiss the noise.
5. **Merge in order.** Merge the stack from the bottom up, or use the merge queue on the Team plan.

## How to get the best results

1. **Keep each pull request small.** A stack only helps if every layer is easy to read. Aim for one idea per pull request.
2. **Write the why, not just the what.** Reviewers and the AI both work better when the description explains the reason for the change.
3. **Tune the AI rules.** On the Team plan, customise review rules to your codebase so comments stay useful instead of noisy.
4. **Answer AI comments visibly.** Resolve or reply to each AI point so human reviewers can see what was already checked.
5. **Watch the seat count.** Paid plans bill every team member, so invite only the people who need seats.

## Prompts to try

These four prompts are ready to paste or adapt. Replace the bracketed parts with your own details.

1. **Summarise this change.** "Summarise this pull request in five lines: what changed, why, and what a reviewer should check first."
2. **Find the risk.** "Review this diff for bugs, missing error handling and security problems. Rank findings by severity."
3. **Explain the failure.** "This CI run failed. Explain the most likely cause from the logs and suggest the smallest fix."
4. **Split the work.** "This change is too large for one pull request. Suggest how to split it into a stack of three reviewable parts."

## Pros and cons

**Pros:** stacked pull requests that make review faster, a useful AI reviewer, a merge queue on the Team plan, and a free plan for personal projects.

**Cons:** it is GitHub only, unlimited AI reviews need the $40 Team plan, paid billing is annual, and every team member needs a paid seat. There is no self hosted option.

## Pricing

Graphite pricing in US dollars, checked 12 December 2026 on the official pricing page.

- **Hobby, free.** Personal account repositories, inbox, CLI, VS Code extension and MCP, with limited Graphite Chat and limited AI Reviews.
- **Starter, $20 a user a month billed annually.** Everything in Hobby, plus all GitHub organisation repositories, Slack notifications and team insights. AI reviews stay limited.
- **Team, $40 a user a month billed annually.** Everything in Starter, plus unlimited Graphite Chat, unlimited AI Reviews, review customisations, automations and the merge queue.
- **Enterprise, custom price.** Advanced merge queue settings, access controls, SAML, audit log, GitHub Enterprise Server support and premium support.

Prices are per user with annual billing, checked on the official pricing page. Graphite bills every member of your team, so count seats before you upgrade.

## Responsible use

AI review is a helper, not an approver. Keep human review on security, payments and data handling changes. Check what code leaves your repositories, use the AI privacy controls on higher plans, and never paste secrets into chat.

## Graphite vs alternatives

CodeRabbit is a pure AI reviewer that comments on pull requests. Graphite goes further with stacking, an inbox and a merge queue, so it changes the whole review workflow.

Greptile focuses on answering questions about a codebase and reviewing with full repo context. Graphite is stronger when your main pain is large pull requests and merge order.

Qodo centres on code integrity, tests and review inside the editor and pipeline. Graphite is the better fit when stacked pull requests are the habit you want to build.

### Compare at a glance

| Feature | Graphite | CodeRabbit | Greptile | Qodo |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | Starter $20 a user a month billed annually, Team $40 | Check official site | Check official site | Check official site |
| Best for | GitHub teams with slow reviews | Check official site | Check official site | Check official site |
| Official site | https://graphite.com | Check official site | Check official site | Check official site |

Rival prices change often, so check each official site before you pay.

## Watch: Graphite in action

No video length was verified for this page, so there is no embedded video. Start with the official site and its own demos and documentation: https://graphite.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, limits, platforms and safe use.

## Source

Facts and prices checked 12 December 2026 on the official Graphite pricing page. Re-check before you pay: https://graphite.com/pricing
